"use client";

import type { RiskNoticeVariant } from "@/shared/constants/providers";

// Phase 1t.5 extraction — Issue #3501
// Pure composition of all modal elements rendered by ProviderDetailPageClient.
import {
  ConfirmModal,
  OAuthModal,
  KiroOAuthWrapper,
  CursorAuthModal,
  GrokBotAuthModal,
  TraeAuthModal,
  ProxyConfigModal,
} from "@/shared/components";
// The barrel does not re-export the level union, so name it from the module
// that owns it.
import type { ProxyConfigLevel } from "@/shared/components/ProxyConfigModal";
import RiskNoticeModal from "../../components/RiskNoticeModal";
import ChatGptOAuthModal from "@/shared/components/ChatGptOAuthModal";
import CodexCliGuideModal from "../../components/CodexCliGuideModal";
import SiliconFlowEndpointModal from "./SiliconFlowEndpointModal";
import KimiCodeAuthMethodModal from "./KimiCodeAuthMethodModal";
import AddApiKeyModal, { type AddApiKeyModalProps } from "./modals/AddApiKeyModal";
import EditConnectionModal from "./modals/EditConnectionModal";
import EditCompatibleNodeModal from "./modals/EditCompatibleNodeModal";
import ExternalLinkModal from "./ExternalLinkModal";
import BatchTestResultsModal from "./BatchTestResultsModal";
import ImportProgressModal from "./ImportProgressModal";
import { AdaptaTutorialModal } from "./AdaptaTutorialModal";
import { ImportCodexAuthModal, ApplyCodexAuthModal } from "./modals/ImportCodexAuthModal";
import { ImportClaudeAuthModal, ApplyClaudeAuthModal } from "./modals/ImportClaudeAuthModal";
import ImportGrokCliAuthModal from "./modals/ImportGrokCliAuthModal";
import { ImportAgyAuthModal } from "./modals/ImportAgyAuthModal";
import ImportMistralVibeAuthModal from "./modals/ImportMistralVibeAuthModal";
import { type ConnectionRowConnection } from "./ConnectionRow";
import { type BatchTestResults } from "../hooks/useProviderConnections";
import { type ConnectionDeleteConfirmState } from "../hooks/useConnectionDeleteConfirm";
import { type ImportProgress } from "../hooks/useModelImportHandlers";
import { providerText, type ProviderMessageTranslator } from "../providerPageHelpers";
import { resolveProviderOAuthBackendId } from "../../providerPageUtils";

interface ProviderInfo {
  name: string;
  oauthProviderId?: string;
  riskNoticeVariant?: RiskNoticeVariant;
  website?: string;
  [key: string]: unknown;
}

interface ProxyTarget {
  level: string;
  id: string;
  label: string;
}

interface ProviderModalsPanelProps {
  providerId: string;
  providerInfo: ProviderInfo;
  isCompatible: boolean;
  isAnthropicProtocolCompatible: boolean;
  isCcCompatible: boolean;
  isCommandCode: boolean;
  isUpstreamProxyProvider: boolean;
  subscriptionRisk: boolean;
  existingConnectionNames?: string[];
  // Risk notice
  showRiskNoticeModal: boolean;
  handleConfirmRiskNotice: () => void;
  handleCancelRiskNotice: () => void;
  // Provider-specific auth method selection
  showKimiAuthMethodModal: boolean;
  setShowKimiAuthMethodModal: (open: boolean) => void;
  // OAuth
  showOAuthModal: boolean;
  reauthConnection: ConnectionRowConnection | null;
  handleOAuthSuccess: () => void;
  setShowOAuthModal: (show: boolean) => void;
  // SiliconFlow
  showSiliconFlowEndpointModal: boolean;
  setSiliconFlowInitialBaseUrl: (url: string | undefined) => void;
  setShowSiliconFlowEndpointModal: (open: boolean) => void;
  setShowAddApiKeyModal: (open: boolean) => void;
  // AddApiKey
  showAddApiKeyModal: boolean;
  siliconFlowInitialBaseUrl: string | undefined;
  commandCodeAuthState: import("../providerPageHelpers").CommandCodeAuthFlowState;
  handleStartCommandCodeAuth: () => void;
  handleSaveApiKey: AddApiKeyModalProps["onSave"];
  beginConnectionSave: AddApiKeyModalProps["onBulkSaveStart"];
  handleCloseAddApiKeyModal: () => void;
  // Batch delete confirm
  batchDeleteConfirmOpen: boolean;
  setBatchDeleteConfirmOpen: (open: boolean) => void;
  handleBatchDeleteConfirm: () => void;
  selectedIds: Set<string>;
  batchDeleting: boolean;
  // Single-connection delete confirm
  deleteConfirm: ConnectionDeleteConfirmState;
  // Codex auth
  applyCodexModalConnectionId: string | null;
  setApplyCodexModalConnectionId: (id: string | null) => void;
  applyingCodexAuthId: string | null;
  handleApplyCodexAuthLocal: (id: string) => Promise<void>;
  importCodexModalOpen: boolean;
  setImportCodexModalOpen: (open: boolean) => void;
  fetchConnections: (created?: readonly unknown[]) => Promise<void>;
  // External link
  externalLinkModalOpen: boolean;
  setExternalLinkModalOpen: (open: boolean) => void;
  externalLinkLoading: boolean;
  externalLinkError: string | null;
  externalLinkUrl: string | null;
  externalLinkCopied: boolean;
  externalLinkCopy: () => void;
  // Edit connection
  showEditModal: boolean;
  setShowEditModal: (open: boolean) => void;
  selectedConnection: ConnectionRowConnection | null;
  handleUpdateConnection: (data: any) => Promise<string | null>;
  handleCompatibleImportWithProgress: (
    connectionId: string,
    mode?: "import" | "sync"
  ) => Promise<void>;
  // Edit compatible node
  showEditNodeModal: boolean;
  setShowEditNodeModal: (open: boolean) => void;
  providerNode: any;
  handleUpdateNode: (data: any) => Promise<void>;
  // Codex CLI guide
  codexCliGuideOpen: boolean;
  setCodexCliGuideOpen: (open: boolean) => void;
  // Claude auth
  applyClaudeModalConnectionId: string | null;
  setApplyClaudeModalConnectionId: (id: string | null) => void;
  applyingClaudeAuthId: string | null;
  handleApplyClaudeAuthLocal: (id: string) => Promise<void>;
  importClaudeModalOpen: boolean;
  setImportClaudeModalOpen: (open: boolean) => void;
  // Antigravity auth
  importAgyModalOpen?: boolean;
  setImportAgyModalOpen?: (open: boolean) => void;
  // Grok Build auth
  importGrokCliModalOpen: boolean;
  setImportGrokCliModalOpen: (open: boolean) => void;
  // Mistral Vibe auth
  importMistralVibeModalOpen?: boolean;
  setImportMistralVibeModalOpen?: (open: boolean) => void;
  // Batch test results
  batchTestResults: BatchTestResults | null;
  setBatchTestResults: (r: BatchTestResults | null) => void;
  emailsVisible: boolean;
  // Proxy config
  proxyTarget: ProxyTarget | null;
  setProxyTarget: (t: ProxyTarget | null) => void;
  refreshProxyState: () => Promise<void>;
  // Import progress
  importProgress: ImportProgress;
  showImportModal: boolean;
  setShowImportModal: (open: boolean) => void;
  // Tutorial
  showTutorialModal: boolean;
  setShowTutorialModal: (open: boolean) => void;
  t: ProviderMessageTranslator;
}

interface ProviderOAuthModalProps {
  providerId: string;
  providerInfo: ProviderInfo;
  oauthProviderId: ReturnType<typeof resolveProviderOAuthBackendId>;
  isOpen: boolean;
  reauthConnection: ConnectionRowConnection | null;
  onSuccess: () => void;
  onClose: () => void;
}

/** The OAuth modal of the provider: a dedicated flow where one exists, the generic one otherwise. */
function ProviderOAuthModal({
  providerId,
  providerInfo,
  oauthProviderId,
  isOpen,
  reauthConnection,
  onSuccess,
  onClose,
}: ProviderOAuthModalProps) {
  switch (providerId) {
    case "kiro":
    case "amazon-q":
      return (
        <KiroOAuthWrapper
          isOpen={isOpen}
          reauthConnection={reauthConnection}
          providerInfo={{ ...providerInfo, id: providerId }}
          onSuccess={onSuccess}
          onClose={onClose}
        />
      );
    case "chatgpt":
      return (
        <ChatGptOAuthModal
          isOpen={isOpen}
          reauthConnection={reauthConnection}
          onSuccess={onSuccess}
          onClose={onClose}
        />
      );
    case "cursor":
      return (
        <CursorAuthModal
          isOpen={isOpen}
          reauthConnection={reauthConnection}
          onSuccess={onSuccess}
          onClose={onClose}
        />
      );
    case "grok-bot":
      return (
        <GrokBotAuthModal
          isOpen={isOpen}
          reauthConnection={reauthConnection}
          onSuccess={onSuccess}
          onClose={onClose}
        />
      );
    case "trae":
      return (
        <TraeAuthModal
          isOpen={isOpen}
          reauthConnection={reauthConnection}
          onSuccess={onSuccess}
          onClose={onClose}
        />
      );
    default:
      return (
        <OAuthModal
          isOpen={isOpen}
          reauthConnection={reauthConnection}
          provider={oauthProviderId}
          providerInfo={providerInfo}
          onSuccess={onSuccess}
          onClose={onClose}
        />
      );
  }
}

export default function ProviderModalsPanel({
  providerId,
  providerInfo,
  isCompatible,
  isAnthropicProtocolCompatible,
  isCcCompatible,
  isUpstreamProxyProvider,
  subscriptionRisk,
  existingConnectionNames,
  showRiskNoticeModal,
  handleConfirmRiskNotice,
  handleCancelRiskNotice,
  showKimiAuthMethodModal,
  setShowKimiAuthMethodModal,
  showOAuthModal,
  reauthConnection,
  handleOAuthSuccess,
  setShowOAuthModal,
  showSiliconFlowEndpointModal,
  setSiliconFlowInitialBaseUrl,
  setShowSiliconFlowEndpointModal,
  setShowAddApiKeyModal,
  showAddApiKeyModal,
  siliconFlowInitialBaseUrl,
  commandCodeAuthState,
  handleStartCommandCodeAuth,
  handleSaveApiKey,
  beginConnectionSave,
  handleCloseAddApiKeyModal,
  isCommandCode,
  batchDeleteConfirmOpen,
  setBatchDeleteConfirmOpen,
  handleBatchDeleteConfirm,
  selectedIds,
  batchDeleting,
  deleteConfirm,
  applyCodexModalConnectionId,
  setApplyCodexModalConnectionId,
  applyingCodexAuthId,
  handleApplyCodexAuthLocal,
  importCodexModalOpen,
  setImportCodexModalOpen,
  fetchConnections,
  externalLinkModalOpen,
  setExternalLinkModalOpen,
  externalLinkLoading,
  externalLinkError,
  externalLinkUrl,
  externalLinkCopied,
  externalLinkCopy,
  showEditModal,
  setShowEditModal,
  selectedConnection,
  handleUpdateConnection,
  handleCompatibleImportWithProgress,
  showEditNodeModal,
  setShowEditNodeModal,
  providerNode,
  handleUpdateNode,
  codexCliGuideOpen,
  setCodexCliGuideOpen,
  applyClaudeModalConnectionId,
  setApplyClaudeModalConnectionId,
  applyingClaudeAuthId,
  handleApplyClaudeAuthLocal,
  importClaudeModalOpen,
  setImportClaudeModalOpen,
  importAgyModalOpen,
  setImportAgyModalOpen,
  importGrokCliModalOpen,
  setImportGrokCliModalOpen,
  importMistralVibeModalOpen,
  setImportMistralVibeModalOpen,
  batchTestResults,
  setBatchTestResults,
  emailsVisible,
  proxyTarget,
  setProxyTarget,
  refreshProxyState,
  importProgress,
  showImportModal,
  setShowImportModal,
  showTutorialModal,
  setShowTutorialModal,
  t,
}: ProviderModalsPanelProps) {
  const oauthProviderId = resolveProviderOAuthBackendId(providerId, providerInfo);

  return (
    <>
      {showRiskNoticeModal && subscriptionRisk && (
        <RiskNoticeModal
          variant={providerInfo.riskNoticeVariant ?? "oauth"}
          providerId={providerId}
          providerName={providerInfo.name}
          onConfirm={handleConfirmRiskNotice}
          onCancel={handleCancelRiskNotice}
        />
      )}
      {providerId === "kimi-coding" && (
        <KimiCodeAuthMethodModal
          isOpen={showKimiAuthMethodModal}
          onSelectOAuth={() => {
            setShowKimiAuthMethodModal(false);
            setShowOAuthModal(true);
          }}
          onSelectApiKey={() => {
            setShowKimiAuthMethodModal(false);
            setShowAddApiKeyModal(true);
          }}
          onClose={() => setShowKimiAuthMethodModal(false)}
          t={t}
        />
      )}
      {!isUpstreamProxyProvider && (
        <ProviderOAuthModal
          providerId={providerId}
          providerInfo={providerInfo}
          oauthProviderId={oauthProviderId}
          isOpen={showOAuthModal}
          reauthConnection={reauthConnection}
          onSuccess={handleOAuthSuccess}
          onClose={() => setShowOAuthModal(false)}
        />
      )}
      {providerId === "siliconflow" && (
        <SiliconFlowEndpointModal
          isOpen={showSiliconFlowEndpointModal}
          onSelect={(baseUrl) => {
            setSiliconFlowInitialBaseUrl(baseUrl);
            setShowSiliconFlowEndpointModal(false);
            setShowAddApiKeyModal(true);
          }}
          onClose={() => {
            setShowSiliconFlowEndpointModal(false);
            setSiliconFlowInitialBaseUrl(undefined);
          }}
        />
      )}
      {/* Mount only while open: closing drops the whole form, so a reopened
          modal never shows the previous credentials. */}
      {!isUpstreamProxyProvider && showAddApiKeyModal && (
        <AddApiKeyModal
          key={providerId}
          isOpen={showAddApiKeyModal}
          provider={providerId}
          providerName={providerInfo.name}
          providerWebsite={providerInfo.website}
          initialBaseUrl={siliconFlowInitialBaseUrl}
          existingConnectionNames={existingConnectionNames}
          isCompatible={isCompatible}
          isAnthropic={isAnthropicProtocolCompatible}
          isCcCompatible={isCcCompatible}
          isCommandCode={isCommandCode}
          commandCodeAuthState={commandCodeAuthState}
          onStartCommandCodeAuth={handleStartCommandCodeAuth}
          onSave={handleSaveApiKey}
          onBulkSaveStart={beginConnectionSave}
          onClose={handleCloseAddApiKeyModal}
        />
      )}
      <ConfirmModal
        isOpen={batchDeleteConfirmOpen}
        onClose={() => setBatchDeleteConfirmOpen(false)}
        onConfirm={handleBatchDeleteConfirm}
        title={providerText(t, "batchDeleteConfirmTitle", "Delete connections")}
        message={t("batchDeleteConfirm", { count: selectedIds.size })}
        confirmText={providerText(t, "batchDeleteConfirmButton", "Delete")}
        cancelText={providerText(t, "cancel", "Cancel")}
        loading={batchDeleting}
      />
      <ConfirmModal
        isOpen={!!deleteConfirm.connection}
        onClose={deleteConfirm.cancel}
        onConfirm={deleteConfirm.confirm}
        title={providerText(t, "deleteConnectionConfirm", "Delete this connection?")}
        message={providerText(
          t,
          "deleteConnectionConfirmNamed",
          "Are you sure you want to delete {name}? This action cannot be undone.",
          { name: deleteConfirm.connection?.name ?? "" }
        )}
        confirmText={providerText(t, "batchDeleteConfirmButton", "Delete")}
        cancelText={providerText(t, "cancel", "Cancel")}
        loading={deleteConfirm.deleting}
      />
      {providerId === "codex" && applyCodexModalConnectionId && (
        <ApplyCodexAuthModal
          key={applyCodexModalConnectionId}
          connectionId={applyCodexModalConnectionId}
          inProgress={!!applyingCodexAuthId}
          onConfirm={handleApplyCodexAuthLocal}
          onClose={() => setApplyCodexModalConnectionId(null)}
        />
      )}
      {!isUpstreamProxyProvider && (
        <EditConnectionModal
          isOpen={showEditModal}
          connection={selectedConnection}
          providerId={providerId}
          providerWebsite={providerInfo.website}
          onSave={handleUpdateConnection}
          onResyncModels={(id) => handleCompatibleImportWithProgress(id, "sync")}
          onClose={() => setShowEditModal(false)}
        />
      )}
      {!isUpstreamProxyProvider && isCompatible && (
        <EditCompatibleNodeModal
          isOpen={showEditNodeModal}
          node={providerNode}
          onSave={handleUpdateNode}
          onClose={() => setShowEditNodeModal(false)}
          isAnthropic={isAnthropicProtocolCompatible}
          isCcCompatible={isCcCompatible}
        />
      )}
      <CodexCliGuideModal isOpen={codexCliGuideOpen} onClose={() => setCodexCliGuideOpen(false)} />
      {providerId === "codex" && importCodexModalOpen && (
        <ImportCodexAuthModal
          key="import-codex-modal"
          onClose={() => setImportCodexModalOpen(false)}
          onSuccess={() => {
            setImportCodexModalOpen(false);
            void fetchConnections();
          }}
        />
      )}
      {providerId === "codex" && externalLinkModalOpen && (
        <ExternalLinkModal
          isOpen={externalLinkModalOpen}
          onClose={() => setExternalLinkModalOpen(false)}
          loading={externalLinkLoading}
          error={externalLinkError}
          url={externalLinkUrl}
          copied={externalLinkCopied ? "extlink" : false}
          onCopy={externalLinkCopy}
        />
      )}
      {providerId === "claude" && applyClaudeModalConnectionId && (
        <ApplyClaudeAuthModal
          key={applyClaudeModalConnectionId}
          connectionId={applyClaudeModalConnectionId}
          inProgress={!!applyingClaudeAuthId}
          onConfirm={handleApplyClaudeAuthLocal}
          onClose={() => setApplyClaudeModalConnectionId(null)}
        />
      )}
      {providerId === "claude" && importClaudeModalOpen && (
        <ImportClaudeAuthModal
          key="import-claude-modal"
          onClose={() => setImportClaudeModalOpen(false)}
          onSuccess={() => {
            setImportClaudeModalOpen(false);
            void fetchConnections();
          }}
        />
      )}
      {providerId === "grok-cli" && importGrokCliModalOpen && (
        <ImportGrokCliAuthModal
          key="import-grok-cli-modal"
          onClose={() => setImportGrokCliModalOpen(false)}
          onSuccess={() => {
            setImportGrokCliModalOpen(false);
            void fetchConnections();
          }}
        />
      )}
      {providerId === "agy" && importAgyModalOpen && (
        <ImportAgyAuthModal
          key="import-agy-modal"
          onClose={() => setImportAgyModalOpen?.(false)}
          onSuccess={() => {
            setImportAgyModalOpen?.(false);
            void fetchConnections();
          }}
        />
      )}
      {providerId === "mistral-vibe" && importMistralVibeModalOpen && (
        <ImportMistralVibeAuthModal
          key="import-mistral-vibe-modal"
          onClose={() => setImportMistralVibeModalOpen?.(false)}
          onSuccess={() => {
            setImportMistralVibeModalOpen?.(false);
            void fetchConnections();
          }}
        />
      )}
      <BatchTestResultsModal
        batchTestResults={batchTestResults}
        providerInfo={providerInfo}
        providerId={providerId}
        emailsVisible={emailsVisible}
        onClose={() => setBatchTestResults(null)}
        t={t}
      />
      {proxyTarget && (
        <ProxyConfigModal
          isOpen={!!proxyTarget}
          onClose={() => setProxyTarget(null)}
          level={proxyTarget.level as ProxyConfigLevel}
          levelId={proxyTarget.id}
          levelLabel={proxyTarget.label}
          onSaved={() => {
            void refreshProxyState();
          }}
        />
      )}
      <ImportProgressModal
        importProgress={importProgress}
        isOpen={showImportModal}
        onClose={() => {
          if (
            importProgress.phase === "done" ||
            importProgress.phase === "error" ||
            importProgress.phase === "warning"
          ) {
            setShowImportModal(false);
          }
        }}
        t={t}
      />
      {providerId === "adapta-web" && (
        <AdaptaTutorialModal
          isOpen={showTutorialModal}
          onClose={() => setShowTutorialModal(false)}
        />
      )}
    </>
  );
}
