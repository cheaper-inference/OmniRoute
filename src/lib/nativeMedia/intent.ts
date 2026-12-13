import {
  mainIdentity,
  recognizeMediaTurn,
  type MediaIntent,
  UnboundMedia,
} from "../../../bin/cli/claude-media/envelope.ts";
import { MediaError } from "@omniroute/open-sse/handlers/chatCore/nativeMediaContract.ts";

export type { MediaIntent };

export function readMediaTurn(body: Record<string, unknown>) {
  if (!Array.isArray(body?.messages)) return null;
  try {
    const turn = recognizeMediaTurn(body.messages);
    return turn ? { intent: turn.intent, body: { ...body, messages: turn.messages } } : null;
  } catch (error) {
    if (!(error instanceof UnboundMedia)) throw error;
    throw new MediaError(
      "unavailable",
      "No complete media selection accompanies this command. Run /omni-media again.",
      404
    );
  }
}

export function requireMain(request: Request) {
  const identity = mainIdentity(request.headers);
  if (!identity)
    throw new MediaError(
      "client_incompatible",
      "Use a compatible Claude Code profile with main-turn gateway hint headers."
    );
  return identity;
}

// Out of band: JSON fields, copied bodies and auxiliary requests cannot opt themselves in.
export const mediaIntents = new WeakMap<
  Request,
  MediaIntent & { cancelIfIdle?: () => Promise<void> }
>();
