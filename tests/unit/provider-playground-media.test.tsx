import { expect, test } from "vitest";

import { ImageExampleCard } from "@/app/(dashboard)/dashboard/media-providers/components/ImageExampleCard";
import { VideoExampleCard } from "@/app/(dashboard)/dashboard/media-providers/components/VideoExampleCard";
import { renderKindPanel } from "@/app/(dashboard)/dashboard/providers/[id]/components/ProviderPlaygroundPanel";
import { resolvePlaygroundKinds } from "@/app/(dashboard)/dashboard/providers/[id]/components/playgroundKinds";

test("fal-ai routes its registered image and video kinds to the matching provider cards", () => {
  const kinds = resolvePlaygroundKinds("fal-ai");
  for (const [kind, card] of [
    ["image", ImageExampleCard],
    ["video", VideoExampleCard],
  ] as const) {
    expect(kinds).toContain(kind);
    const panel = renderKindPanel(kind, "fal-ai");
    expect(panel).toHaveProperty("type", card);
    expect(panel).toHaveProperty("props.providerId", "fal-ai");
  }
});

test("image-to-text has no playground card and does not fall back to chat", () => {
  expect(renderKindPanel("imageToText", "fal-ai")).toBeNull();
});
