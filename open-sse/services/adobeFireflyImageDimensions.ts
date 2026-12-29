import { NANO_SIZE_MAP } from "./adobeFireflyCatalog.ts";
import { AdobeFireflyError } from "./adobeFireflyCredentials.ts";

type AdobeImageSize = { width: number; height: number };
type AdobeImageResolution = "1K" | "2K" | "4K";
type AdobeImageSizeOptions = { size?: unknown; aspectRatio?: unknown; quality?: unknown };
export type AdobeImageDimensions = { size?: AdobeImageSize; ratio: string };

function parseAdobeImageSize(value: unknown): AdobeImageSize | undefined {
  const syntax = typeof value === "string" && /^([0-9]+)x([0-9]+)$/i.exec(value.trim());
  if (!syntax) return undefined;
  const width = Number(syntax[1]);
  const height = Number(syntax[2]);
  return Number.isSafeInteger(width) && width > 0 && Number.isSafeInteger(height) && height > 0
    ? { width, height }
    : undefined;
}

function matchesAdobeImageRatio(size: AdobeImageSize, ratio: string): boolean {
  const [width, height] = ratio.split(":").map(Number);
  // Adobe rounds some widescreen dimensions to multiples of its image grid.
  return (
    width > 0 && height > 0 && Math.abs(size.width / size.height / (width / height) - 1) <= 0.03
  );
}

function adobeImageSizeRatio(size: AdobeImageSize, resolution: string): string {
  const known = Object.keys(NANO_SIZE_MAP[resolution]).find((ratio) =>
    matchesAdobeImageRatio(size, ratio)
  );
  if (known) return known;
  let a = size.width;
  let b = size.height;
  while (b) [a, b] = [b, a % b];
  return `${size.width / a}:${size.height / a}`;
}

function isAdobeImageAspectExplicit(options: AdobeImageSizeOptions): boolean {
  const explicit = /^\d+[:_x]\d+$/i;
  return (
    explicit.test(String(options.aspectRatio ?? "").trim()) ||
    explicit.test(String(options.size ?? "").trim())
  );
}

function isAdobeImageTierExplicit(options: AdobeImageSizeOptions): boolean {
  return (
    /^(?:[124]k|ultra|high|hd|standard|medium|low)$/i.test(String(options.quality ?? "").trim()) ||
    /^[124]k$/i.test(String(options.size ?? "").trim())
  );
}

function compatibleAdobeSizes(
  sizes: AdobeImageSize[],
  ratio: string,
  resolution: AdobeImageResolution,
  explicitAspect: boolean
): { sizes: AdobeImageSize[]; ratio: string } {
  const matching = sizes.filter((size) => matchesAdobeImageRatio(size, ratio));
  if (matching.length) return { sizes: matching, ratio };
  if (explicitAspect) {
    throw new AdobeFireflyError(
      "No advertised Adobe Firefly size matches the requested aspect ratio",
      400,
      "bad_image_size"
    );
  }
  // If the implicit aspect is unavailable, keep the first advertised shape.
  const [first, ...rest] = sizes;
  const defaultRatio = adobeImageSizeRatio(first, resolution);
  return {
    ratio: defaultRatio,
    sizes: [first, ...rest.filter((size) => matchesAdobeImageRatio(size, defaultRatio))],
  };
}

function closestAdobeSize(
  sameShapeSizes: AdobeImageSize[],
  target: AdobeImageSize,
  explicitTier: boolean
): AdobeImageSize {
  const exact = sameShapeSizes.find(
    (size) => size.width === target.width && size.height === target.height
  );
  if (exact) return exact;

  const area = (size: AdobeImageSize) => size.width * size.height;
  const descending = [...sameShapeSizes].sort((a, b) => area(b) - area(a) || b.width - a.width);
  const lower = descending.find((size) => area(size) <= area(target));
  if (lower) return lower;
  if (explicitTier) {
    throw new AdobeFireflyError(
      "No advertised Adobe Firefly size fits the requested resolution",
      400,
      "bad_image_size"
    );
  }
  // No explicit tier: retain the smallest usable model-provided size for the shape.
  return descending[descending.length - 1];
}

export function chooseDiscoveredImageSize(
  supported: string[] | undefined,
  options: AdobeImageSizeOptions,
  ratio: string,
  resolution: AdobeImageResolution
): AdobeImageDimensions {
  const sizes = (supported ?? []).map(parseAdobeImageSize).filter((size) => size !== undefined);
  if (!sizes.length) return { ratio };

  const requested = parseAdobeImageSize(options.size);
  if (
    requested &&
    sizes.some((size) => size.width === requested.width && size.height === requested.height)
  ) {
    // Explicit, advertised pixel dimensions take precedence over tier and ratio.
    const actualRatio = matchesAdobeImageRatio(requested, ratio)
      ? ratio
      : adobeImageSizeRatio(requested, resolution);
    return { size: requested, ratio: actualRatio };
  }

  const compatible = compatibleAdobeSizes(
    sizes,
    ratio,
    resolution,
    isAdobeImageAspectExplicit(options)
  );
  // When exact pixels are unavailable, their area is the ceiling, not their shape.
  const map = NANO_SIZE_MAP[resolution];
  const target = requested ?? map[compatible.ratio] ?? map["1:1"];
  return {
    ratio: compatible.ratio,
    size: closestAdobeSize(
      compatible.sizes,
      target,
      Boolean(requested) || isAdobeImageTierExplicit(options)
    ),
  };
}
