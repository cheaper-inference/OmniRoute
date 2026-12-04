"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import type {
  PromotionFeedback as Feedback,
  PromotionFeedbackKind,
} from "@/lib/radar/promotionsSchema";
import Button from "@/shared/components/Button";

const voteKinds = ["works", "ended"] as const;

function readVote(storageKey: string): PromotionFeedbackKind | null {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored === "works" || stored === "ended" ? stored : null;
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
  const [vote, setVote] = useState(() => readVote(storageKey));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<"needsSync" | "failed" | null>(null);

  async function submitVote(kind: PromotionFeedbackKind) {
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
      if (!response.ok) {
        setError(response.status === 409 ? "needsSync" : "failed");
        return;
      }
      setVote(kind);
      try {
        localStorage.setItem(storageKey, kind);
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
        {voteKinds.map((kind) => (
          <Button
            key={kind}
            type="button"
            variant={vote === kind ? "secondary" : "outline"}
            size="sm"
            aria-pressed={vote === kind}
            disabled={pending}
            onClick={() => void submitVote(kind)}
          >
            {t(kind, { count: feedback[kind] })}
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
