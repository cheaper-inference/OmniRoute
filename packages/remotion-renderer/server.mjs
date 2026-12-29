// Local Remotion render server for OmniRoute's remotion/* video models.
//
//   GET  /health  -> { ok: true, compositions: [...] }
//   POST /render  -> { b64_json, format: "mp4" }
//     body: { composition, width, height, fps, durationInFrames, inputProps }
//
// Binds to 127.0.0.1 by default. Set REMOTION_HOST=0.0.0.0 only on a trusted
// network (for example a Docker network shared with OmniRoute): there is no auth.
import { createServer } from "node:http";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { COMPOSITIONS, MAX_BODY_BYTES, cleanProps, validateRenderRequest } from "./validation.mjs";

const HOST = process.env.REMOTION_HOST || "127.0.0.1";
const PORT = Number(process.env.REMOTION_PORT || 3123);
const here = path.dirname(fileURLToPath(import.meta.url));

let bundlePromise = null;
/** Bundles the compositions once, on first use, and reuses the bundle. */
function getBundle() {
  if (!bundlePromise) {
    bundlePromise = bundle({ entryPoint: path.join(here, "src", "index.ts") }).catch((err) => {
      bundlePromise = null;
      throw err;
    });
  }
  return bundlePromise;
}

// Renders run one at a time: each one drives a headless Chrome and ffmpeg.
let queue = Promise.resolve();
function enqueue(task) {
  const run = queue.then(task, task);
  queue = run.catch(() => {});
  return run;
}

async function render(req) {
  const serveUrl = await getBundle();
  const inputProps = cleanProps(req.inputProps);
  const base = await selectComposition({ serveUrl, id: req.composition, inputProps });
  const composition = {
    ...base,
    width: req.width,
    height: req.height,
    fps: req.fps,
    durationInFrames: req.durationInFrames,
  };
  const dir = await mkdtemp(path.join(tmpdir(), "omniroute-remotion-"));
  const outputLocation = path.join(dir, "out.mp4");
  try {
    await renderMedia({ composition, serveUrl, codec: "h264", outputLocation, inputProps });
    return (await readFile(outputLocation)).toString("base64");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

function send(res, status, payload, headers = {}) {
  res.writeHead(status, { "Content-Type": "application/json", ...headers });
  res.end(JSON.stringify(payload));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    let tooLarge = false;
    const chunks = [];
    req.on("data", (chunk) => {
      if (tooLarge) return; // keep draining, stop buffering
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        // Do not destroy the socket here: the caller must still receive the 413.
        tooLarge = true;
        chunks.length = 0;
        reject(Object.assign(new Error("request body too large"), { status: 413 }));
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "null"));
      } catch {
        reject(Object.assign(new Error("body is not valid JSON"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    send(res, 200, { ok: true, compositions: [...COMPOSITIONS] });
    return;
  }
  if (req.method !== "POST" || req.url !== "/render") {
    send(res, 404, { error: "not found" });
    return;
  }
  let body;
  try {
    body = await readJson(req);
  } catch (err) {
    if (err.status === 413) {
      // Answer first, then drop the connection instead of reading the rest.
      res.on("finish", () => req.destroy());
      send(res, 413, { error: err.message }, { Connection: "close" });
      return;
    }
    send(res, err.status || 400, { error: err.message });
    return;
  }
  const invalid = validateRenderRequest(body);
  if (invalid) {
    send(res, 400, { error: invalid });
    return;
  }
  try {
    const b64 = await enqueue(() => render(body));
    send(res, 200, { b64_json: b64, format: "mp4" });
  } catch (err) {
    // Full detail stays in this process's log; the caller gets a short message.
    console.error("[remotion-renderer] render failed:", err);
    send(res, 500, { error: "render failed" });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`[remotion-renderer] listening on http://${HOST}:${PORT}`);
});
