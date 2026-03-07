/**
 * @file deploy.js
 * @notice Deploys PriceConsumer to the configured network.
 *
 * Usage:
 *   npx hardhat run scripts/deploy.js --network sepolia
 */

const hre = require("hardhat");

async function main() {
  // Sepolia ETH/USD Chainlink Price Feed address.
  // See: https://docs.chain.link/data-feeds/price-feeds/addresses
  const SEPOLIA_ETH_USD_FEED = "0x694AA1769357215DE4FAC081bf1f309aDC325306";

  console.log("Deploying PriceConsumer...");
  console.log(`  Network : ${hre.network.name}`);
  console.log(`  Feed    : ${SEPOLIA_ETH_USD_FEED}`);

  // Deploy the contract with the feed address as the constructor argument.
  const PriceConsumer = await hre.ethers.getContractFactory("PriceConsumer");
  const consumer = await PriceConsumer.deploy(SEPOLIA_ETH_USD_FEED);
  await consumer.waitForDeployment();

  const address = await consumer.getAddress();
  console.log(`\n  PriceConsumer deployed to: ${address}`);

  // Optionally fetch price right after deployment to verify the feed works.
  const price = await consumer.getLatestPrice();
  const decimals = await consumer.getDecimals();
  console.log(
    `  Current ETH/USD price   : $${(
      Number(price) / Math.pow(10, Number(decimals))
    ).toFixed(2)}`
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
