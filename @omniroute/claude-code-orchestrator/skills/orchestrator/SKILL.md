---
name: orchestrator
description: Read or operate an explicitly selected OmniRoute orchestration profile through the configured OmniRoute MCP server.
disable-model-invocation: true
---

This skill fallback invokes the model. The `/omni-orchestrator` command handles the same operations without starting an inference turn when Mods are enabled.

Use the configured, authenticated OmniRoute MCP server. Never ask for a token or read a credential from files. Call `omniroute_orchestration_get_profile` and show only the selected profile, confirmed revision, and permitted capabilities. If no profile ID was given, list the owned profiles and ask the user to select one.

For an explicit role change, call `omniroute_orchestration_patch_profile` with the profile ID, the confirmed `expectedRevision`, and only the named role. Keep its target and fallbacks unless the user asked to change them. Use `provider-default`, `inherit`, or a gateway-advertised explicit level. A revision conflict needs a fresh read and a new user decision. Changes affect future prompt bindings.

Use `omniroute_orchestration_bind_session` only with a session ID the user supplied from a confirmed client source. Otherwise show unbound. Never guess a session or prompt ID from conversation context. Inspect activity with `omniroute_orchestration_get_activity`, choosing only an explicit binding. Call `omniroute_orchestration_cancel_scope` only when the user explicitly gave the exact authorized binding to cancel. Report the gateway's confirmed result and keep missing evidence unknown.
