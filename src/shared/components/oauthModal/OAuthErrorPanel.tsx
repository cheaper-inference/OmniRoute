"use client";

import type { ReactNode } from "react";
import Icon from "@/shared/components/Icon";

type OAuthErrorPanelProps = {
  title: string;
  message: ReactNode;
  children: ReactNode;
};

export default function OAuthErrorPanel({ title, message, children }: OAuthErrorPanelProps) {
  return (
    <div className="text-center py-6">
      <div className="size-16 mx-auto mb-4 rounded-full bg-error/10 flex items-center justify-center">
        <Icon name="error" size={30} className="text-error" />
      </div>
      <h3 className="text-lg mb-2">{title}</h3>
      <p className="text-sm text-error mb-4">{message}</p>
      <div className="flex gap-2">{children}</div>
    </div>
  );
}
