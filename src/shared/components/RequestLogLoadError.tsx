import { Alert } from "@omniroute/ui-kit/alert";

import Button from "./Button";
import Icon from "./Icon";

interface RequestLogLoadErrorProps {
  message: string;
  retryLabel: string;
  onRetry: () => void;
  className?: string;
}

/**
 * A failed request-log load (an expired dashboard session, say) is one state: the kit alert with
 * a Retry, in place of the empty state, never a bare line above it (KEA-10410).
 */
export default function RequestLogLoadError({
  message,
  retryLabel,
  onRetry,
  className,
}: RequestLogLoadErrorProps) {
  return (
    <div className={className}>
      <Alert
        variant="critical"
        icon={<Icon name="error" size={16} />}
        description={message}
        dismissible={false}
        actions={
          <Button variant="outline" size="sm" icon="refresh" onClick={onRetry}>
            {retryLabel}
          </Button>
        }
      />
    </div>
  );
}
