// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./common/Ownable.sol";
import "./common/Pausable.sol";
import "./common/ReentrancyGuard.sol";
import "./common/AccessControl.sol";

/**
 * @title TeknofestRollupSettlement
 * @author Bahattin Yunus Çetin (IT Architect)
 * @notice Layer-2 Optimistic & Validity Rollup Settlement Engine for TEKNOFEST High-Throughput Subnets.
 * @dev Enforces optimistic state transition verification, fraud-proof dispute windows, and L1 finalization.
 */
contract TeknofestRollupSettlement is Ownable, Pausable, ReentrancyGuard, AccessControl {

    // --- Roles ---
    bytes32 public constant SEQUENCER_ROLE = keccak256("SEQUENCER_ROLE");
    bytes32 public constant CHALLENGER_ROLE = keccak256("CHALLENGER_ROLE");
    bytes32 public constant DISPUTE_ARBITER_ROLE = keccak256("DISPUTE_ARBITER_ROLE");

    enum BatchStatus { Pending, Challenged, Finalized, Reverted }

    struct RollupBatch {
        uint256 batchId;
        bytes32 prevStateRoot;
        bytes32 newStateRoot;
        bytes32 txListHash;
        uint256 txCount;
        uint256 timestamp;
        address sequencer;
        BatchStatus status;
        address challenger;
        string challengeReason;
    }

    // --- State Variables ---
    uint256 public constant DISPUTE_WINDOW = 3 days;
    uint256 public latestBatchId;
    uint256 public latestFinalizedBatchId;
    bytes32 public currentFinalizedStateRoot;

    mapping(uint256 => RollupBatch) public batches;
    mapping(bytes32 => bool) public knownStateRoots;

    // --- Events ---
    event BatchCommitted(uint256 indexed batchId, bytes32 prevStateRoot, bytes32 newStateRoot, bytes32 txListHash, uint256 txCount, address indexed sequencer);
    event BatchChallenged(uint256 indexed batchId, address indexed challenger, bytes32 invalidTxHash, string reason);
    event ChallengeResolved(uint256 indexed batchId, bool isFraudulent, address indexed arbiter);
    event BatchFinalized(uint256 indexed batchId, bytes32 finalizedStateRoot);

    // --- Custom Errors ---
    error InvalidStateTransition(bytes32 expected, bytes32 actual);
    error BatchAlreadyExists(uint256 batchId);
    error DisputeWindowExpired();
    error DisputeWindowStillActive();
    error InvalidBatchStatus(BatchStatus current);
    error ZeroTxCount();

    constructor(bytes32 genesisStateRoot) Ownable(msg.sender) {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(SEQUENCER_ROLE, msg.sender);
        _grantRole(CHALLENGER_ROLE, msg.sender);
        _grantRole(DISPUTE_ARBITER_ROLE, msg.sender);

        currentFinalizedStateRoot = genesisStateRoot;
        knownStateRoots[genesisStateRoot] = true;

        batches[0] = RollupBatch({
            batchId: 0,
            prevStateRoot: bytes32(0),
            newStateRoot: genesisStateRoot,
            txListHash: bytes32(0),
            txCount: 0,
            timestamp: block.timestamp,
            sequencer: msg.sender,
            status: BatchStatus.Finalized,
            challenger: address(0),
            challengeReason: "Genesis"
        });
    }

    /**
     * @notice Commits an L2 batch with proposed state root transition.
     */
    function commitBatch(
        uint256 batchId,
        bytes32 prevStateRoot,
        bytes32 newStateRoot,
        bytes32 txListHash,
        uint256 txCount
    ) external onlyRole(SEQUENCER_ROLE) whenNotPaused nonReentrant {
        if (batchId != latestBatchId + 1) revert BatchAlreadyExists(batchId);
        if (txCount == 0) revert ZeroTxCount();

        // Enforce state lineage: previous state root must match current tip
        bytes32 expectedPrev = latestBatchId == 0 
            ? currentFinalizedStateRoot 
            : batches[latestBatchId].newStateRoot;

        if (prevStateRoot != expectedPrev) {
            revert InvalidStateTransition(expectedPrev, prevStateRoot);
        }

        batches[batchId] = RollupBatch({
            batchId: batchId,
            prevStateRoot: prevStateRoot,
            newStateRoot: newStateRoot,
            txListHash: txListHash,
            txCount: txCount,
            timestamp: block.timestamp,
            sequencer: msg.sender,
            status: BatchStatus.Pending,
            challenger: address(0),
            challengeReason: ""
        });

        latestBatchId = batchId;
        knownStateRoots[newStateRoot] = true;

        emit BatchCommitted(batchId, prevStateRoot, newStateRoot, txListHash, txCount, msg.sender);
    }

    /**
     * @notice Challenges a pending batch within the dispute window by submitting fraud proof metadata.
     */
    function challengeBatch(
        uint256 batchId,
        bytes32 invalidTxHash,
        string calldata reason
    ) external onlyRole(CHALLENGER_ROLE) whenNotPaused nonReentrant {
        RollupBatch storage batch = batches[batchId];
        if (batch.status != BatchStatus.Pending) revert InvalidBatchStatus(batch.status);
        if (block.timestamp > batch.timestamp + DISPUTE_WINDOW) revert DisputeWindowExpired();

        batch.status = BatchStatus.Challenged;
        batch.challenger = msg.sender;
        batch.challengeReason = reason;

        emit BatchChallenged(batchId, msg.sender, invalidTxHash, reason);
    }

    /**
     * @notice Resolves an open dispute through arbitration.
     */
    function resolveChallenge(
        uint256 batchId,
        bool isFraudulent
    ) external onlyRole(DISPUTE_ARBITER_ROLE) whenNotPaused nonReentrant {
        RollupBatch storage batch = batches[batchId];
        if (batch.status != BatchStatus.Challenged) revert InvalidBatchStatus(batch.status);

        if (isFraudulent) {
            batch.status = BatchStatus.Reverted;
            // Roll back latestBatchId if reverted
            if (latestBatchId == batchId) {
                latestBatchId = batchId - 1;
            }
        } else {
            batch.status = BatchStatus.Pending; // Returned to pending to complete remaining dispute window
        }

        emit ChallengeResolved(batchId, isFraudulent, msg.sender);
    }

    /**
     * @notice Finalizes a batch after the dispute window elapses with no active challenge.
     */
    function finalizeBatch(uint256 batchId) external whenNotPaused nonReentrant {
        RollupBatch storage batch = batches[batchId];
        if (batch.status != BatchStatus.Pending) revert InvalidBatchStatus(batch.status);
        if (block.timestamp < batch.timestamp + DISPUTE_WINDOW) revert DisputeWindowStillActive();
        if (batchId != latestFinalizedBatchId + 1) revert InvalidStateTransition(bytes32(latestFinalizedBatchId + 1), bytes32(batchId));

        batch.status = BatchStatus.Finalized;
        latestFinalizedBatchId = batchId;
        currentFinalizedStateRoot = batch.newStateRoot;

        emit BatchFinalized(batchId, batch.newStateRoot);
    }

    // --- Query Functions ---
    function getBatch(uint256 batchId) external view returns (RollupBatch memory) {
        return batches[batchId];
    }

    function isBatchFinalized(uint256 batchId) external view returns (bool) {
        return batches[batchId].status == BatchStatus.Finalized;
    }
}
