import Button from "@/shared/components/Button";

export type DashboardErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function DashboardErrorPanel({
  error,
  reset,
  title,
  description,
  formatId,
  retryLabel,
  retryIcon,
}: DashboardErrorProps & {
  title: string;
  description: string;
  formatId: (id: string) => string;
  retryLabel: string;
  retryIcon?: "refresh";
}) {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-[400px]"
      role="alert"
      aria-live="assertive"
    >
      <div className="text-center space-y-4">
        <h2 className="ci-heading text-error" data-size="xl">
          {title}
        </h2>
        <p className="text-text-muted max-w-md">{description}</p>
        {error?.digest && (
          <p className="text-xs text-text-muted font-mono">{formatId(error.digest)}</p>
        )}
        {process.env.NODE_ENV === "development" && error?.message && (
          <p className="text-xs text-error font-mono">{error.message}</p>
        )}
        <Button variant="primary" icon={retryIcon} onClick={reset}>
          {retryLabel}
        </Button>
      </div>
    </div>
  );
}
