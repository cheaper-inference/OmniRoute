---
title: "Inbound tool-call guardrail"
---

# Inbound tool-call guardrail

This change adds the policy evaluator, the request-scoped mode and workspace hint, and one production
caller. The chat handler checks pending calls before the pre-call hooks can mask their arguments.
It returns HTTP 400 for a refused call and omits the unmasked body from the rejection log.
It skips calls that already have a result in the payload. `neutralize` has no separate meaning here yet, the response-side
rewrite is not connected, and a client that never puts the command in the body is outside what any
lexical check can see.

## Configuration

`INBOUND_TOOL_GUARD_MODE` defaults to `off`. The feature-flag resolver applies a
database override before the environment value. The tool-stage evaluator reports
policy hits in monitor mode and rejects matching calls in block and neutralize
modes. Neutralizing a tool call on a client wire still requires transport wiring.
The existing guardrail disable list also applies to this stage. A caller can
opt out. Do not use this check to enforce access across users.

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
