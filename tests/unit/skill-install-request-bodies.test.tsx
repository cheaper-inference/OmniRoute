// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";

import { POST } from "@/app/api/skills/install/route";
import { skillRegistry } from "@/lib/skills/registry";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/skills/registry", () => ({
  GLOBAL_SKILL_OWNER_ID: "fixture-owner",
  skillRegistry: { register: vi.fn(async () => ({ id: "fixture-id" })) },
}));

beforeEach(() => {
  vi.clearAllMocks();
});

const manifest = {
  name: "example",
  description: "Test manifest",
  schema: {},
  handlerCode: "fixture",
};

function submit(body: unknown) {
  return POST(
    new Request("http://localhost/api/skills/install", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

it.each([null, { ...manifest, version: "latest" }, { ...manifest, schema: { input: [] } }])(
  "rejects invalid manifest %j before registration",
  async (body) => {
    const response = await submit(body);
    expect(response.status).toBe(400);
    expect(skillRegistry.register).not.toHaveBeenCalled();
  }
);

it("forwards the schema defaults for a minimal manifest", async () => {
  const response = await submit(manifest);
  expect(response.status).toBe(200);
  expect(skillRegistry.register).toHaveBeenCalledExactlyOnceWith({
    name: manifest.name,
    description: manifest.description,
    version: "1.0.0",
    schema: { input: {}, output: {} },
    handler: manifest.handlerCode,
    apiKeyId: "fixture-owner",
    enabled: true,
  });
});
