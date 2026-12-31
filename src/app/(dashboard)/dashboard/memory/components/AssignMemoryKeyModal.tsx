"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Modal, Button, Select } from "@/shared/components";
import Notice from "@/shared/components/Notice";
import type { MemoryApiKeyOption } from "./memoryApiKeys";

interface AssignTarget {
  id: string;
  key: string;
}

interface Props {
  memory: AssignTarget | null;
  apiKeys: MemoryApiKeyOption[];
  isOpen: boolean;
  onClose: () => void;
  onAssigned: () => void;
}

function useKeyAssignment({
  memory,
  isOpen,
  onClose,
  onAssigned,
}: Pick<Props, "memory" | "isOpen" | "onClose" | "onAssigned">) {
  const t = useTranslations("memory");
  const [selectedKeyId, setSelectedKeyId] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const requestSeqRef = useRef(0);

  const [prevSync, setPrevSync] = useState<{ memory: AssignTarget | null; isOpen: boolean }>({
    memory: null,
    isOpen: false,
  });
  if (memory !== prevSync.memory || isOpen !== prevSync.isOpen) {
    setPrevSync({ memory, isOpen });
    if (isOpen) {
      setSelectedKeyId("");
      setError("");
      setIsSaving(false);
    }
  }

  useEffect(() => {
    requestSeqRef.current += 1;
    return () => {
      requestSeqRef.current += 1;
    };
  }, [memory?.id, isOpen]);

  const handleAssign = async () => {
    if (!memory || !selectedKeyId || isSaving) return;
    const seq = ++requestSeqRef.current;
    setIsSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/memory/${memory.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKeyId: selectedKeyId }),
      });
      if (seq !== requestSeqRef.current) return;
      if (res.ok) {
        onAssigned();
        onClose();
        return;
      }
      if (res.status === 409) {
        setError(t("assignModal.conflictError", { key: memory.key }));
        return;
      }
      const data = (await res.json().catch(() => null)) as {
        error?: { message?: string };
      } | null;
      if (seq !== requestSeqRef.current) return;
      setError(data?.error?.message ?? t("assignModal.saveFailed"));
    } catch {
      if (seq !== requestSeqRef.current) return;
      setError(t("assignModal.saveFailed"));
    } finally {
      if (seq === requestSeqRef.current) {
        setIsSaving(false);
      }
    }
  };

  return { selectedKeyId, setSelectedKeyId, isSaving, error, handleAssign };
}

/**
 * Assign an owning API key to a memory that has none (or whose previous key was deleted) (#23114).
 */
export default function AssignMemoryKeyModal({
  memory,
  apiKeys,
  isOpen,
  onClose,
  onAssigned,
}: Props) {
  const t = useTranslations("memory");
  const { selectedKeyId, setSelectedKeyId, isSaving, error, handleAssign } = useKeyAssignment({
    memory,
    isOpen,
    onClose,
    onAssigned,
  });

  const handleClose = () => {
    if (isSaving) return;
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={t("assignModal.title")}
      footer={
        <>
          <Button variant="outline" onClick={handleClose} disabled={isSaving}>
            {t("cancel")}
          </Button>
          <Button
            onClick={handleAssign}
            loading={isSaving}
            disabled={!selectedKeyId || isSaving}
            data-testid="memory-assign-submit"
          >
            {t("assignModal.confirm")}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {error && (
          <Notice variant="critical" icon="error" data-testid="memory-assign-error">
            {error}
          </Notice>
        )}
        {memory && (
          <p className="text-sm text-text-muted">
            {t("assignModal.description", { key: memory.key })}
          </p>
        )}
        <Select
          label={t("apiKey")}
          value={selectedKeyId}
          onChange={(e) => setSelectedKeyId(e.target.value)}
          disabled={isSaving}
          className="w-full"
          data-testid="memory-assign-key"
        >
          <option value="">{t("selectApiKey")}</option>
          {apiKeys.map((k) => (
            <option key={k.id} value={k.id}>
              {k.name}
            </option>
          ))}
        </Select>
      </div>
    </Modal>
  );
}
