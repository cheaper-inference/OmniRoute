"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { PageHeader } from "@omniroute/ui-kit/page-header";
import Button from "@/shared/components/Button";
import GroupRulesTab from "./GroupRulesTab";
import PeopleTab from "./PeopleTab";

type Tab = "groups" | "people";

export default function BudgetRulesPageClient() {
  const tSidebar = useTranslations("sidebar");
  const tHeader = useTranslations("header");
  const t = useTranslations("budgetRules");
  const [tab, setTab] = useState<Tab>("groups");
  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        compact
        title={tSidebar("costsBudgetRules")}
        description={tHeader("costsBudgetRulesDescription")}
      />
      <div role="tablist" className="flex gap-2">
        {(["groups", "people"] as const).map((id) => (
          <Button
            key={id}
            role="tab"
            aria-selected={tab === id}
            variant={tab === id ? "primary" : "ghost"}
            onClick={() => setTab(id)}
          >
            {t(id === "groups" ? "tabGroups" : "tabPeople")}
          </Button>
        ))}
      </div>
      {tab === "groups" ? <GroupRulesTab /> : <PeopleTab />}
    </div>
  );
}
