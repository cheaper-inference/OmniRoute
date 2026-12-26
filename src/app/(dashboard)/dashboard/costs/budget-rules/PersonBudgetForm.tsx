"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Input from "@/shared/components/Input";
import Modal from "@/shared/components/Modal";
import NumberInput from "@/shared/components/NumberInput";
import Select from "@/shared/components/Select";
import {
  PERIODS,
  buildOverrideBody,
  validatePersonForm,
  type BudgetMode,
  type BudgetPeriod,
} from "./helpers";
import { budgetApi, useWrite } from "./useBudgetRules";

const MODES: BudgetMode[] = ["set", "add", "none", "block"];
const MODE_KEY: Record<BudgetMode, string> = {
  set: "modeSet",
  add: "modeAdd",
  none: "modeNone",
  block: "modeBlock",
};
const HINT_KEY: Partial<Record<BudgetMode, string>> = {
  add: "modeAddHint",
  none: "modeNoneHint",
  block: "modeBlockHint",
};

interface PersonFieldsProps {
  t: ReturnType<typeof useTranslations>;
  pending: boolean;
  mode: BudgetMode;
  amount: number | null;
  period: BudgetPeriod;
  endsAt: string;
  setMode: (v: BudgetMode) => void;
  setAmount: (v: number | null) => void;
  setPeriod: (v: BudgetPeriod) => void;
  setEndsAt: (v: string) => void;
}

function PersonFields(p: PersonFieldsProps) {
  const { t } = p;
  const needsAmount = p.mode === "set" || p.mode === "add";
  const hint = HINT_KEY[p.mode];
  return (
    <fieldset disabled={p.pending} className="space-y-4">
      <Select
        label={t("personMode")}
        value={p.mode}
        onChange={(e) => p.setMode(e.target.value as BudgetMode)}
      >
        {MODES.map((m) => (
          <option key={m} value={m}>
            {t(MODE_KEY[m])}
          </option>
        ))}
      </Select>
      {hint && <p className="text-sm text-text-muted">{t(hint)}</p>}
      {needsAmount && (
        <NumberInput
          label={t(p.mode === "add" ? "personAmountAdd" : "personAmount")}
          precision={6}
          value={p.amount}
          onValueChange={p.setAmount}
        />
      )}
      {p.mode !== "none" && (
        <>
          <Select
            label={t("personPeriod")}
            value={p.period}
            onChange={(e) => p.setPeriod(e.target.value as BudgetPeriod)}
          >
            {PERIODS.map((p) => (
              <option key={p} value={p}>
                {t(`periodOption_${p}`)}
              </option>
            ))}
          </Select>
          <Input
            type="date"
            label={t("personEndsAt")}
            hint={t("personEndsAtHint")}
            value={p.endsAt}
            onChange={(e) => p.setEndsAt(e.target.value)}
          />
        </>
      )}
    </fieldset>
  );
}

export default function PersonBudgetForm({
  keyIds,
  name,
  onClose,
  onDone,
}: {
  keyIds: string[];
  name: string;
  onClose: () => void;
  onDone: (message: string) => void;
}) {
  const t = useTranslations("budgetRules");
  const write = useWrite();
  const [mode, setMode] = useState<BudgetMode>("set");
  const [amount, setAmount] = useState<number | null>(null);
  const [period, setPeriod] = useState<BudgetPeriod>("monthly");
  const [endsAt, setEndsAt] = useState("");
  const [problem, setProblem] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const input = { mode, amount: amount === null ? "" : String(amount), period, endsAt };
    const found = validatePersonForm(input);
    setProblem(found);
    if (found) return;
    const result = await write.run(() => budgetApi.setOverrides(buildOverrideBody(keyIds, input)));
    if (!result) return;
    const skipped = result.skipped.length
      ? ` ${t("skipped", { count: result.skipped.length })}`
      : "";
    onDone(t("applied", { count: result.updated }) + skipped);
  }

  const shown = problem || (write.error ? `error${write.error}` : "");
  return (
    <Modal
      isOpen
      title={keyIds.length > 1 ? t("personTitleBulk", { count: keyIds.length }) : t("personTitle")}
      onClose={() => !write.pending && onClose()}
    >
      <form onSubmit={(e) => void submit(e)} noValidate className="space-y-4">
        <p className="text-sm text-text-muted">{t("personFor", { name })}</p>
        <PersonFields
          t={t}
          pending={write.pending}
          mode={mode}
          amount={amount}
          period={period}
          endsAt={endsAt}
          setMode={setMode}
          setAmount={setAmount}
          setPeriod={setPeriod}
          setEndsAt={setEndsAt}
        />
        {shown && (
          <p role="alert" className="text-sm text-error">
            {t(shown)}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button variant="ghost" disabled={write.pending} onClick={onClose}>
            {t("cancel")}
          </Button>
          <Button type="submit" loading={write.pending}>
            {t("save")}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
