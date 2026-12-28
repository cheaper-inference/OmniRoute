import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";

export default function CostFormFooter({
  namespace,
  problem,
  pending,
  onClose,
}: {
  namespace: "teamCosts" | "budgetRules";
  problem: string;
  pending: boolean;
  onClose: () => void;
}) {
  const t = useTranslations(namespace);
  return (
    <>
      {problem && (
        <p role="alert" className="text-sm text-error">
          {t(problem)}
        </p>
      )}
      <div className="flex justify-end gap-2">
        <Button variant="ghost" disabled={pending} onClick={onClose}>
          {t("cancel")}
        </Button>
        <Button type="submit" loading={pending}>
          {t("save")}
        </Button>
      </div>
    </>
  );
}
