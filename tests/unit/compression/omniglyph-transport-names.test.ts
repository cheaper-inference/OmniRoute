import assert from "node:assert/strict";
import { test } from "node:test";

import { resolveOmniGlyphTransport } from "../../../open-sse/services/compression/imageTransportPolicy.ts";

test("absent or blank providers have unknown image fidelity", () => {
  for (const provider of [null, undefined, "", " \t "]) {
    assert.deepEqual(resolveOmniGlyphTransport(provider), {
      providerTransport: "aggregator",
      imageTransportFidelity: "unknown",
    });
  }
});

test("only exact provider names qualify after trimming and case normalization", () => {
  for (const provider of ["  AnThRoPiC ", "\tCLAUDE\n"]) {
    assert.deepEqual(
      resolveOmniGlyphTransport(provider),
      {
        providerTransport: "direct",
        imageTransportFidelity: "byte-preserving",
      },
      provider
    );
  }
  for (const provider of ["anthropic-proxy", "gateway/claude", "claude-3"]) {
    assert.deepEqual(
      resolveOmniGlyphTransport(provider),
      {
        providerTransport: "aggregator",
        imageTransportFidelity: "unknown",
      },
      provider
    );
  }
});
