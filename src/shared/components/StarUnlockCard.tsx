"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { z } from "zod";
import { Alert } from "@omniroute/ui-kit/alert";
import { buttonVariants } from "@omniroute/ui-kit/button";

import { OMNIROUTE_REPO_URL } from "@/shared/constants/projectLinks";

import Button from "./Button";

export interface RadarStarStatus {
  state: StarUnlockCardProps["state"] | "not_required";
  login: string | null;
  enforceAfter: string | null;
}

export function showStarUnlockCard(
  star: RadarStarStatus | null | undefined,
  justUnlocked: boolean
): star is RadarStarStatus & { state: StarUnlockCardProps["state"] } {
  return (
    star?.state === "locked" ||
    star?.state === "announced" ||
    (justUnlocked && star?.state === "unlocked")
  );
}

interface StarUnlockCardProps {
  state: "locked" | "announced" | "unlocked";
  enforceAfter?: string | null;
  login?: string | null;
  onUnlocked?: () => void;
}

const DeviceFlowResponse = z.object({
  flowId: z.uuid(),
  userCode: z.string().min(1),
  verificationUri: z.literal("https://github.com/login/device"),
  expiresInSeconds: z.int().positive(),
  intervalSeconds: z.int().positive(),
});

const StarCheckResponse = z.discriminatedUnion("state", [
  z.object({ state: z.literal("unlocked"), login: z.string().min(1) }),
  z.object({ state: z.literal("slow_down"), intervalSeconds: z.int().positive() }),
  z.object({
    state: z.enum([
      "pending",
      "not_starred",
      "expired",
      "denied",
      "rate_limited",
      "unavailable",
      "token_invalid",
    ]),
  }),
]);

const NotRequiredError = z.object({
  error: z.object({ code: z.literal("star_not_required") }),
});

type StarCheck = z.infer<typeof StarCheckResponse> | typeof NOT_REQUIRED;
type DeviceFlow = z.infer<typeof DeviceFlowResponse>;
type Failure = "expired" | "denied" | "unavailable";

type UnlockFlow =
  | { phase: "ready"; failure?: Failure }
  | { phase: "starting" }
  | { phase: "polling"; device: DeviceFlow }
  | { phase: "not_starred"; checking: boolean }
  | { phase: "unlocked"; login: string };

const UNAVAILABLE = { state: "unavailable" } as const;
const NOT_REQUIRED = { state: "not_required" } as const;

async function postStar(
  action: "start" | "poll" | "recheck",
  signal: AbortSignal,
  flowId?: string
) {
  return fetch(`/api/radar/star/${action}`, {
    method: "POST",
    signal,
    ...(flowId && {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ flowId }),
    }),
  });
}

async function isStarNotRequired(response: Response) {
  return response.status === 409 && NotRequiredError.safeParse(await response.json()).success;
}

async function checkStar(signal: AbortSignal, flowId?: string): Promise<StarCheck> {
  try {
    const response = await postStar(flowId ? "poll" : "recheck", signal, flowId);
    if (flowId && response.status === 404) return { state: "expired" };
    if (await isStarNotRequired(response)) return NOT_REQUIRED;
    if (!response.ok) return UNAVAILABLE;
    return StarCheckResponse.safeParse(await response.json()).data ?? UNAVAILABLE;
  } catch {
    return UNAVAILABLE;
  }
}

function useDevicePolling(device: DeviceFlow | null, onComplete: (result: StarCheck) => void) {
  const finishPoll = useEffectEvent(onComplete);

  useEffect(() => {
    if (!device) return;
    const { flowId, expiresInSeconds } = device;
    const controller = new AbortController();
    const { signal } = controller;
    let interval = device.intervalSeconds;
    let nextPoll: number;
    const expiration = window.setTimeout(() => {
      controller.abort();
      finishPoll({ state: "expired" });
    }, expiresInSeconds * 1000);

    function schedulePoll() {
      nextPoll = window.setTimeout(() => void poll(), interval * 1000);
    }

    async function poll() {
      if (signal.aborted) return;
      const result = await checkStar(signal, flowId);
      if (signal.aborted) return;
      if (result.state === "slow_down") interval = Math.max(interval + 5, result.intervalSeconds);
      if (result.state === "pending" || result.state === "slow_down") {
        schedulePoll();
      } else {
        window.clearTimeout(expiration);
        finishPoll(result);
      }
    }

    schedulePoll();
    return () => {
      controller.abort();
      window.clearTimeout(expiration);
      window.clearTimeout(nextPoll);
    };
  }, [device]);
}

function useStarUnlockFlow(onUnlocked?: () => void) {
  const [flow, setFlow] = useState<UnlockFlow>({ phase: "ready" });
  const request = useRef<AbortController | null>(null);

  function finishCheck(result: StarCheck) {
    switch (result.state) {
      case "unlocked":
        setFlow({ phase: "unlocked", login: result.login });
        onUnlocked?.();
        break;
      case "not_required":
        // The page's star status is out of date: refreshing it removes this card.
        setFlow({ phase: "ready" });
        onUnlocked?.();
        break;
      case "not_starred":
        setFlow({ phase: "not_starred", checking: false });
        break;
      case "expired":
      case "denied":
        setFlow({ phase: "ready", failure: result.state });
        break;
      default:
        setFlow({ phase: "ready", failure: "unavailable" });
    }
  }

  useEffect(() => () => request.current?.abort(), []);
  useDevicePolling(flow.phase === "polling" ? flow.device : null, finishCheck);

  async function start() {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setFlow({ phase: "starting" });
    try {
      const response = await postStar("start", controller.signal);
      if (await isStarNotRequired(response)) {
        if (!controller.signal.aborted) finishCheck(NOT_REQUIRED);
        return;
      }
      const parsed = response.ok
        ? DeviceFlowResponse.safeParse(await response.json()).data
        : undefined;
      if (controller.signal.aborted) return;
      setFlow(
        parsed ? { phase: "polling", device: parsed } : { phase: "ready", failure: "unavailable" }
      );
    } catch {
      if (!controller.signal.aborted) setFlow({ phase: "ready", failure: "unavailable" });
    } finally {
      request.current = null;
    }
  }

  async function recheck() {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setFlow({ phase: "not_starred", checking: true });
    try {
      const result = await checkStar(controller.signal);
      if (!controller.signal.aborted) finishCheck(result);
    } finally {
      request.current = null;
    }
  }

  return { flow, start, recheck };
}

export function StarUnlockCard({ state, enforceAfter, login, onUnlocked }: StarUnlockCardProps) {
  const t = useTranslations("starUnlock");
  const locale = useLocale();
  const { flow, start, recheck } = useStarUnlockFlow(onUnlocked);
  const unlockedLogin = flow.phase === "unlocked" ? flow.login : login;
  if (state === "unlocked" || flow.phase === "unlocked") {
    return unlockedLogin ? (
      <Alert
        variant="success"
        description={t("unlocked", { login: unlockedLogin })}
        dismissible={false}
      />
    ) : null;
  }

  const cutoff = state === "announced" && enforceAfter ? Date.parse(enforceAfter) : Number.NaN;
  const date = Number.isFinite(cutoff)
    ? new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(cutoff)
    : null;
  const failure = flow.phase === "ready" ? flow.failure : undefined;
  const device = flow.phase === "polling" ? flow.device : null;

  return (
    <Alert
      variant={failure ? "warning" : "info"}
      title={t("title")}
      description={
        <div className="max-w-[72ch] space-y-2">
          <p>{t("body")}</p>
          {date && <p>{t("announced", { date })}</p>}
          {device && (
            <p>
              {t("deviceCode")} <code className="font-mono font-medium">{device.userCode}</code>
            </p>
          )}
          {flow.phase === "not_starred" && <p>{t("notStarred")}</p>}
          {failure && <p>{t(failure)}</p>}
        </div>
      }
      actions={<UnlockActions flow={flow} onStart={start} onRecheck={recheck} />}
      dismissible={false}
    />
  );
}

function UnlockActions({
  flow,
  onStart,
  onRecheck,
}: {
  flow: UnlockFlow;
  onStart: () => void;
  onRecheck: () => void;
}) {
  const t = useTranslations("starUnlock");
  switch (flow.phase) {
    case "polling":
      return (
        <a
          href={flow.device.verificationUri}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ className: "max-w-full" })}
        >
          <span className="whitespace-normal">{t("openDevice")}</span>
        </a>
      );
    case "not_starred":
      return (
        <>
          <a
            href={OMNIROUTE_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ className: "max-w-full" })}
          >
            <span className="whitespace-normal">{t("starRepository")}</span>
          </a>
          <Button
            variant="outline"
            type="button"
            onClick={onRecheck}
            disabled={flow.checking}
            className="max-w-full whitespace-normal"
          >
            {flow.checking ? t("checking") : t("checkAgain")}
          </Button>
        </>
      );
    default:
      return (
        <Button
          type="button"
          onClick={onStart}
          disabled={flow.phase === "starting"}
          className="max-w-full whitespace-normal"
        >
          {flow.phase === "starting" ? t("starting") : t("button")}
        </Button>
      );
  }
}
