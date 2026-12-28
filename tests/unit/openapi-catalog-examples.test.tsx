// @vitest-environment node
import { expect, it, vi } from "vitest";
import { GET } from "@/app/api/openapi/spec/route";

const files = vi.hoisted(() => ({ access: vi.fn(), readFile: vi.fn(), stat: vi.fn() }));
vi.mock("fs/promises", () => files);
vi.mock("@omniroute/open-sse/utils/error", () => ({ sanitizeErrorMessage: () => "parse error" }));

it("preserves falsy examples, resolves schema references and refreshes the catalog on file changes", async () => {
  const operation = (media: unknown) => ({
    requestBody: { content: { "application/json": media } },
  });
  const schema = { $ref: "#/components/schemas/Body" };
  files.stat.mockResolvedValue({ mtimeMs: 1 });
  files.readFile
    .mockResolvedValueOnce(
      JSON.stringify({
        components: {
          schemas: {
            Body: { allOf: [{ example: { model: "demo" } }, { example: { stream: false } }] },
          },
        },
        paths: {
          "/sample": {
            post: operation({ example: false, examples: { a: { value: 1 } }, schema }),
            put: operation({ examples: { a: { value: 0 } }, schema }),
            patch: { ...operation({ schema }), "x-loopback-only": true },
            parameters: [],
          },
        },
      })
    )
    .mockResolvedValueOnce("paths: {}");
  const catalog = await (await GET()).json();
  expect(catalog.endpoints).toEqual([
    expect.objectContaining({ method: "POST", exampleBody: false }),
    expect.objectContaining({ method: "PUT", exampleBody: 0 }),
    expect.objectContaining({
      method: "PATCH",
      loopbackOnly: true,
      exampleBody: { model: "demo", stream: false },
    }),
  ]);
  expect(await (await GET()).json()).toEqual(catalog);
  expect(files.readFile).toHaveBeenCalledTimes(1);
  files.stat.mockResolvedValue({ mtimeMs: 2 });
  expect((await (await GET()).json()).endpoints).toEqual([]);
});

it("does not cache an empty document when the file is rewritten", async () => {
  files.stat.mockResolvedValue({ mtimeMs: 3 });
  files.readFile.mockResolvedValueOnce("").mockResolvedValueOnce("info: { title: Restored }");
  expect((await GET()).status).toBe(500);
  expect(await (await GET()).json()).toMatchObject({
    info: { title: "Restored" },
    servers: [],
    schemas: [],
    endpoints: [],
  });
});
