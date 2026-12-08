import { on } from "node:events";
import { open } from "node:fs/promises";
import { parseArgs } from "node:util";
import WebSocket from "ws";

const defaultUrl = "ws://127.0.0.1:20128/v1/realtime?model=openai/gpt-realtime";
const rate = 24_000;
const maxAudioBytes = 30 * rate * 2;
const minAudioBytes = (rate * 2) / 10;
const chunkBytes = rate / 2;
const usage = `OMNIROUTE_API_KEY=<key> node scripts/test/realtime-smoke.mjs \\
  --first-audio remember.pcm --second-audio recall.pcm \\
  [--url "${defaultUrl}"] [--expect "violet lighthouse"]

Supply two speech recordings as 24 kHz mono signed PCM16 little-endian (no header).
Ask the model to remember a phrase in the first recording and recall it in the second.
The client verifies decoded audio, recall, cancellation, and truncation without
printing credentials, event payloads, transcripts, or audio.`;

class SmokeError extends Error {}

function normalizeWords(text) {
  return ` ${text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()} `;
}

function socketUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new SmokeError("Supply a valid WebSocket URL.");
  }
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol !== "wss:" && !(url.protocol === "ws:" && loopback)) {
    throw new SmokeError("Use wss:// or an unencrypted loopback WebSocket URL.");
  }
  if (
    url.username ||
    url.password ||
    url.hash ||
    !url.searchParams.get("model") ||
    [...url.searchParams.keys()].length !== 1
  ) {
    throw new SmokeError("Supply a URL with one model query parameter and no credentials.");
  }
  return url;
}

async function readPcm(path, option) {
  const pcm = Buffer.alloc(maxAudioBytes + 1);
  let bytesRead;
  try {
    const file = await open(path, "r");
    try {
      ({ bytesRead } = await file.read(pcm));
    } finally {
      await file.close();
    }
  } catch {
    throw new SmokeError(`Could not read the file supplied to ${option}.`);
  }
  if (
    bytesRead < minAudioBytes ||
    bytesRead > maxAudioBytes ||
    bytesRead % 2 !== 0 ||
    pcm.toString("ascii", 0, 4) === "RIFF"
  ) {
    throw new SmokeError(`${option} must contain 0.1 to 30 seconds of raw PCM16 audio.`);
  }
  return pcm.subarray(0, bytesRead);
}

async function runSmoke(url, apiKey, firstAudio, secondAudio, expected) {
  const socket = new WebSocket(url, {
    headers: { Authorization: `Bearer ${apiKey}` },
    handshakeTimeout: 10_000,
    maxPayload: 2 * 1024 * 1024,
  });
  const messages = on(socket, "message", {
    signal: AbortSignal.timeout(90_000),
    close: ["close"],
  });
  // The iterator observes connection errors while active. Keep an error listener through teardown.
  socket.on("error", () => {});
  let stage = "session creation";

  const send = (event) => socket.send(JSON.stringify(event));

  async function nextEvent() {
    const { value, done } = await messages.next();
    if (done) throw new SmokeError("The WebSocket closed before the expected event.");
    const [frame, isBinary] = value;
    if (isBinary) throw new SmokeError("Expected a JSON event, received a binary frame.");
    const event = JSON.parse(frame.toString());
    if (typeof event?.type !== "string") throw new SmokeError("Expected a typed JSON event.");
    if (event.type === "error") throw new SmokeError("Received a server error event.");
    return event;
  }

  async function waitFor(type, matches = () => true) {
    for (;;) {
      const event = await nextEvent();
      if (event.type === type && matches(event)) return event;
    }
  }

  async function startResponse(response) {
    send(response ? { type: "response.create", response } : { type: "response.create" });
    const created = await waitFor("response.created");
    if (typeof created.response?.id !== "string") {
      throw new SmokeError("The created response has no ID.");
    }
    return created.response.id;
  }

  async function speechTurn(pcm) {
    for (let offset = 0; offset < pcm.length; offset += chunkBytes) {
      send({
        type: "input_audio_buffer.append",
        audio: pcm.subarray(offset, offset + chunkBytes).toString("base64"),
      });
    }
    send({ type: "input_audio_buffer.commit" });
    await waitFor("input_audio_buffer.committed");
    const id = await startResponse();
    let audioBytes = 0;
    let transcript = "";
    for (;;) {
      const event = await nextEvent();
      if (event.response_id === id) {
        if (event.type === "response.output_audio.delta") {
          audioBytes += Buffer.from(event.delta, "base64").length;
        }
        if (event.type === "response.output_audio_transcript.done") {
          transcript = event.transcript;
        }
      }
      if (event.type === "response.done" && event.response?.id === id) {
        if (event.response.status !== "completed" || audioBytes === 0 || audioBytes % 2 !== 0) {
          throw new SmokeError("The response did not complete with PCM16 audio.");
        }
        return { audioBytes, transcript };
      }
    }
  }

  try {
    await waitFor("session.created");
    stage = "session configuration";
    const format = { type: "audio/pcm", rate };
    send({
      type: "session.update",
      session: {
        type: "realtime",
        output_modalities: ["audio"],
        audio: { input: { format, turn_detection: null }, output: { format } },
      },
    });
    await waitFor("session.updated");

    stage = "first speech turn";
    const first = await speechTurn(firstAudio);
    console.log(`First speech turn completed with ${first.audioBytes} audio bytes.`);

    stage = "second speech turn and context recall";
    const second = await speechTurn(secondAudio);
    if (
      typeof second.transcript !== "string" ||
      !normalizeWords(second.transcript).includes(expected)
    ) {
      throw new SmokeError("The second audio transcript did not contain the expected phrase.");
    }
    console.log(`Second speech turn completed with ${second.audioBytes} audio bytes and recall.`);

    stage = "response cancellation";
    const id = await startResponse({
      instructions: "Count aloud slowly from one to thirty, speaking each number separately.",
    });
    let audio;
    for (;;) {
      const event = await nextEvent();
      if (event.type === "response.done" && event.response?.id === id) {
        throw new SmokeError("The response finished before interruption could start.");
      }
      if (event.type === "response.output_audio.delta" && event.response_id === id) {
        audio = event;
        break;
      }
    }
    if (!audio.item_id || !Number.isInteger(audio.content_index)) {
      throw new SmokeError("The audio event has no item ID or content index.");
    }
    send({ type: "response.cancel", response_id: id });
    const cancelled = await waitFor("response.done", (event) => event.response?.id === id);
    if (cancelled.response.status !== "cancelled") {
      throw new SmokeError("The interrupted response did not report cancellation.");
    }

    stage = "conversation truncation";
    // No audio was played, so discard this item's entire audio from the session history.
    send({
      type: "conversation.item.truncate",
      item_id: audio.item_id,
      content_index: audio.content_index,
      audio_end_ms: 0,
    });
    await waitFor(
      "conversation.item.truncated",
      (event) =>
        event.item_id === audio.item_id &&
        event.content_index === audio.content_index &&
        event.audio_end_ms === 0
    );
    console.log("Response cancellation and conversation truncation confirmed.");
  } catch (error) {
    const status = /^Unexpected server response: (\d{3})$/.exec(error.message)?.[1];
    let detail = "The connection failed or returned an invalid event.";
    if (error instanceof SmokeError) detail = error.message;
    if (error.name === "AbortError") detail = "Timed out waiting for a Realtime event.";
    if (status) detail = `The WebSocket upgrade returned HTTP ${status}.`;
    throw new SmokeError(`${stage}: ${detail}`);
  } finally {
    socket.close(1000);
    const closeTimer = setTimeout(() => socket.terminate(), 2000).unref();
    socket.once("close", () => clearTimeout(closeTimer));
    await messages.return();
  }
}

async function main() {
  let values;
  try {
    ({ values } = parseArgs({
      options: {
        help: { type: "boolean", short: "h" },
        url: { type: "string", default: defaultUrl },
        "first-audio": { type: "string" },
        "second-audio": { type: "string" },
        expect: { type: "string", default: "violet lighthouse" },
      },
    }));
  } catch {
    throw new SmokeError("Invalid arguments. Run with --help for usage.");
  }
  if (values.help) {
    console.log(usage);
    return;
  }
  const apiKey = process.env.OMNIROUTE_API_KEY?.trim();
  if (!apiKey) throw new SmokeError("Set OMNIROUTE_API_KEY to an OmniRoute client API key.");
  if (!values["first-audio"] || !values["second-audio"]) {
    throw new SmokeError("Supply both --first-audio and --second-audio.");
  }
  const expected = normalizeWords(values.expect);
  if (!expected.trim()) throw new SmokeError("Supply a nonempty phrase to --expect.");

  const url = socketUrl(values.url);
  const [first, second] = await Promise.all([
    readPcm(values["first-audio"], "--first-audio"),
    readPcm(values["second-audio"], "--second-audio"),
  ]);
  await runSmoke(url, apiKey, first, second, expected);
}

main().catch((error) => {
  const detail = error instanceof SmokeError ? error.message : "Unexpected smoke test failure.";
  console.error(`Realtime smoke test failed. ${detail}`);
  process.exitCode = 1;
});
