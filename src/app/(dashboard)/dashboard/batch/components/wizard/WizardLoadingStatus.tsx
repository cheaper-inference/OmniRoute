import { Spinner } from "@/shared/components/Loading";

export default function WizardLoadingStatus({ label }: { label: string }) {
  return (
    <div role="status" className="flex flex-col items-center justify-center py-12 gap-3">
      <Spinner decorative size="lg" className="text-accent" />
      <span className="text-sm text-text-muted">{label}</span>
    </div>
  );
}
