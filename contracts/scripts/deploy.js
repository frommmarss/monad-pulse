const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying MonadPulse to", hre.network.name, "...\n");

  const MonadPulse = await hre.ethers.getContractFactory("MonadPulse");
  const monadPulse = await MonadPulse.deploy();

  await monadPulse.waitForDeployment();

  const address = await monadPulse.getAddress();

  console.log("✅ MonadPulse deployed successfully!");
  console.log("📍 Contract address:", address);
  console.log("\n📋 Next steps:");
  console.log(`   1. Copy the address above`);
  console.log(`   2. Paste it into your frontend .env.local as:`);
  console.log(`      NEXT_PUBLIC_CONTRACT_ADDRESS=${address}`);
  console.log(`   3. Verify on Monadscan: https://testnet.monadscan.com/address/${address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
