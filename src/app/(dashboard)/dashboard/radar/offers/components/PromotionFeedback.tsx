"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { z } from "zod";

import { applyPromotionVoteCount, type SavedPromotionVote } from "@/lib/radar/promotionVoteCount";
import {
  PromotionFeedbackKindSchema,
  type PromotionFeedback as Feedback,
  type PromotionFeedbackKind,
} from "@/lib/radar/promotionsSchema";
import Button from "@/shared/components/Button";

const savedVoteSchema = z.object({ kind: PromotionFeedbackKindSchema, since: z.iso.datetime() });

function readVote(storageKey: string): SavedPromotionVote | null {
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return null;

    const legacyKind = PromotionFeedbackKindSchema.safeParse(stored);
    if (legacyKind.success) return { kind: legacyKind.data, since: null };

    const savedVote = savedVoteSchema.safeParse(JSON.parse(stored));
    return savedVote.success ? savedVote.data : null;
  } catch {
    return null;
  }
}

export function PromotionFeedback({
  promotionId,
  feedback,
}: {
  promotionId: string;
  feedback: Feedback;
}) {
  const t = useTranslations("radarOffersPage.feedback");
  const storageKey = `omniroute:radar:promotion-vote:${promotionId}`;
  const { since, works, ended } = feedback;
  const [vote, setVote] = useState(() => readVote(storageKey));
  const [tally, setTally] = useState(() => ({
    feed: { since, works, ended },
    counts: { works, ended },
  }));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<"needsSync" | "failed" | null>(null);

  if (tally.feed.since !== since || tally.feed.works !== works || tally.feed.ended !== ended) {
    setTally({ feed: { since, works, ended }, counts: { works, ended } });
  }

  const selectedKind = vote?.since === since || vote?.since === null ? vote.kind : null;

  async function submitVote(kind: PromotionFeedbackKind) {
    const previousVote = readVote(storageKey) ?? vote;
    setPending(true);
    setError(null);
    try {
      const response = await fetch(
        `/api/radar/promotions/${encodeURIComponent(promotionId)}/feedback`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ kind }),
        }
      );
      if (response.status !== 200) {
        setError(response.status === 409 ? "needsSync" : "failed");
        return;
      }
      const savedVote = { kind, since };
      setVote(savedVote);
      setTally((current) => {
        // A feed refresh supersedes adjustments to the counts shown when the vote was sent.
        if (current.feed !== tally.feed) return current;
        return {
          ...current,
          counts: applyPromotionVoteCount(current.counts, kind, since, previousVote),
        };
      });
      try {
        localStorage.setItem(storageKey, JSON.stringify(savedVote));
      } catch {
        // Keep the confirmed choice visible if browser storage is unavailable.
      }
    } catch {
      setError("failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {PromotionFeedbackKindSchema.options.map((kind) => (
          <Button
            key={kind}
            type="button"
            variant={selectedKind === kind ? "secondary" : "outline"}
            size="sm"
            aria-pressed={selectedKind === kind}
            disabled={pending}
            onClick={() => void submitVote(kind)}
          >
            {t(kind, { count: tally.counts[kind] })}
          </Button>
        ))}
      </div>
      {feedback.reviewPending && <p className="text-sm text-text-muted">{t("reviewPending")}</p>}
      {error && (
        <p role="alert" className="text-sm text-text-muted">
          {t(error)}
        </p>
      )}
    </div>
  );
}
