"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Modal from "@/shared/components/Modal";
import NumberInput from "@/shared/components/NumberInput";
import Notice from "@/shared/components/Notice";
import Select from "@/shared/components/Select";
import { PERIODS, type BudgetPeriod, type Group, type GroupRule, type RuleKind } from "./helpers";

export interface RulePayload {
  groupId: string;
  kind: RuleKind;
  period: BudgetPeriod;
  amountUsd: number;
}

/** i18n key of the first problem, or "". */
export function validateRule(groupId: string, amount: number | null): string {
  if (!groupId) return "invalidGroup";
  if (amount === null || !Number.isFinite(amount) || amount <= 0) return "invalidAmount";
  return "";
}

interface RuleFieldsProps {
  t: ReturnType<typeof useTranslations>;
  rule: GroupRule | null;
  groups: Group[];
  pending: boolean;
  groupId: string;
  kind: RuleKind;
  period: BudgetPeriod;
  amount: number | null;
  picked: Group | undefined;
  setGroupId: (v: string) => void;
  setKind: (v: RuleKind) => void;
  setPeriod: (v: BudgetPeriod) => void;
  setAmount: (v: number | null) => void;
}

function RuleFields(p: RuleFieldsProps) {
  const { t, rule, groups, pending, picked } = p;
  const members = picked?.memberCount;
  return (
    <fieldset disabled={pending} className="space-y-4">
      <Select
        label={t("formGroup")}
        value={p.groupId}
        disabled={Boolean(rule)}
        onChange={(e) => p.setGroupId(e.target.value)}
      >
        <option value="">{t("formGroupPlaceholder")}</option>
        {groups.map((g) => (
          <option key={g.id} value={g.id}>
            {g.isActive ? g.name : t("inactiveOption", { name: g.name })}
          </option>
        ))}
      </Select>
      {picked && !picked.isActive && <p className="text-sm text-warning">{t("inactiveGroup")}</p>}
      {members !== undefined && (
        <p className="text-sm text-text-muted">{t("formMembers", { count: members })}</p>
      )}
      <Select
        label={t("formKind")}
        value={p.kind}
        disabled={Boolean(rule)}
        onChange={(e) => p.setKind(e.target.value as RuleKind)}
      >
        <option value="per_member">{t("formKindPerMember")}</option>
        <option value="pooled">{t("formKindPooled")}</option>
      </Select>
      <NumberInput
        label={t("formAmount")}
        precision={6}
        value={p.amount}
        onValueChange={p.setAmount}
      />
      <Select
        label={t("formPeriod")}
        value={p.period}
        onChange={(e) => p.setPeriod(e.target.value as BudgetPeriod)}
      >
        {PERIODS.map((opt) => (
          <option key={opt} value={opt}>
            {t(`periodOption_${opt}`)}
          </option>
        ))}
      </Select>
    </fieldset>
  );
}

export default function RuleForm({
  rule,
  groups,
  pending,
  error,
  onClose,
  onSave,
}: {
  rule: GroupRule | null;
  groups: Group[];
  pending: boolean;
  error: string;
  onClose: () => void;
  onSave: (payload: RulePayload) => Promise<void>;
}) {
  const t = useTranslations("budgetRules");
  const [groupId, setGroupId] = useState(rule?.scopeId ?? "");
  const [kind, setKind] = useState<RuleKind>(rule?.kind ?? "per_member");
  const [period, setPeriod] = useState<BudgetPeriod>(rule?.period ?? "monthly");
  const [amount, setAmount] = useState<number | null>(rule?.amountUsd ?? null);
  const [problem, setProblem] = useState("");
  const picked = groups.find((g) => g.id === groupId);
  const shown = problem || (error ? `error${error}` : "");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    const found = validateRule(groupId, amount);
    setProblem(found);
    if (!found) await onSave({ groupId, kind, period, amountUsd: amount as number });
  }

  return (
    <Modal isOpen title={t(rule ? "editRule" : "addRule")} onClose={() => !pending && onClose()}>
      <form onSubmit={(e) => void submit(e)} noValidate className="space-y-4">
        <RuleFields
          t={t}
          rule={rule}
          groups={groups}
          pending={pending}
          groupId={groupId}
          kind={kind}
          period={period}
          amount={amount}
          picked={picked}
          setGroupId={setGroupId}
          setKind={setKind}
          setPeriod={setPeriod}
          setAmount={setAmount}
        />
        <Notice variant="info" icon="info">
          {t("formGroupNote")}
        </Notice>
        {shown && (
          <p role="alert" className="text-sm text-error">
            {t(shown)}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button variant="ghost" disabled={pending} onClick={onClose}>
            {t("cancel")}
          </Button>
          <Button type="submit" loading={pending}>
            {t("save")}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
