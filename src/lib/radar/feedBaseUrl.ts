const DEFAULT_FEED_BASE_URL = "https://radar.omniroute.online";

/** Drop every trailing "/" with one backward scan (no regex backtracking). */
export function trimTrailingSlashes(value: string): string {
  let end = value.length;
  while (end > 0 && value.charCodeAt(end - 1) === 47) end -= 1;
  return value.slice(0, end);
}

export function getRadarFeedBaseUrl(): string {
  return trimTrailingSlashes(process.env.RADAR_FEED_URL || DEFAULT_FEED_BASE_URL);
}
