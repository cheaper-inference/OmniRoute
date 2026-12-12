"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";

import { Button, Input, Modal, Notice } from "@/shared/components";
import { SYSTEM_ONE_NODE_TYPE } from "@/shared/constants/systemOneProvider";
import { readFetchErrorMessage } from "@/shared/utils/fetchError";

interface SystemOneNode {
  id: string;
  name: string;
  prefix: string;
  baseUrl: string;
  iconUrl?: string;
}

async function saveSystemOneNode(
  data: Omit<SystemOneNode, "id">,
  fallbackError: string,
  id?: string
): Promise<{ node: SystemOneNode } | { error: string }> {
  const endpoint = id ? `/api/provider-nodes/${encodeURIComponent(id)}` : "/api/provider-nodes";
  const response = await fetch(endpoint, {
    method: id ? "PUT" : "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: SYSTEM_ONE_NODE_TYPE, ...data }),
  });
  if (!response.ok) return { error: await readFetchErrorMessage(response, fallbackError) };
  return response.json();
}

export default function SystemOneNodeModal({
  node,
  onClose,
  onSaved,
}: {
  node?: SystemOneNode;
  onClose: () => void;
  onSaved: (node: SystemOneNode) => void;
}) {
  const t = useTranslations("providers");
  const [name, setName] = useState(node?.name ?? "");
  const [prefix, setPrefix] = useState(node?.prefix ?? "");
  const [baseUrl, setBaseUrl] = useState(node?.baseUrl ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const title = node ? t("editSystemOneCompatible") : t("addSystemOneCompatible");
  const ready = Boolean(name.trim() && prefix.trim() && baseUrl.trim());

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || saving) return;
    setSaving(true);
    setError(null);
    try {
      const result = await saveSystemOneNode(
        { name, prefix, baseUrl, iconUrl: node?.iconUrl },
        t("failedSystemOneSave"),
        node?.id
      );
      if ("error" in result) setError(result.error);
      else onSaved(result.node);
    } catch {
      setError(t("networkError"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal isOpen title={title} onClose={onClose}>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input
          label={t("nameLabel")}
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <Input
          label={t("prefixLabel")}
          required
          maxLength={64}
          hint={t("systemOnePrefixHint")}
          value={prefix}
          onChange={(event) => setPrefix(event.target.value)}
        />
        <Input
          label={t("baseUrlLabel")}
          type="url"
          required
          placeholder="http://localhost:8000/v1"
          value={baseUrl}
          onChange={(event) => setBaseUrl(event.target.value)}
        />
        {error && (
          <Notice variant="critical" role="alert">
            {error}
          </Notice>
        )}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            {t("cancel")}
          </Button>
          <Button type="submit" loading={saving} disabled={!ready || saving}>
            {node ? t("save") : t("add")}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
