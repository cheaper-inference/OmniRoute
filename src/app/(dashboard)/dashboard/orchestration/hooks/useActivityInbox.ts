"use client";
import { useCallback, useEffect, useState } from "react";
import { activityResponseSchema, type Activity } from "@/shared/orchestration/activity";
import {
  activityKey,
  applyActivities,
  blankInbox,
  parseInbox,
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

export function useActivityInbox() {
  const [feed, setFeed] = useState<Feed>(() => ({
    inbox: blankInbox(""),
    local: false,
    unavailable: false,
  }));
  const { inbox, local } = feed;
  const [storageError, setStorageError] = useState(false);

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
    if (envelope === undefined) {
      setFeed((previous) => (previous.unavailable ? previous : { ...previous, unavailable: true }));
      return;
    }
    const payload = activityResponseSchema.safeParse(envelope);
    const owner = payload.success ? (payload.data.owner ?? "") : "";
    const local = !!owner && payload.success && payload.data.local;
    const unavailable = payload.success && payload.data.unavailable;
    const events: Activity[] =
      local && payload.success
        ? payload.data.events.map((row) => ({ ...row, source: "launcher" }))
        : [];
    setFeed((previous) => {
      const sameOwner = owner === previous.inbox.owner && previous.local === local;
      const before = sameOwner ? previous.inbox : restore(owner, local);
      const next = applyActivities(before, [...sourceRows, ...events]);
      if (sameOwner && next === before && unavailable === previous.unavailable) return previous;
      return { inbox: next, local, unavailable };
    });
  }, []);

  useEffect(() => {
    if (!inbox.owner) return;
    try {
      window.localStorage.setItem(
        storageKey(inbox.owner, local),
        JSON.stringify({ ...inbox, notices: 0 })
      );
    } catch {
      // Quota and restricted storage leave the current session fully usable.
      queueMicrotask(() => setStorageError(true));
    }
  }, [inbox, local]);

  const onChange = useCallback((next: Inbox) => {
    setFeed((previous) =>
      next.owner === previous.inbox.owner
        ? { ...previous, inbox: { ...next, notices: 0 } }
        : previous
    );
  }, []);

  const requestCancellation = useCallback(
    (key: string) => {
      const updatedAt = new Date().toISOString();
      setFeed((previous) => {
        if (previous.inbox.owner !== inbox.owner) return previous;
        const items = previous.inbox.items.map((row) =>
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
