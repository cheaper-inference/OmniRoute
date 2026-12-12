"use client";
import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { PageHeader } from "@omniroute/ui-kit/page-header";
import { Tabs, TabsList, TabsTrigger } from "@omniroute/ui-kit/tabs";
import { isOutstanding } from "@/shared/orchestration/activity";
import { useLiveComboStatus } from "@/hooks/useLiveDashboard";
import { useProviderBreakerHealth } from "@/hooks/useProviderBreakerHealth";
import { useOrchestrationSnapshot } from "./hooks/useOrchestrationSnapshot";
import { activityKey } from "./model/activityInbox";
import { ActivityTab } from "./tabs/ActivityTab";
import { AgentsTab } from "./tabs/AgentsTab";
import { RoutingTab } from "./tabs/RoutingTab";
import { OverviewTab } from "./tabs/OverviewTab";
import { HistoryTab } from "./tabs/HistoryTab";
import { OrchestrationDrawer } from "./drawer/OrchestrationDrawer";
import { OrchestrationToolbar } from "./OrchestrationToolbar";
import { collectProviderKeys, filterSnapshot } from "./model/filterSnapshot";
import { parseCsvSet, toggleCsv } from "./model/urlParams";
import type { OrchFilter } from "./model/filterSnapshot";
import { ORCH_STATES } from "./model/orchestrationTypes";
import type { OrchSource, OrchState } from "./model/orchestrationTypes";

const TABS = ["agents", "routing", "overview", "history", "activity"] as const;
type Tab = (typeof TABS)[number];

const VALID_STATES: ReadonlySet<OrchState> = new Set(ORCH_STATES);
const VALID_SOURCES: ReadonlySet<OrchSource> = new Set(["cloud-agent", "a2a", "conductor"]);

const TAB_KEY: Record<Tab, string> = {
  agents: "tabAgents",
  routing: "tabRouting",
  overview: "tabOverview",
  history: "tabHistory",
  activity: "tabActivity",
};

/**
 * The page's entire URL state (tab / selected node / filters / collapsed groups) plus the
 * writer that patches it back into the query string. Pure derivation over
 * `useSearchParams` — no state of its own, so the URL stays the single source of truth.
 */
function useOrchUrlState() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const tab: Tab = (TABS as readonly string[]).includes(params.get("tab") ?? "")
    ? (params.get("tab") as Tab)
    : "agents";
  const qParam = params.get("q") ?? "";
  const stateParam = params.get("state");
  const sourceParam = params.get("source");
  const providerParam = params.get("provider");
  const collapsedParam = params.get("collapsed");

  const setParams = useCallback(
    (patch: Record<string, string | null>) => {
      const next = new URLSearchParams(params.toString());
      for (const [k, v] of Object.entries(patch)) v === null ? next.delete(k) : next.set(k, v);
      router.replace(`${pathname}?${next.toString()}`, { scroll: false });
    },
    [params, pathname, router]
  );

  const filter: OrchFilter = useMemo(
    () => ({
      q: qParam,
      states: parseCsvSet(stateParam, VALID_STATES),
      sources: parseCsvSet(sourceParam, VALID_SOURCES),
      providers: parseCsvSet<string>(providerParam),
    }),
    [qParam, stateParam, sourceParam, providerParam]
  );
  const collapsed = useMemo(() => parseCsvSet(collapsedParam, VALID_SOURCES), [collapsedParam]);

  return { tab, nodeId: params.get("node"), filter, collapsed, setParams };
}

function useOrchestrationPage() {
  const { tab, nodeId, filter, collapsed, setParams } = useOrchUrlState();

  const {
    snapshot,
    showCompleted,
    setShowCompleted,
    refetch,
    activity,
    activityNodes = [],
  } = useOrchestrationSnapshot();

  const filtered = useMemo(() => filterSnapshot(snapshot, filter), [snapshot, filter]);
  const providerKeys = useMemo(() => collectProviderKeys(snapshot), [snapshot]);

  const onToggleCollapse = useCallback(
    (s: OrchSource) => setParams({ collapsed: toggleCsv(collapsed, s) }),
    [collapsed, setParams]
  );
  const closeDrawer = useCallback(() => setParams({ node: null }), [setParams]);
  const onActionDone = useCallback(
    (newNodeId?: string) => {
      refetch();
      if (newNodeId) setParams({ node: newNodeId });
    },
    [refetch, setParams]
  );
  const clearFilters = useCallback(
    () => setParams({ q: null, state: null, source: null, provider: null }),
    [setParams]
  );

  const nodes = tab === "activity" ? activityNodes : snapshot.nodes;
  const selectedNode = nodeId ? (nodes.find((n) => n.id === nodeId) ?? null) : null;
  const current = activity?.inbox.items.find((item) => activityKey(item) === nodeId);
  const busy = activity?.inbox.items.some((item) => isOutstanding(item.status));
  const source = snapshot.sources.find((s) => s.source === selectedNode?.source);
  const onNodeClick = (id: string) =>
    id.startsWith("overflow:")
      ? setParams({ tab: "overview", node: null })
      : setParams({ node: id });
  // History renders its own local-state drawer (HistoryTab.tsx) over persisted runs that
  // generally are not present in the live snapshot `?node=` resolves against — so switching to
  // it must drop `?node=` (otherwise the page-level drawer below would still open once its tab
  // becomes active again) and the page-level drawer itself must not render while History is
  // active (it is a fixed overlay with an `inset-0` backdrop that would otherwise sit on top of
  // the History grid, including on a deep link like `?tab=history&node=<id>`).
  const onSelectTab = useCallback(
    (tb: Tab) =>
      setParams(tb === "history" || tb === "activity" ? { tab: tb, node: null } : { tab: tb }),
    [setParams]
  );

  return {
    tab,
    filter,
    collapsed,
    setParams,
    activity,
    activityNodes,
    showCompleted,
    setShowCompleted,
    filtered,
    providerKeys,
    onToggleCollapse,
    closeDrawer,
    onActionDone,
    clearFilters,
    selectedNode,
    current,
    busy,
    source,
    onNodeClick,
    onSelectTab,
  };
}

function ActiveTab({ page }: { page: ReturnType<typeof useOrchestrationPage> }) {
  const {
    tab,
    filter,
    collapsed,
    setParams,
    activity,
    activityNodes,
    showCompleted,
    setShowCompleted,
    filtered,
    providerKeys,
    onToggleCollapse,
    clearFilters,
    onNodeClick,
  } = page;
  const { comboEvents, activeCombos, isConnected } = useLiveComboStatus();
  const { providerHealth, connectionHealth } = useProviderBreakerHealth();
  return (
    <div className="flex-1 min-h-0 flex flex-col gap-2">
      {(tab === "agents" || tab === "overview") && (
        <OrchestrationToolbar filter={filter} providerKeys={providerKeys} setParams={setParams} />
      )}
      <div className="flex-1 min-h-0">
        {tab === "agents" && (
          <AgentsTab
            snapshot={filtered}
            onNodeClick={onNodeClick}
            showCompleted={showCompleted}
            onToggleCompleted={setShowCompleted}
            collapsed={collapsed}
            onToggleCollapse={onToggleCollapse}
            filter={filter}
            onClearFilters={clearFilters}
          />
        )}
        {tab === "routing" && (
          <RoutingTab
            comboEvents={comboEvents}
            combos={[...activeCombos]}
            isConnected={isConnected}
            providerHealth={providerHealth}
            connectionHealth={connectionHealth}
          />
        )}
        {tab === "overview" && (
          <OverviewTab
            snapshot={filtered}
            comboEvents={comboEvents}
            onCardClick={(id) => setParams({ node: id })}
            onSeeInGraph={(id) => setParams({ tab: "agents", node: id })}
          />
        )}
        {tab === "history" && <HistoryTab />}
        {tab === "activity" && activity && (
          <ActivityTab
            key={activity.inbox.owner}
            {...activity}
            onOpen={onNodeClick}
            available={new Set(activityNodes.map((node) => node.id))}
          />
        )}
      </div>
    </div>
  );
}

/** The tab strip. Presentation only — selecting a tab writes it back to the URL. */
function TabList({
  tab,
  t,
  onSelect,
}: {
  tab: Tab;
  t: ReturnType<typeof useTranslations>;
  onSelect: (tab: Tab) => void;
}) {
  return (
    <Tabs variant="underline" value={tab} onValueChange={(next) => onSelect(next as Tab)}>
      <TabsList className="max-w-full overflow-x-auto">
        {TABS.map((tb) => (
          // No TabsContent: the panels below are rendered by the page itself.
          <TabsTrigger key={tb} value={tb} aria-controls={undefined}>
            {t(TAB_KEY[tb])}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

export default function OrchestrationPageClient() {
  const t = useTranslations("orchestration");
  const tSidebar = useTranslations("sidebar");
  const page = useOrchestrationPage();
  const {
    tab,
    activity,
    closeDrawer,
    onActionDone,
    selectedNode,
    current,
    busy,
    source,
    onSelectTab,
  } = page;
  return (
    <div
      data-desktop-busy={busy ? "true" : undefined}
      className="flex flex-col h-[calc(100dvh-6rem)] min-h-[480px] p-4 gap-3"
    >
      <PageHeader compact title={tSidebar("orchestration")} />
      <div role="status" className="text-xs text-text-muted empty:hidden">
        {!!activity?.inbox.notices && t("inbox.notices", { count: activity.inbox.notices })}
      </div>
      <TabList tab={tab} t={t} onSelect={onSelectTab} />
      <ActiveTab page={page} />
      {/* A successful repeat hands back the CANVAS id of the task it created: refetch, then
          focus it (`?node=`) so the operator lands on the new run instead of staring at the
          finished one. No id (approve/cancel, or a creation response without one) keeps the
          current selection. The History tab renders its own drawer and deliberately does NOT
          navigate (HistoryTab.tsx) — its runs are not addressable in the live snapshot. */}
      {tab !== "history" && (
        <OrchestrationDrawer
          node={selectedNode}
          item={current}
          stale={!!source && (!source.ok || source.offline)}
          onCancellationRequested={activity?.requestCancellation}
          onClose={closeDrawer}
          onActionDone={onActionDone}
        />
      )}
    </div>
  );
}
