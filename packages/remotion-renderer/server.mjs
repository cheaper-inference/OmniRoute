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

const HOST = process.env.REMOTION_HOST || "127.0.0.1";
const PORT = Number(process.env.REMOTION_PORT || 3123);
const MAX_BODY_BYTES = 64 * 1024;
const COMPOSITIONS = new Set(["title-card", "kinetic-text", "lower-third"]);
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

function intIn(value, min, max) {
  return Number.isInteger(value) && value >= min && value <= max;
}

function cleanProps(raw) {
  const props = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return props;
  for (const [key, value] of Object.entries(raw).slice(0, 32)) {
    if (typeof value === "string") props[key] = value.slice(0, 2000);
    else if (typeof value === "number" && Number.isFinite(value)) props[key] = value;
    else if (typeof value === "boolean") props[key] = value;
  }
  return props;
}

/** Returns an error string, or null when the render request is valid. */
function validate(req) {
  if (!req || typeof req !== "object") return "body must be a JSON object";
  if (!COMPOSITIONS.has(req.composition)) return `unknown composition: ${String(req.composition)}`;
  if (!intIn(req.width, 64, 3840) || req.width % 2) return "width must be an even integer 64-3840";
  if (!intIn(req.height, 64, 3840) || req.height % 2)
    return "height must be an even integer 64-3840";
  if (!intIn(req.fps, 1, 60)) return "fps must be an integer 1-60";
  if (!intIn(req.durationInFrames, 1, 3600)) return "durationInFrames must be an integer 1-3600";
  return null;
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

function send(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(payload));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("request body too large"), { status: 413 }));
        req.destroy();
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
    send(res, err.status || 400, { error: err.message });
    return;
  }
  const invalid = validate(body);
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
