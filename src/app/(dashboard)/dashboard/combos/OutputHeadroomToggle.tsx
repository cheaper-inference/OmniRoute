import Checkbox from "@/shared/components/Checkbox";
import InfoTooltip from "@/shared/components/InfoTooltip";
import { getI18nOrFallback } from "./comboPageHelpers";

type TranslationFn = {
  (key: string, values?: Record<string, unknown>): string;
  has?: (key: string) => boolean;
};

type Props = {
  config: Record<string, unknown>;
  setConfig: (config: Record<string, unknown>) => void;
  t: TranslationFn;
};

/** Opt-in combo option `demoteZeroOutputHeadroom` (#23630). */
export default function OutputHeadroomToggle({ config, setConfig, t }: Props) {
  return (
    <div className="flex items-center gap-2 py-1">
      <Checkbox
        id="demoteZeroOutputHeadroom"
        data-testid="combo-demote-zero-output-headroom"
        checked={config.demoteZeroOutputHeadroom === true}
        onChange={(e) => setConfig({ ...config, demoteZeroOutputHeadroom: e.target.checked })}
        className="text-xs text-text-muted"
        label={getI18nOrFallback(
          t,
          "demoteZeroOutputHeadroom",
          "Try models with more output room first"
        )}
      />
      <InfoTooltip
        text={getI18nOrFallback(
          t,
          "advancedHelp.demoteZeroOutputHeadroom",
          "When a reasoning request asks for all of a model's output limit, models with a larger limit are tried first. Quota-protected targets keep their place, and round-robin ignores this option."
        )}
      />
    </div>
  );
}
