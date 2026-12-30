import type { TestContext } from "node:test";

export function recordCliRequests(t: TestContext, respond: (path: string) => Response) {
  const previous = process.env.OMNIROUTE_CLI_TOKEN;
  process.env.OMNIROUTE_CLI_TOKEN = "";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
    else process.env.OMNIROUTE_CLI_TOKEN = previous;
  });
  const requests: { method: string; path: string; body: unknown }[] = [];
  const output: string[] = [];
  t.mock.method(process.stdout, "write", (chunk: string) => {
    output.push(chunk);
    return true;
  });
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    const { pathname, search } = new URL(url);
    requests.push({
      method: init.method ?? "GET",
      path: pathname + search,
      body: init.body ? JSON.parse(String(init.body)) : null,
    });
    return respond(pathname);
  });
  return { requests, output };
}
