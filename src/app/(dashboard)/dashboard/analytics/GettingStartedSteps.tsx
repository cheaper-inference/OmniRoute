import type { ReactNode } from "react";
import Card from "@/shared/components/Card";
import Icon from "@/shared/components/Icon";

export default function GettingStartedSteps({
  title,
  steps,
}: {
  title: string;
  steps: readonly ReactNode[];
}) {
  return (
    <Card.Section>
      <p className="text-xs font-medium text-text-main">{title}</p>
      <ul className="mt-2 text-left text-xs text-text-muted">
        {steps.map((step, index) => (
          <li
            key={index}
            className={index === 0 ? "flex items-start gap-2" : "mt-1 flex items-start gap-2"}
          >
            <Icon name="check_circle" size={14} className="text-primary" />
            <span>{step}</span>
          </li>
        ))}
      </ul>
    </Card.Section>
  );
}
