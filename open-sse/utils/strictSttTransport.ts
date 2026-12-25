import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";

export interface StrictSttAttempt {
  count: 0 | 1;
  upstreamStatus?: number;
  provider?: string;
  model?: string;
}

/**
 * A fresh, non-pooled HTTP request. Node's low-level request does not follow
 * redirects, replay requests, rotate proxies or retry failed connections.
 * The caller must enforce exact adapter and direct-egress eligibility first.
 */
export async function sendStrictSttMultipart(
  target: string,
  headers: Record<string, string>,
  body: Uint8Array,
  signal: AbortSignal | null,
  attempt: StrictSttAttempt
): Promise<Response> {
  const url = new URL(target);
  if (
    url.username || url.password ||
    (url.protocol !== "https:" &&
      !(url.protocol === "http:" && url.hostname === "127.0.0.1"))
  ) throw new Error("Unsupported strict STT transport");
  signal?.throwIfAborted();
  if (attempt.count !== 0) throw new Error("Strict STT attempt already consumed");

  return new Promise((resolve, reject) => {
    const send = url.protocol === "https:" ? httpsRequest : httpRequest;
    attempt.count = 1;
    const req = send(url, {
      method: "POST",
      agent: false,
      headers: { ...headers, "Content-Length": String(body.byteLength) },
      signal: signal ?? undefined,
    }, (res) => {
      const status = res.statusCode ?? 502;
      attempt.upstreamStatus = status;
      res.on("error", reject);
      res.on("aborted", () => reject(new Error("Incomplete STT response")));
      if (status < 200 || status >= 300) {
        resolve(new Response(null, { status: status >= 200 ? status : 502 }));
        res.destroy();
        return;
      }
      const chunks: Buffer[] = [];
      res.on("data", (chunk: Buffer) => chunks.push(chunk));
      res.on("end", () => {
        if (!res.complete) {
          reject(new Error("Incomplete STT response"));
          return;
        }
        resolve(new Response(
          status === 204 || status === 205 ? null : Buffer.concat(chunks).toString("utf8"),
          { status, headers: { "Content-Type": res.headers["content-type"] || "application/json" } }
        ));
      });
    });
    req.on("error", reject);
    req.on("upgrade", (_res, socket) => {
      socket.destroy();
      attempt.upstreamStatus = 101;
      reject(new Error("Unsupported STT protocol upgrade"));
    });
    req.end(body);
  });
}
