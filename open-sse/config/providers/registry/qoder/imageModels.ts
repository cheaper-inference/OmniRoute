import type { ImageProviderConfig } from "../../../imageRegistryData.ts";

export const QODER_CLOUD_API_BASE = "https://api.qoder.com/api/v1/cloud";
export const QODER_IMAGE_MODEL = "imagegen";

export const QODER_IMAGE_PROVIDER: ImageProviderConfig = {
  id: "qoder",
  alias: "if",
  baseUrl: QODER_CLOUD_API_BASE,
  authType: "apikey",
  authHeader: "bearer",
  format: "qoder-image",
  models: [{ id: QODER_IMAGE_MODEL, name: "Qoder ImageGen", inputModalities: ["text", "image"] }],
  supportedSizes: [
    "1024x1024",
    "1536x1024",
    "1024x1536",
    "768x1024",
    "1024x768",
    "1024x1280",
    "1280x1024",
    "1024x1792",
    "1792x1024",
    "2560x1080",
  ],
};
