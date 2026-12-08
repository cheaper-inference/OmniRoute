import type { ImageProviderConfig } from "../../../imageRegistryData.ts";
import { MARTLLM_API_BASE_URL, martllmProvider } from "./index.ts";

export const MARTLLM_IMAGE_PROVIDER: ImageProviderConfig = {
  id: martllmProvider.id,
  alias: martllmProvider.alias,
  baseUrl: `${MARTLLM_API_BASE_URL}/images/generations`,
  authType: "apikey",
  authHeader: "bearer",
  format: "openai",
  models: [
    { id: "black-forest-labs/flux.2-klein-4b", name: "FLUX.2 Klein 4B" },
    { id: "bytedance/seedream-4.5", name: "Seedream 4.5" },
    { id: "venice/z-image-turbo", name: "Z-Image Turbo" },
  ],
  supportedSizes: [],
};
