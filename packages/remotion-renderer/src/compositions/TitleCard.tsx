import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily, withDefaults, type TemplateProps } from "./props";

/** Centered title that springs in, with an optional subtitle and a closing fade. */
export const TitleCard = (props: TemplateProps) => {
  const { text, subtitle, background, color, accent } = withDefaults(props);
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14 } });
  const subtitleIn = spring({ frame: frame - Math.round(fps * 0.4), fps, config: { damping: 18 } });
  const fadeOut = interpolate(frame, [durationInFrames - fps * 0.5, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background,
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          color,
          fontSize: Math.round(width / 16),
          fontWeight: 800,
          textAlign: "center",
          padding: "0 8%",
          transform: `translateY(${(1 - enter) * 40}px) scale(${0.9 + enter * 0.1})`,
          opacity: enter,
        }}
      >
        {text}
      </div>
      <div
        style={{
          marginTop: 24,
          width: `${enter * 18}%`,
          height: 6,
          borderRadius: 3,
          background: accent,
        }}
      />
      {subtitle ? (
        <div
          style={{
            marginTop: 24,
            color,
            opacity: subtitleIn * 0.8,
            fontSize: Math.round(width / 40),
            textAlign: "center",
            padding: "0 10%",
          }}
        >
          {subtitle}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
