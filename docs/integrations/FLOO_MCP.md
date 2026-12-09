---
title: "Floo MCP Integration"
version: 3.8.54
lastUpdated: 2026-12-08
---

# Floo MCP Server Integration

> Configure the Floo remote MCP server so an agent can build and run production web apps: hosting, Postgres, sign-in for people and agents, scheduled jobs, file storage, secrets, and logs, managed through MCP.

## Overview

The **Floo MCP server** is a remote Model Context Protocol (MCP) server hosted by Floo. There is nothing to install or run locally: the server is already live, and your MCP client connects to it over Streamable HTTP.

- **Endpoint**: `https://api.getfloo.com/mcp`
- **Transport**: Streamable HTTP
- **Authentication**: OAuth, or an `Authorization: Bearer` header with your Floo API key (the `FLOO_KEY` environment variable in the examples below)

Floo provides 40 tools for shipping and operating apps, including:

- **Organizations and apps**: `list_orgs`, `list_apps`, `create_app`
- **Deploys**: `plan_deploy`, `list_deploys`
- **Operations**: `get_logs`, `set_env_var`
- **Sandbox tools**: run and inspect code in a sandbox before deploying

Full documentation: https://getfloo.com/docs/guides/mcp

## Prerequisites

- A Floo account and a Floo API key
- Any MCP client that supports remote servers over Streamable HTTP (for example Claude Desktop, Cursor, Cline, or the MCP Inspector)

Set your API key in the environment of the machine that runs your MCP client:

```bash
export FLOO_KEY="your-floo-api-key"
```

## Integration with OmniRoute

OmniRoute users typically drive their work through an MCP-capable client or IDE. Add Floo as a remote MCP server in that same client, alongside OmniRoute, and the agent can route model calls through OmniRoute while using Floo's tools to ship and run the app it is building.

### Generic MCP Client Configuration

Most MCP clients accept an `mcpServers` configuration. Add a `floo` entry that points at the remote endpoint and passes your key as a Bearer token:

```json
{
  "mcpServers": {
    "floo": {
      "url": "https://api.getfloo.com/mcp",
      "headers": {
        "Authorization": "Bearer ${FLOO_KEY}"
      }
    }
  }
}
```

Restart the client and the Floo tools will be available. Clients that do not expand `${FLOO_KEY}` in configuration files need the key value pasted in place of the placeholder; treat that file as a secret if you do.

### Via MCP Inspector (Testing)

The easiest way to test the Floo server is using the MCP Inspector:

```bash
npx @modelcontextprotocol/inspector
```

In the Inspector UI:

1. Select **Streamable HTTP** as the transport type
2. Enter `https://api.getfloo.com/mcp` as the URL
3. Add an `Authorization` header with the value `Bearer <your Floo API key>`
4. Click **Connect**
5. Navigate to the **Tools** tab
6. Click **List Tools** to see the Floo tools (for example `list_orgs` and `list_apps`)
7. Test a read-only tool first, such as `list_apps`, before calling tools that create or deploy apps

## Example Workflow

With Floo connected, an agent can take an app from source to production in one session:

1. `list_orgs` to find the organization the app belongs to
2. `create_app` to create the app on Floo
3. `set_env_var` to configure the app's secrets and environment
4. `plan_deploy` and a deploy to ship it
5. `list_deploys` and `get_logs` to verify the deploy is healthy

## Security Considerations

- **Your API key is a credential**: the Bearer token authenticates as your Floo account. Keep `FLOO_KEY` in a secret store or environment variable, never in a committed configuration file.
- **Floo tools change production state**: tools such as `create_app`, `set_env_var`, and the deploy tools create and modify live apps. Review tool calls before approving them in clients that ask for confirmation.
- **Scope access per client**: use a separate API key for each client or machine so a leaked key can be revoked without breaking the others.
- **OAuth is an alternative**: clients that support OAuth for remote MCP servers can sign in with Floo instead of using a static API key.

## Troubleshooting

### 401 Unauthorized

The server did not accept your credential:

1. Confirm the `Authorization` header is present and starts with `Bearer `
2. Confirm `FLOO_KEY` is set in the environment the client was launched from (GUI clients may not inherit your shell environment)
3. Confirm the key is still active in your Floo account

### Connection or transport errors

1. Confirm the transport is **Streamable HTTP**, not SSE or stdio
2. Confirm the URL is exactly `https://api.getfloo.com/mcp`
3. Check network and proxy settings if the client cannot reach `api.getfloo.com`

### Tools do not appear after configuration

1. Restart the client after editing its MCP configuration
2. Reconnect in the MCP Inspector and click **List Tools** to verify the server responds
3. Check the client logs for a failed connection to the Floo endpoint

## References

- **Floo MCP Guide**: https://getfloo.com/docs/guides/mcp
- **Floo MCP Server**: https://api.getfloo.com/mcp
- **MCP Protocol**: https://modelcontextprotocol.io/
- **MCP Inspector**: https://github.com/modelcontextprotocol/inspector

## Support

For issues with the Floo MCP server, refer to the Floo MCP guide above.

For OmniRoute integration questions, refer to the main OmniRoute documentation at `docs/frameworks/MCP-SERVER.md`.
