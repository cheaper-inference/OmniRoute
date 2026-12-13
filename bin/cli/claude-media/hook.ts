import { binding } from "./profile.ts";
import { log, MediaError } from "./protocol.ts";
import { stageTurn } from "./stage.ts";

export async function runHook() {
  const cancel = new AbortController();
  const stop = () => cancel.abort();
  const timer = setTimeout(stop, 105000);
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
  const signal = cancel.signal;
  signal.addEventListener("abort", () => process.stdin.destroy(), { once: true });
  try {
    const {
      ANTHROPIC_BASE_URL: url,
      ANTHROPIC_MODEL: model,
      ANTHROPIC_AUTH_TOKEN: token,
      ANTHROPIC_CUSTOM_HEADERS: customHeaders,
    } = process.env;
    if (
      !url ||
      !model ||
      !token ||
      process.env.CLAUDE_CODE_GATEWAY_HINT_HEADERS !== "1" ||
      binding(url, model) !== process.argv[2]
    )
      throw new MediaError("native_media_client_incompatible");
    const chunks = [];
    let size = 0;
    for await (const data of process.stdin) {
      size += data.length;
      if (size > 256 * 1024) throw new MediaError("native_media_invalid");
      chunks.push(data);
    }
    const input = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks))
    );
    return await stageTurn(input, { url, model, token, signal, customHeaders });
  } catch (error) {
    const failure =
      error instanceof MediaError ? error : new MediaError("native_media_client_incompatible");
    log("ERROR", failure.reason);
    return { decision: "block", reason: failure.message };
  } finally {
    clearTimeout(timer);
    process.off("SIGINT", stop);
    process.off("SIGTERM", stop);
  }
}
