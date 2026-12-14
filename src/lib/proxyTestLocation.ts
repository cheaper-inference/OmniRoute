import { request, type Dispatcher } from "undici";
import { buildRelayHeaders } from "@omniroute/open-sse/utils/proxyDispatcher.ts";
import { demapEgressAddress, egressAddressFamily } from "@/shared/network/egressAddress";
import { probeEchoTargets, resolveEgressEchoUrls } from "./proxyEchoTarget";

type ProxyTestTransport = { dispatcher: Dispatcher } | { relayUrl: string; relayAuth: string };

export interface ProxyTestLocation {
  publicIp: string | null;
  country?: string;
  observedAt?: string;
}

export function probeDestination(
  transport: ProxyTestTransport,
  target: string
): {
  url: string;
  dispatcher?: Dispatcher;
  headers?: Record<string, string>;
} {
  if ("dispatcher" in transport) return { url: target, dispatcher: transport.dispatcher };
  return {
    url: transport.relayUrl,
    headers: buildRelayHeaders(target, transport.relayAuth),
  };
}

function countryCode(value: unknown): string | undefined {
  const code = typeof value === "string" ? value.trim().toUpperCase() : "";
  return /^[A-Z]{2}$/.test(code) && code !== "ZZ" && code !== "XX" ? code : undefined;
}

// Resolve the observed IP locally. No second service sees the address, and
// a rotating proxy cannot change the IP between measurement and lookup.
async function registeredCountry(ip: string) {
  try {
    const { country_code } = await import("@roniemartinez/iptocc");
    return countryCode(country_code(ip));
  } catch {
    // A missing table must not turn connectivity into a failure.
    return undefined;
  }
}

export async function parseTestLocation(text: string): Promise<ProxyTestLocation> {
  let value: unknown = text.trim();
  try {
    value = JSON.parse(text);
  } catch {
    // Self-hosted echoes may return the bare address.
  }
  const fields = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  const address = typeof value === "string" ? value : fields.ip;
  if (typeof address !== "string") return { publicIp: null };
  const family = egressAddressFamily(address);
  if (!family) return { publicIp: null };
  const publicIp = family === "ipv4" ? demapEgressAddress(address.trim()) : address.trim();
  if (!publicIp) return { publicIp: null };
  const country =
    countryCode(fields.country_code ?? fields.countryCode ?? fields.country) ??
    (await registeredCountry(publicIp));
  return { publicIp, country, observedAt: new Date().toISOString() };
}

async function readLocation(body: Dispatcher.ResponseData["body"]): Promise<ProxyTestLocation> {
  const chunks: Buffer[] = [];
  let bytes = 0;
  for await (const chunk of body) {
    bytes += chunk.length;
    if (bytes > 4096) return { publicIp: null };
    chunks.push(chunk);
  }
  return parseTestLocation(Buffer.concat(chunks).toString("utf8"));
}

async function queryEcho(transport: ProxyTestTransport, target: string, timeoutMs: number) {
  const { url, ...options } = probeDestination(transport, target);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const { statusCode, headers, body } = await request(url, {
      ...options,
      method: "GET",
      signal: controller.signal,
      headersTimeout: timeoutMs,
      bodyTimeout: timeoutMs,
    });
    const location = await readLocation(body);
    return { statusCode, headers, location: statusCode === 200 ? location : { publicIp: null } };
  } finally {
    clearTimeout(timer);
  }
}

export async function probeTestLocation(transport: ProxyTestTransport, timeoutMs: number) {
  // Give a cold relay its full startup budget on one request. Both paths
  // respect a pinned echo and never switch to a direct connection.
  if ("relayUrl" in transport) return queryEcho(transport, resolveEgressEchoUrls()[0], timeoutMs);
  const { result } = await probeEchoTargets(async (url, budget) => {
    const answer = await queryEcho(transport, url, budget);
    if (answer.statusCode !== 200) throw new Error(`Echo returned HTTP ${answer.statusCode}`);
    return answer;
  }, timeoutMs);
  return result;
}
