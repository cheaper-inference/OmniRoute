"use client";

import { useTranslations } from "next-intl";
import { useCopyToClipboard } from "@/shared/hooks/useCopyToClipboard";

import Icon from "./Icon";
import Modal from "./Modal";
import Button from "./Button";

export default function ManualConfigModal({ isOpen, onClose, title, configs = [] }) {
  const t = useTranslations("common");
  const resolvedTitle = title ?? t("manualConfig");
  const { copied, copy } = useCopyToClipboard();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={resolvedTitle} size="xl">
      <div className="flex flex-col gap-4">
        {configs.map((config, index) => {
          const copyId = `manualconfig-${index}`;
          const isCopied = copied === copyId;
          return (
            <div key={index} className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-text-main">{config.filename}</span>
                <Button variant="ghost" size="sm" onClick={() => void copy(config.content, copyId)}>
                  <Icon name={isCopied ? "check" : "content_copy"} size={14} className="mr-1" />
                  {isCopied ? t("copied") : t("copy")}
                </Button>
              </div>
              <pre className="px-3 py-2 bg-bg-subtle rounded font-mono text-xs overflow-x-auto whitespace-pre-wrap break-all max-h-60 overflow-y-auto border border-border">
                {config.content}
              </pre>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
