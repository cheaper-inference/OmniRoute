import type { FeatureFlagDefinition } from "./featureFlagTypes";
import { FEATURE_FLAG_INDEX } from "./featureFlags/index";

export type { FeatureFlagDefinition };

/**
 * Every feature flag. Each one is defined in its own file, src/shared/constants/featureFlags/<KEY>.ts;
 * the generated index (npm run gen:feature-flags) lists them by category, then key.
 */
export const FEATURE_FLAG_DEFINITIONS: FeatureFlagDefinition[] = FEATURE_FLAG_INDEX;
