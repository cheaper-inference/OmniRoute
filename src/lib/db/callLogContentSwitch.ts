/**
 * Dashboard "Logging" switches, read at the moment a call log is saved.
 *
 * The chat handler resolves these switches itself. Every other route (embeddings, images,
 * video, audio, search, the Codex WebSocket) only calls `saveCallLog`, so the writer asks here.
 */
import { resolveProviderAlias } from "@omniroute/open-sse/services/providerAlias.ts";
import { getDbInstance } from "./core";
import { getModelNoLog } from "./models";

export interface CallLogContentScope {
  connectionId?: string | null;
  /** "-" when the request was rejected before a provider was chosen. */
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

/** Providers a `prefix/model` name can mean: a built-in id or alias, or a custom node's prefix. */
function providersNamed(prefix: string): string[] {
  const nodes = getDbInstance()
    .prepare("SELECT id FROM provider_nodes WHERE prefix = ?")
    .all(prefix) as Array<{ id: string }>;
  return [prefix, resolveProviderAlias(prefix) ?? prefix, ...nodes.map((node) => node.id)];
}

function isModelSwitchOff({ provider, model, sourceFormat }: CallLogContentScope): boolean {
  if (!model) return false;
  const isOff = (providerId: string, modelId: string) =>
    getModelNoLog(providerId, modelId, sourceFormat) === true;
  const chosen = provider && provider !== "-" ? provider : null;
  if (chosen && isOff(chosen, model)) return true;
  const slash = model.indexOf("/");
  if (slash <= 0) return false;
  const unprefixed = model.slice(slash + 1);
  return providersNamed(model.slice(0, slash)).some(
    (named) => (!chosen || named === chosen) && isOff(named, unprefixed)
  );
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
