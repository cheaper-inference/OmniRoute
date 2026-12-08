import { open } from "node:fs/promises";
import { parseArgs } from "node:util";
import { chromium } from "playwright";

const defaultBaseUrl = "http://127.0.0.1:20128";
const model = "codex/gpt-live-1.1-codex";
const maxAudioBytes = 4 * 1024 * 1024;
const usage = [
  "OMNIROUTE_API_KEY=<key> node scripts/test/codex-live-webrtc-smoke.mjs \\",
  "  --speech <synthetic-speech.wav> [--base-url " + defaultBaseUrl + "]",
  "",
  "Use an OmniRoute client API key that permits the Codex Live model.",
  "Supply 0.5 to 15 seconds of synthetic speech asking for a short spoken reply.",
  "Install Playwright Chromium with npx playwright install chromium if needed.",
  "The browser sends and receives audio over WebRTC. The script prints media counters.",
].join("\n");

class SmokeError extends Error {}

function callEndpoint(value) {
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

async function readSpeech(path) {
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

async function exchangeSdp(url, key, offer) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + key,
      "Content-Type": "application/sdp",
    },
    body: offer,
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
  return response.text();
}

async function runSmoke(url, apiKey, speech) {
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
    const offer = await page.evaluate(async (encodedSpeech) => {
      const context = new AudioContext();
      const peer = new RTCPeerConnection();
      const destination = context.createMediaStreamDestination();
      peer.addTransceiver(destination.stream.getAudioTracks()[0], {
        direction: "sendrecv",
      });
      const analyser = context.createAnalyser();
      const mute = context.createGain();
      mute.gain.value = 0;
      analyser.connect(mute).connect(context.destination);
      peer.addEventListener("track", ({ track }) => {
        const stream = new MediaStream([track]);
        // Start playout so Chromium supplies decoded samples to the analyser.
        const audio = document.createElement("audio");
        audio.srcObject = stream;
        audio.autoplay = true;
        document.body.append(audio);
        context.createMediaStreamSource(stream).connect(analyser);
      });

      const buffer = await context.decodeAudioData(Uint8Array.fromBase64(encodedSpeech).buffer);
      if (buffer.duration < 0.5 || buffer.duration > 15) return null;
      const speechSource = context.createBufferSource();
      speechSource.buffer = buffer;
      speechSource.connect(destination);
      globalThis.codexLiveSmoke = { context, peer, speechSource, analyser };
      await peer.setLocalDescription(await peer.createOffer());

      const deadline = performance.now() + 10_000;
      while (peer.iceGatheringState !== "complete" && performance.now() < deadline) {
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      if (peer.iceGatheringState !== "complete") return null;
      return peer.localDescription.sdp;
    }, speech);
    if (!offer || !/^a=candidate:/m.test(offer)) {
      throw new SmokeError("Expected 0.5 to 15 seconds of speech and a complete ICE offer.");
    }

    stage = "exchanging SDP with OmniRoute";
    const answer = await exchangeSdp(url, apiKey, offer);
    stage = "connecting WebRTC and exchanging audio";
    const result = await page.evaluate(async (remoteSdp) => {
      const { context, peer, speechSource, analyser } = globalThis.codexLiveSmoke;
      const wait = () => new Promise((resolve) => setTimeout(resolve, 100));
      await peer.setRemoteDescription({ type: "answer", sdp: remoteSdp });
      const connectDeadline = performance.now() + 20_000;
      while (peer.connectionState === "new" || peer.connectionState === "connecting") {
        if (performance.now() >= connectDeadline) break;
        await wait();
      }
      if (peer.connectionState !== "connected") return { state: peer.connectionState };
      await context.resume();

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
      speechSource.onended = () => (speechEnded = true);
      speechSource.start();
      const audioDeadline = performance.now() + speechSource.buffer.duration * 1000 + 25_000;
      while (peer.connectionState === "connected" && performance.now() < audioDeadline) {
        await wait();
        if (!speechEnded) continue;
        const after = await audioStats();
        const packetsSent = after.packetsSent - before.packetsSent;
        const bytesSent = after.bytesSent - before.bytesSent;
        const packetsReceived = after.packetsReceived - before.packetsReceived;
        const bytesReceived = after.bytesReceived - before.bytesReceived;
        const audioDuration = after.audioDuration - before.audioDuration;
        analyser.getFloatTimeDomainData(samples);
        const sumOfSquares = samples.reduce((sum, sample) => sum + sample ** 2, 0);
        peakAudioRms = Math.max(peakAudioRms, Math.sqrt(sumOfSquares / samples.length));
        // Verify a decoded signal in addition to the packet counts.
        if (
          packetsSent > 0 &&
          bytesSent > 0 &&
          packetsReceived > 0 &&
          bytesReceived > 0 &&
          peakAudioRms > 0.003 &&
          audioDuration > 0
        ) {
          return {
            packetsSent,
            bytesSent,
            packetsReceived,
            bytesReceived,
            peakAudioRms,
            audioDuration,
          };
        }
      }
      return { state: peer.connectionState, speechEnded, peakAudioRms, ...(await audioStats()) };
    }, answer);
    if ("state" in result) {
      throw new SmokeError(
        "Both RTP directions and decoded audio could not be confirmed. " + JSON.stringify(result)
      );
    }
    console.log(JSON.stringify(result));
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
  const url = callEndpoint(values["base-url"]);
  const speech = await readSpeech(values.speech);
  await runSmoke(url, key, speech);
}

main().catch((error) => {
  const detail = error instanceof SmokeError ? error.message : "The test could not finish.";
  console.error("Codex Live WebRTC smoke test failed. " + detail);
  process.exitCode = 1;
});
