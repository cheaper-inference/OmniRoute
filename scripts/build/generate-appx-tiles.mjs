import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const assets = new URL("../../electron/assets/", import.meta.url);
const source = fileURLToPath(new URL("icon.png", assets));
const output = new URL("appx/", assets);

const tiles = [
  ["StoreLogo.png", 50, 50],
  ["Square150x150Logo.png", 150, 150],
  ["Square44x44Logo.png", 44, 44],
  ["Wide310x150Logo.png", 310, 150],
];

await mkdir(output, { recursive: true });
await Promise.all(
  tiles.map(([name, width, height]) =>
    sharp(source)
      .resize(width, height, {
        fit: "contain",
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png()
      .toFile(fileURLToPath(new URL(name, output)))
  )
);
