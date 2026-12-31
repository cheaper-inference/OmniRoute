/**
 * Proxy support for outgoing WebSocket connections.
 *
 * `fetch` is patched to follow the proxy of the request, but a WebSocket client opens its own
 * socket and does not see it. These helpers use the same lookup as `fetch`: the proxy context of
 * the request, then the environment, with the same NO_PROXY and local-address rules.
 */
import net from "node:net";
import tls from "node:tls";
import type { Duplex } from "node:stream";

import { createProxyTunnelSocket } from "../executors/cursor/h2ProxyConnect.ts";
import { stripIpv6Brackets } from "./proxyFamily.ts";
import { isRelayType } from "./proxyDispatcher.ts";
import { getActiveProxyContext, resolveProxyForRequest } from "./proxyFetch.ts";

type ConnectCallback = (error: Error | null, socket?: Duplex) => void;

/** The proxy URL for a `ws:` or `wss:` URL, or null for a direct connection. */
export function resolveWebSocketProxyUrl(url: string): string | null {
  // The lookup picks the default port and the environment variable by the HTTP scheme.
  const { source, proxyUrl } = resolveProxyForRequest(url.replace(/^ws/i, "http"));
  const context = getActiveProxyContext() as { type?: string } | null | undefined;
  if (proxyUrl && source === "context" && isRelayType(context?.type)) {
    throw new Error("The selected relay cannot carry a WebSocket connection");
  }
  return proxyUrl;
}

/** Options for the `ws` client that send the connection through the proxy, if one applies. */
export function webSocketProxyOptions(url: string): {
  createConnection?: (options: unknown, callback: ConnectCallback) => undefined;
} {
  const proxyUrl = resolveWebSocketProxyUrl(url);
  if (!proxyUrl) return {};
  const target = new URL(url);
  // The `ws` client also accepts `https:` and treats it as `wss:`.
  const secure = target.protocol === "wss:" || target.protocol === "https:";
  const targetHost = stripIpv6Brackets(target.hostname);
  const targetPort = Number(target.port) || (secure ? 443 : 80);
  return {
    createConnection: (_options, callback) => {
      createProxyTunnelSocket({ targetHost, targetPort, proxyUrl }).then(
        (socket) => {
          const servername = net.isIP(targetHost) ? "" : targetHost;
          // `host` is the name that the certificate is checked against when there is no SNI.
          callback(null, secure ? tls.connect({ socket, servername, host: targetHost }) : socket);
        },
        (error: Error) => callback(error)
      );
      return undefined;
    },
  };
}
