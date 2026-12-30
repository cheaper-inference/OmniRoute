"use client";

import { useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@omniroute/ui-kit/table";
import Icon from "@/shared/components/Icon";
import Notice from "@/shared/components/Notice";
import { Spinner } from "@/shared/components/Loading";
import { Card, Badge, Button, Input, Select, Modal } from "@/shared/components";
import EmptyState from "@/shared/components/EmptyState";
import { FileTrigger } from "@/shared/components/FileInput";
import GuardedAction from "@/shared/components/GuardedAction";
import InfoTooltip from "@/shared/components/InfoTooltip";
import Pager from "@/shared/components/Pager";
import EditMemoryModal from "../EditMemoryModal";
import AssignMemoryKeyModal from "../AssignMemoryKeyModal";
import {
  isMemoryInjectable,
  parseMemoryApiKeyOptions,
  resolveImportApiKeyId,
  type MemoryApiKeyOption,
} from "../memoryApiKeys";

interface Memory {
  id: string;
  apiKeyId: string;
  sessionId: string | null;
  type: "factual" | "episodic" | "procedural" | "semantic";
  key: string;
  content: string;
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  expiresAt: string | null;
}

interface MemoryStats {
  totalEntries: number;
  tokensUsed: number;
  hitRate: number;
  cacheStats?: { hits: number; misses: number };
}

const TYPE_TOOLTIPS: Record<string, string> = {
  factual: "memory.tooltip.factual",
  episodic: "memory.tooltip.episodic",
  procedural: "memory.tooltip.procedural",
  semantic: "memory.tooltip.semantic",
};

function getTypeColor(type: string): "info" | "success" | "warning" | "error" | "default" {
  switch (type) {
    case "factual":
      return "info";
    case "episodic":
      return "success";
    case "procedural":
      return "warning";
    case "semantic":
      return "error";
    default:
      return "default";
  }
}

export default function MemoriesTab() {
  const t = useTranslations("memory");
  const tCommon = useTranslations("common");
  const [memories, setMemories] = useState<Memory[]>([]);
  const [stats, setStats] = useState<MemoryStats>({
    totalEntries: 0,
    tokensUsed: 0,
    hitRate: 0,
    cacheStats: { hits: 0, misses: 0 },
  });
  const [filterType, setFilterType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [health, setHealth] = useState<{ working: boolean; latencyMs: number } | null>(null);
  const [checkingHealth, setCheckingHealth] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [newMemory, setNewMemory] = useState<Partial<Memory>>({
    type: "factual",
    key: "",
    content: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editTarget, setEditTarget] = useState<Memory | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [assignTarget, setAssignTarget] = useState<Memory | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [summarizeDialogOpen, setSummarizeDialogOpen] = useState(false);
  const [summarizeCandidates, setSummarizeCandidates] = useState<string[]>([]);
  const [summarizeDryRunLoading, setSummarizeDryRunLoading] = useState(false);
  const [summarizeRunLoading, setSummarizeRunLoading] = useState(false);
  const [importStatus, setImportStatus] = useState<string>("");
  // Memories are injected per API key (#23114): `null` until the key list has loaded.
  const [apiKeys, setApiKeys] = useState<MemoryApiKeyOption[] | null>(null);
  const [apiKeysFailed, setApiKeysFailed] = useState(false);
  const [apiKeysAttempt, setApiKeysAttempt] = useState(0);
  const [importKeyId, setImportKeyId] = useState("");
  const knownKeyIds = apiKeys ? new Set(apiKeys.map((k) => k.id)) : null;
  const hasNoApiKeys = apiKeys?.length === 0;
  const keyName = (id: string) => apiKeys?.find((k) => k.id === id)?.name ?? id;

  useEffect(() => {
    let cancelled = false;
    fetch("/api/keys")
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((data) => {
        if (cancelled) return;
        setApiKeysFailed(!data);
        if (data) setApiKeys(parseMemoryApiKeyOptions(data));
      });
    return () => {
      cancelled = true;
    };
  }, [apiKeysAttempt]);

  // Save and Import both wait for a key, so a list that did not load has to say so in both places.
  const apiKeysErrorNotice = apiKeysFailed && (
    <Notice variant="critical" icon="error" data-testid="memory-api-keys-error">
      {t("apiKeysLoadError")}{" "}
      <Button size="2xs" variant="outline" onClick={() => setApiKeysAttempt((n) => n + 1)}>
        {tCommon("retry")}
      </Button>
    </Notice>
  );

  const fetchMemories = useCallback(async () => {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "20",
      });
      if (filterType !== "all") params.append("type", filterType);
      if (searchQuery) params.append("q", searchQuery);

      const response = await fetch(`/api/memory?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        setMemories(data.data || []);
        setTotalPages(data.totalPages || 1);
        setTotal(data.total || 0);
        setStats({
          totalEntries: data.stats?.total ?? data.total ?? 0,
          tokensUsed: data.stats?.tokensUsed ?? 0,
          hitRate: data.stats?.hitRate ?? 0,
          cacheStats: data.stats?.cacheStats ?? { hits: 0, misses: 0 },
        });
      }
    } catch (error) {
      console.error("Failed to fetch memories:", error);
    } finally {
      setIsLoading(false);
    }
  }, [page, filterType, searchQuery]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMemories();
    }, 300);
    return () => clearTimeout(timer);
  }, [fetchMemories]);

  const handleDelete = async (id: string) => {
    try {
      await fetch(`/api/memory/${id}`, { method: "DELETE" });
      setMemories((ms) => ms.filter((m) => m.id !== id));
      setDeleteConfirmId(null);
    } catch (error) {
      console.error("Failed to delete memory:", error);
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(memories, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `memory-export-${new Date().toISOString()}.json`;
    try {
      document.body.appendChild(link);
      link.click();
    } finally {
      link.remove();
      URL.revokeObjectURL(url);
    }
  };

  const handleImportFile = async (file: File) => {
    if (!importKeyId) return;
    setIsSubmitting(true);
    setImportStatus("");
    let skipped = 0;
    let imported = 0;
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      const memoriesToImport = Array.isArray(data) ? data : [data];

      // Plan 21 fix: validate each entry against the canonical type enum
      // before POSTing. Previously only key/content presence was checked, so
      // entries with invalid `type` (e.g. legacy "user") reached the backend
      // and counted as skipped without a clear local reason.
      const VALID_TYPES = new Set(["factual", "episodic", "procedural", "semantic"]);
      for (const m of memoriesToImport) {
        if (!m || typeof m !== "object") {
          skipped++;
          continue;
        }
        const key = typeof m.key === "string" ? m.key.trim() : "";
        const content = typeof m.content === "string" ? m.content : "";
        if (!key || !content) {
          skipped++;
          continue;
        }
        const type = typeof m.type === "string" && VALID_TYPES.has(m.type) ? m.type : "factual";
        const metadata =
          m.metadata && typeof m.metadata === "object" && !Array.isArray(m.metadata)
            ? m.metadata
            : {};
        const apiKeyId = resolveImportApiKeyId(m, knownKeyIds ?? new Set(), importKeyId);
        const res = await fetch("/api/memory", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type,
            key,
            content,
            metadata,
            apiKeyId,
            // The API updates a memory whose key already exists, and erases what is left out.
            sessionId: typeof m.sessionId === "string" ? m.sessionId : "",
            expiresAt: m.expiresAt || null,
          }),
        });
        if (res.ok) imported++;
        else skipped++;
      }
      fetchMemories();
      setImportStatus(t("importResult", { imported, skipped }));
    } catch {
      setImportStatus(t("importError"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddMemory = async () => {
    if (!newMemory.key || !newMemory.content || !newMemory.apiKeyId) return;
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/memory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMemory),
      });
      if (response.ok) {
        setAddDialogOpen(false);
        setNewMemory((m) => ({ type: "factual", key: "", content: "", apiKeyId: m.apiKeyId }));
        fetchMemories();
      }
    } catch (error) {
      console.error("Failed to add memory:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const checkHealth = async () => {
    setCheckingHealth(true);
    try {
      const res = await fetch("/api/memory/health");
      if (res.ok) {
        setHealth(await res.json());
      }
    } catch {
      setHealth(null);
    } finally {
      setCheckingHealth(false);
    }
  };

  // Auto-run health check on mount + poll every 30s, so the indicator reflects
  // engine health without requiring a manual click.
  useEffect(() => {
    void (async () => {
      await checkHealth();
    })();
    const id = setInterval(() => {
      void checkHealth();
    }, 30_000);
    return () => clearInterval(id);
  }, []);

  const openEdit = (m: Memory) => {
    setEditTarget(m);
    setEditOpen(true);
  };

  const handleCompactDryRun = async () => {
    setSummarizeDryRunLoading(true);
    try {
      const res = await fetch("/api/memory/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dryRun: true, olderThanDays: 30 }),
      });
      const data = await res.json().catch(() => null);
      const candidates: string[] = Array.isArray(data?.candidates)
        ? data.candidates.map((c: { key?: string }) => c?.key ?? String(c))
        : [];
      setSummarizeCandidates(candidates);
      setSummarizeDialogOpen(true);
    } catch {
      setSummarizeCandidates([]);
      setSummarizeDialogOpen(true);
    } finally {
      setSummarizeDryRunLoading(false);
    }
  };

  const handleCompactConfirm = async () => {
    setSummarizeRunLoading(true);
    try {
      await fetch("/api/memory/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dryRun: false, olderThanDays: 30 }),
      });
      setSummarizeDialogOpen(false);
      fetchMemories();
    } catch {
      setSummarizeDialogOpen(false);
    } finally {
      setSummarizeRunLoading(false);
    }
  };

  const showHitRate = (stats.cacheStats?.hits ?? 0) + (stats.cacheStats?.misses ?? 0) > 0;

  if (isLoading) {
    return (
      <div
        role="status"
        aria-label={t("loading")}
        className="flex items-center justify-center h-32"
      >
        <Spinner decorative size="lg" className="text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex items-center justify-end gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          {health !== null && (
            <span
              className={`inline-block w-3 h-3 rounded-full ${health.working ? "bg-success" : "bg-error"}`}
              title={
                health.working
                  ? t("pipelineOk", { latencyMs: health.latencyMs })
                  : t("pipelineError")
              }
            />
          )}
          {health === null && !checkingHealth && (
            <span
              className="inline-block w-3 h-3 rounded-full bg-surface-2"
              title={t("healthUnknown")}
            />
          )}
          <Button variant="outline" size="sm" onClick={checkHealth} disabled={checkingHealth}>
            {checkingHealth ? t("checkingHealth") : t("checkHealth")}
          </Button>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={handleExport}>
            {t("export")}
          </Button>
          {/* The pick imports at once: the kit FileTrigger opens the picker from the button, which
              also shows the import's loading state. */}
          <Select
            value={importKeyId}
            aria-label={t("importApiKey")}
            data-testid="memory-import-key"
            onChange={(e) => setImportKeyId(e.target.value)}
          >
            <option value="">{t("importApiKey")}</option>
            {(apiKeys ?? []).map((k) => (
              <option key={k.id} value={k.id}>
                {k.name}
              </option>
            ))}
          </Select>
          <FileTrigger accept=".json" onFilesChange={(files) => void handleImportFile(files[0])}>
            <Button
              variant="outline"
              size="sm"
              loading={isSubmitting}
              disabled={!importKeyId}
              data-testid="memory-import"
            >
              {t("import")}
            </Button>
          </FileTrigger>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCompactDryRun}
            loading={summarizeDryRunLoading}
          >
            {t("compactOld")}
          </Button>
          <Button size="sm" onClick={() => setAddDialogOpen(true)}>
            {t("addMemory")}
          </Button>
        </div>
      </div>

      {apiKeysErrorNotice}
      {hasNoApiKeys && (
        <Notice variant="info" data-testid="memory-no-api-keys">
          {t("noApiKeysHint")}
        </Notice>
      )}
      {importStatus && <Notice>{importStatus}</Notice>}

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-text-muted">{t("totalEntries")}</span>
              <InfoTooltip text={t("tooltip.totalEntries")} />
            </div>
            <div className="text-2xl font-semibold">{stats.totalEntries}</div>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-text-muted">{t("tokensUsed")}</span>
              <InfoTooltip text={t("tooltip.tokensUsed")} />
            </div>
            <div className="text-2xl font-semibold">{(stats.tokensUsed ?? 0).toLocaleString()}</div>
          </div>
        </Card>
        {showHitRate && (
          <Card>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-text-muted">{t("hitRate")}</span>
                <InfoTooltip text={t("tooltip.hitRate")} />
              </div>
              <div className="text-2xl font-semibold">
                {((stats.hitRate ?? 0) * 100).toFixed(1)}%
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Memories table */}
      <Card>
        <div className="p-4">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="ci-heading" data-size="lg">
              {t("memories")}
            </h2>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                icon="search"
                placeholder={t("search")}
                aria-label={t("search")}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                className="sm:w-64"
              />
              <Select
                value={filterType}
                aria-label={t("type")}
                onChange={(e) => {
                  setFilterType(e.target.value);
                  setPage(1);
                }}
              >
                <option value="all">{t("allTypes")}</option>
                <option value="factual">{t("factual")}</option>
                <option value="episodic">{t("episodic")}</option>
                <option value="procedural">{t("procedural")}</option>
                <option value="semantic">{t("semantic")}</option>
              </Select>
            </div>
          </div>

          {memories.length === 0 ? (
            <div data-testid="memories-empty-state">
              <EmptyState
                icon="psychology"
                title={t("emptyState.title")}
                description={t("emptyState.description")}
                actionLabel={t("addMemory")}
                onAction={() => setAddDialogOpen(true)}
              />
            </div>
          ) : (
            <>
              <Table aria-label={t("memories")} scrollbarLabel={t("memories")} variant="plain">
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("type")}</TableHead>
                    <TableHead>{t("key")}</TableHead>
                    <TableHead>{t("apiKey")}</TableHead>
                    <TableHead>{t("content")}</TableHead>
                    <TableHead>{t("created")}</TableHead>
                    <TableHead>{t("actions")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {memories.map((memory) => (
                    <TableRow key={memory.id}>
                      <TableCell>
                        <Badge
                          variant={getTypeColor(memory.type)}
                          title={t(
                            TYPE_TOOLTIPS[memory.type]?.replace("memory.", "") ?? memory.type
                          )}
                        >
                          {t(memory.type)}
                        </Badge>
                      </TableCell>
                      <TableCell>{memory.key}</TableCell>
                      <TableCell data-testid={`memory-api-key-${memory.id}`}>
                        {isMemoryInjectable(memory.apiKeyId, knownKeyIds) ? (
                          keyName(memory.apiKeyId)
                        ) : (
                          <Badge variant="warning" title={t("notInjectedHint")}>
                            {t("notInjected")}
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="max-w-md truncate text-text-muted">
                        {memory.content}
                      </TableCell>
                      <TableCell className="text-xs text-text-muted">
                        {new Date(memory.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {!isMemoryInjectable(memory.apiKeyId, knownKeyIds) && (
                            <GuardedAction
                              variant="outline"
                              size="sm"
                              data-testid={`assign-memory-key-${memory.id}`}
                              disabled={!apiKeys && !apiKeysFailed}
                              reason={
                                hasNoApiKeys
                                  ? t("noApiKeysHint")
                                  : apiKeysFailed
                                    ? t("apiKeysLoadError")
                                    : undefined
                              }
                              onClick={() => setAssignTarget(memory)}
                            >
                              {t("assignApiKey")}
                            </GuardedAction>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            data-testid={`edit-memory-${memory.id}`}
                            onClick={() => openEdit(memory)}
                            title={t("editMemory")}
                            aria-label={t("editMemory")}
                          >
                            <Icon name="edit" size={16} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            data-testid={`delete-memory-${memory.id}`}
                            onClick={() => setDeleteConfirmId(memory.id)}
                          >
                            {t("delete")}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-text-muted">
                  {t("pageInfo", { page, totalPages, total })}
                </div>
                <Pager page={page} pageCount={totalPages} onPageChange={setPage} />
              </div>
            </>
          )}
        </div>
      </Card>

      {/* Add Memory Modal */}
      <Modal
        isOpen={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
        title={t("addMemory")}
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setAddDialogOpen(false)}
              disabled={isSubmitting}
            >
              {t("cancel")}
            </Button>
            <Button
              onClick={handleAddMemory}
              loading={isSubmitting}
              disabled={!newMemory.key || !newMemory.content || !newMemory.apiKeyId}
            >
              {t("save")}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          {apiKeysErrorNotice}
          <Select
            label={t("apiKey")}
            value={newMemory.apiKeyId ?? ""}
            onChange={(e) => setNewMemory({ ...newMemory, apiKeyId: e.target.value })}
            className="w-full"
            hint={hasNoApiKeys ? t("noApiKeysHint") : undefined}
            data-testid="memory-add-key"
          >
            <option value="">{t("selectApiKey")}</option>
            {(apiKeys ?? []).map((k) => (
              <option key={k.id} value={k.id}>
                {k.name}
              </option>
            ))}
          </Select>
          <Select
            label={t("type")}
            value={newMemory.type}
            onChange={(e) => setNewMemory({ ...newMemory, type: e.target.value as Memory["type"] })}
            className="w-full"
          >
            <option value="factual">{t("factual")}</option>
            <option value="episodic">{t("episodic")}</option>
            <option value="procedural">{t("procedural")}</option>
            <option value="semantic">{t("semantic")}</option>
          </Select>
          <Input
            label={t("key")}
            value={newMemory.key}
            onChange={(e) => setNewMemory({ ...newMemory, key: e.target.value })}
            placeholder={t("keyPlaceholder")}
            className="w-full"
          />
          <Input
            label={t("content")}
            value={newMemory.content}
            onChange={(e) => setNewMemory({ ...newMemory, content: e.target.value })}
            placeholder={t("contentPlaceholder")}
            className="w-full"
          />
        </div>
      </Modal>

      {/* Delete confirm */}
      <Modal
        isOpen={Boolean(deleteConfirmId)}
        onClose={() => setDeleteConfirmId(null)}
        title={t("deleteConfirmTitle")}
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>
              {t("cancel")}
            </Button>
            <Button
              variant="danger"
              onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}
            >
              {t("delete")}
            </Button>
          </>
        }
      >
        <p className="text-sm text-text-muted">{t("deleteConfirmDesc")}</p>
      </Modal>

      {/* Edit memory modal */}
      <EditMemoryModal
        memory={editTarget}
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        onSaved={fetchMemories}
      />

      {/* Assign API key modal */}
      <AssignMemoryKeyModal
        memory={assignTarget}
        apiKeys={apiKeys ?? []}
        isOpen={Boolean(assignTarget)}
        onClose={() => setAssignTarget(null)}
        onAssigned={fetchMemories}
      />

      {/* Summarize confirm dialog */}
      <Modal
        isOpen={summarizeDialogOpen}
        onClose={() => setSummarizeDialogOpen(false)}
        title={t("summarize.title")}
        footer={
          <>
            <Button variant="outline" onClick={() => setSummarizeDialogOpen(false)}>
              {t("cancel")}
            </Button>
            <Button
              onClick={handleCompactConfirm}
              loading={summarizeRunLoading}
              disabled={summarizeCandidates.length === 0}
            >
              {t("summarize.confirm")}
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          {summarizeCandidates.length === 0 ? (
            <p className="text-sm text-text-muted">{t("summarize.noCandidates")}</p>
          ) : (
            <>
              <p className="text-sm text-text-muted">
                {t("summarize.candidatesDesc", { count: summarizeCandidates.length })}
              </p>
              <ul className="space-y-1 max-h-48 overflow-y-auto">
                {summarizeCandidates.map((key, i) => (
                  <li
                    key={i}
                    className="text-xs font-mono text-text-main truncate px-2 py-1 bg-bg-subtle rounded"
                  >
                    {key}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </Modal>
    </div>
  );
}
