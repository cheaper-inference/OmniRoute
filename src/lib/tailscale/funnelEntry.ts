/** Reads what uses port 443 in the serve config of Tailscale, the only port OmniRoute opens. */

type JsonRecord = Record<string, unknown>;

export type FunnelPortUse = {
  /** The local port that OmniRoute's own "/" entry points to. */
  ownPort: number | null;
  ownIsPublic: boolean;
  /** Something other than OmniRoute's entry uses the port. */
  hasOthers: boolean;
  othersArePublic: boolean;
};

const REFUSALS = {
  port_in_use: {
    status: 409,
    message:
      "Port 443 is already in use by another Tailscale entry, so OmniRoute did not open the Funnel. That entry was left as it is.",
  },
  port_unreadable: {
    status: 409,
    message:
      "OmniRoute could not check whether port 443 is free in Tailscale, so it did not open the Funnel. Nothing was changed.",
  },
  port_taken: {
    status: 409,
    message:
      "Another Tailscale entry started to use port 443 while the Funnel was opening. OmniRoute closed its Funnel again, and Funnel is now off for the whole port 443. The other entry was kept.",
  },
  not_opened: { status: 500, message: "The Funnel did not open." },
  open_unconfirmed: {
    status: 500,
    message:
      "OmniRoute could not confirm the state of the Funnel, so it may be open. To check it, run: tailscale funnel status",
  },
  close_unconfirmed: {
    status: 500,
    message:
      "OmniRoute could not confirm that the Funnel closed, so it may still be open. To check it, run: tailscale funnel status",
  },
} as const;

/** A failure whose fixed text is safe to show to whoever pressed the button. */
export class TailscaleFunnelError extends Error {
  readonly status: number;

  constructor(readonly code: keyof typeof REFUSALS) {
    super(REFUSALS[code].message);
    this.name = "TailscaleFunnelError";
    this.status = REFUSALS[code].status;
  }
}

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

const isPort443 = (hostPort: string) => hostPort.endsWith(":443");

/** The port of a handler that sends everything to this machine, or null for any other handler. */
function localProxyPort(handler: unknown): number | null {
  const { Proxy: target } = asRecord(handler);
  if (typeof target !== "string" || !URL.canParse(target)) return null;
  const url = new URL(target);
  const isLocal = url.hostname === "127.0.0.1" || url.hostname === "localhost";
  if (url.protocol !== "http:" || !isLocal || url.pathname !== "/" || url.search) return null;
  return Number(url.port || 80);
}

/** Entries that belong to someone else and are not web handlers of the background config. */
function hasForeignEntries(config: JsonRecord): boolean {
  const tcp = asRecord(asRecord(config.TCP)["443"]);
  if (tcp.TCPForward || tcp.HTTP) return true;
  const web = asRecord(config.Web);
  if (Object.keys(asRecord(config.AllowFunnel)).some((key) => isPort443(key) && !web[key])) {
    return true;
  }
  return sessionsOf(config).some(
    (session) => Object.keys(asRecord(session.Web)).some(isPort443) || hasForeignEntries(session)
  );
}

/** Configs opened in the foreground, from a terminal. OmniRoute never opens one. */
const sessionsOf = (config: JsonRecord) => Object.values(asRecord(config.Foreground)).map(asRecord);

function isAnyPublic(config: JsonRecord, isRelevant: (hostPort: string) => boolean) {
  return Object.entries(asRecord(config.AllowFunnel)).some(
    ([key, allowed]) => allowed === true && isPort443(key) && isRelevant(key)
  );
}

export function readFunnelPortUse(config: JsonRecord, ownPorts: readonly number[]): FunnelPortUse {
  let ownPort: number | null = null;
  const ownHosts = new Set<string>();
  const otherHosts = new Set<string>();

  for (const [hostPort, server] of Object.entries(asRecord(config.Web)).filter(([key]) =>
    isPort443(key)
  )) {
    for (const [mount, handler] of Object.entries(asRecord(asRecord(server).Handlers))) {
      const port = mount === "/" ? localProxyPort(handler) : null;
      if (port !== null && ownPorts.includes(port)) {
        ownPort = port;
        ownHosts.add(hostPort);
      } else {
        otherHosts.add(hostPort);
      }
    }
  }

  return {
    ownPort,
    ownIsPublic: isAnyPublic(config, (key) => ownHosts.has(key)),
    hasOthers: otherHosts.size > 0 || hasForeignEntries(config),
    othersArePublic:
      isAnyPublic(config, (key) => otherHosts.has(key) || !ownHosts.has(key)) ||
      sessionsOf(config).some((session) => isAnyPublic(session, () => true)),
  };
}

/** Whether this Tailscale serves anything at all, on any port. */
export function servesAnything(config: JsonRecord): boolean {
  return ["TCP", "Web", "AllowFunnel", "Services", "Foreground"].some(
    (key) => Object.keys(asRecord(config[key])).length > 0
  );
}
