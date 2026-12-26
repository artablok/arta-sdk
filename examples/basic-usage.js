const { ArtaClient } = require("../src/index.js");

async function main() {
  const client = new ArtaClient(process.env.ARTA_RPC_URL);
  const blockNumber = await client.getBlockNumber();
  console.log("Current block:", blockNumber);
}

main().catch(() => {
  console.error("An explicit, trusted ARTA_RPC_URL is required; check configuration and RPC availability.");
  process.exitCode = 1;
});
