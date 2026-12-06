const DEFAULT_FEED_BASE_URL = "https://radar.omniroute.online";

export function getRadarFeedBaseUrl(): string {
  return (process.env.RADAR_FEED_URL || DEFAULT_FEED_BASE_URL).replace(/\/+$/, "");
}
