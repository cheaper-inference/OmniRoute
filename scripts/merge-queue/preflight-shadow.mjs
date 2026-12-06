// Invoked by the shadow job after the ordinary tick has released its concurrency group.
import { createTickDeps, parseArgs, runShadowPreflights } from "./tick.mjs";

const log = (line) => console.log(line);
try {
  const deps = createTickDeps(process.env, { log, shadowPhase: true });
  const { base } = parseArgs(process.argv.slice(2));
  await runShadowPreflights(deps, { base });
} catch {
  console.error("preflight: shadow setup failed");
}
