/** What the page tells the engine. */
export const swarm = {
  still: false,
  /** the clock is in someone's hand */
  held: false,
  /** the agent whose ring to light up */
  pick: null as { ring: number; name: string; when: string } | null,
  /** how far the sample call has played, 0 to 1 */
  head: -1,
  /** when the gate was last opened */
  opened: 0,
};

export const calm = matchMedia('(prefers-reduced-motion: reduce)');
export const moving = () => !swarm.still && !calm.matches;

// The clock behind the disc. A day goes by in 84 seconds.
let hour = 0, last = 0;
export const turn = (to: number) => { hour = to; };
export const hand = () => {
  const now = performance.now();
  if (!swarm.held && moving()) hour += (now - last) / 3500;
  last = now;
  return ((hour % 24) + 24) % 24;
};
