export const COLORS = {
  sea: "#d3e5e2",
  deep: "#bcd6d4",
  land: "#f5ecd6",
  coast: "#9b9476",
  grid: "rgb(16 36 62 / 0.1)",
  ink: "#10243e",
  cable: "rgb(16 36 62 / 0.28)",
  halo: "#f2f7f4",
  same: "#0b6e80",
  break: "#d8371a",
};

/** From blue, for as fast as ever, to red, for something like 150 ms slower. */
export function colorOfDelay(extra: number): string {
  const part = Math.min(1, Math.max(0, extra / 150));
  if (extra < 8) return COLORS.same;
  return `hsl(${Math.round(34 - 26 * part)} 88% ${Math.round(44 - 4 * part)}%)`;
}
