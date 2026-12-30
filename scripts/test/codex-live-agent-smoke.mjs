import { execFile } from "node:child_process";
import { randomInt } from "node:crypto";
import { realpathSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { parseArgs, promisify } from "node:util";
import WebSocket from "ws";
import {
  callEndpoint,
  defaultBaseUrl,
  readSpeech,
  runSmoke,
  SmokeError,
} from "./codex-live-webrtc-smoke.mjs";

const execFileAsync = promisify(execFile);
const digits = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const instructions =
  "You are a voice agent for a verification test. When the caller asks for a verification code, " +
  'delegate to the controller with the task "Look up the verification code". ' +
  "Wait for the result, then read the six digits individually in English. " +
  "Use the code returned by the tool. Keep the spoken reply brief.";
const context = "The caller will ask you to look up a verification code using the controller.";
const usage = [
  "OMNIROUTE_API_KEY=<key> node scripts/test/codex-live-agent-smoke.mjs \\",
  "  --speech <synthetic-speech.wav> [--base-url " + defaultBaseUrl + "]",
  "  [--reply-wav <new-output.wav> [--transcribe-with <local-executable>]]",
  "",
  "Optional --model <codex/gpt-live-1.2-codex> (default codex/gpt-live-1.1-codex).",
  "Use an OmniRoute client API key that permits the Codex Live model and agent control.",
  'Supply synthetic English speech such as "Ask my agent for the verification code".',
  "Chromium exchanges audio. The Node backend handles a single read-only delegation.",
  "With --reply-wav, the script saves the synthetic inbound reply as mono PCM.",
  "For speech verification, use a local offline transcriber that accepts the WAV path",
  "as its only argument and writes the English transcript to stdout.",
].join("\n");

function agentOffer(sdp) {
  const body = new FormData();
  body.set("sdp", sdp);
  body.set("session", JSON.stringify({ mode: "agent", instructions }));
  return body;
}

function controlEndpoint(callUrl, location) {
  const prefix = callUrl.pathname + "/";
  const match = location?.slice(prefix.length).match(/^[-_A-Za-z0-9]{43}$/);
  if (!location?.startsWith(prefix) || !match) {
    throw new SmokeError("Expected a call control Location on the OmniRoute origin.");
  }
  const url = new URL(location + "/control", callUrl);
  url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
  return url;
}

function startController(url, key, code) {
  const ready = Promise.withResolvers();
  const acknowledged = Promise.withResolvers();
  // The socket may fail before the corresponding wait begins.
  void ready.promise.catch(() => {});
  void acknowledged.promise.catch(() => {});
  const socket = new WebSocket(url, {
    headers: { Authorization: "Bearer " + key },
    handshakeTimeout: 15_000,
    maxPayload: 16_384,
    perMessageDeflate: false,
  });
  let registered = false;
  let providerReady = false;
  let agentReady = false;
  let armReplyMeasurement;
  let requestId;
  let resultSent = false;
  let failure;

  function fail(message) {
    failure ??= new SmokeError(message);
    ready.reject(failure);
    acknowledged.reject(failure);
  }

  function send(event) {
    if (socket.readyState !== WebSocket.OPEN) throw new SmokeError("The controller is closed.");
    socket.send(JSON.stringify(event));
  }

  socket.on("error", () => fail("Could not open or use the call controller."));
  socket.on("close", () => fail("The controller closed before the test finished."));
  socket.on("unexpected-response", (_request, response) => {
    response.resume();
    fail("The call controller rejected the WebSocket with HTTP " + response.statusCode + ".");
    socket.terminate();
  });
  socket.on("message", async (data, binary) => {
    try {
      if (failure) return;
      if (binary) throw new SmokeError("Expected a JSON control event.");
      const event = JSON.parse(data.toString());
      switch (event.type) {
        case "controller.registered":
          registered = true;
          break;
        case "provider.ready":
          providerReady = true;
          break;
        case "agent.ready":
          if (!registered || !providerReady) throw new SmokeError("Incomplete controller setup.");
          agentReady = true;
          send({ type: "session.context.append", text: context });
          ready.resolve();
          break;
        case "delegation.created":
          if (
            !agentReady ||
            !armReplyMeasurement ||
            requestId ||
            typeof event.request_id !== "string" ||
            !event.request_id ||
            typeof event.task !== "string" ||
            !/verification code/i.test(event.task)
          ) {
            throw new SmokeError("Expected one verification-code delegation after input began.");
          }
          requestId = event.request_id;
          await armReplyMeasurement();
          send({
            type: "delegation.result",
            request_id: requestId,
            text: "Verification code: " + [...code].map((digit) => digits[Number(digit)]).join(" "),
          });
          resultSent = true;
          break;
        case "delegation.ack":
          if (!resultSent || event.request_id !== requestId) {
            throw new SmokeError("No matching delegation result was submitted.");
          }
          acknowledged.resolve();
          break;
        case "provider.unavailable":
          throw new SmokeError("The provider sideband became unavailable.");
        case "error": {
          const errorCode =
            typeof event.code === "string" && /^[a-z_]{1,50}$/.test(event.code)
              ? " (" + event.code + ")"
              : "";
          throw new SmokeError("OmniRoute rejected a controller event" + errorCode + ".");
        }
        default:
          throw new SmokeError("Received an unexpected controller event.");
      }
    } catch (error) {
      fail(error instanceof SmokeError ? error.message : "The controller event could not be read.");
    }
  });

  const timer = setTimeout(
    () => fail("Timed out waiting for the controller or delegation."),
    50_000
  );
  return {
    ready: ready.promise,
    delegation(arm) {
      armReplyMeasurement = arm;
      return acknowledged.promise;
    },
    assertActive() {
      if (failure) throw failure;
    },
    async close() {
      clearTimeout(timer);
      if (socket.readyState !== WebSocket.OPEN) {
        socket.terminate();
        return;
      }
      // Give the server time to process session.close before disconnecting.
      await new Promise((resolve) => {
        const deadline = setTimeout(() => {
          socket.terminate();
          resolve();
        }, 2_000);
        socket.once("close", () => {
          clearTimeout(deadline);
          resolve();
        });
        send({ type: "session.close" });
      });
    },
  };
}

function replyWav({ pcm, sampleRate }) {
  const samples = Buffer.from(pcm, "base64");
  if (!samples.length) throw new SmokeError("Chromium returned no reply PCM.");
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + samples.length, 4);
  header.write("WAVEfmt ", 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(2 * sampleRate, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(samples.length, 40);
  return Buffer.concat([header, samples]);
}

export function transcriptHasCode(transcript, code) {
  let candidate = "";
  for (const token of (transcript.toLowerCase().match(/[a-z]+|[0-9]+|[.!?]+/g) ?? []).concat(".")) {
    const word = digits.indexOf(token);
    if (word !== -1) {
      candidate += String(word);
    } else if (/^[0-9]+$/.test(token)) {
      candidate += token;
    } else {
      if (candidate === code) return true;
      candidate = "";
    }
  }
  return false;
}

async function transcribe(executable, path) {
  try {
    const env = { ...process.env };
    delete env.OMNIROUTE_API_KEY;
    const { stdout } = await execFileAsync(resolve(executable), [resolve(path)], {
      env,
      timeout: 60_000,
      maxBuffer: 64 * 1024,
    });
    return stdout;
  } catch {
    throw new SmokeError("The local transcriber failed.");
  }
}

async function main() {
  let values;
  try {
    ({ values } = parseArgs({
      options: {
        help: { type: "boolean", short: "h" },
        "base-url": { type: "string", default: defaultBaseUrl },
        model: { type: "string" },
        speech: { type: "string" },
        "reply-wav": { type: "string" },
        "transcribe-with": { type: "string" },
      },
    }));
  } catch {
    throw new SmokeError("Invalid arguments. Run with --help for usage.");
  }
  if (values.help) {
    console.log(usage);
    return;
  }
  const key = process.env.OMNIROUTE_API_KEY?.trim();
  const replyPath = values["reply-wav"];
  const transcriber = values["transcribe-with"];
  if (!key || !values.speech || (transcriber && !replyPath)) {
    throw new SmokeError(
      "Set OMNIROUTE_API_KEY and supply --speech. Transcription requires --reply-wav."
    );
  }

  const url = callEndpoint(values["base-url"], values.model);
  const speech = await readSpeech(values.speech);
  const code = String(randomInt(100_000, 1_000_000));
  let controller;
  let media;
  try {
    media = await runSmoke(url, key, speech, {
      encodeOffer: agentOffer,
      onSignaled(headers) {
        controller = startController(controlEndpoint(url, headers.get("location")), key, code);
      },
      beforeSpeech: () => controller.ready,
      delegation: (arm) => controller.delegation(arm),
      async afterReply() {
        controller.assertActive();
        await controller.close();
      },
      captureAudio: Boolean(replyPath),
    });
  } finally {
    await controller?.close();
  }

  if (replyPath) {
    try {
      await writeFile(replyPath, replyWav(media.capture), { flag: "wx", mode: 0o600 });
    } catch (error) {
      if (error instanceof SmokeError) throw error;
      throw new SmokeError("Choose a new, writable --reply-wav path.");
    }
  }
  if (transcriber && !transcriptHasCode(await transcribe(transcriber, replyPath), code)) {
    throw new SmokeError("The spoken reply did not contain the code returned by the controller.");
  }
  console.log(
    JSON.stringify({
      ...media.stats,
      delegationAcknowledged: true,
      spokenValueVerified: Boolean(transcriber),
    })
  );
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  main().catch((error) => {
    const detail = error instanceof SmokeError ? error.message : "The test could not finish.";
    console.error("Codex Live agent smoke test failed. " + detail);
    process.exitCode = 1;
  });
}
