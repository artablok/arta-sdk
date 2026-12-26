const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadClient() {
  const endpoints = [];
  class Web3 {
    constructor(url) {
      endpoints.push(url);
      this.eth = { getBlockNumber: async () => 1n };
    }
  }
  const module = { exports: {} };
  vm.runInNewContext(
    fs.readFileSync(path.join(__dirname, "../src/index.js"), "utf8"),
    { module, URL, require(name) {
      assert.equal(name, "web3");
      return { Web3 };
    }},
    { filename: "src/index.js" }
  );
  return { Client: module.exports.ArtaClient, endpoints };
}

test("missing and invalid configuration rejects before constructing provider", () => {
  const { Client, endpoints } = loadClient();
  for (const value of [undefined, null, "", " ", 123, "not-a-url", "file:///tmp/test", "http://user:pass@localhost:8545"]) {
    assert.throws(() => new Client(value), /RPC URL/);
  }
  assert.equal(endpoints.length, 0);
});

test("explicit valid endpoint reaches stub provider, with no network", async () => {
  const { Client, endpoints } = loadClient();
  const client = new Client("http://127.0.0.1:8545");
  assert.deepEqual(endpoints, ["http://127.0.0.1:8545/"]);
  assert.equal(await client.getBlockNumber(), 1n);
});
