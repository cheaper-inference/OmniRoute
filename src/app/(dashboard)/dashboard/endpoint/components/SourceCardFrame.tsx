import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@omniroute/ui-kit/alert";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import Icon from "@/shared/components/Icon";
import { cn } from "@/shared/utils/cn";

export default function SourceCardFrame({
  header,
  message,
  onDismiss,
  renderDetails,
}: {
  header: ReactNode;
  message: { type: "success" | "error"; text: string } | null;
  onDismiss: () => void;
  renderDetails: () => ReactNode;
}) {
  const tc = useTranslations("common");
  const [expanded, setExpanded] = useState(false);
  return (
    <Card>
      <div className="p-5">
        <Button
          variant="ghost"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="w-full h-auto justify-start gap-3 p-0 text-left whitespace-normal hover:bg-transparent"
        >
          {header}
          <Icon
            name="expand_more"
            size={18}
            className={cn("text-text-muted transition-transform", expanded && "rotate-180")}
          />
        </Button>

        {expanded && (
          <div className="mt-4 pt-4 border-t border-border/50 flex flex-col gap-3">
            {message && (
              <Alert
                variant={message.type === "success" ? "success" : "critical"}
                icon={
                  <Icon name={message.type === "success" ? "check_circle" : "error"} size={18} />
                }
                description={message.text}
                dismissLabel={tc("close")}
                onDismiss={onDismiss}
              />
            )}

            {renderDetails()}
          </div>
        )}
      </div>
    </Card>
  );
}
