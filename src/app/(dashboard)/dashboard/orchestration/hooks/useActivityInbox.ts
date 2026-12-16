"use client";
import { useCallback, useEffect, useState, type Dispatch, type SetStateAction } from "react";
import {
  activityAudienceSchema,
  activityResponseSchema,
  type Activity,
} from "@/shared/orchestration/activity";
import {
  activityKey,
  applyActivities,
  blankInbox,
  parseInbox,
  serializeInbox,
  type Inbox,
} from "../model/activityInbox";

function storageKey(owner: string, local: boolean) {
  return "omniroute:activity:v1:" + (local ? "local:" : "remote:") + owner;
}

function restore(owner: string, local: boolean) {
  if (!owner) return blankInbox("");
  try {
    return parseInbox(owner, window.localStorage.getItem(storageKey(owner, local)));
  } catch {
    return blankInbox(owner);
  }
}

interface Feed {
  inbox: Inbox;
  local: boolean;
  unavailable: boolean;
}

function useInboxStorage(inbox: Inbox, local: boolean, setFeed: Dispatch<SetStateAction<Feed>>) {
  const [storageError, setStorageError] = useState(false);

  // A second tab may already have seen the resolution. Never overwrite its
  // newer local generation with an earlier poll or a stale mark-read click.
  const syncNewer = useCallback(
    (saved: Inbox) => {
      setFeed((previous) => {
        const current = previous.inbox;
        if (
          !previous.local ||
          current.owner !== saved.owner ||
          (saved.generation ?? 0) <= (current.generation ?? 0)
        )
          return previous;
        const merged = applyActivities(
          saved,
          current.items.filter((row) => row.source !== "launcher")
        );
        return { ...previous, inbox: { ...merged, notices: 0 } };
      });
    },
    [setFeed]
  );

  useEffect(() => {
    if (!local || !inbox.owner) return;
    function receive(event: StorageEvent) {
      if (event.key === storageKey(inbox.owner, local) && event.newValue)
        syncNewer(parseInbox(inbox.owner, event.newValue));
    }
    window.addEventListener("storage", receive);
    return () => window.removeEventListener("storage", receive);
  }, [inbox.owner, local, syncNewer]);

  useEffect(() => {
    if (!inbox.owner) return;
    try {
      const key = storageKey(inbox.owner, local);
      if (local) {
        const saved = restore(inbox.owner, local);
        if ((saved.generation ?? 0) > (inbox.generation ?? 0)) {
          queueMicrotask(() => syncNewer(saved));
          return;
        }
      }
      window.localStorage.setItem(key, serializeInbox(inbox));
    } catch {
      // Quota and restricted storage leave the current session fully usable.
      queueMicrotask(() => setStorageError(true));
    }
  }, [inbox, local, syncNewer]);

  return storageError;
}

function initialFeed(): Feed {
  return { inbox: blankInbox(""), local: false, unavailable: false };
}

export function useActivityInbox() {
  const [feed, setFeed] = useState<Feed>(initialFeed);
  const { inbox, local } = feed;
  const storageError = useInboxStorage(inbox, local, setFeed);

  useEffect(() => {
    if (!inbox.notices) return;
    const timer = setTimeout(() => {
      setFeed((previous) =>
        previous.inbox === inbox ? { ...previous, inbox: { ...inbox, notices: 0 } } : previous
      );
    }, 5000);
    return () => clearTimeout(timer);
  }, [inbox]);

  const ingest = useCallback((envelope: unknown, sourceRows: Activity[]) => {
    // A failed poll says nothing about identity. Keep the last authorized
    // snapshot and session-only marks until a definitive response arrives.
    const payload = activityResponseSchema.safeParse(envelope);
    if (!payload.success && envelope !== null) {
      const audience = activityAudienceSchema.safeParse(envelope);
      setFeed((previous) => {
        if (
          audience.success &&
          (audience.data.owner !== previous.inbox.owner || audience.data.local !== previous.local)
        )
          return { inbox: blankInbox(""), local: false, unavailable: true };
        return previous.unavailable ? previous : { ...previous, unavailable: true };
      });
      return;
    }
    const owner = payload.success ? (payload.data.owner ?? "") : "";
    const local = !!owner && payload.success && payload.data.local;
    const unavailable = payload.success && payload.data.unavailable;
    const events: Activity[] =
      local && payload.success && !unavailable
        ? payload.data.events.map((row) => ({ ...row, source: "launcher" }))
        : [];
    setFeed((previous) => {
      const sameOwner = owner === previous.inbox.owner && previous.local === local;
      const before = sameOwner ? previous.inbox : restore(owner, local);
      const next = applyActivities(
        before,
        [...sourceRows, ...events],
        payload.data?.snapshot?.generation
      );
      if (sameOwner && next === before && unavailable === previous.unavailable) return previous;
      return { inbox: next, local, unavailable };
    });
  }, []);

  const onChange = useCallback(
    (next: Inbox) => {
      setFeed((previous) =>
        next.owner === previous.inbox.owner &&
        next.generation === inbox.generation &&
        previous.local === local &&
        previous.inbox === inbox
          ? { ...previous, inbox: { ...next, notices: 0 } }
          : previous
      );
    },
    [inbox, local]
  );

  const requestCancellation = useCallback(
    (key: string) => {
      const updatedAt = new Date().toISOString();
      setFeed((previous) => {
        if (previous.inbox.owner !== inbox.owner) return previous;
        const items = previous.inbox.items.map((row) =>
          row.source !== "launcher" &&
          activityKey(row) === key &&
          ["queued", "running", "waiting_approval", "waiting_input"].includes(row.status)
            ? { ...row, status: "cancel_requested" as const, updatedAt }
            : row
        );
        return { ...previous, inbox: { ...previous.inbox, items, notices: 0 } };
      });
    },
    [inbox.owner]
  );

  return { ...feed, ingest, onChange, requestCancellation, storageError };
}
