import test from "node:test";
import assert from "node:assert/strict";
import {
  collapseProviderPrefix,
  isForeignProviderNodePrefix,
} from "../../src/shared/utils/modelIdPrefix.ts";

// Compatible provider nodes configured on the affected gateway.
const nodePrefixes: Record<string, string> = {
  ver: "node-ver",
  kilofree: "node-kilofree",
  exp: "node-exp",
  vaa: "node-vaa",
};

const ownerModels = new Map([
  ["node-ver", new Set(["alibaba/qwen-3-32b", "qwen-3-32b"])],
  ["node-kilofree", new Set(["deepseek/deepseek-v4.1-flash-1017:tee"])],
  ["node-exp", new Set(["gpt-5.1-codex"])],
  ["node-vaa", new Set(["google/gemini-3.1-flash-lite"])],
]);

test("#24104 another provider node's prefixed catalog row is foreign under ollama-cloud", () => {
  const foreignRows = [
    "ver/alibaba/qwen-3-32b",
    "kilofree/deepseek/deepseek-v4.1-flash-1017:tee",
    "exp/gpt-5.1-codex",
    "vaa/google/gemini-3.1-flash-lite",
  ];
  for (const id of foreignRows) {
    assert.equal(
      isForeignProviderNodePrefix(id, "ollama-cloud", nodePrefixes, ownerModels, "ollamacloud"),
      true,
      id
    );
  }
});

test("#24104 real ollama-cloud ids and legitimate slashed upstream ids survive", () => {
  const kept = [
    "gpt-oss:20b",
    "gpt-120b",
    "deepseek-v4-flash",
    "gemma4:31b",
    "qwen3.5:397b",
    // Legitimate upstream namespaces not owned by another provider node.
    "nvidia/nemotron-3-super",
    "hf.co/unsloth/gpt-oss-20b",
    "openai/gpt-oss-120b",
  ];
  for (const id of kept) {
    assert.equal(
      isForeignProviderNodePrefix(id, "ollama-cloud", nodePrefixes, ownerModels, "ollamacloud"),
      false,
      id
    );
  }
});

test("#24104 a node's own prefixed rows are not foreign, and its own alias still collapses", () => {
  assert.equal(
    isForeignProviderNodePrefix("ver/qwen-3-32b", "node-ver", nodePrefixes, ownerModels, "ver"),
    false
  );
  assert.equal(collapseProviderPrefix("ver/ver/qwen-3-32b", ["ver"]), "qwen-3-32b");
});

test("#24104 inherited object keys are not configured node prefixes", () => {
  for (const id of ["constructor/model", "toString/model", "__proto__/model"]) {
    assert.equal(
      isForeignProviderNodePrefix(id, "ollama-cloud", {}, ownerModels, "ollamacloud"),
      false,
      id
    );
  }
});

test("#24104 a node prefix colliding with an upstream namespace does not hide it", () => {
  const collidingPrefixes = { ...nodePrefixes, ownerModels, "hf.co": "node-hf" };
  assert.equal(
    isForeignProviderNodePrefix(
      "hf.co/unsloth/gpt-oss-20b",
      "ollama-cloud",
      collidingPrefixes,
      ownerModels,
      "ollamacloud"
    ),
    false
  );
});
