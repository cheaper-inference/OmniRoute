---
title: "Inbound tool-call guardrail"
---

# Inbound tool-call guardrail

This change adds the policy evaluator and request-scoped mode and workspace hint.
It does not wire the evaluator into live response forwarding or tool execution.
Do not treat the feature as protection for an HTTP or WebSocket request.

## Configuration

`INBOUND_TOOL_GUARD_MODE` defaults to `off`. The feature-flag resolver applies a
database override before the environment value. The tool-stage evaluator reports
policy hits in monitor mode and rejects matching calls in block and neutralize
modes. Neutralizing a tool call on a client wire still requires transport wiring.

## What the evaluator checks

- Path and workspace checks are lexical. A workspace hint is caller-supplied,
  not a filesystem authorization decision.
- The shell analyzer parses arguments without executing tools or commands.
  A command it cannot analyze is reported as such, not treated as clean.
- The patch evaluator checks recognized file targets. The evaluator also reports
  malformed payloads and inputs exceeding its traversal limits.

These checks are not a shell sandbox or a substitute for client-side tool
authorization. JSON and streaming forwarding, WebSocket integration, and
server-owned tool execution are out of scope for this change.
