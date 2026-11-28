import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily, withDefaults, type TemplateProps } from "./props";

/** Reveals the text word by word, spread evenly across the first 70% of the clip. */
export const KineticText = (props: TemplateProps) => {
  const { text, background, color, accent } = withDefaults(props);
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width } = useVideoConfig();
  const words = text.split(/\s+/).filter(Boolean);
  // Fractional spacing keeps every word's start inside the first 70% of the clip,
  // however many words there are. A single word starts at frame 0.
  const step = (durationInFrames * 0.7) / Math.max(1, words.length);

  return (
    <AbsoluteFill
      style={{
        background,
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
        padding: "0 8%",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: `0 ${Math.round(width / 80)}px`,
        }}
      >
        {words.map((word, index) => {
          const progress = spring({ frame: frame - index * step, fps, config: { damping: 12 } });
          const isLatest = frame >= index * step && frame < (index + 1) * step;
          return (
            <span
              key={`${word}-${index}`}
              style={{
                color: isLatest ? accent : color,
                fontSize: Math.round(width / 14),
                fontWeight: 900,
                opacity: progress,
                transform: `translateY(${(1 - progress) * 30}px)`,
                display: "inline-block",
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
