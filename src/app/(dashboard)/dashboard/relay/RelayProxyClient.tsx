"use client";

import { useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { z } from "zod";
import { PageHeader } from "@omniroute/ui-kit/page-header";
import Card from "@/shared/components/Card";
import Badge from "@/shared/components/Badge";
import Button from "@/shared/components/Button";
import EmptyState from "@/shared/components/EmptyState";
import Input from "@/shared/components/Input";
import { useNotificationStore } from "@/store/notificationStore";
import { useConfirmDialog } from "@/shared/hooks/useConfirmDialog";
import { useDisplayBaseUrl } from "@/shared/hooks";
import { extractApiErrorMessage } from "@/shared/http/apiErrorMessage";

const relayTokens = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    tokenPrefix: z.string(),
    description: z.string().nullable(),
    maxRequestsPerMinute: z.number().nullable(),
    maxRequestsPerDay: z.number().nullable(),
    enabled: z.boolean(),
  })
);

const createdToken = z.object({ rawToken: z.string(), name: z.string() });

export default function RelayProxyClient() {
  const t = useTranslations("relay");
  const displayBaseUrl = useDisplayBaseUrl();
  const [tokens, setTokens] = useState<z.infer<typeof relayTokens>>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [newTokenData, setNewTokenData] = useState<z.infer<typeof createdToken> | null>(null);
  const [form, setForm] = useState({ name: "", description: "", maxRpm: "60", maxRpd: "10000" });
  const addNotification = useNotificationStore((s) => s.addNotification);
  const { requestConfirm, confirmDialog } = useConfirmDialog();

  const fetchTokens = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/relay/tokens");
      const data: unknown = await res.json();
      setTokens(relayTokens.parse(data));
    } catch {
      setTokens([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void (async () => {
      await fetchTokens();
    })();
  }, [fetchTokens]);

  const createToken = async () => {
    if (!form.name.trim()) return;
    try {
      const res = await fetch("/api/relay/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          maxRequestsPerMinute: Number(form.maxRpm),
          maxRequestsPerDay: Number(form.maxRpd),
        }),
      });
      const data: unknown = await res.json();
      if (res.ok) {
        setNewTokenData(createdToken.parse(data));
        setForm({ name: "", description: "", maxRpm: "60", maxRpd: "10000" });
        setShowCreate(false);
        addNotification({ type: "success", message: t("created") });
        void fetchTokens();
      } else {
        addNotification({
          type: "error",
          message: extractApiErrorMessage(data, t("createFailed")),
        });
      }
    } catch {
      addNotification({ type: "error", message: t("createFailed") });
    }
  };

  /** True when the server made the change. Otherwise says that it did not, and why. */
  const changeToken = async (id: string, init: RequestInit, failed: string): Promise<boolean> => {
    let reason = "";
    try {
      const res = await fetch(`/api/relay/tokens/${id}`, init);
      if (res.ok) return true;
      reason = extractApiErrorMessage(await res.json(), "");
    } catch {
      // No answer, or one without a body: the notice says only what failed.
    }
    addNotification(
      reason
        ? { type: "error", title: failed, message: reason }
        : { type: "error", message: failed }
    );
    return false;
  };

  const toggleToken = async (id: string, enabled: boolean) => {
    const init = {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled }),
    };
    if (await changeToken(id, init, t("toggleFailed"))) void fetchTokens();
  };

  const deleteToken = async (id: string) => {
    if (!(await requestConfirm(t("deleteConfirm")))) return;
    if (!(await changeToken(id, { method: "DELETE" }, t("deleteFailed")))) return;
    addNotification({ type: "success", message: t("deleted") });
    void fetchTokens();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        compact
        title={t("title")}
        description={t("description")}
        actions={
          <Button
            variant={showCreate ? "outline" : "primary"}
            onClick={() => setShowCreate(!showCreate)}
          >
            {showCreate ? t("cancel") : t("newToken")}
          </Button>
        }
      />

      {/* Create Form */}
      {showCreate && (
        <Card>
          <div className="p-4 space-y-4">
            <h2 className="text-sm">{t("createTitle")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label={t("nameRequired")}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="my-api-relay"
              />
              <Input
                label={t("tokenDescription")}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder={t("descriptionPlaceholder")}
              />
              <Input
                label={t("maxPerMinute")}
                type="number"
                value={form.maxRpm}
                onChange={(e) => setForm({ ...form, maxRpm: e.target.value })}
              />
              <Input
                label={t("maxPerDay")}
                type="number"
                value={form.maxRpd}
                onChange={(e) => setForm({ ...form, maxRpd: e.target.value })}
              />
            </div>
            <Button onClick={createToken} disabled={!form.name.trim()}>
              {t("createButton")}
            </Button>
          </div>
        </Card>
      )}

      {/* Token Display (shown once after creation) */}
      {newTokenData && (
        <Card>
          <div className="p-4 space-y-3">
            <h2 className="text-sm text-success">{t("createdTitle")}</h2>
            <div className="bg-bg-subtle border border-border rounded-lg p-3">
              <p className="text-xs text-text-muted mb-1">
                {t.rich("tokenFor", {
                  name: newTokenData.name,
                  strong: (chunks) => <strong>{chunks}</strong>,
                })}
              </p>
              <code className="text-sm font-mono break-all select-all bg-surface px-2 py-1 rounded">
                {newTokenData.rawToken}
              </code>
            </div>
            <p className="text-xs text-text-muted">{t("shownOnce")}</p>
            <Button onClick={() => setNewTokenData(null)}>{t("dismiss")}</Button>
          </div>
        </Card>
      )}

      {/* Usage Guide */}
      <Card>
        <div className="p-4 space-y-2">
          <h2 className="text-sm">{t("usage")}</h2>
          <p className="text-xs text-text-muted">{t("usageDescription")}</p>
          <pre className="text-xs bg-bg-subtle border border-border rounded-lg p-3 overflow-x-auto">
            {`curl ${displayBaseUrl}/v1/relay/chat/completions \\
  -H "Authorization: Bearer relay_..." \\
  -H "Content-Type: application/json" \\
  -d '{"model":"claude-sonnet-4","messages":[{"role":"user","content":"Hello"}]}'`}
          </pre>
        </div>
      </Card>

      {/* Tokens List */}
      <Card>
        <div className="p-4">
          <h2 className="text-sm mb-3">{t("tokenCount", { count: tokens.length })}</h2>
          {loading ? (
            <p className="text-sm text-text-muted">{t("loading")}</p>
          ) : tokens.length === 0 ? (
            <EmptyState icon="key" title={t("empty")} />
          ) : (
            <div className="space-y-2">
              {tokens.map((token) => (
                <div
                  key={token.id}
                  className="flex items-center justify-between border border-border rounded-lg p-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full ${token.enabled ? "bg-success" : "bg-error"}`}
                    />
                    <div>
                      <div className="font-medium text-sm">{token.name}</div>
                      <div className="text-xs text-text-muted font-mono">
                        {token.tokenPrefix}...
                      </div>
                      {token.description && (
                        <div className="text-xs text-text-muted mt-0.5">{token.description}</div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="info" size="sm">
                      {token.maxRequestsPerMinute}/min
                    </Badge>
                    <Badge variant="info" size="sm">
                      {token.maxRequestsPerDay}/day
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleToken(token.id, !token.enabled)}
                    >
                      {token.enabled ? t("disable") : t("enable")}
                    </Button>
                    <Button
                      variant="destructive-ghost"
                      size="sm"
                      onClick={() => deleteToken(token.id)}
                    >
                      {t("delete")}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>
      {confirmDialog}
    </div>
  );
}
