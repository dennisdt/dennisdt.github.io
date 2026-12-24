// Facts come from the public case studies at vantasoft.com/work and from telvana.com.
export interface Project {
  slug: string;
  name: string;
  title: string;
  years: string;
  text: string;
  stack: string;
  /** Home page copy, and the illustration: what each dot stands for, labels as [text, x%, y%], and what the product says about it. */
  short?: string;
  show?: { scene: 'calls' | 'cash' | 'pupils' | 'rides'; dot: string; says: string; marks?: [string, number, number, 'line'?][] };
}

export const projects: Project[] = [
  {
    slug: 'amira', name: 'Amira Learning', years: '2022 to 2026',
    short: 'Amira tutors more than a million K–5 students. We spent four years inside its engineering team on the reports that show teachers, parents and districts who needs help, and with what.',
    show: {
      scene: 'pupils', dot: 'a student, three times a year',
      marks: [['Fall', 7, 100], ['Winter', 50, 100], ['Spring', 93, 100], ['National norm', 0, 50, 'line']],
      says: 'Most of the class passed the norm by spring. These students need more time on decoding.',
    },
    title: 'Reports for an AI reading tutor',
    text: 'Amira tutors more than a million K–5 students. For four years we worked inside its engineering team on the reports that show teachers, parents and districts who needs help and with what, and on Amirabot, an assistant that answers educators’ support questions in chat and by email.',
    stack: 'React, Python, Node, GraphQL, AWS, DynamoDB, OpenAI',
  },
  {
    slug: 'butterfli', name: 'Butterfli', years: '2022 to present',
    short: 'Booking, dispatch, live tracking and state reporting for medical rides, on one platform. Several agencies had tried to build it before us. We’ve built and maintained it since 2022.',
    show: {
      scene: 'rides', dot: 'a ride to a clinic',
      says: 'Your driver is 4 minutes away. Share this link so your family can follow the ride.',
    },
    title: 'Rides for people who can’t drive to care',
    text: 'Several agencies had tried to build this medical transportation platform before us. It now runs booking, dispatch, live tracking and state reporting for riders, drivers, healthcare organizations, transportation providers and Butterfli’s own team. VantaSoft also serves as its fractional CTO.',
    stack: 'React, React Native, Node, TypeScript, MySQL, AWS',
  },
  {
    slug: 'telvana', name: 'Telvana', years: '2024 to present',
    title: 'AI agents for contact centers',
    text: 'Our own product. Agents answer calls, texts and website chats, run outbound campaigns and book appointments, on the phone system a company already has. Teams can drive it from an API, webhooks or an MCP server.',
    stack: 'Pipecat, Claude, Deepgram, Twilio, Telnyx, Next.js, Prisma, AWS',
  },
  {
    slug: 'servicemob', name: 'serviceMob', years: '2026 to present',
    short: 'serviceMob’s AI writes up what changed in a contact center, where and why, then takes follow-up questions. We turned its prototype into the product and supplied a fractional CTO.',
    show: {
      scene: 'calls', dot: 'a call',
      marks: [['Mon', 10, 100], ['Tue', 30, 100], ['Wed', 50, 100], ['Thu', 70, 100], ['Fri', 90, 100]],
      says: 'Calls ran long on Thursday and Friday. Almost all of them were billing calls to two teams that had just moved to the new refund form.',
    },
    title: 'Customer service metrics that explain themselves',
    text: 'We turned a prototype into a production app for agents, supervisors and operations leaders. Its AI writes up what changed, where and why, then takes follow-up questions. It runs on the Claude Agent SDK and reads call data through MCP servers. VantaSoft supplied the engineering team and a fractional CTO.',
    stack: 'Node, Express, Claude Agent SDK, MCP, ClickHouse, AWS Athena',
  },
  {
    slug: 'hilina', name: 'hiLina', years: '2026 to present',
    short: 'hiLina reads a company’s books and bank, works out how long the cash will last, and texts the owner when something changes. Every answer names its period and source.',
    show: {
      scene: 'cash', dot: 'a slice of one day’s cash',
      marks: [['Today', 33.3, 100], ['The owner’s floor', 0, 70, 'line']],
      says: 'Cash dips below your floor in six weeks, the week payroll goes out. Two unpaid invoices would cover it. Want the list?',
    },
    title: 'An AI CFO for small businesses',
    text: 'hiLina reads a company’s books and bank, works out how long the cash will last, writes a weekly brief and texts the owner when something changes. Every answer names the period and the source behind it.',
    stack: 'Django, PostgreSQL, Azure, Claude, Xero, QuickBooks',
  },
  {
    slug: 'caeli', name: 'Caeli', years: '2025 to present',
    title: 'Parenting answers with their sources attached',
    text: 'An iOS and Android app where mothers find each other and ask health questions, answered by an AI chat grounded in the work of Dr. Bill Sears. The server keeps writing if you lock your phone mid-answer, so it’s finished when you come back.',
    stack: 'React Native, Expo, NestJS, GraphQL, PostgreSQL, Contentful, Stripe, AWS',
  },
  {
    slug: 'cardsync', name: 'CardSync', years: '2026',
    title: 'One inventory for trading card shops',
    text: 'Shops scan a card once, then sell it over the counter, online or in a live Discord claim sale. Sales close with a five-second buffer, so a slow connection to Discord never decides who wins.',
    stack: 'Stripe Connect, Discord API, PSA API, Cloudflare',
  },
  {
    slug: 'myxar', name: 'MYXAR', years: '2025',
    title: 'A marina, run from one screen',
    text: 'Four apps for marina managers, staff, boaters and admins, with every vessel on a satellite map and a prototype assistant that reads and updates the same live data.',
    stack: 'React, TypeScript, Tailwind CSS, Node, Express, AWS',
  },
  {
    slug: 'intertru', name: 'Intertru', years: '2022 to 2025',
    title: 'Interviews measured against a company’s values',
    text: 'Video interviews with live transcription, machine learning analysis of each transcript, and a hiring board that runs from first conversation to offer. More than 14 companies were using it by 2024.',
    stack: 'React, Node, AWS, DynamoDB',
  },
  {
    slug: 'zyyah', name: 'Pindrop by ZYYAH', years: '2023 to 2024',
    title: 'Home search with off-market listings',
    text: 'Web and mobile search that puts private, off-market homes beside MLS listings on one map. More than 3,000 people signed up in its first five months.',
    stack: 'React, React Native, Next.js, Node, AWS, Expo',
  },
  {
    slug: 'cheekymd', name: 'CheekyMD', years: '2024 to 2025',
    title: 'Telehealth from intake to delivery',
    text: 'A HIPAA-compliant platform for a needle-free weight loss treatment: medical intake, physician evaluation, prescriptions, pharmacy fulfillment and subscriptions in one place.',
    stack: 'React, Next.js, Node, PostgreSQL, AWS',
  },
  {
    slug: 'clarus', name: 'nuTRCKR by clarusHR', years: 'During COVID-19',
    title: 'Vaccination records for employers',
    text: 'Employees photographed their vaccination card, OCR read it, and employers could see who was compliant. Built to HIPAA standards while the need was urgent.',
    stack: 'React, Node, Python',
  },
  {
    slug: 'expresso', name: 'Expresso', years: '',
    title: 'Ordering that fits how each restaurant runs',
    text: 'Online, mobile and QR-code ordering that prints straight to the kitchen, with settings for the way each restaurant works. It reached 3,000 users within six months.',
    stack: 'React, React Native, Node, MongoDB, AWS',
  },
];

export const tools = [
  { name: 'Mana', href: 'https://github.com/dennisdt/mana', text: 'A macOS menu bar widget that shows Claude Code and Codex usage limits as fantasy mana bars. Written in Rust.' },
  { name: 'claude-orchestrator', href: 'https://github.com/dennisdt/claude-orchestrator', text: 'A tmux harness that keeps a fleet of Claude Code sessions running and brings them back when they drop.' },
];

// What an agent is made of, and the products where we built that part. From each case study's stack and feature list.
export const parts: { does: string; how: string; with: string; in: string[] }[] = [
  { does: 'Hears and speaks', how: 'Phone calls, texts and web chat.', with: 'Pipecat, Deepgram, Twilio, Telnyx', in: ['telvana', 'hilina'] },
  { does: 'Thinks', how: 'A model picked for the job, tested on your real cases.', with: 'Claude, OpenAI, Claude Agent SDK', in: ['servicemob', 'hilina', 'amira', 'caeli', 'telvana'] },
  { does: 'Uses your tools', how: 'It looks things up and gets them done in the systems you already run.', with: 'MCP servers, REST APIs, webhooks', in: ['servicemob', 'telvana', 'cardsync'] },
  { does: 'Knows your business', how: 'It answers from your own records and says where each answer came from.', with: 'PostgreSQL, MySQL, DynamoDB, ClickHouse, Athena', in: ['hilina', 'servicemob', 'butterfli', 'caeli'] },
  { does: 'Knows its limits', how: 'Only the access the job needs, and a person’s approval where it counts.', with: 'Approval gates, audit logs, HIPAA, SOC 2 practices', in: ['servicemob', 'butterfli', 'cheekymd'] },
  { does: 'Shows up where people work', how: 'In a web app, on a phone, by email or in a chat.', with: 'React, Next.js, React Native, Expo', in: ['amira', 'caeli', 'butterfli', 'myxar', 'zyyah'] },
  { does: 'Stays up', how: 'We host it, watch it and keep it current after launch.', with: 'AWS, Azure, Cloudflare', in: ['butterfli', 'telvana', 'hilina', 'cardsync'] },
];
