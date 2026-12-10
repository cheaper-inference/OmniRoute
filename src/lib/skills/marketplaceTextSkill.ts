import type { Skill } from "./types";

export const MARKETPLACE_SKILL_TEXT_MAX_CHARS = 32_000;

const CONTENT_MARKER = "// SKILL.md content:";
const INSTALLER_HEADER_PREFIXES = ["// Installed from", "// Source:", CONTENT_MARKER];
const TRUNCATION_NOTICE = "\n[SKILL.md truncated]";

export function marketplaceSkillText(handler: string): string {
  let bodyStart = 0;
  while (INSTALLER_HEADER_PREFIXES.some((prefix) => handler.startsWith(prefix, bodyStart))) {
    const lineEnd = handler.indexOf("\n", bodyStart);
    if (lineEnd === -1) return "";
    const line = handler.slice(bodyStart, lineEnd);
    bodyStart = lineEnd + 1;
    if (line === CONTENT_MARKER || line === `${CONTENT_MARKER}\r`) break;
  }

  if (handler.length - bodyStart <= MARKETPLACE_SKILL_TEXT_MAX_CHARS) {
    return handler.slice(bodyStart);
  }
  return handler.slice(bodyStart, bodyStart + MARKETPLACE_SKILL_TEXT_MAX_CHARS) + TRUNCATION_NOTICE;
}

export function isMarketplaceTextSkill(skill: Pick<Skill, "sourceProvider">): boolean {
  return skill.sourceProvider === "skillsmp" || skill.sourceProvider === "skillssh";
}
