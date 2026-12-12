# Runtime patch layer

An optional patch for a published OmniRoute npm package. It adds Node.js cache
diagnostics and a dashboard hint when input tokens cannot be split by cache use.

## Install

1. Run `npm root -g` to find the global npm package directory. The OmniRoute
   installation is the `omniroute` directory inside it.
2. Stop OmniRoute. From this checkout, run the installer with the full package
   path. Keep the quotes if the path contains spaces.

   ```sh
   node scripts/patches/runtime/apply.mjs "<install-dir>"
   ```

3. Start OmniRoute and reload the dashboard. If the browser cached the original
   bundle, use a hard reload.

The installer copies the diagnostics modules and adds a Node.js `--import` to
the shared server argument builder. The default supervised launch, `--daemon`,
and `--no-recovery` use this builder on releases that include the launcher
update. Use the default supervised launch for diagnostics on OmniRoute 3.8.55
and any older package whose direct modes bypass this builder. Bun retains its
normal polyfill preload. The installer applies the dashboard hint directly to a
matching browser asset.

Reapplying to the same installation keeps the same result. If the launcher
anchor is missing or ambiguous, the installer exits before writing any patch.
If the browser anchor is missing or ambiguous, the installer leaves the browser
assets as they are and still applies the diagnostics.
`OMNIROUTE_USAGE_INPUT_PARTIAL=0` skips the asset edit for that installer run.
Reinstall the published npm package to undo an earlier edit and restore its
original files.

## Settings

| Environment variable             | When to set it    | Effect of `0`                             |
| -------------------------------- | ----------------- | ----------------------------------------- |
| `OMNIROUTE_CACHE_DIAGNOSTICS`    | Start OmniRoute   | Disable cache diagnostics.                |
| `OMNIROUTE_USAGE_LOG_CACHE_ZERO` | Start OmniRoute   | Disable the reported-zero log display.    |
| `OMNIROUTE_TOKEN_BREAKDOWN`      | Start OmniRoute   | Disable the local token breakdown worker. |
| `OMNIROUTE_USAGE_INPUT_PARTIAL`  | Run the installer | Skip the dashboard hint edit.             |

Packages that ship the diagnostics preload natively (3.8.56 and newer) already
list it in the launcher and keep it off until `OMNIROUTE_CACHE_DIAGNOSTICS=1`;
on older packages the kit adds the preload and it stays on unless set to `0`.
Diagnostics write JSON Lines under `DATA_DIR/logs/cache-diagnostics` (older
packages) or `DATA_DIR/cache-diagnostics` (native). They
record counts, sizes and opaque identifiers or digests. The files omit raw
request content and credentials. Observation stops when the log reaches its
10 MiB limit. The dashboard hint only changes how the existing input total is
explained. Usage accounting still distinguishes unknown cache values from
reported zeroes.
