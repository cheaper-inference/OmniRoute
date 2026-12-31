/**
 * lxmone.xyz image provider registry entry.
 *
 * Extracted into its own module to keep open-sse/config/imageRegistryData.ts under the
 * file-size cap (same pattern as CHEAPERINFERENCE_IMAGE_PROVIDER).
 *
 * Live (`available: true`) `openai-images` models verified 2026-12-31 on
 * https://lxmone.xyz/api/v1/docs/model-catalog?lang=en.
 *
 * Registered LAST in IMAGE_PROVIDERS so bare ids keep resolving to any earlier provider
 * that already serves them; address lxmone.xyz image models explicitly as `lxmone/<id>`.
 */
export const LXMONE_IMAGE_PROVIDER = {
  id: "lxmone",
  alias: "lxmone",
  baseUrl: "https://lxmone.xyz/v1/images/generations",
  authType: "apikey",
  authHeader: "bearer",
  format: "openai",
  models: [
    {
      id: "seedream-5.5",
      name: "Seedream 5.5",
      inputModalities: ["text", "image"],
    },
    {
      id: "gpt-image-2.6",
      name: "GPT Image 2.6",
      inputModalities: ["text", "image"],
    },
    {
      id: "nano-banana-3",
      name: "Nano Banana 3",
      inputModalities: ["text", "image"],
    },
  ],
  // lxmone.xyz normalizes 1K/2K/4K and aspect ratios upstream per model.
  supportedSizes: [],
};
