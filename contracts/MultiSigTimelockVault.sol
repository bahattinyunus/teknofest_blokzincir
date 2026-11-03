// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./common/Ownable.sol";
import "./common/Pausable.sol";
import "./common/ReentrancyGuard.sol";

/**
 * @title MultiSigTimelockVault
 * @author Bahattin Yunus Çetin (IT Architect)
 * @notice Enterprise M-of-N Multi-Signature Treasury & Prize Escrow Vault for TEKNOFEST.
 * @dev Enforces multi-signer threshold consensus, timelock delay, and competition prize payouts.
 */
contract MultiSigTimelockVault is Ownable, Pausable, ReentrancyGuard {

    struct Transaction {
        address destination;
        uint256 value;
        bytes data;
        bool executed;
        uint256 confirmations;
        uint256 submittedAt;
        string purpose;
    }

    // --- State Variables ---
    address[] public signers;
    mapping(address => bool) public isSigner;
    uint256 public requiredConfirmations;
    uint256 public constant TIMELOCK_DELAY = 1 hours; // Minimum buffer before execution

    Transaction[] public transactions;
    mapping(uint256 => mapping(address => bool)) public isConfirmed;

    // --- Events ---
    event Deposit(address indexed sender, uint256 amount, uint256 balance);
    event TransactionSubmitted(uint256 indexed txIndex, address indexed destination, uint256 value, string purpose);
    event TransactionConfirmed(uint256 indexed txIndex, address indexed signer);
    event ConfirmationRevoked(uint256 indexed txIndex, address indexed signer);
    event TransactionExecuted(uint256 indexed txIndex, address indexed executor);

    // --- Custom Errors ---
    error NotSigner();
    error TxDoesNotExist(uint256 txIndex);
    error TxAlreadyExecuted(uint256 txIndex);
    error TxAlreadyConfirmed(uint256 txIndex);
    error TimelockNotExpired(uint256 unlockTime);
    error InsufficientConfirmations(uint256 current, uint256 required);
    error TxExecutionFailed();
    error InvalidSignerCount();

    modifier onlySigner() {
        if (!isSigner[msg.sender]) revert NotSigner();
        _;
    }

    modifier txExists(uint256 txIndex) {
        if (txIndex >= transactions.length) revert TxDoesNotExist(txIndex);
        _;
    }

    modifier notExecuted(uint256 txIndex) {
        if (transactions[txIndex].executed) revert TxAlreadyExecuted(txIndex);
        _;
    }

    constructor(
        address[] memory _signers,
        uint256 _requiredConfirmations
    ) Ownable(msg.sender) {
        if (_signers.length == 0 || _requiredConfirmations == 0 || _requiredConfirmations > _signers.length) {
            revert InvalidSignerCount();
        }

        for (uint256 i = 0; i < _signers.length; i++) {
            address signer = _signers[i];
            require(signer != address(0) && !isSigner[signer], "Invalid or duplicate signer");
            isSigner[signer] = true;
            signers.push(signer);
        }

        requiredConfirmations = _requiredConfirmations;
    }

    receive() external payable {
        emit Deposit(msg.sender, msg.value, address(this).balance);
    }

    /**
     * @notice Submits a new vault payout or smart contract call proposal.
     */
    function submitTransaction(
        address destination,
        uint256 value,
        bytes calldata data,
        string calldata purpose
    ) external onlySigner whenNotPaused returns (uint256) {
        uint256 txIndex = transactions.length;

        transactions.push(Transaction({
            destination: destination,
            value: value,
            data: data,
            executed: false,
            confirmations: 0,
            submittedAt: block.timestamp,
            purpose: purpose
        }));

        emit TransactionSubmitted(txIndex, destination, value, purpose);

        // Auto-confirm by proposer
        confirmTransaction(txIndex);

        return txIndex;
    }

    /**
     * @notice Confirms a pending multi-sig transaction proposal.
     */
    function confirmTransaction(
        uint256 txIndex
    ) public onlySigner txExists(txIndex) notExecuted(txIndex) whenNotPaused {
        if (isConfirmed[txIndex][msg.sender]) revert TxAlreadyConfirmed(txIndex);

        isConfirmed[txIndex][msg.sender] = true;
        transactions[txIndex].confirmations++;

        emit TransactionConfirmed(txIndex, msg.sender);
    }

    /**
     * @notice Revokes a previously granted confirmation before execution.
     */
    function revokeConfirmation(
        uint256 txIndex
    ) external onlySigner txExists(txIndex) notExecuted(txIndex) whenNotPaused {
        require(isConfirmed[txIndex][msg.sender], "Tx not confirmed by caller");

        isConfirmed[txIndex][msg.sender] = false;
        transactions[txIndex].confirmations--;

        emit ConfirmationRevoked(txIndex, msg.sender);
    }

    /**
     * @notice Executes a transaction once required signers confirm and timelock passes.
     */
    function executeTransaction(
        uint256 txIndex
    ) external onlySigner txExists(txIndex) notExecuted(txIndex) whenNotPaused nonReentrant {
        Transaction storage txn = transactions[txIndex];

        if (txn.confirmations < requiredConfirmations) {
            revert InsufficientConfirmations(txn.confirmations, requiredConfirmations);
        }

        uint256 unlockTime = txn.submittedAt + TIMELOCK_DELAY;
        if (block.timestamp < unlockTime) {
            revert TimelockNotExpired(unlockTime);
        }

        txn.executed = true;

        (bool success, ) = txn.destination.call{value: txn.value}(txn.data);
        if (!success) revert TxExecutionFailed();

        emit TransactionExecuted(txIndex, msg.sender);
    }

    // --- Query Functions ---
    function getTransactionCount() external view returns (uint256) {
        return transactions.length;
    }

    function getTransaction(uint256 txIndex) external view txExists(txIndex) returns (Transaction memory) {
        return transactions[txIndex];
    }

    function getSigners() external view returns (address[] memory) {
        return signers;
    }
}
