# Runtime patch layer

Post-install patches for a published package. They live outside the source and are
loaded into the server process with `--import`, so they survive no source changes and
never touch the database or settings.

Applied by hand with `node apply.mjs "<install-dir>"` after `npm i -g`. `apply.mjs`
copies the modules into `<install>/bin/cli/runtime/` and rewires
`<install>/scripts/build/runtime-env.mjs` once.

## Version independence

No chunk hashes and no file lists. A module that edits compiled code locates its
anchor at load time; when the anchor is missing or ambiguous the chunk is served
untouched, so an upstream refactor turns the patch off instead of crashing the app.
Upstream fixes that reach the source make the matching module a no-op.

## Modules

| File                       | Effect                                                                                                                                              | Env switch (`0` disables)        |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `cacheDiagnostics.mjs`     | Passive cache diagnostics: subscribes to `undici:request:*` and writes `cache_*.jsonl` under `DATA_DIR/logs/cache-diagnostics`. No request content. | `OMNIROUTE_CACHE_DIAGNOSTICS`    |
| `tokenBreakdown.mjs`       | Single bounded worker that splits prompt tokens into categories for those records. Observation only.                                                | —                                |
| `usageInputPartial.mjs`    | Display: when cache read is unknown, shows "~N not split (cache read unknown)" beside the existing hint.                                            | `OMNIROUTE_USAGE_INPUT_PARTIAL`  |
| `usageLogCacheZero.mjs`    | Display: a reported cache zero prints `0` in the usage log; estimates still print `unknown`. History keeps null.                                    | `OMNIROUTE_USAGE_LOG_CACHE_ZERO` |
| `diagnosticChunkPatch.mjs` | Shared loader hook used by the two display modules.                                                                                                 | —                                |

## Steps

```powershell
node scripts/patches/runtime/apply.mjs "G:\Program Files\npm\global\node_modules\omniroute"
omniroute --port 20100 --log
```

## Limits

- `node --import` needs Node 20.6+ and `module.registerHooks` needs 22.15+ (the
  packaged CLI already requires a 24 line).
- Edits are string replacements inside Next server chunks. A chunk that renames the
  surrounding identifiers keeps working while the anchor text is intact; when it is
  not, only the display hint is lost.
