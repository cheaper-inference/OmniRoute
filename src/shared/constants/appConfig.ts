import pkg from "../../../package.json" with { type: "json" };

export const APP_CONFIG = {
  name: "OmniRoute",
  description: "AI Gateway for Multi-Provider LLMs",
  version: pkg.version,
};

/** `OmniRoute/<version>`: the User-Agent sent to upstreams that ask callers to identify themselves. */
export const APP_USER_AGENT = `${APP_CONFIG.name}/${APP_CONFIG.version}`;

export const THEME_CONFIG = {
  storageKey: "theme",
  defaultTheme: "system",
};
