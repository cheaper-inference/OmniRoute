import Checkbox from "@/shared/components/Checkbox";
import InfoTooltip from "@/shared/components/InfoTooltip";

type TranslationFn = {
  (key: string): string;
  has?: (key: string) => boolean;
};

type Props = {
  /** Capability tab being edited; the switch only applies to (and renders on) "chat". */
  activeEndpoint: string;
  config: Record<string, any>;
  setConfig: (config: Record<string, any>) => void;
  t: TranslationFn;
};

function getI18nOrFallback(t: TranslationFn, key: string, fallback: string): string {
  try {
    if (typeof t.has === "function" && t.has(key)) return t(key);
  } catch {}
  return fallback;
}

/**
 * The combo-level no-log flag is read from the top-level combo config, which the
 * combo form saves from the chat capability draft only, and only the chat
 * pipeline (handleChatCore) consults it. Other capability tabs edit their own
 * per-endpoint draft, so the switch is shown on the chat tab only.
 */
export function shouldShowComboLoggingToggle(activeEndpoint: string): boolean {
  return activeEndpoint === "chat";
}

/**
 * Per-combo "Logging" switch. ON by default; turning it off withholds request
 * and response message content from call logs for chat requests routed through
 * this combo. Metadata (timestamp, model, provider, status, duration, token
 * counts, errors) is still recorded.
 */
export default function ComboLoggingToggle({ activeEndpoint, config, setConfig, t }: Props) {
  if (!shouldShowComboLoggingToggle(activeEndpoint)) return null;
  return (
    <div className="flex items-center gap-2 py-1">
      <Checkbox
        id="comboNoLog"
        data-testid="combo-logging-enabled"
        checked={config.noLog !== true}
        onChange={(e) => setConfig({ ...config, noLog: !e.target.checked })}
        className="text-xs text-text-muted"
        label={getI18nOrFallback(t, "comboLoggingToggle", "Logging")}
      />
      <InfoTooltip
        text={getI18nOrFallback(
          t,
          "advancedHelp.comboLogging",
          "When off, chat requests routed through this combo (chat completions, Responses and Messages) keep only metadata in the call log: timestamp, model, provider, status, duration, token counts and errors. Request and response message content is not kept there. Requests refused before they reach the combo, the response cache, memory and other features may still store content. A combo used inside this one follows this setting, except an auto/... target. Continuing from the call log with previous_response_id needs this on. Other capabilities (embeddings, images, audio and similar) are not covered. This adds a combo-level opt-out; it does not change existing API-key or request-header controls."
        )}
      />
    </div>
  );
}
