export const MINIMAX_H3_IMAGE = "MiniMax-H3-Image";
export const MINIMAX_H3_IMAGE_HIGHSPEED = "MiniMax-H3-Image-Highspeed";

// Presets for the picker. H3 also accepts custom dimensions within its pixel and aspect limits.
export const MINIMAX_H3_SIZES = [
  "auto",
  "1024x1024",
  "1792x1024",
  "1024x1792",
  "2048x2048",
  "2720x1536",
  "1536x2720",
  "4096x4096",
];

export const MINIMAX_H3_IMAGE_MODELS = [
  { id: MINIMAX_H3_IMAGE, name: "MiniMax H3 Image" },
  { id: MINIMAX_H3_IMAGE_HIGHSPEED, name: "MiniMax H3 Image Highspeed" },
].map((model) => ({
  ...model,
  inputModalities: ["text", "image"],
  supportedSizes: MINIMAX_H3_SIZES,
  mediaCapabilities: {
    max_reference_items: 16,
    output_count_min: 1,
    output_count_max: 10,
    prompt_max_length: 32000,
    supported_resolutions: ["1K", "2K", "4K"],
    supported_output_formats: ["png", "jpeg", "jpg", "webp"],
    supported_response_formats: ["url", "b64_json"],
    streaming_response_formats: ["url"],
  },
}));
