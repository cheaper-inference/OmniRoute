import type { ConnectionRowConnection } from "../components/connectionRowTypes";

export interface NotificationStore {
  success: (message: string) => void;
  error: (message: string) => void;
  info: (message: string) => void;
}

export function updateConnectionToggle(
  connections: ConnectionRowConnection[],
  connectionId: string,
  key: "autoSync" | "autoHealthCheck",
  enabled: boolean
): ConnectionRowConnection[] {
  return connections.map((connection) =>
    connection.id === connectionId
      ? {
          ...connection,
          providerSpecificData: { ...(connection.providerSpecificData || {}), [key]: enabled },
        }
      : connection
  );
}
