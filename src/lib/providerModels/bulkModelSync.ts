import { getSearchProvider } from "@omniroute/open-sse/config/searchRegistry";
import {
  providerLacksModelListing,
  providerUsesCuratedModelsOnly,
} from "@/lib/providers/modelListingCapability";
import { getProviderServiceKinds } from "@/lib/providers/serviceKindIndex";
import { getProviderById } from "@/shared/constants/providers";

export type BulkModelSyncResult = {
  provider: string;
  synced: number;
  failed: number;
};

export function canBulkSyncProvider(provider: string): boolean {
  return (
    !providerUsesCuratedModelsOnly(provider) &&
    !getSearchProvider(provider) &&
    !providerLacksModelListing(
      provider,
      getProviderServiceKinds(provider, getProviderById(provider)?.serviceKinds)
    )
  );
}
