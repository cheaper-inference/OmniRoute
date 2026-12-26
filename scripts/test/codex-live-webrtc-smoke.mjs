import { realpathSync } from "node:fs";
import { open } from "node:fs/promises";
import { parseArgs } from "node:util";
import { chromium } from "playwright";

export const defaultBaseUrl = "http://127.0.0.1:20128";
const defaultModel = "codex/gpt-live-1.1-codex";
const maxAudioBytes = 4 * 1024 * 1024;
const usage = [
  "OMNIROUTE_API_KEY=<key> node scripts/test/codex-live-webrtc-smoke.mjs \\",
  "  --speech <synthetic-speech.wav> [--base-url " + defaultBaseUrl + "]",
  "",
  "Optional --model <codex/gpt-live-1.2-codex> (default codex/gpt-live-1.1-codex).",
  "Use an OmniRoute client API key that permits the Codex Live model.",
  "Supply 0.5 to 15 seconds of synthetic speech asking for a short spoken reply.",
  "Install Playwright Chromium with npx playwright install chromium if needed.",
  "The browser sends and receives audio over WebRTC. The script prints media counters.",
].join("\n");

export class SmokeError extends Error {}

export function callEndpoint(value, model = defaultModel) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new SmokeError("Supply a valid OmniRoute base URL.");
  }
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && loopback)) {
    throw new SmokeError("Use HTTPS or HTTP on loopback.");
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new SmokeError("Supply a base URL without credentials, query parameters, or a fragment.");
  }
  url.pathname = url.pathname.replace(/\/$/, "") + "/v1/realtime/calls";
  url.searchParams.set("model", model);
  return url;
}

export async function readSpeech(path) {
  try {
    const file = await open(path, "r");
    try {
      const stat = await file.stat();
      if (!stat.isFile() || stat.size > maxAudioBytes) throw new Error();
      const audio = Buffer.alloc(stat.size);
      const { bytesRead } = await file.read(audio);
      if (!bytesRead) throw new Error();
      return audio.subarray(0, bytesRead).toString("base64");
    } finally {
      await file.close();
    }
  } catch {
    throw new SmokeError("Supply a readable synthetic speech file of up to 4 MiB.");
  }
}

async function exchangeSdp(url, key, offer, encodeOffer) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + key,
      ...(!encodeOffer && { "Content-Type": "application/sdp" }),
    },
    body: encodeOffer ? encodeOffer(offer) : offer,
    redirect: "error",
    signal: AbortSignal.timeout(30_000),
  });
  if (response.status !== 200) {
    await response.body?.cancel();
    throw new SmokeError("The calls endpoint returned HTTP " + response.status + ".");
  }
  if (response.headers.get("content-type")?.split(";")[0].trim() !== "application/sdp") {
    await response.body?.cancel();
    throw new SmokeError("Expected an application/sdp answer from the calls endpoint.");
  }
  return { sdp: await response.text(), headers: response.headers };
}

export async function runSmoke(
  url,
  apiKey,
  speech,
  { encodeOffer, onSignaled, beforeSpeech, delegation, afterReply, captureAudio = false } = {}
) {
  let stage = "launching Chromium";
  const browserEnv = { ...process.env };
  delete browserEnv.OMNIROUTE_API_KEY;
  let browser;
  let page;
  try {
    browser = await chromium.launch({
      args: ["--autoplay-policy=no-user-gesture-required"],
      env: browserEnv,
      timeout: 15_000,
    });
    page = await browser.newPage();
    stage = "decoding synthetic speech and gathering ICE candidates";
    const offer = await page.evaluate(
      async ({ encodedSpeech, captureAudio }) => {
        const context = new AudioContext();
        const peer = new RTCPeerConnection();
        const destination = context.createMediaStreamDestination();
        const inputTrack = destination.stream.getAudioTracks()[0];
        inputTrack.enabled = false;
        peer.addTransceiver(inputTrack, {
          direction: "sendrecv",
        });
        const analyser = context.createAnalyser();
        const mute = context.createGain();
        mute.gain.value = 0;
        mute.connect(context.destination);
        const capture = { started: false, chunks: [] };
        if (captureAudio) {
          const recorder = context.createScriptProcessor(4096, 1, 1);
          recorder.onaudioprocess = ({ inputBuffer }) => {
            if (!capture.started) return;
            const samples = inputBuffer.getChannelData(0);
            capture.chunks.push(
              Int16Array.from(samples, (sample) =>
                Math.round(Math.max(-1, Math.min(1, sample)) * 32767)
              )
            );
          };
          analyser.connect(recorder).connect(mute);
        } else {
          analyser.connect(mute);
        }
        peer.addEventListener("track", ({ track }) => {
          const stream = new MediaStream([track]);
          // Start playout so Chromium supplies decoded samples to the analyser.
          const audio = document.createElement("audio");
          audio.srcObject = stream;
          audio.autoplay = true;
          audio.muted = true;
          document.body.append(audio);
          context.createMediaStreamSource(stream).connect(analyser);
        });

        const buffer = await context.decodeAudioData(Uint8Array.fromBase64(encodedSpeech).buffer);
        if (buffer.duration < 0.5 || buffer.duration > 15) return null;
        const speechSource = context.createBufferSource();
        speechSource.buffer = buffer;
        speechSource.connect(destination);
        globalThis.codexLiveSmoke = {
          context,
          peer,
          speechSource,
          analyser,
          inputTrack,
          capture,
        };
        await peer.setLocalDescription(await peer.createOffer());

        const deadline = performance.now() + 10_000;
        while (peer.iceGatheringState !== "complete" && performance.now() < deadline) {
          await new Promise((resolve) => setTimeout(resolve, 50));
        }
        if (peer.iceGatheringState !== "complete") return null;
        return peer.localDescription.sdp;
      },
      { encodedSpeech: speech, captureAudio }
    );
    if (!offer || !/^a=candidate:/m.test(offer)) {
      throw new SmokeError("Expected 0.5 to 15 seconds of speech and a complete ICE offer.");
    }

    stage = "exchanging SDP with OmniRoute";
    const answer = await exchangeSdp(url, apiKey, offer, encodeOffer);
    onSignaled?.(answer.headers);
    stage = "connecting WebRTC";
    const state = await page.evaluate(async (remoteSdp) => {
      const { context, peer } = globalThis.codexLiveSmoke;
      await peer.setRemoteDescription({ type: "answer", sdp: remoteSdp });
      const connectDeadline = performance.now() + 20_000;
      while (peer.connectionState === "new" || peer.connectionState === "connecting") {
        if (performance.now() >= connectDeadline) break;
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      await context.resume();
      return peer.connectionState;
    }, answer.sdp);
    if (state !== "connected")
      throw new SmokeError("Unexpected peer connection state " + state + ".");

    stage = "waiting for permission to send speech";
    await beforeSpeech?.();
    const controlProof = delegation?.(() =>
      page.evaluate(() => {
        globalThis.codexLiveSmoke.capture.started = true;
      })
    );
    stage = "exchanging audio and awaiting the reply";
    const mediaProof = page.evaluate(
      async ({ awaitDelegation, captureAudio }) => {
        const { context, peer, speechSource, analyser, inputTrack, capture } =
          globalThis.codexLiveSmoke;
        const wait = () => new Promise((resolve) => setTimeout(resolve, 50));
        if (!awaitDelegation) capture.started = true;

        async function audioStats() {
          const stats = [...(await peer.getStats()).values()].filter(
            (report) => report.kind === "audio"
          );
          const sent = stats.find((report) => report.type === "outbound-rtp");
          const received = stats.find((report) => report.type === "inbound-rtp");
          return {
            packetsSent: sent?.packetsSent ?? 0,
            bytesSent: sent?.bytesSent ?? 0,
            packetsReceived: received?.packetsReceived ?? 0,
            bytesReceived: received?.bytesReceived ?? 0,
            audioDuration: received?.totalSamplesDuration ?? 0,
          };
        }

        const before = await audioStats();
        const samples = new Float32Array(analyser.fftSize);
        let speechEnded = false;
        let peakAudioRms = 0;
        let lastSound = 0;
        speechSource.onended = () => {
          speechEnded = true;
          inputTrack.enabled = false;
        };
        inputTrack.enabled = true;
        speechSource.start();
        const audioDeadline = performance.now() + speechSource.buffer.duration * 1000 + 25_000;
        while (peer.connectionState === "connected" && performance.now() < audioDeadline) {
          await wait();
          if (!speechEnded || !capture.started) continue;
          const after = await audioStats();
          const packetsSent = after.packetsSent - before.packetsSent;
          const bytesSent = after.bytesSent - before.bytesSent;
          const packetsReceived = after.packetsReceived - before.packetsReceived;
          const bytesReceived = after.bytesReceived - before.bytesReceived;
          const audioDuration = after.audioDuration - before.audioDuration;
          analyser.getFloatTimeDomainData(samples);
          const sumOfSquares = samples.reduce((sum, sample) => sum + sample ** 2, 0);
          const rms = Math.sqrt(sumOfSquares / samples.length);
          peakAudioRms = Math.max(peakAudioRms, rms);
          if (rms > 0.003) lastSound = performance.now();
          // Verify a decoded signal in addition to the packet counts.
          if (
            packetsSent > 0 &&
            bytesSent > 0 &&
            packetsReceived > 0 &&
            bytesReceived > 0 &&
            peakAudioRms > 0.003 &&
            audioDuration > 0 &&
            (!captureAudio || performance.now() - lastSound >= 2_000)
          ) {
            const stats = {
              packetsSent,
              bytesSent,
              packetsReceived,
              bytesReceived,
              peakAudioRms,
              audioDuration,
            };
            if (!captureAudio) return { stats };
            const pcm = new Int16Array(
              capture.chunks.reduce((count, chunk) => count + chunk.length, 0)
            );
            let offset = 0;
            for (const chunk of capture.chunks) {
              pcm.set(chunk, offset);
              offset += chunk.length;
            }
            return {
              stats,
              capture: {
                pcm: new Uint8Array(pcm.buffer).toBase64(),
                sampleRate: context.sampleRate,
              },
            };
          }
        }
        return { state: peer.connectionState, speechEnded, peakAudioRms, ...(await audioStats()) };
      },
      { awaitDelegation: Boolean(delegation), captureAudio }
    );
    const [result] = await Promise.all([mediaProof, controlProof]);
    if ("state" in result) {
      throw new SmokeError(
        "Both RTP directions and decoded audio could not be confirmed. " + JSON.stringify(result)
      );
    }
    await afterReply?.();
    return result;
  } catch (error) {
    const detail = error instanceof SmokeError ? error.message : "The operation failed.";
    throw new SmokeError(stage + " — " + detail);
  } finally {
    await page?.evaluate(() => globalThis.codexLiveSmoke?.peer.close()).catch(() => {});
    await browser?.close();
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
  if (!key || !values.speech) {
    throw new SmokeError("Set OMNIROUTE_API_KEY and supply --speech. Run with --help for usage.");
  }
  const url = callEndpoint(values["base-url"], values.model);
  const speech = await readSpeech(values.speech);
  const { stats } = await runSmoke(url, key, speech);
  console.log(JSON.stringify(stats));
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  main().catch((error) => {
    const detail = error instanceof SmokeError ? error.message : "The test could not finish.";
    console.error("Codex Live WebRTC smoke test failed. " + detail);
    process.exitCode = 1;
  });
}
