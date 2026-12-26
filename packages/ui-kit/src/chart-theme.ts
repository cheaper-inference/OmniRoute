// A zero width keeps recharts from measuring the label: its Text measures every word of a label that has a width,
// and recharts 2 gives each tick the axis width, recharts 3 the Y axis width. Each measurement reads a hidden span's
// box, which recalculates the style of the whole document.
const axisTick = { fontSize: 11, fill: "var(--ci-color-text-muted)", width: 0 } as const;

/**
 * Props for apps that compose recharts directly: spread each group onto the matching element.
 * Every colour is a token, so the chart flips with the theme. Plain data with no recharts import,
 * and limited to props that recharts 2 and 3 share.
 *
 * The grid draws no vertical lines, and says so with an empty generator too: recharts 3 otherwise
 * computes them from its default X axis on the first render, and that measures every point's index.
 *
 * The Y axis never measures text: its interval is a number, so every tick from `tickCount` is drawn.
 * The X axis still spaces its labels with `preserveStartEnd`, which measures each one; spread
 * `chartXAxis(labels)` instead to space them without measuring.
 */
export const chartTheme = {
  margin: { top: 8, right: 12, left: 0, bottom: 0 },
  grid: { stroke: "var(--ci-color-border)", strokeDasharray: "2 4", vertical: false, verticalCoordinatesGenerator: (): number[] => [] },
  xAxis: { height: 30, tickLine: false, axisLine: false, interval: "preserveStartEnd", minTickGap: 24, tick: axisTick },
  yAxis: { width: 48, tickLine: false, axisLine: false, interval: 0, tick: axisTick },
  line: { type: "linear", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", dot: false, isAnimationActive: false },
  tooltip: {
    contentStyle: { background: "var(--ci-color-surface)", border: "1px solid var(--ci-color-border)", borderRadius: 8, fontSize: 12 },
    labelStyle: { color: "var(--ci-color-text-muted)" },
    itemStyle: { color: "var(--ci-color-foreground)" },
    cursor: { stroke: "var(--ci-color-text-muted)", strokeWidth: 1 },
  },
} as const;
