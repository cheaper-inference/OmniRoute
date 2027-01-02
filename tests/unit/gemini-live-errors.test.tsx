// @vitest-environment node
import { expect, it, vi } from "vitest";
import { geminiLiveTranscribe } from "../../open-sse/executors/geminiLiveTranscribe.ts";

const socket = vi.hoisted(() => ({ connect: vi.fn(), send: vi.fn(), close: vi.fn() }));
vi.mock("ws", async () => {
  const { EventEmitter } = await import("node:events");
  return {
    default: class extends EventEmitter {
      static OPEN = 1;
      readyState = 1;
      send = socket.send;
      close = socket.close;
      constructor() {
        super();
        socket.connect();
        queueMicrotask(() => this.emit("message", Buffer.from('{"setupComplete":{}}')));
      }
    },
  };
});

function transcribe() {
  const wav = Buffer.alloc(46);
  wav.write("RIFF");
  wav.writeUInt32LE(38, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(16000, 24);
  wav.writeUInt32LE(32000, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(2, 40);
  return geminiLiveTranscribe(
    { apiKey: "fixture" },
    { model: "gemini-3.5-transcribe-live", audioBuffer: wav }
  );
}

it("reports non-Error socket construction failures as Gemini Live errors", async () => {
  socket.connect.mockImplementationOnce(() => {
    throw "offline";
  });
  await expect(transcribe()).rejects.toMatchObject({
    name: "GeminiLiveError",
    status: 500,
    message: "Failed to initialize WebSocket: offline",
  });
});

it("wraps a non-Error audio send failure and closes the socket", async () => {
  socket.send.mockImplementationOnce(() => {
    throw "cannot send";
  });
  await expect(transcribe()).rejects.toThrow("cannot send");
  expect(socket.close).toHaveBeenCalledWith(1000);
});

it("preserves an existing Error from the audio sender", async () => {
  const failure = new Error("send failed");
  socket.send.mockImplementationOnce(() => {
    throw failure;
  });
  await expect(transcribe()).rejects.toBe(failure);
});
