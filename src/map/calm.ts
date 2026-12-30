/** Whether the player asked their device for less movement. */
export const wantsCalm = (): boolean => matchMedia("(prefers-reduced-motion: reduce)").matches;
