// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@chainlink/contracts/src/v0.8/shared/interfaces/AggregatorV3Interface.sol";

/**
 * @title PriceConsumer
 * @notice Fetches the latest ETH/USD price from a Chainlink V3 Aggregator feed.
 * @dev Designed for Sepolia testnet. Swap the feed address for other networks.
 */
contract PriceConsumer {
    // --- State Variables ---

    /// @notice Reference to the Chainlink price feed aggregator.
    AggregatorV3Interface internal immutable priceFeed;

    // --- Events ---

    /// @notice Emitted when a price is successfully fetched (useful for off-chain indexing).
    event PriceFetched(int256 price, uint256 timestamp);

    // --- Constructor ---

    /**
     * @param _feedAddress The address of the Chainlink price feed contract.
     *        Sepolia ETH/USD: 0x694AA1769357215DE4FAC081bf1f309aDC325306
     */
    constructor(address _feedAddress) {
        require(_feedAddress != address(0), "PriceConsumer: zero address");
        priceFeed = AggregatorV3Interface(_feedAddress);
    }

    // --- External / View Functions ---

    /**
     * @notice Returns the latest ETH/USD price from the Chainlink oracle.
     * @return price The latest price (8 decimals by default for USD pairs).
     */
    function getLatestPrice() external view returns (int256 price) {
        (
            /* uint80 roundId */,
            price,
            /* uint256 startedAt */,
            /* uint256 updatedAt */,
            /* uint80 answeredInRound */
        ) = priceFeed.latestRoundData();
    }

    /**
     * @notice Returns the full round data from the latest oracle update.
     * @return roundId       The round ID of the latest update.
     * @return answer        The price answer (8 decimals).
     * @return startedAt     Timestamp when the round started.
     * @return updatedAt     Timestamp when the answer was computed.
     * @return answeredInRound The round ID in which the answer was computed.
     */
    function getLatestRoundData()
        external
        view
        returns (
            uint80 roundId,
            int256 answer,
            uint256 startedAt,
            uint256 updatedAt,
            uint80 answeredInRound
        )
    {
        (roundId, answer, startedAt, updatedAt, answeredInRound) = priceFeed
            .latestRoundData();
    }

    /**
     * @notice Returns the number of decimals used by the price feed.
     * @return The decimal precision (typically 8 for USD pairs).
     */
    function getDecimals() external view returns (uint8) {
        return priceFeed.decimals();
    }

    /**
     * @notice Returns a human-readable description of the feed (e.g., "ETH / USD").
     */
    function getFeedDescription() external view returns (string memory) {
        return priceFeed.description();
    }
}
