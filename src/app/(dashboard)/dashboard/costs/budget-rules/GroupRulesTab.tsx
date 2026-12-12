"use client";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@omniroute/ui-kit/table";
import Button from "@/shared/components/Button";
import Badge from "@/shared/components/Badge";
import EmptyState from "@/shared/components/EmptyState";
import Modal from "@/shared/components/Modal";
import Notice from "@/shared/components/Notice";
import RuleForm, { type RulePayload } from "./RuleForm";
import { budgetApi, useGroupRules, useWrite } from "./useBudgetRules";
import { money, type GroupRule } from "./helpers";

function RulesTable({
  rules,
  inactive,
  onEdit,
  onRemove,
}: {
  rules: GroupRule[];
  inactive: Set<string>;
  onEdit: (rule: GroupRule) => void;
  onRemove: (rule: GroupRule) => void;
}) {
  const t = useTranslations("budgetRules");
  const locale = useLocale();
  return (
    <Table scrollLabel={t("tabGroups")} scrollbarLabel={t("tabGroups")}>
      <TableHeader>
        <TableRow>
          <TableHead>{t("colGroup")}</TableHead>
          <TableHead>{t("colType")}</TableHead>
          <TableHead numeric>{t("colAmount")}</TableHead>
          <TableHead>{t("colResets")}</TableHead>
          <TableHead numeric>{t("colMembers")}</TableHead>
          <TableHead align="end">
            <span className="sr-only">{t("colActions")}</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rules.map((rule) => (
          <TableRow key={rule.id}>
            <TableCell>
              {rule.groupName}{" "}
              {inactive.has(rule.scopeId) && (
                <Badge variant="warning" size="sm">
                  {t("inactiveGroup")}
                </Badge>
              )}
            </TableCell>
            <TableCell>{t(rule.kind === "pooled" ? "kindPooled" : "kindPerMember")}</TableCell>
            <TableCell numeric>{money(rule.amountUsd ?? 0, locale)}</TableCell>
            <TableCell>{t(`resets_${rule.period}`)}</TableCell>
            <TableCell numeric>{rule.memberCount}</TableCell>
            <TableCell align="end" className="whitespace-nowrap">
              <Button size="2xs" variant="ghost" onClick={() => onEdit(rule)}>
                {t("edit")}
              </Button>
              <Button size="2xs" variant="destructive-ghost" onClick={() => onRemove(rule)}>
                {t("deleteRule")}
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function DeleteRuleModal({
  rule,
  pending,
  error,
  onClose,
  onConfirm,
}: {
  rule: GroupRule;
  pending: boolean;
  error: string;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const t = useTranslations("budgetRules");
  return (
    <Modal isOpen title={t("deleteTitle")} onClose={() => !pending && onClose()}>
      <p className="mb-4 text-sm">{t("deleteBody", { group: rule.groupName })}</p>
      {error && (
        <p role="alert" className="mb-2 text-sm text-error">
          {t(`error${error}`)}
        </p>
      )}
      <div className="flex justify-end gap-2">
        <Button variant="ghost" disabled={pending} onClick={() => onClose()}>
          {t("cancel")}
        </Button>
        <Button variant="danger" loading={pending} onClick={() => onConfirm()}>
          {t("deleteConfirm")}
        </Button>
      </div>
    </Modal>
  );
}

function LoadErrorNotice({ error, onRetry }: { error: string; onRetry: () => void }) {
  const t = useTranslations("budgetRules");
  return (
    <Notice variant="critical" icon="error">
      {t(`error${error}`)}{" "}
      <Button size="2xs" variant="outline" onClick={onRetry}>
        {t("retry")}
      </Button>
    </Notice>
  );
}

export default function GroupRulesTab() {
  const t = useTranslations("budgetRules");
  const { rules, groups, loading, error, reload } = useGroupRules();
  const write = useWrite();
  const [form, setForm] = useState<{ rule: GroupRule | null } | null>(null);
  const [removing, setRemoving] = useState<GroupRule | null>(null);
  const inactive = new Set(groups.filter((g) => !g.isActive).map((g) => g.id));

  function open(rule: GroupRule | null) {
    write.setError("");
    setForm({ rule });
  }
  async function save(payload: RulePayload) {
    const target = form?.rule;
    const done = await write.run(async () => {
      if (target) await budgetApi.updateRule(target.id, payload);
      else await budgetApi.createRule(payload);
      await reload();
      return true;
    });
    if (done) setForm(null);
  }
  async function confirmDelete() {
    if (!removing) return;
    const id = removing.id;
    const done = await write.run(async () => {
      await budgetApi.deleteRule(id);
      await reload();
      return true;
    });
    if (done) setRemoving(null);
  }

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-text-muted">{t("groupsIntro")}</p>
        <Button icon="add" onClick={() => open(null)} disabled={groups.length === 0}>
          {t("addRule")}
        </Button>
      </div>
      {error && <LoadErrorNotice error={error} onRetry={() => void reload()} />}
      {loading && rules.length === 0 && !error ? (
        <p role="status" className="text-sm text-text-muted">
          {t("loading")}
        </p>
      ) : rules.length === 0 && !error ? (
        <EmptyState
          layout="inline"
          border="dashed"
          title={t(groups.length === 0 ? "groupsEmptyNoGroups" : "groupsEmpty")}
        />
      ) : (
        rules.length > 0 && (
          <RulesTable rules={rules} inactive={inactive} onEdit={open} onRemove={setRemoving} />
        )
      )}
      {form && (
        <RuleForm
          rule={form.rule}
          groups={groups}
          pending={write.pending}
          error={write.error}
          onClose={() => setForm(null)}
          onSave={save}
        />
      )}
      {removing && (
        <DeleteRuleModal
          rule={removing}
          pending={write.pending}
          error={write.error}
          onClose={() => setRemoving(null)}
          onConfirm={() => void confirmDelete()}
        />
      )}
    </section>
  );
}
