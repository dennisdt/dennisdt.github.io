// The 21 agents that run VantaSoft, with the jobs and hours it published on December 5, 2026.
export const source = 'https://www.vantasoft.com/insights/ai-agent-examples';

export interface Agent {
  name: string;
  area: string;
  does: string;
  when: string;
  every?: number; // minutes between runs
  at?: number[]; // or hours of the day
  mornings?: true; // or some time in the morning
}

export const agents: Agent[] = [
  { name: 'Vance', area: 'Our CEO’s agent', does: 'numbers every new task and sorts the CEO’s email', when: 'Every 5 minutes', every: 5 },
  { name: 'Kylian', area: 'My agent', does: 'drafts a client’s quarterly report for me to check and send', when: 'Every quarter' },
  { name: 'Nathan', area: 'Our COO’s agent', does: 'checks a founder network’s event calendar', when: 'Every morning', mornings: true },
  { name: 'Daniel', area: 'An engineer’s agent', does: 'passes engineering requests to the right agent', when: 'On request' },
  { name: 'Graham', area: 'Finance', does: 'categorizes new card charges', when: '7:00 and 7:30 a.m.', at: [7, 7.5] },
  { name: 'Sharpe', area: 'Market research', does: 'tests ideas on paper, and can’t place an order', when: 'On request' },
  { name: 'Kyle', area: 'Outreach', does: 'sorts replies to our sales emails', when: 'Every 30 minutes', every: 30 },
  { name: 'Taylor', area: 'Business development', does: 'reviews the sales pipeline', when: 'Weekday mornings', mornings: true },
  { name: 'Rafa', area: 'Government bids', does: 'reviews new government bids and drafts proposals', when: '11 p.m.', at: [23] },
  { name: 'Sam', area: 'Editing', does: 'edits proposals before a person reviews them', when: 'On request' },
  { name: 'Brooke', area: 'Live demos', does: 'runs demos in front of an audience', when: 'On request' },
  { name: 'Owen', area: 'Agent product', does: 'checks that every agent can still log in to its tools', when: 'Every hour', every: 60 },
  { name: 'Reid', area: 'Project management', does: 'goes through project email', when: 'Twice an hour', every: 30 },
  { name: 'Fiona', area: 'Content', does: 'starts the day’s articles for two websites', when: '9 a.m.', at: [9] },
  { name: 'Markus', area: 'Engineering', does: 'checks the list of engineering tickets', when: 'Every 30 minutes', every: 30 },
  { name: 'Priya', area: 'Voice product', does: 'checks that bookings are still coming through', when: 'Every 10 minutes', every: 10 },
  { name: 'Simone', area: 'Client software', does: 'fixes and tests a client’s software beside one of our engineers', when: 'Monthly checks' },
  { name: 'Leila', area: 'Testing', does: 'tests fixes and recommends go or no-go', when: 'Every release' },
  { name: 'Nadia', area: 'Security', does: 'reads our cloud security alerts', when: 'Every 15 minutes', every: 15 },
  { name: 'Walt', area: 'Knowledge', does: 'files new meeting notes in our wiki', when: 'Twice an hour', every: 30 },
  { name: 'Hana', area: 'Chief of staff', does: 'sets up new agents and finds where one is stuck waiting', when: 'On request' },
];

const runs = (a: Agent) => (a.every ? 1440 / a.every : a.at ? a.at.length : a.mornings ? 0.5 : 0);

/** Quiet agents sit near the middle of the disc, busy ones near the edge. */
export const rings = agents.toSorted((a, b) => runs(a) - runs(b));
export const radius = (ring: number) => (ring < 10 ? 0.5 + ring * 0.017 : 0.7 + (ring - 10) * 0.03);

/** Who the caption follows in each hour of the day. Everyone here has a run on that hour. */
const busy = ['Kyle', 'Priya', 'Nadia', 'Owen', 'Markus', 'Vance', 'Walt', 'Reid'];
const fixed: Record<number, string> = { 7: 'Graham', 9: 'Fiona', 23: 'Rafa' };
export const cast = Array.from({ length: 24 }, (_, h) => fixed[h] ?? busy[h % busy.length]).map((name) => agents.find((a) => a.name === name)!);
