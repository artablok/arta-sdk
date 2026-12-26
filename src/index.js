/**
 * Arta Blockchain SDK
 *
 * Minimal client wrapper around Web3 for interacting with the Arta network.
 * This is an early-stage SDK — see README for current scope and roadmap.
 */

const { Web3 } = require("web3");

// Endpoints must be provided explicitly by the caller. No network discovery.
class ArtaClient {
  /**
   * @param {string} rpcUrl - Explicit, trusted HTTP(S) JSON-RPC endpoint.
   */
  constructor(rpcUrl) {
    if (typeof rpcUrl !== "string" || !rpcUrl.trim()) {
      throw new TypeError("An explicit HTTP(S) RPC URL is required");
    }
    let endpoint;
    try {
      endpoint = new URL(rpcUrl);
    } catch {
      throw new TypeError("An explicit HTTP(S) RPC URL is required");
    }
    if (!["http:", "https:"].includes(endpoint.protocol) ||
        !endpoint.hostname || endpoint.username || endpoint.password) {
      throw new TypeError("Use a trusted HTTP(S) RPC URL without embedded credentials");
    }
    this.web3 = new Web3(endpoint.href);
  }

  /**
   * Get the current block number.
   * @returns {Promise<bigint>}
   */
  async getBlockNumber() {
    return this.web3.eth.getBlockNumber();
  }

  /**
   * Get the balance of an address, in wei.
   * @param {string} address
   * @returns {Promise<bigint>}
   */
  async getBalance(address) {
    return this.web3.eth.getBalance(address);
  }

  /**
   * Get a block by number or hash.
   * @param {number|string} blockHashOrNumber
   * @returns {Promise<object>}
   */
  async getBlock(blockHashOrNumber) {
    return this.web3.eth.getBlock(blockHashOrNumber);
  }
}

module.exports = { ArtaClient };
