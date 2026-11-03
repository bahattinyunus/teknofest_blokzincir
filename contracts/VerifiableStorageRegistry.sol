// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./common/Ownable.sol";
import "./common/Pausable.sol";
import "./common/ReentrancyGuard.sol";
import "./common/AccessControl.sol";

/**
 * @title VerifiableStorageRegistry
 * @author Bahattin Yunus Çetin (IT Architect)
 * @notice Decentralized Content-Addressed Storage & Engineering Artifacts Integrity Registry for TEKNOFEST.
 * @dev Anchors IPFS/Arweave CIDs, SHA-256 checksums, CAD engineering models, and flight telemetry archives.
 */
contract VerifiableStorageRegistry is Ownable, Pausable, ReentrancyGuard, AccessControl {

    bytes32 public constant STORAGE_ADMIN_ROLE = keccak256("STORAGE_ADMIN_ROLE");
    bytes32 public constant PINNING_NODE_ROLE = keccak256("PINNING_NODE_ROLE");
    bytes32 public constant UPLOADER_ROLE = keccak256("UPLOADER_ROLE");

    enum ArtifactStatus { Active, Verified, Deprecated, Revoked }

    struct StorageArtifact {
        string cid;                 // IPFS Content Identifier (CID v1)
        bytes32 sha256Checksum;     // Cryptographic checksum of raw payload
        uint256 fileSize;           // File size in bytes
        string artifactType;        // e.g. "AVIONICS_CAD", "FIRMWARE_BINARY", "TELEMETRY_LOG", "RESEARCH_PAPER"
        string teamDid;             // Owner W3C DID
        uint256 registeredAt;       // Registration timestamp
        address registeredBy;       // Submitter Ethereum address
        ArtifactStatus status;      // Current lifecycle status
        uint256 pinCount;           // Number of confirmed decentralized pinning nodes
    }

    // --- State Variables ---
    uint256 public totalArtifacts;
    mapping(string => StorageArtifact) private artifacts;
    mapping(string => bool) public isArtifactRegistered;
    mapping(string => mapping(address => bool)) public hasPinnedNode;
    string[] private allCids;

    // --- Events ---
    event ArtifactRegistered(string indexed cid, bytes32 indexed sha256Checksum, string artifactType, string teamDid, address indexed uploader);
    event ArtifactPinned(string indexed cid, address indexed pinningNode, uint256 currentPinCount);
    event ArtifactIntegrityVerified(string indexed cid, bytes32 computedChecksum, bool isValid);
    event ArtifactStatusUpdated(string indexed cid, ArtifactStatus newStatus);

    // --- Custom Errors ---
    error ArtifactAlreadyExists(string cid);
    error ArtifactNotFound(string cid);
    error InvalidChecksum();
    error AlreadyPinned(string cid, address node);

    constructor() Ownable(msg.sender) {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(STORAGE_ADMIN_ROLE, msg.sender);
        _grantRole(PINNING_NODE_ROLE, msg.sender);
        _grantRole(UPLOADER_ROLE, msg.sender);
    }

    /**
     * @notice Registers a new verifiable decentralized artifact.
     */
    function registerArtifact(
        string calldata cid,
        bytes32 sha256Checksum,
        uint256 fileSize,
        string calldata artifactType,
        string calldata teamDid
    ) external whenNotPaused nonReentrant {
        if (isArtifactRegistered[cid]) revert ArtifactAlreadyExists(cid);
        if (sha256Checksum == bytes32(0)) revert InvalidChecksum();

        artifacts[cid] = StorageArtifact({
            cid: cid,
            sha256Checksum: sha256Checksum,
            fileSize: fileSize,
            artifactType: artifactType,
            teamDid: teamDid,
            registeredAt: block.timestamp,
            registeredBy: msg.sender,
            status: ArtifactStatus.Active,
            pinCount: 0
        });

        isArtifactRegistered[cid] = true;
        allCids.push(cid);
        totalArtifacts++;

        emit ArtifactRegistered(cid, sha256Checksum, artifactType, teamDid, msg.sender);
    }

    /**
     * @notice Pinning storage node confirms decentralized replication of the artifact.
     */
    function pinArtifact(string calldata cid) external onlyRole(PINNING_NODE_ROLE) whenNotPaused {
        if (!isArtifactRegistered[cid]) revert ArtifactNotFound(cid);
        if (hasPinnedNode[cid][msg.sender]) revert AlreadyPinned(cid, msg.sender);

        hasPinnedNode[cid][msg.sender] = true;
        artifacts[cid].pinCount++;

        emit ArtifactPinned(cid, msg.sender, artifacts[cid].pinCount);
    }

    /**
     * @notice Verifies cryptographic integrity of a locally downloaded artifact against on-chain checksum.
     */
    function verifyIntegrity(
        string calldata cid,
        bytes32 computedChecksum
    ) external returns (bool) {
        if (!isArtifactRegistered[cid]) revert ArtifactNotFound(cid);

        bool isValid = (artifacts[cid].sha256Checksum == computedChecksum);
        if (isValid && artifacts[cid].status == ArtifactStatus.Active) {
            artifacts[cid].status = ArtifactStatus.Verified;
            emit ArtifactStatusUpdated(cid, ArtifactStatus.Verified);
        }

        emit ArtifactIntegrityVerified(cid, computedChecksum, isValid);
        return isValid;
    }

    /**
     * @notice Revokes an artifact in case of security advisory, deprecation, or copyright violation.
     */
    function updateArtifactStatus(
        string calldata cid,
        ArtifactStatus newStatus
    ) external onlyRole(STORAGE_ADMIN_ROLE) {
        if (!isArtifactRegistered[cid]) revert ArtifactNotFound(cid);
        artifacts[cid].status = newStatus;
        emit ArtifactStatusUpdated(cid, newStatus);
    }

    // --- Query Functions ---
    function getArtifact(string calldata cid) external view returns (StorageArtifact memory) {
        if (!isArtifactRegistered[cid]) revert ArtifactNotFound(cid);
        return artifacts[cid];
    }

    function getAllCids() external view returns (string[] memory) {
        return allCids;
    }
}
