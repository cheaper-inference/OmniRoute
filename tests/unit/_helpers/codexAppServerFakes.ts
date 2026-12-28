/**
 * Shared fakes for the codex app-server suites.
 *
 * Extracted from codex-app-server.test.ts when the dynamicTools regression tests
 * (t_a49bee33) pushed it past the 1440-line test cap: the fakes are the same seam,
 * so they live here rather than being copied into the sibling file.
 */
import type { CodexWreqWebSocket } from "../../../open-sse/executors/codex/appServerClient.ts";
import type { ExecuteInput } from "../../../open-sse/executors/base.ts";

// ── A scriptable fake wreq WebSocket ────────────────────────────────────────
// Records every frame the client sends, and lets the test drive server frames in.
export interface FakeSocketController {
  socket: CodexWreqWebSocket;
  sent: Array<Record<string, unknown>>;
  emit: (frame: Record<string, unknown>) => void;
  emitError: (message: string) => void;
  emitClose: () => void;
  closed: boolean;
}

export function makeFakeSocket(): FakeSocketController {
  const sent: Array<Record<string, unknown>> = [];
  const ctrl: FakeSocketController = {
    sent,
    closed: false,
    socket: null as unknown as CodexWreqWebSocket,
    emit: () => {},
    emitError: () => {},
    emitClose: () => {},
  };
  const socket: CodexWreqWebSocket = {
    send: (data: string) => {
      sent.push(JSON.parse(data));
    },
    close: () => {
      ctrl.closed = true;
    },
    onmessage: null,
    onerror: null,
    onclose: null,
  };
  ctrl.socket = socket;
  ctrl.emit = (frame) => socket.onmessage?.({ data: JSON.stringify(frame) });
  ctrl.emitError = (message) => socket.onerror?.({ message });
  ctrl.emitClose = () => socket.onclose?.();
  return ctrl;
}

/** A websocketFn that hands out a pre-made fake socket and records the connect opts. */
export function fakeTransport(ctrl: FakeSocketController) {
  const calls: Array<{ url: string; opts?: Record<string, unknown> }> = [];
  const fn = async (url: string, opts?: Record<string, unknown>) => {
    calls.push({ url, opts });
    return ctrl.socket;
  };
  return { fn, calls };
}

export const APP_SERVER_PSD = {
  codexTransport: "app-server",
  codexAppServerUrl: "ws://ts-egress:1456",
  codexAppServerToken: "deadbeef",
  codexAppServerCwd: "/tmp",
};

export function makeExecuteInput(overrides: Partial<ExecuteInput> = {}): ExecuteInput {
  return {
    model: "gpt-5.5",
    body: { input: "hello there" },
    stream: true,
    credentials: { providerSpecificData: { ...APP_SERVER_PSD } },
    ...overrides,
  } as ExecuteInput;
}
