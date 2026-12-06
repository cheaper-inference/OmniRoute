"use client";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Badge from "@/shared/components/Badge";
import EmptyState from "@/shared/components/EmptyState";
import Modal from "@/shared/components/Modal";
import Notice from "@/shared/components/Notice";
import RuleForm, { type RulePayload } from "./RuleForm";
import { budgetApi, useGroupRules, useWrite } from "./useBudgetRules";
import { money, type GroupRule } from "./helpers";

export default function GroupRulesTab() {
  const t = useTranslations("budgetRules");
  const locale = useLocale();
  const { rules, groups, loading, error, reload } = useGroupRules();
  const write = useWrite();
  const [form, setForm] = useState<{ rule: GroupRule | null } | null>(null);
  const [removing, setRemoving] = useState<GroupRule | null>(null);
  const memberCounts = Object.fromEntries(rules.map((r) => [r.scopeId, r.memberCount]));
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
      {error && (
        <Notice variant="critical" icon="error">
          {t(`error${error}`)}{" "}
          <Button size="2xs" variant="outline" onClick={() => void reload()}>
            {t("retry")}
          </Button>
        </Notice>
      )}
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
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-text-muted">
                  <th className="py-2 pr-3">{t("colGroup")}</th>
                  <th className="py-2 pr-3">{t("colType")}</th>
                  <th className="py-2 pr-3">{t("colAmount")}</th>
                  <th className="py-2 pr-3">{t("colResets")}</th>
                  <th className="py-2 pr-3">{t("colMembers")}</th>
                  <th className="py-2">
                    <span className="sr-only">{t("colActions")}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rules.map((rule) => (
                  <tr key={rule.id} className="border-t border-border">
                    <td className="py-2 pr-3 font-medium">
                      {rule.groupName}{" "}
                      {inactive.has(rule.scopeId) && (
                        <Badge variant="warning" size="sm">
                          {t("inactiveGroup")}
                        </Badge>
                      )}
                    </td>
                    <td className="py-2 pr-3">
                      {t(rule.kind === "pooled" ? "kindPooled" : "kindPerMember")}
                    </td>
                    <td className="py-2 pr-3">{money(rule.amountUsd ?? 0, locale)}</td>
                    <td className="py-2 pr-3">{t(`resets_${rule.period}`)}</td>
                    <td className="py-2 pr-3">{rule.memberCount}</td>
                    <td className="py-2 text-right whitespace-nowrap">
                      <Button size="2xs" variant="ghost" onClick={() => open(rule)}>
                        {t("edit")}
                      </Button>
                      <Button
                        size="2xs"
                        variant="destructive-ghost"
                        onClick={() => setRemoving(rule)}
                      >
                        {t("deleteRule")}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
      {form && (
        <RuleForm
          rule={form.rule}
          groups={groups}
          memberCounts={memberCounts}
          pending={write.pending}
          error={write.error}
          onClose={() => setForm(null)}
          onSave={save}
        />
      )}
      {removing && (
        <Modal isOpen title={t("deleteTitle")} onClose={() => !write.pending && setRemoving(null)}>
          <p className="mb-4 text-sm">{t("deleteBody", { group: removing.groupName })}</p>
          {write.error && (
            <p role="alert" className="mb-2 text-sm text-error">
              {t(`error${write.error}`)}
            </p>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="ghost" disabled={write.pending} onClick={() => setRemoving(null)}>
              {t("cancel")}
            </Button>
            <Button variant="danger" loading={write.pending} onClick={() => void confirmDelete()}>
              {t("deleteConfirm")}
            </Button>
          </div>
        </Modal>
      )}
    </section>
  );
}
