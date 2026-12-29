import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("the star invitation opens the repo directly without any GitHub API or tracking", async () => {
  const files = [
    "src/shared/components/StarInviteCard.tsx",
    "src/shared/constants/projectLinks.ts",
    "src/shared/hooks/useLocalDismissal.ts",
    "bin/cli/starHint.mjs",
    "src/app/(dashboard)/dashboard/free-tiers/FreeTierHeadline.tsx",
  ];
  for (const file of files) {
    const source = readFileSync(file, "utf8");
    assert.doesNotMatch(
      source,
      /fetch\s*\(|api\.github\.com|stargazers|XMLHttpRequest|sendBeacon|octokit/i,
      file
    );
  }

  const { OMNIROUTE_REPO_URL } = await import("../../src/shared/constants/projectLinks.ts");
  assert.equal(OMNIROUTE_REPO_URL, "https://github.com/cheaper-inference/OmniRoute");
  const radarPage = readFileSync("src/app/(dashboard)/dashboard/radar/page.tsx", "utf8");
  assert.match(radarPage, /export default function RadarPage\b/);
  assert.doesNotMatch(radarPage, /github\.com/i);
});

test("star verification never writes to GitHub or requests a permission scope", () => {
  for (const file of ["src/lib/radar/starPass.ts", "src/shared/components/StarUnlockCard.tsx"]) {
    const source = readFileSync(file, "utf8");
    assert.doesNotMatch(
      source,
      /method:\s*["']PUT["']|\/user\/following|scope:\s*["'][a-z]/i,
      file
    );
  }
  const server = readFileSync("src/lib/radar/starPass.ts", "utf8");
  assert.match(server, /const STAR_DEVICE_FLOW_SCOPE = "";?/);
  const card = readFileSync("src/shared/components/StarUnlockCard.tsx", "utf8");
  assert.doesNotMatch(card, /api\.github\.com|github\.com\/login\/(?:oauth|device\/code)/i);
  assert.match(card, /fetch\(`\/api\/radar\/star\//);
});
