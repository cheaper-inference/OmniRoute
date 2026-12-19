// Request validation for the render server. No dependencies, so OmniRoute's own
// unit tests can load it without installing Remotion.

export const MAX_BODY_BYTES = 64 * 1024;
export const MAX_EXPLICIT_PROPS = 32;
export const MAX_PROP_STRING = 2000;
export const COMPOSITIONS = new Set(["title-card", "kinetic-text", "lower-third"]);

/**
 * Props the templates drop into CSS. Only plain colours are accepted, so a value
 * such as `url(https://…)` can never make the renderer's Chrome fetch anything.
 * Keep in sync with COLOR_PATTERN in open-sse/handlers/videoGeneration/remotionHandler.ts.
 */
export const COLOR_PROPS = ["background", "color", "accent"];
export const COLOR_PATTERN = /^(#[0-9a-fA-F]{3,8}|[a-zA-Z]{1,20}|rgba?\([0-9.,%\s]{1,40}\))$/;

function intIn(value, min, max) {
  return Number.isInteger(value) && value >= min && value <= max;
}

/**
 * Keeps string, number and boolean props. `text` (OmniRoute's prompt) is kept
 * on top of up to MAX_EXPLICIT_PROPS other props, so it never pushes one out.
 */
export function cleanProps(raw) {
  const props = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return props;
  let explicit = 0;
  for (const [key, value] of Object.entries(raw)) {
    if (key !== "text") {
      if (explicit >= MAX_EXPLICIT_PROPS) continue;
      explicit += 1;
    }
    if (typeof value === "string") props[key] = value.slice(0, MAX_PROP_STRING);
    else if (typeof value === "number" && Number.isFinite(value)) props[key] = value;
    else if (typeof value === "boolean") props[key] = value;
  }
  return props;
}

/** Returns an error string, or null when the render request is valid. */
export function validateRenderRequest(req) {
  if (!req || typeof req !== "object") return "body must be a JSON object";
  if (!COMPOSITIONS.has(req.composition)) return `unknown composition: ${String(req.composition)}`;
  if (!intIn(req.width, 64, 3840) || req.width % 2) return "width must be an even integer 64-3840";
  if (!intIn(req.height, 64, 3840) || req.height % 2) {
    return "height must be an even integer 64-3840";
  }
  if (!intIn(req.fps, 1, 60)) return "fps must be an integer 1-60";
  if (!intIn(req.durationInFrames, 1, 3600)) return "durationInFrames must be an integer 1-3600";
  const props = req.inputProps && typeof req.inputProps === "object" ? req.inputProps : {};
  for (const key of COLOR_PROPS) {
    const value = props[key];
    if (value === undefined) continue;
    if (typeof value !== "string" || !COLOR_PATTERN.test(value.trim())) {
      return `inputProps.${key} must be a colour such as #0B84F3, rgb(11,132,243) or transparent`;
    }
  }
  return null;
}
