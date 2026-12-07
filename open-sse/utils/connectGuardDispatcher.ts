import dns from "node:dns";
import { Agent, type Dispatcher } from "undici";
import * as undici from "undici";
import {
  isCloudMetadataHost,
  isPrivateHost,
  type OutboundUrlGuardMode,
} from "@/shared/network/outboundUrlGuard";
import { isLoopbackHost } from "@/shared/network/privateHost";
import { getDispatcherOptions, isUpstreamHttp1Only } from "./proxyDispatcher.ts";

/**
 * Connect-time outbound guard (DNS-rebinding, GHSA-cmhj-wh2f-9cgx).
 *
 * The string-level URL guard judges a host NAME; the socket then resolves that name again, so an
 * attacker-controlled record can be public for the check and private/metadata for the connect.
 * The dispatcher built here validates the addresses of the very lookup the connection is made
 * with — there is no second lookup to race, and no address is remembered or pinned.
 */

export type ConnectGuardMode = Exclude<OutboundUrlGuardMode, "none"> | "local-only";

export const CONNECT_GUARD_BLOCKED_CODE = "ERR_OUTBOUND_HOST_BLOCKED";

/** True when a failed fetch was refused by the guarded lookup, not by the network. */
export function isConnectGuardRefusal(error: unknown): boolean {
  const failure = error as { code?: unknown; cause?: { code?: unknown } } | null;
  return (
    failure?.code === CONNECT_GUARD_BLOCKED_CODE ||
    failure?.cause?.code === CONNECT_GUARD_BLOCKED_CODE
  );
}

type LookupAddress = { address: string; family: number };
type LookupCallback = (
  err: NodeJS.ErrnoException | null,
  address?: string | LookupAddress[],
  family?: number
) => void;
type LookupImpl = (
  hostname: string,
  options: dns.LookupAllOptions,
  callback: (err: NodeJS.ErrnoException | null, addresses: LookupAddress[]) => void
) => void;

function blockedAddress(guard: ConnectGuardMode, address: string): boolean {
  switch (guard) {
    case "block-metadata":
      return isCloudMetadataHost(address);
    case "local-only":
      return isCloudMetadataHost(address) || (isPrivateHost(address) && !isLoopbackHost(address));
    case "public-only":
      return isPrivateHost(address);
  }
}

/**
 * `net.connect` `lookup` that refuses to connect when ANY resolved address is blocked by `guard`.
 * Node calls it in one of two shapes (`options.all` set with Happy Eyeballs, or the single-address
 * form); both are honored. `resolve` is injectable so tests need no real DNS.
 */
export function createGuardedLookup(
  guard: ConnectGuardMode,
  // Late-bound so a test that replaces `dns.lookup` after the shared dispatcher exists still wins.
  resolve: LookupImpl = (hostname, options, callback) => dns.lookup(hostname, options, callback)
) {
  return (hostname: string, options: dns.LookupOptions | undefined, callback: LookupCallback) => {
    resolve(hostname, { ...options, all: true }, (err, addresses) => {
      if (err) return callback(err);
      const blocked = addresses.find(({ address }) => blockedAddress(guard, address));
      if (blocked || addresses.length === 0) {
        const reason = blocked
          ? `resolves to a blocked ${guard === "block-metadata" ? "cloud-metadata" : "private"} address (DNS rebinding)`
          : "could not be resolved";
        return callback(
          Object.assign(new Error(`Outbound host ${reason}: ${hostname}`), {
            code: CONNECT_GUARD_BLOCKED_CODE,
          })
        );
      }
      if (options?.all) return callback(null, addresses);
      callback(null, addresses[0].address, addresses[0].family);
    });
  };
}

function compatibleGuardedDispatcher(agent: Dispatcher): Dispatcher {
  if (typeof agent.dispatch !== "function") {
    throw new Error("This runtime does not support guarded outbound dispatchers");
  }
  const Bridge = undici.Dispatcher1Wrapper;
  if (typeof Bridge !== "function") return agent;
  return new (class extends Bridge {
    dispatch(options: Dispatcher.DispatchOptions, handler: Dispatcher.DispatchHandler): boolean {
      return typeof handler?.onRequestStart === "function"
        ? agent.dispatch(options, handler)
        : super.dispatch(options, handler);
    }
  })(agent);
}

const guardedDispatchers = new Map<string, Dispatcher>();

/**
 * Shared direct-egress dispatcher whose connections are validated by {@link createGuardedLookup}.
 * Hosts with the same guard mode and protocol policy can share the dispatcher. Sockets are not
 * kept alive because this dispatcher can bypass the patched fetch's stale-socket retry.
 */
export function getGuardedDispatcher(guard: ConnectGuardMode, hostname?: string): Dispatcher {
  const http1Only = isUpstreamHttp1Only(hostname);
  const key = `${guard}:${http1Only}`;
  let dispatcher = guardedDispatchers.get(key);
  if (!dispatcher) {
    const options = getDispatcherOptions(undefined, process.env, http1Only);
    dispatcher = new Agent({
      ...options,
      keepAliveTimeout: 1,
      keepAliveMaxTimeout: 1,
      pipelining: 0,
      connect: {
        ...(options.connect as object),
        lookup: createGuardedLookup(guard),
      } as never,
    });
    dispatcher = compatibleGuardedDispatcher(dispatcher);
    guardedDispatchers.set(key, dispatcher);
  }
  return dispatcher;
}
