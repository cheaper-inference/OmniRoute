/**
 * ACP Module — Public API
 *
 * Re-exports the registry and manager for convenient imports.
 */

export {
  detectInstalledAgents,
  getAgentById,
  getAvailableAgents,
  hasRegisteredAgent,
} from "./registry";
export type { CliAgentInfo } from "./registry";

export { AcpManager, acpManager } from "./manager";
export type { AcpPromptResult, AcpSession, NativeAcpSessionOptions } from "./manager";
export type {
  AcpConversationIdentity,
  AcpConversationPoolOptions,
  AcpConversationPromptRequest,
  AcpConversationPromptResult,
} from "./conversationPool";
export type { NativeAcpPromptResult } from "./nativeClient";
export type { NativeAcpUsageObservation, NativeAcpUsageUpdate } from "./usage";
