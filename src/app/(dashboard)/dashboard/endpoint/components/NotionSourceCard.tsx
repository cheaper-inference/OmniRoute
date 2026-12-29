"use client";

import { InlineCode } from "@omniroute/ui-kit/inline-code";
import Icon from "@/shared/components/Icon";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Badge from "@/shared/components/Badge";
import Button from "@/shared/components/Button";
import Input from "@/shared/components/Input";
import IconChip from "@/shared/components/IconChip";
import { extractApiErrorMessage } from "@/shared/http/apiErrorMessage";
import SourceCardFrame from "./SourceCardFrame";

export default function NotionSourceCard() {
  const t = useTranslations("endpoint");
  const [connected, setConnected] = useState(false);
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const translateOrFallback = (key: string, fallback: string) => {
    try {
      const translated = t(key as never);
      if (!translated || translated === key || translated === `endpoint.${key}`) {
        return fallback;
      }
      return translated;
    } catch {
      return fallback;
    }
  };

  const fetchConfig = useCallback(async () => {
    try {
      const res = await fetch("/api/settings/notion");
      if (res.ok) {
        const data = await res.json();
        setConnected(data.connected);
      }
    } catch {
      // Non-critical
    }
  }, []);

  useEffect(() => {
    // Async continuation — see react-hooks/set-state-in-effect.
    void (async () => {
      await fetchConfig();
    })();
  }, [fetchConfig]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleSaveToken = async () => {
    if (!token.trim()) {
      setMessage({
        type: "error",
        text: translateOrFallback("notionEnterToken", "Please enter a Notion integration token"),
      });
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/settings/notion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: token.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        setConnected(true);
        setMessage({ type: "success", text: data.message });
      } else {
        setMessage({
          type: "error",
          text: extractApiErrorMessage(
            data,
            translateOrFallback("notionConnectFailed", "Failed to connect")
          ),
        });
        setConnected(false);
      }
    } catch (err) {
      setMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : translateOrFallback("notionConnectionFailed", "Connection failed"),
      });
    } finally {
      setBusy(false);
    }
  };

  const handleDisconnect = async () => {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/settings/notion", { method: "DELETE" });
      const data = await res.json();
      if (res.ok) {
        setConnected(false);
        setToken("");
        setMessage({ type: "success", text: data.message });
      } else {
        setMessage({
          type: "error",
          text: extractApiErrorMessage(
            data,
            translateOrFallback("notionDisconnectFailed", "Failed to disconnect")
          ),
        });
      }
    } catch (err) {
      setMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : translateOrFallback("notionDisconnectFailed", "Disconnect failed"),
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <SourceCardFrame
      header={
        <>
          <IconChip tone="info" className="shrink-0">
            <Icon name="description" />
          </IconChip>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-sm">Notion</span>
              <Badge variant={connected ? "success" : "default"}>
                {connected
                  ? translateOrFallback("notionConnected", "Connected")
                  : translateOrFallback("notionNotConnected", "Not connected")}
              </Badge>
            </div>
            <p className="text-xs text-text-muted mt-0.5">
              {translateOrFallback(
                "notionDescription",
                "Search, read, query, and write to Notion through routed AI models"
              )}
            </p>
          </div>
        </>
      }
      message={message}
      onDismiss={() => setMessage(null)}
      renderDetails={() =>
        !connected ? (
          <div className="flex flex-col gap-2">
            <div className="flex gap-2 items-end">
              <Input
                label={translateOrFallback(
                  "notionIntegrationToken",
                  "Notion Internal Integration Token"
                )}
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="ntn_... or secret_..."
                disabled={busy}
                className="flex-1"
              />
              <Button onClick={handleSaveToken} loading={busy} variant="primary" size="sm">
                {translateOrFallback("notionConnect", "Connect")}
              </Button>
            </div>
            <p className="text-xs text-text-muted">
              {translateOrFallback("notionIntegrationHelp", "Create an Internal Integration at")}{" "}
              <InlineCode>https://www.notion.so/profile/integrations</InlineCode>
            </p>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs text-text-muted flex-1">
              {translateOrFallback(
                "notionTokenConfigured",
                "Token configured. Notion tools are available via MCP."
              )}
            </span>
            <Button onClick={handleDisconnect} loading={busy} variant="danger" size="sm">
              {translateOrFallback("notionDisconnect", "Disconnect")}
            </Button>
          </div>
        )
      }
    />
  );
}
