const { expect } = require("chai");
const { ethers } = require("hardhat");

/**
 * @notice Unit tests for PriceConsumer.
 *
 * Uses a mock aggregator so tests run locally without a live Chainlink feed.
 */
describe("PriceConsumer", function () {
  let priceConsumer;
  let mockAggregator;

  // Deploy a lightweight mock aggregator before each test.
  beforeEach(async function () {
    // Deploy the mock aggregator that simulates Chainlink's V3 interface.
    const MockAggregator = await ethers.getContractFactory("MockV3Aggregator");

    // 8 decimals, initial price = $2,000.00 (200000000000 in 8-decimal format).
    mockAggregator = await MockAggregator.deploy(8, 200000000000n);
    await mockAggregator.waitForDeployment();

    // Deploy PriceConsumer pointing at our mock.
    const PriceConsumer = await ethers.getContractFactory("PriceConsumer");
    priceConsumer = await PriceConsumer.deploy(
      await mockAggregator.getAddress()
    );
    await priceConsumer.waitForDeployment();
  });

  it("should return the mocked ETH/USD price", async function () {
    const price = await priceConsumer.getLatestPrice();
    expect(price).to.equal(200000000000n);
  });

  it("should return 8 decimals", async function () {
    const decimals = await priceConsumer.getDecimals();
    expect(decimals).to.equal(8);
  });

  it("should revert when deployed with the zero address", async function () {
    const PriceConsumer = await ethers.getContractFactory("PriceConsumer");
    await expect(
      PriceConsumer.deploy(ethers.ZeroAddress)
    ).to.be.revertedWith("PriceConsumer: zero address");
  });
});
