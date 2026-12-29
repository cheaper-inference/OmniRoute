"use client";

import { ServiceStatusCard } from "../components/ServiceStatusCard";
import { ServiceLifecycleButtons } from "../components/ServiceLifecycleButtons";
import { ServiceLogsPanel } from "../components/ServiceLogsPanel";
import { AutoStartToggle } from "../components/AutoStartToggle";
import { AutoRestartAdoptedToggle } from "../components/AutoRestartAdoptedToggle";

export function StandardServiceTab({ name }: { name: string }) {
  return (
    <div className="space-y-4">
      <ServiceStatusCard name={name} />
      <ServiceLifecycleButtons name={name} />
      <AutoStartToggle name={name} />
      <AutoRestartAdoptedToggle name={name} />
      <ServiceLogsPanel name={name} />
    </div>
  );
}
