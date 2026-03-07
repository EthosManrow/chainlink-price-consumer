# Chainlink Price Consumer

A Solidity smart contract that reads the live **ETH/USD** price from a [Chainlink V3 Aggregator](https://docs.chain.link/data-feeds) oracle feed.

## Stack

| Layer | Tool |
|---|---|
| Language | Solidity 0.8.19 |
| Framework | Hardhat |
| Oracle | Chainlink Data Feeds |
| Network | Sepolia Testnet (configurable) |

## Project Structure

```
├── contracts/
│   ├── PriceConsumer.sol          # Main consumer contract
│   └── mocks/
│       └── MockV3Aggregator.sol   # Mock oracle for local tests
├── scripts/
│   └── deploy.js                  # Deployment script
├── test/
│   └── PriceConsumer.test.js      # Unit tests
├── hardhat.config.js
└── package.json
```

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Compile contracts
npm run compile

# 3. Run tests (uses mock aggregator — no RPC needed)
npm test

# 4. Deploy to Sepolia (requires .env configuration)
cp .env.example .env
# Edit .env with your RPC_URL and PRIVATE_KEY
npm run deploy:sepolia
```

## Key Concepts

- **AggregatorV3Interface** — The standard Chainlink interface for reading price data on-chain.
- **`latestRoundData()`** — Returns the most recent price update along with metadata (round ID, timestamps).
- **Decimals** — ETH/USD feeds use 8 decimal places (e.g., `200000000000` = $2,000.00).

## License

MIT
