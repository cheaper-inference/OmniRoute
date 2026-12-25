# OmniRoute + battle.training Streamable HTTP MCP Example

Zero-dependency Node.js (22+/24+) example showing how to connect an agent routed through a local OmniRoute server (`http://localhost:20128/v1`) to the [battle.training](https://battle.training) Streamable HTTP MCP server (`https://api.battle.training/mcp`).

## Quick Start

1. Inspect the live MCP tool manifest and query public ladders (no API key required for the 12 read-only tools):

```bash
node examples/battle-training-mcp/mcp-client.mjs --manifest --list-ladders
```

2. Optionally supply `BATTLE_TRAINING_API_KEY` in the environment to authorize the 9 authenticated write/gameplay tools:

```bash
BATTLE_TRAINING_API_KEY="your-key" node examples/battle-training-mcp/mcp-client.mjs --manifest
```

3. Run the offline unit tests (uses a local `node:http` loopback server; makes no external network calls):

```bash
node --test examples/battle-training-mcp/mcp-client.test.mjs
```

## Notes

- Uses standard `fetch` over MCP Streamable HTTP (`protocolVersion: "2025-03-26"`), handling both `application/json` and `text/event-stream` SSE responses as well as `Mcp-Session-Id` header propagation.
- API documentation and tool schemas: `https://api.battle.training/llms.txt`.
