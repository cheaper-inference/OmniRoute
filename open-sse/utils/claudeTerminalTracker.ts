// Observe provider wire frames, never synthesized client events. SSE dispatch requires a
// blank line; a bare event name or JSON type in another event is not a terminal.
export function createClaudeTerminalTracker() {
  let line = "";
  let event = "";
  let data = "";
  let overflow = false;
  let stopped = false;
  const consumeLine = (value: string) => {
    if (value.endsWith("\r")) value = value.slice(0, -1);
    if (!value) {
      if (event === "message_stop" && !overflow) {
        try {
          const payload: unknown = JSON.parse(data);
          if (
            payload &&
            typeof payload === "object" &&
            !Array.isArray(payload) &&
            (payload as Record<string, unknown>).type === "message_stop"
          )
            stopped = true;
        } catch {
          /* malformed data is not a terminal */
        }
      }
      event = "";
      data = "";
      overflow = false;
      return;
    }
    const colon = value.indexOf(":");
    const field = colon < 0 ? value : value.slice(0, colon);
    let content = colon < 0 ? "" : value.slice(colon + 1);
    if (content.startsWith(" ")) content = content.slice(1);
    if (field === "event") event = content;
    if (field === "data") {
      if (data.length + content.length > 65536) overflow = true;
      else data += (data ? "\n" : "") + content;
    }
  };
  return {
    push(text: string) {
      let start = 0;
      for (let i = 0; i < text.length; i++) {
        if (text[i] !== "\n") continue;
        consumeLine(line + text.slice(start, i));
        line = "";
        start = i + 1;
      }
      line += text.slice(start);
    },
    stopped: () => stopped,
  };
}
