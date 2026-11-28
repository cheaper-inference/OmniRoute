import { getNativeGeminiThinkingSpec } from "./src/lib/modelCapabilities.ts";
for (const m of ["gemini-4-hydrogen-high", "gemini-4-neon-high", "gemini-4-carbon-high", "gemini-3.8-flash-low", "gemini-4-argon-high"]) {
  const spec = getNativeGeminiThinkingSpec(m);
  console.log(m.padEnd(24), "levels=", JSON.stringify(spec.levels), "default=", spec.defaultLevel, "fixed=", spec.fixedTier);
}
