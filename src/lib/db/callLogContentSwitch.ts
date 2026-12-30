/**
 * Dashboard "Logging" switches, read at the moment a call log is saved.
 *
 * The chat handler resolves these switches itself. Every other route (embeddings, images,
 * video, audio, search, the Codex WebSocket) only calls `saveCallLog`, so the writer asks here.
 */
import { getDbInstance } from "./core";
import { getModelNoLog } from "./models";

export interface CallLogContentScope {
  connectionId?: string | null;
  provider?: string | null;
  /** Model as saved in the call log: media routes save it as `provider/model`. */
  model?: string | null;
  sourceFormat?: string | null;
}

function isGlobalSwitchOff(): boolean {
  const row = getDbInstance()
    .prepare("SELECT value FROM key_value WHERE namespace = 'settings' AND key = 'loggingEnabled'")
    .get() as { value?: string } | undefined;
  return row?.value === "false";
}

function isConnectionSwitchOff(connectionId: string): boolean {
  const row = getDbInstance()
    .prepare(
      "SELECT json_extract(provider_specific_data, '$.noLog') AS flag FROM provider_connections WHERE id = ?"
    )
    .get(connectionId) as { flag?: unknown } | undefined;
  // SQLite renders JSON true as 1; a string "true" is not an opt-out.
  return row?.flag === 1;
}

function isModelSwitchOff({ provider, model, sourceFormat }: CallLogContentScope): boolean {
  if (!provider || !model) return false;
  const prefix = `${provider}/`;
  const modelId = model.startsWith(prefix) ? model.slice(prefix.length) : model;
  return getModelNoLog(provider, modelId, sourceFormat) === true;
}

/** True when any switch withholds content. A failed read also withholds it: the promise is "never". */
export function isCallLogContentOff(scope: CallLogContentScope): boolean {
  try {
    return (
      isGlobalSwitchOff() ||
      (scope.connectionId ? isConnectionSwitchOff(scope.connectionId) : false) ||
      isModelSwitchOff(scope)
    );
  } catch {
    return true;
  }
}
