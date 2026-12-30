import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { chromium } from "playwright";

const execFileAsync = promisify(execFile);
const script = fileURLToPath(
  new URL("../../scripts/test/codex-live-webrtc-smoke.mjs", import.meta.url)
);

function toneWav() {
  const rate = 24_000;
  const bytes = 2 * rate;
  const wav = Buffer.alloc(44 + bytes);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + bytes, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(rate, 24);
  wav.writeUInt32LE(2 * rate, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(bytes, 40);
  for (let i = 0; i < rate; i += 1) {
    wav.writeInt16LE(Math.round(6000 * Math.sin((2 * Math.PI * 440 * i) / rate)), 44 + 2 * i);
  }
  return wav;
}

test(
  "Codex Live smoke CLI exchanges real bidirectional WebRTC audio with a local peer",
  { skip: process.env.OMNIROUTE_TEST_WEBRTC !== "1", timeout: 65_000 },
  async (t) => {
    const { codexLiveAudioSdpSchema } =
      await import("../../open-sse/services/realtime/codexLiveSdp.ts");
    const dir = await mkdtemp(join(tmpdir(), "omni-codex-live-webrtc-"));
    t.after(() => rm(dir, { recursive: true, force: true }));
    const speech = join(dir, "tone.wav");
    await writeFile(speech, toneWav());
    const browser = await chromium.launch({
      args: ["--autoplay-policy=no-user-gesture-required"],
    });
    t.after(() => browser.close());
    const page = await browser.newPage();
    const { promise: fixture, resolve, reject } = Promise.withResolvers();
    // Keep diagnostics for the main assertion even when negotiation fails before the CLI exits.
    void fixture.catch(() => {});
    const server = createServer(async (req, res) => {
      try {
        assert.equal(req.method, "POST");
        assert.equal(req.url, "/v1/realtime/calls?model=cx%2Fgpt-live-1.2-codex");
        assert.equal(req.headers.authorization, "Bearer fixture-key");
        assert.equal(req.headers["content-type"], "application/sdp");
        req.setEncoding("utf8");
        let offer = "";
        for await (const chunk of req) offer += chunk;
        assert.match(offer, /^m=audio /m);
        assert.match(offer, /^a=sendrecv\r?$/m);
        assert.match(offer, /^a=candidate:/m);
        assert.doesNotMatch(offer, /^m=application /m);
        assert.ok(
          codexLiveAudioSdpSchema.safeParse(offer).success,
          "OmniRoute must accept the offer"
        );

        const answer = await page.evaluate(async (sdp) => {
          const peer = new RTCPeerConnection();
          const context = new AudioContext();
          const output = context.createMediaStreamDestination();
          const oscillator = context.createOscillator();
          oscillator.connect(output);
          const analyser = context.createAnalyser();
          const mute = context.createGain();
          mute.gain.value = 0;
          analyser.connect(mute).connect(context.destination);
          await context.resume();
          peer.addEventListener("track", ({ track }) => {
            const stream = new MediaStream([track]);
            const audio = document.createElement("audio");
            audio.srcObject = stream;
            audio.autoplay = true;
            document.body.append(audio);
            context.createMediaStreamSource(stream).connect(analyser);
          });
          globalThis.codexLiveFixture = { analyser, oscillator };
          await peer.setRemoteDescription({ type: "offer", sdp });
          await peer.getTransceivers()[0].sender.replaceTrack(output.stream.getAudioTracks()[0]);
          peer.getTransceivers()[0].direction = "sendrecv";
          await peer.setLocalDescription(await peer.createAnswer());
          const deadline = performance.now() + 10_000;
          while (peer.iceGatheringState !== "complete" && performance.now() < deadline) {
            await new Promise((resume) => setTimeout(resume, 50));
          }
          if (peer.iceGatheringState !== "complete") return null;
          return peer.localDescription.sdp;
        }, offer);
        assert.ok(answer, "local answer must contain gathered candidates");
        assert.ok(
          codexLiveAudioSdpSchema.safeParse(answer).success,
          "OmniRoute must accept the answer"
        );
        res.writeHead(200, { "Content-Type": "application/sdp" }).end(answer);
        resolve(
          page.evaluate(async () => {
            const { analyser, oscillator } = globalThis.codexLiveFixture;
            const samples = new Float32Array(analyser.fftSize);
            const deadline = performance.now() + 20_000;
            while (performance.now() < deadline) {
              analyser.getFloatTimeDomainData(samples);
              if (samples.some((sample) => Math.abs(sample) > 0.05)) {
                oscillator.start();
                return true;
              }
              await new Promise((resume) => setTimeout(resume, 100));
            }
            return false;
          })
        );
      } catch (error) {
        reject(error);
        if (!res.headersSent) res.writeHead(500).end();
      }
    });
    server.listen(0, "127.0.0.1");
    t.after(() => {
      server.closeAllConnections();
      return new Promise((resolveClose, rejectClose) => {
        server.close((error) => (error ? rejectClose(error) : resolveClose()));
      });
    });
    await once(server, "listening");
    const { port } = server.address();
    const result = await execFileAsync(
      process.execPath,
      [
        script,
        "--base-url",
        "http://127.0.0.1:" + port,
        "--speech",
        speech,
        "--model",
        "cx/gpt-live-1.2-codex",
      ],
      {
        env: { ...process.env, OMNIROUTE_API_KEY: "fixture-key" },
        timeout: 60_000,
      }
    );
    assert.equal(await fixture, true, "the local peer must decode the transmitted tone");
    assert.equal(result.stderr, "");
    const stats = JSON.parse(result.stdout);
    for (const key of [
      "packetsSent",
      "bytesSent",
      "packetsReceived",
      "bytesReceived",
      "peakAudioRms",
      "audioDuration",
    ]) {
      assert.ok(stats[key] > 0, key + " must increase");
    }
  }
);
