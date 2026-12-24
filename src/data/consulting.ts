// Services, prices, quotes and lessons as VantaSoft publishes them.
import { vantasoft } from './site';

export const offers = [
  {
    id: 'agents', name: 'AI agents for your team',
    short: 'We find the recurring work worth handing over, build an agent for each job, and keep them all running.',
    text: 'Agents that take on recurring work such as follow-ups, cash flow reports, project updates and support questions. Each one starts from an agent that already works at VantaSoft, is fitted to your procedures, and takes requests in Slack or Microsoft Teams.',
    good: ['More admin and coordination than people to do it', 'Work that repeats every day or every week', 'A product that should answer questions and act on them'],
    price: 'From $1,000 to build, quoted before anything is billed. Then from $475 a month for hosting and support, for up to 10 agents.',
    href: `${vantasoft}/agents`, link: 'See the VantaSoft Agent Service',
  },
  {
    id: 'cto', name: 'Fractional CTO',
    short: 'A technical leader who makes the calls with you, guides your team and sees the work through, without a full-time hire.',
    text: 'What to build or buy, which vendors to trust, how to structure the team, what to fix first. We weigh the options, make the call with you, then lead your engineers or ours through the work. Butterfli and serviceMob work with us this way.',
    good: ['Engineers, and nobody senior setting direction', 'A product that works today and is about to grow', 'A business to run, and no technical partner to ask'],
    href: `${vantasoft}/services/advisory`, link: 'See how advisory works',
  },
  {
    id: 'software', name: 'AI products and custom software',
    short: 'Senior engineers who turn a prototype, or a project somebody else couldn’t finish, into software that holds up.',
    text: 'We learn the business first, build in short cycles with regular demos, and stay on after launch. serviceMob brought us a prototype. Butterfli came after several agencies had tried. At Amira Learning we worked inside the engineering team for four years.',
    good: ['A prototype that has to become a product', 'A build that has stalled', 'A good team that’s stretched'],
    href: `${vantasoft}/services/engineering`, link: 'See how we build software',
  },
];

/** Two of the examples on the agent service page. */
export const chat = [
  { who: 'Graham, finance agent', when: 'Monday, 7:30 a.m.', text: 'Your 13-week cash flow for this week is ready. Two receivables moved past 30 days, and reminder drafts are waiting for you.' },
  { who: 'You', when: '2:14 p.m.', text: '@Taylor who from the trade show list hasn’t replied?' },
  { who: 'Taylor, sales agent', when: '2:16 p.m.', text: 'Eleven have no reply in the CRM. I drafted a follow-up for each in your usual tone. They’re waiting for your OK.' },
];

export const steps = [
  ['Discovery', 'We learn the recurring work, your procedures and your tools.'],
  ['Design', 'We decide together which jobs get an agent, what each may touch and where a person signs off.'],
  ['Build', 'We fit each agent to your procedures and test it on your real cases.'],
  ['Launch and maintain', 'Your team starts handing it work. We host it and keep it right.'],
];

export const oversight = `${vantasoft}/insights/human-in-the-loop-ai-agents`;
export const modes = [
  { name: 'Act and log', example: 'Sort an incoming message' },
  { name: 'Act and notify', example: 'Post the daily status summary' },
  { name: 'Ask first', example: 'Send a reply to a customer' },
  { name: 'Never', example: 'Issue a refund' },
];
/** Indexes into modes. Rows: how hard it is to undo. Columns: who it reaches. */
export const reach = ['One record inside the company', 'A team, a vendor or an internal message', 'Customers, money, access, jobs or legal'];
export const undo = [
  { how: 'Undone in seconds', cells: [0, 1, 2] },
  { how: 'Undone with effort', cells: [1, 2, 2] },
  { how: 'Can’t be undone', cells: [2, 2, 3] },
];

export const failures = `${vantasoft}/insights/what-went-wrong-with-our-ai-agents`;
export const lessons = [
  { was: 'It reported success, and the work was gone.', now: 'When somebody shows you a row of green checkmarks, ask what each check is testing.' },
  { was: 'It followed the instruction and missed the point.', now: 'Describe the reader before you describe the task. It mattered more.' },
  { was: 'It invented a rule nobody gave it.', now: 'A standing rule only counts if a person gave it, with their name and the date on it.' },
  { was: 'It shipped work that wasn’t ready.', now: 'Written instructions get interpreted. A tool that refuses does not.' },
  { was: 'One connection changed and six jobs went quiet.', now: 'Silence and good news look identical, so something has to tell you when a job stops.' },
];

export const quotes = [
  { text: 'Finding a partner that delivers across the board has been a big advantage for us, and I’m very pleased to recommend VantaSoft to you.', who: 'Mark Angel', role: 'CEO, Amira Learning' },
  { text: 'VantaSoft is undeniably an integral component of our organization. Ever since our collaboration, remarkable advancements have been achieved with our technology platform.', who: 'Delilah Lanoix', role: 'CEO, Butterfli' },
  { text: 'They worked as partners, not just contractors.', who: 'Connie Charles', role: 'CEO, iMap Strategic Solutions' },
];
