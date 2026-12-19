import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily, withDefaults, type TemplateProps } from "./props";

/**
 * Broadcast-style name bar that slides in from the left and out at the end.
 * Pass `background: "transparent"` to overlay it on footage.
 */
export const LowerThird = (props: TemplateProps) => {
  const { text, subtitle, background, color, accent } = withDefaults(props);
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  const slideIn = spring({ frame, fps, config: { damping: 16 } });
  const slideOut = interpolate(frame, [durationInFrames - fps * 0.6, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const offset = (1 - slideIn + slideOut) * -110;

  return (
    <AbsoluteFill style={{ background, fontFamily }}>
      <div
        style={{
          position: "absolute",
          left: "6%",
          bottom: Math.round(height * 0.12),
          transform: `translateX(${offset}%)`,
          display: "flex",
          alignItems: "stretch",
        }}
      >
        <div style={{ width: Math.max(8, Math.round(width / 160)), background: accent }} />
        <div style={{ background: "rgba(0,0,0,0.72)", padding: "18px 32px" }}>
          <div style={{ color, fontSize: Math.round(width / 32), fontWeight: 800 }}>{text}</div>
          {subtitle ? (
            <div style={{ color, opacity: 0.8, fontSize: Math.round(width / 56), marginTop: 6 }}>
              {subtitle}
            </div>
          ) : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};
