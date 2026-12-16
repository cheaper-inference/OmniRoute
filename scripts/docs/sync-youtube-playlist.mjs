#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const PLAYLIST_ID = "PLRlrcxQwitL8";
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?playlist_id=${PLAYLIST_ID}`;
const PLAYLIST_URL = `https://www.youtube.com/playlist?list=${PLAYLIST_ID}`;
const START_MARKER = "<!-- YOUTUBE_PLAYLIST:START -->";
const END_MARKER = "<!-- YOUTUBE_PLAYLIST:END -->";
const MAX_VIDEOS = 4;

function decodeXml(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function parseEntries(xml) {
  const entries = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
  let match;
  while ((match = entryRegex.exec(xml)) !== null) {
    const block = match[1];
    const idMatch = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const titleMatch = block.match(/<title>([^<]+)<\/title>/);
    if (!idMatch || !titleMatch) continue;
    const id = idMatch[1].trim();
    const title = decodeXml(titleMatch[1].trim());
    entries.push({
      id,
      title,
      url: `https://www.youtube.com/watch?v=${id}&list=${PLAYLIST_ID}`,
      thumb: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`,
    });
    if (entries.length >= MAX_VIDEOS) break;
  }
  return entries;
}

function renderSection(videos) {
  if (videos.length === 0) return "";
  const cells = videos
    .map((v) => {
      const safeTitle = escapeHtml(v.title);
      return `      <td align="center" width="25%">
        <a href="${v.url}" target="_blank">
          <img src="${v.thumb}" alt="${safeTitle}" width="220"/><br/>
          <sub><b>${safeTitle}</b></sub>
        </a>
      </td>`;
    })
    .join("\n");

  return `${START_MARKER}
<div align="center">

### Official OmniRoute Videos ([YouTube Playlist](${PLAYLIST_URL}))

<table>
  <tr>
${cells}
  </tr>
</table>

</div>
${END_MARKER}`;
}

async function main() {
  const res = await fetch(FEED_URL, {
    headers: { "User-Agent": "OmniRoute-Readme-Sync/1.0" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch YouTube playlist feed: HTTP ${res.status}`);
  }
  const xml = await res.text();
  const videos = parseEntries(xml);
  if (videos.length === 0) {
    console.log("[sync-youtube-playlist] No videos found in feed; skipping update.");
    return;
  }

  const readmePath = path.resolve(process.cwd(), "README.md");
  const content = fs.readFileSync(readmePath, "utf8");
  const startIdx = content.indexOf(START_MARKER);
  const endIdx = content.indexOf(END_MARKER);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Markers ${START_MARKER} / ${END_MARKER} not found in README.md`);
  }

  const nextSection = renderSection(videos);
  const updated =
    content.slice(0, startIdx) + nextSection + content.slice(endIdx + END_MARKER.length);
  if (updated === content) {
    console.log("[sync-youtube-playlist] README.md is already up to date.");
    return;
  }
  fs.writeFileSync(readmePath, updated, "utf8");
  console.log(`[sync-youtube-playlist] Updated README.md with ${videos.length} playlist videos.`);
}

main().catch((err) => {
  console.error("[sync-youtube-playlist] Error:", err);
  process.exit(1);
});
