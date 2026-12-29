"use client";

import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { PageHeader } from "@omniroute/ui-kit/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@omniroute/ui-kit/tabs";

import ModalityBridgeAudioTab from "@/app/(dashboard)/dashboard/settings/components/modalityBridge/ModalityBridgeAudioTab";
import ModalityBridgeVideoTab from "@/app/(dashboard)/dashboard/settings/components/modalityBridge/ModalityBridgeVideoTab";
import ModalityBridgeVisionTab from "@/app/(dashboard)/dashboard/settings/components/modalityBridge/ModalityBridgeVisionTab";

import { useSettingsTabQuery } from "../useSettingsTabQuery";

type TabId = "vision" | "audio" | "video";

const TABS: ReadonlyArray<{ id: TabId; labelKey: string }> = [
  { id: "vision", labelKey: "modalityBridgeVisionTab" },
  { id: "audio", labelKey: "modalityBridgeAudioTab" },
  { id: "video", labelKey: "modalityBridgeVideoTab" },
];

function ModalityBridgePageContent() {
  const t = useTranslations("settings");
  const tSidebar = useTranslations("sidebar");
  const { activeTab, handleTabChange } = useSettingsTabQuery<TabId>(TABS, "vision");

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        compact
        title={tSidebar("settingsModalityBridge")}
        description={t("modalityBridgeIntro")}
      />
      <Tabs variant="underline" value={activeTab} onValueChange={handleTabChange}>
        <TabsList
          aria-label={t("modalityBridgeSubTabsAria")}
          className="max-w-full overflow-x-auto"
        >
          {TABS.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id}>
              {t(tab.labelKey)}
            </TabsTrigger>
          ))}
        </TabsList>
        {TABS.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="pt-4">
            {tab.id === "vision" && <ModalityBridgeVisionTab />}
            {tab.id === "audio" && <ModalityBridgeAudioTab />}
            {tab.id === "video" && <ModalityBridgeVideoTab />}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

export default function ModalityBridgePage() {
  return (
    <Suspense fallback={null}>
      <ModalityBridgePageContent />
    </Suspense>
  );
}
