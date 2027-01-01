"use client";

import Button from "@/shared/components/Button";
import LinkifiedText from "@/shared/components/LinkifiedText";
import OAuthErrorPanel from "./OAuthErrorPanel";

type OAuthErrorStepProps = {
  error: string | null;
  errorTitle: string;
  tryAgainLabel: string;
  cancelLabel: string;
  /** When true, Try Again returns to the GitLab Duo setup recipe (#8688). */
  returnToGitlabDuoSetup: boolean;
  onReturnToGitlabDuoSetup: () => void;
  onTryAgain: () => void;
  onClose: () => void;
};

/** Shared OAuth error panel — paste-token errors stay inline in OAuthModal. */
export default function OAuthErrorStep({
  error,
  errorTitle,
  tryAgainLabel,
  cancelLabel,
  returnToGitlabDuoSetup,
  onReturnToGitlabDuoSetup,
  onTryAgain,
  onClose,
}: OAuthErrorStepProps) {
  return (
    <OAuthErrorPanel title={errorTitle} message={<LinkifiedText text={error} />}>
      <Button
        onClick={() => {
          // #8688: return to the setup recipe when still unconfigured,
          // instead of immediately re-hitting authorize → same red error.
          if (returnToGitlabDuoSetup) {
            onReturnToGitlabDuoSetup();
            return;
          }
          onTryAgain();
        }}
        variant="secondary"
        fullWidth
      >
        {tryAgainLabel}
      </Button>
      <Button onClick={onClose} variant="ghost" fullWidth>
        {cancelLabel}
      </Button>
    </OAuthErrorPanel>
  );
}
