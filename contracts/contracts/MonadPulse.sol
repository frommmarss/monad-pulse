// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title MonadPulse
 * @notice A social dApp for sending "pulses" — messages with MON tokens — to friends,
 *         loved ones, or anyone who makes every day special.
 * @dev Deployed on Monad Testnet (Chain ID: 10143)
 */
contract MonadPulse {
    // ──────────────────────────────────────────────
    //  Types
    // ──────────────────────────────────────────────

    struct Pulse {
        address sender;
        address receiver;
        string message;
        uint256 amount;
        uint256 timestamp;
    }

    // ──────────────────────────────────────────────
    //  State
    // ──────────────────────────────────────────────

    Pulse[] private pulses;

    // ──────────────────────────────────────────────
    //  Events
    // ──────────────────────────────────────────────

    event NewPulse(
        address indexed sender,
        address indexed receiver,
        string message,
        uint256 amount,
        uint256 timestamp
    );

    // ──────────────────────────────────────────────
    //  External / Public Functions
    // ──────────────────────────────────────────────

    /**
     * @notice Send a pulse (message + MON) to another address.
     * @param receiver The address receiving the pulse.
     * @param message  A personal message to accompany the transfer.
     */
    function sendPulse(address receiver, string calldata message) external payable {
        require(receiver != address(0), "MonadPulse: receiver is zero address");
        require(msg.value > 0, "MonadPulse: must send some MON");
        require(bytes(message).length > 0, "MonadPulse: message cannot be empty");
        require(bytes(message).length <= 500, "MonadPulse: message too long");

        Pulse memory newPulse = Pulse({
            sender: msg.sender,
            receiver: receiver,
            message: message,
            amount: msg.value,
            timestamp: block.timestamp
        });

        pulses.push(newPulse);

        // Forward the MON to the receiver
        (bool success, ) = payable(receiver).call{value: msg.value}("");
        require(success, "MonadPulse: MON transfer failed");

        emit NewPulse(msg.sender, receiver, message, msg.value, block.timestamp);
    }

    /**
     * @notice Retrieve the latest pulses (up to `count`, max 50).
     * @param count Number of pulses to retrieve.
     * @return An array of Pulse structs, ordered newest-first.
     */
    function getLatestPulses(uint256 count) external view returns (Pulse[] memory) {
        uint256 total = pulses.length;
        if (count > 50) count = 50;
        if (count > total) count = total;

        Pulse[] memory result = new Pulse[](count);
        for (uint256 i = 0; i < count; i++) {
            result[i] = pulses[total - count + i];
        }

        return result;
    }

    /**
     * @notice Get the total number of pulses sent.
     * @return The pulse count.
     */
    function getPulseCount() external view returns (uint256) {
        return pulses.length;
    }
}
