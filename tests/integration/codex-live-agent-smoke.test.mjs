import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";
import { once } from "node:events";
import { mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { chromium } from "playwright";
import { WebSocketServer } from "ws";
import { transcriptHasCode } from "../../scripts/test/codex-live-agent-smoke.mjs";

const execFileAsync = promisify(execFile);
const script = fileURLToPath(
  new URL("../../scripts/test/codex-live-agent-smoke.mjs", import.meta.url)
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

async function localAnswer(page, offer) {
  return page.evaluate(async (sdp) => {
    const context = new AudioContext();
    const peer = new RTCPeerConnection();
    const output = context.createMediaStreamDestination();
    const oscillator = context.createOscillator();
    oscillator.connect(output);
    const analyser = context.createAnalyser();
    const mute = context.createGain();
    mute.gain.value = 0;
    analyser.connect(mute).connect(context.destination);
    peer.addEventListener("track", ({ track }) => {
      const stream = new MediaStream([track]);
      const audio = document.createElement("audio");
      audio.srcObject = stream;
      audio.autoplay = true;
      audio.muted = true;
      document.body.append(audio);
      context.createMediaStreamSource(stream).connect(analyser);
    });
    await context.resume();
    await peer.setRemoteDescription({ type: "offer", sdp });
    const [transceiver] = peer.getTransceivers();
    await transceiver.sender.replaceTrack(output.stream.getAudioTracks()[0]);
    transceiver.direction = "sendrecv";
    await peer.setLocalDescription(await peer.createAnswer());
    const deadline = performance.now() + 10_000;
    while (peer.iceGatheringState !== "complete" && performance.now() < deadline) {
      await new Promise((resume) => setTimeout(resume, 50));
    }
    if (peer.iceGatheringState !== "complete") return null;
    globalThis.agentSmokeFixture = { context, peer, analyser, oscillator };
    return peer.localDescription.sdp;
  }, offer);
}

async function receivesInput(page, timeoutMs) {
  return page.evaluate(async (timeoutMs) => {
    const { analyser } = globalThis.agentSmokeFixture;
    const samples = new Float32Array(analyser.fftSize);
    const deadline = performance.now() + timeoutMs;
    while (performance.now() < deadline) {
      analyser.getFloatTimeDomainData(samples);
      if (samples.some((sample) => Math.abs(sample) > 0.05)) return true;
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    return false;
  }, timeoutMs);
}

test("offline transcript verification requires the complete random code in order", () => {
  assert.ok(transcriptHasCode("Your code is five, three, zero, eight, one, nine.", "530819"));
  assert.ok(transcriptHasCode("The code is 530-819.", "530819"));
  assert.ok(transcriptHasCode("Five three 08 one nine.", "530819"));
  assert.ok(!transcriptHasCode("Five three. 0819.", "530819"));
  assert.ok(!transcriptHasCode("The code is 5308192.", "530819"));
  assert.ok(!transcriptHasCode("Your code is 530891.", "530819"));
});

test(
  "Codex Live agent smoke uses backend control and measures WebRTC audio after the result",
  { skip: process.env.OMNIROUTE_TEST_WEBRTC !== "1", timeout: 65_000 },
  async (t) => {
    const { codexLiveAudioSdpSchema } =
      await import("../../open-sse/services/realtime/codexLiveSdp.ts");
    const dir = await mkdtemp(join(tmpdir(), "omni-codex-live-agent-"));
    t.after(() => rm(dir, { recursive: true, force: true }));
    const speech = join(dir, "tone.wav");
    const output = join(dir, "reply.wav");
    await writeFile(speech, toneWav());
    const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
    t.after(() => browser.close());
    const page = await browser.newPage();
    const handle = randomBytes(32).toString("base64url");
    const location = "/v1/realtime/calls/" + handle;
    const { promise: fixture, resolve: done, reject: fail } = Promise.withResolvers();
    void fixture.catch(() => {});
    let instructions;

    const server = createServer(async (req, res) => {
      try {
        assert.equal(req.method, "POST");
        assert.equal(req.url, "/v1/realtime/calls?model=codex%2Fgpt-live-1.1-codex");
        assert.equal(req.headers.authorization, "Bearer fixture-key");
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const form = await new Response(Buffer.concat(chunks), {
          headers: { "content-type": req.headers["content-type"] },
        }).formData();
        const session = JSON.parse(form.get("session"));
        assert.equal(session.mode, "agent");
        assert.equal(typeof session.instructions, "string");
        instructions = session.instructions;
        const offer = form.get("sdp");
        assert.match(offer, /^a=sendrecv\r?$/m);
        assert.match(offer, /^a=candidate:/m);
        assert.doesNotMatch(offer, /^m=application /m);
        assert.ok(codexLiveAudioSdpSchema.safeParse(offer).success);
        const answer = await localAnswer(page, offer);
        assert.ok(codexLiveAudioSdpSchema.safeParse(answer).success);
        res.writeHead(200, { "Content-Type": "application/sdp", Location: location }).end(answer);
      } catch (error) {
        fail(error);
        if (!res.headersSent) res.writeHead(500).end();
      }
    });
    const wss = new WebSocketServer({ noServer: true });
    server.on("upgrade", (req, socket, head) => {
      try {
        assert.equal(req.url, location + "/control");
        assert.equal(req.headers.authorization, "Bearer fixture-key");
        assert.equal(req.headers.origin, undefined);
        assert.equal(req.headers["sec-websocket-protocol"], undefined);
        wss.handleUpgrade(req, socket, head, (controller) => wss.emit("connection", controller));
      } catch (error) {
        fail(error);
        socket.destroy();
      }
    });
    wss.on("connection", async (socket) => {
      const requestId = "fixture-delegation";
      const send = (type, fields) => socket.send(JSON.stringify({ type, ...fields }));
      let context;
      let replied = false;
      socket.on("message", async (data) => {
        try {
          const event = JSON.parse(data.toString());
          switch (event.type) {
            case "session.context.append":
              assert.equal(typeof event.text, "string");
              context = event.text;
              break;
            case "delegation.result": {
              assert.equal(event.request_id, requestId);
              assert.ok(context, "the controller must send context");
              assert.ok(!replied, "the controller must submit one result");
              const phrase = /:\s+([a-z]+(?: [a-z]+){5})$/.exec(event.text)?.[1];
              assert.ok(phrase, "the result must contain six test digits");
              assert.ok(!instructions.includes(phrase));
              assert.ok(!context.includes(phrase));
              replied = true;
              send("delegation.ack", { request_id: requestId });
              await page.evaluate(() => {
                const { oscillator, context } = globalThis.agentSmokeFixture;
                oscillator.start();
                oscillator.stop(context.currentTime + 0.75);
              });
              break;
            }
            case "session.close":
              assert.ok(replied);
              socket.close(1000);
              done();
              break;
            default:
              throw new Error("Unexpected client event.");
          }
        } catch (error) {
          fail(error);
          socket.terminate();
        }
      });
      try {
        send("controller.registered");
        await page.waitForFunction(
          () => globalThis.agentSmokeFixture.peer.connectionState === "connected",
          undefined,
          { timeout: 20_000 }
        );
        assert.equal(await receivesInput(page, 400), false, "input must wait for agent.ready");
        send("provider.ready");
        assert.equal(
          await receivesInput(page, 400),
          false,
          "provider.ready must leave input muted"
        );
        send("agent.ready");
        assert.equal(
          await receivesInput(page, 8_000),
          true,
          "the peer must decode the spoken input"
        );
        // Simulate turn detection after the one-second test clip.
        await new Promise((resolve) => setTimeout(resolve, 1_000));
        send("delegation.created", {
          request_id: requestId,
          task: "Look up the verification code",
        });
      } catch (error) {
        fail(error);
        socket.terminate();
      }
    });
    server.listen(0, "127.0.0.1");
    t.after(async () => {
      for (const socket of wss.clients) socket.terminate();
      wss.close();
      server.closeAllConnections();
      await new Promise((resolve) => server.close(resolve));
    });
    await once(server, "listening");
    const base = "http://127.0.0.1:" + server.address().port;
    const cli = execFileAsync(
      process.execPath,
      [script, "--base-url", base, "--speech", speech, "--reply-wav", output],
      { env: { ...process.env, OMNIROUTE_API_KEY: "fixture-key" }, timeout: 60_000 }
    );
    const [result] = await Promise.all([cli, fixture]);
    assert.equal(result.stderr, "");
    const stats = JSON.parse(result.stdout);
    assert.ok(stats.delegationAcknowledged);
    assert.equal(stats.spokenValueVerified, false);
    assert.ok(stats.packetsSent > 0 && stats.packetsReceived > 0);
    assert.ok(stats.peakAudioRms > 0.003);
    const wav = await readFile(output);
    assert.equal(wav.toString("ascii", 0, 4), "RIFF");
    assert.equal(wav.readUInt16LE(22), 1);
    assert.equal(wav.readUInt16LE(34), 16);
    assert.ok(
      wav.subarray(44).some((byte) => byte !== 0),
      "capture must include the reply signal"
    );
    assert.equal((await stat(output)).mode & 0o777, 0o600);
  }
);
