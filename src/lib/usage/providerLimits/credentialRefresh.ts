import { getActiveVacuum } from "@omniroute/open-sse/utils/activeVacuum.ts";
import { updateProviderConnection } from "@/lib/db/providers";
import {
  captureCodexConnectionFence,
  captureCodexConnectionOwnerFence,
  adoptCodexConnectionFence,
  StaleCodexOperationError,
} from "@/lib/db/codexConnectionFences";
import * as passive from "@omniroute/open-sse/services/tokenRefresh/passiveCodex.ts";
import type { BaseExecutor } from "@omniroute/open-sse/executors/base";
import {
  isUnrecoverableRefreshError,
  NO_REFRESH_NEEDED,
} from "@omniroute/open-sse/services/tokenRefresh/shared.ts";
import {
  rotationGroupFor,
  serializeRefresh,
} from "@omniroute/open-sse/services/refreshSerializer.ts";

type JsonRecord = Record<string, unknown>;

type CredentialRefreshResult = JsonRecord & {
  accessToken?: string;
  refreshToken?: string;
  expiresIn?: number;
  expiresAt?: string;
  copilotToken?: string;
  copilotTokenExpiresAt?: string;
};

export interface ProviderConnectionLike {
  id: string;
  provider: string;
  authType?: string;
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: string | null;
  tokenExpiresAt?: string | null;
  providerSpecificData?: JsonRecord;
  quotaWindowThresholds?: Record<string, number> | null;
  testStatus?: string;
  isActive?: boolean;
  lastError?: string | null;
  lastErrorAt?: string | null;
  lastUsedAt?: string | null;
  lastErrorType?: string | null;
  lastErrorSource?: string | null;
  errorCode?: string | number | null;
  rateLimitedUntil?: string | null;
  backoffLevel?: number;
}

export interface CredentialRefreshOptions {
  allowRotatingRefresh?: boolean;
  force?: boolean;
}

export type CredentialExecutorResolver = (provider: string) => Promise<BaseExecutor>;

function withStatus(error: Error, status: number): Error & { status: number } {
  return Object.assign(error, { status });
}

/**
 * Whether the quota path may refresh this provider's token.
 *
 * Rotating-refresh providers mint a single-use refresh token on every refresh,
 * so bulk quota sync must not refresh siblings concurrently. The on-demand path
 * explicitly opts in and remains serialized per rotation group.
 */
export function shouldAttemptRotatingRefresh(
  provider: string,
  allowRotatingRefresh: boolean | undefined
): boolean {
  if (rotationGroupFor(provider) === null) return true;
  return allowRotatingRefresh === true;
}

function buildCredentialUpdateData(
  connection: ProviderConnectionLike,
  refreshResult: CredentialRefreshResult
): JsonRecord {
  const updateData: JsonRecord = {
    updatedAt: new Date().toISOString(),
  };

  if (refreshResult.accessToken) {
    updateData.accessToken = refreshResult.accessToken;
  }
  if (refreshResult.refreshToken) {
    updateData.refreshToken = refreshResult.refreshToken;
  }
  if (refreshResult.expiresIn) {
    const expiresAt = new Date(Date.now() + refreshResult.expiresIn * 1000).toISOString();
    updateData.expiresAt = expiresAt;
    updateData.tokenExpiresAt = expiresAt;
  } else if (refreshResult.expiresAt) {
    updateData.expiresAt = refreshResult.expiresAt;
    updateData.tokenExpiresAt = refreshResult.expiresAt;
  }
  if (refreshResult.copilotToken || refreshResult.copilotTokenExpiresAt) {
    updateData.providerSpecificData = {
      ...(connection.providerSpecificData || {}),
      copilotToken: refreshResult.copilotToken,
      copilotTokenExpiresAt: refreshResult.copilotTokenExpiresAt,
    };
  }

  return updateData;
}

function captureRefreshFence(connection: ProviderConnectionLike) {
  if (connection.provider !== "codex") return null;
  const capture = passive.isPassiveCodex(connection.provider)
    ? captureCodexConnectionOwnerFence
    : captureCodexConnectionFence;
  return capture(connection as unknown as JsonRecord, connection.id);
}

function buildRefreshCredentials(connection: ProviderConnectionLike) {
  return {
    connectionId: connection.id,
    accessToken: connection.accessToken,
    refreshToken: connection.refreshToken,
    expiresAt: connection.tokenExpiresAt || connection.expiresAt || null,
    providerSpecificData: connection.providerSpecificData,
    copilotToken: connection.providerSpecificData?.copilotToken,
    copilotTokenExpiresAt: connection.providerSpecificData?.copilotTokenExpiresAt,
  };
}

/** Refresh and persist credentials using a caller-supplied executor resolver. */
export async function refreshAndUpdateCredentialsWithResolver(
  connection: ProviderConnectionLike,
  resolveExecutor: CredentialExecutorResolver,
  opts: CredentialRefreshOptions = {}
): Promise<{ connection: ProviderConnectionLike; refreshed: boolean; adopted?: boolean }> {
  if (!shouldAttemptRotatingRefresh(connection.provider, opts.allowRotatingRefresh)) {
    return { connection, refreshed: false };
  }
  const fence = captureRefreshFence(connection);
  const executor = await resolveExecutor(connection.provider);
  const credentials = buildRefreshCredentials(connection);

  if (!opts.force && !executor.needsRefresh(credentials)) {
    return { connection, refreshed: false };
  }

  if (passive.isPassiveCodex(connection.provider)) {
    const adopted = await passive.adoptPassiveCodex(connection);
    adoptCodexConnectionFence(
      fence,
      connection as unknown as JsonRecord,
      adopted as unknown as JsonRecord,
      connection.id
    );
    return {
      connection: adopted,
      refreshed: false,
      adopted: adopted.accessToken !== connection.accessToken,
    };
  }

  // A VACUUM blocks saving the new token, so none is requested until it ends. Checked after the
  // wait for the lane: the VACUUM can start during it.
  const refreshResult = (await serializeRefresh(connection.provider, async () =>
    getActiveVacuum() ? null : executor.refreshCredentials(credentials, console)
  )) as CredentialRefreshResult | null;

  // A dead refresh token surfaces as an unrecoverable sentinel, not a falsy
  // result: without this guard the truthy sentinel would read as a success
  // and the helper would persist it as refreshed credentials.
  const effectiveRefreshResult = refreshResult === NO_REFRESH_NEEDED ? null : refreshResult;
  if (!effectiveRefreshResult || isUnrecoverableRefreshError(effectiveRefreshResult)) {
    if (connection.accessToken) {
      return { connection, refreshed: false };
    }
    throw withStatus(
      new Error("Failed to refresh credentials. Please re-authorize the connection."),
      401
    );
  }

  const updateData = buildCredentialUpdateData(connection, refreshResult);

  const persisted = await updateProviderConnection(
    connection.id,
    updateData,
    fence ? { expectedCodexFence: fence } : undefined
  );
  if (fence && !persisted) throw new StaleCodexOperationError();

  return {
    connection: {
      ...connection,
      ...updateData,
      providerSpecificData:
        (updateData.providerSpecificData as JsonRecord | undefined) ||
        connection.providerSpecificData,
    },
    refreshed: true,
  };
}
