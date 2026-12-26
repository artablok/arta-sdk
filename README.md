# arta-sdk

Software development kit for building applications on the Arta Blockchain.

## Status

Early-stage SDK. Currently provides a minimal client wrapper (`ArtaClient`) for reading chain
state over JSON-RPC. Transaction signing/broadcasting and contract helpers are planned.
The roadmap is maintained internally. No public RPC endpoint is supplied or assumed.

## Installation

The package is not published to npm. To use the source locally:

```bash
git clone https://github.com/artablok/arta-sdk.git
cd arta-sdk
npm install
```

## Usage

From the repository root, set `ARTA_RPC_URL` to an HTTP(S) JSON-RPC endpoint
you control or have independently verified. Do not send sensitive information
to an untrusted endpoint. The examples require an actual compatible RPC
service; they do not discover or assume one.

```bash
node examples/basic-usage.js
```

The example reads the mandatory environment variable and fails before connecting
if it is not valid. See [`examples/basic-usage.js`](./examples/basic-usage.js).
The SDK currently uses the Web3.js 4.x client for Ethereum-compatible JSON-RPC reads.

Run offline configuration tests (stub provider, no network):

```bash
node --test tests/rpc-config.test.js
```

## API

| Method | Description |
|---|---|
| `getBlockNumber()` | Returns the current head block number |
| `getBalance(address)` | Returns the balance (wei) of an address |
| `getBlock(blockHashOrNumber)` | Returns block data |

## Related

- [arta-core](https://github.com/artablok/arta-core) — ecosystem overview
- [arta-node](https://github.com/artablok/arta-node) — node architecture

## License

MIT
