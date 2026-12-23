// Facts come from the public case studies at vantasoft.com/work and from telvana.com.
export interface Project {
  slug: string;
  name: string;
  title: string;
  years: string;
  text: string;
  stack: string;
  drawing?: 'Voice' | 'Rope' | 'Trips' | 'Ridges' | 'Cash' | 'Stream' | 'Cards';
}

export const projects: Project[] = [
  {
    slug: 'amira', name: 'Amira Learning', years: '2022 to 2026', drawing: 'Rope',
    title: 'Reports for an AI reading tutor',
    text: 'Amira tutors more than a million K–5 students. For four years we worked inside its engineering team on the reports that show teachers, parents and districts who needs help and with what, and on Amirabot, an assistant that answers educators’ support questions in chat and by email.',
    stack: 'React, Python, Node, GraphQL, AWS, DynamoDB, OpenAI',
  },
  {
    slug: 'butterfli', name: 'Butterfli', years: '2022 to present', drawing: 'Trips',
    title: 'Rides for people who can’t drive to care',
    text: 'Several agencies had tried to build this medical transportation platform before us. It now runs booking, dispatch, live tracking and state reporting for riders, drivers, healthcare organizations, transportation providers and Butterfli’s own team. VantaSoft also serves as its fractional CTO.',
    stack: 'React, React Native, Node, TypeScript, MySQL, AWS',
  },
  {
    slug: 'telvana', name: 'Telvana', years: '2024 to present', drawing: 'Voice',
    title: 'AI agents for contact centers',
    text: 'Our own product. Agents answer calls, texts and website chats, run outbound campaigns and book appointments, on the phone system a company already has. Teams can drive it from an API, webhooks or an MCP server.',
    stack: 'Pipecat, Claude, Deepgram, Twilio, Telnyx, Next.js, Prisma, AWS',
  },
  {
    slug: 'servicemob', name: 'serviceMob', years: '2026 to present', drawing: 'Ridges',
    title: 'Customer service metrics that explain themselves',
    text: 'We turned a prototype into a production app for agents, supervisors and operations leaders. Its AI writes up what changed, where and why, then takes follow-up questions. It runs on the Claude Agent SDK and reads call data through MCP servers. VantaSoft supplied the engineering team and a fractional CTO.',
    stack: 'Node, Express, Claude Agent SDK, MCP, ClickHouse, AWS Athena',
  },
  {
    slug: 'hilina', name: 'hiLina', years: '2026 to present', drawing: 'Cash',
    title: 'An AI CFO for small businesses',
    text: 'hiLina reads a company’s books and bank, works out how long the cash will last, writes a weekly brief and texts the owner when something changes. Every answer names the period and the source behind it.',
    stack: 'Django, PostgreSQL, Azure, Claude, Xero, QuickBooks',
  },
  {
    slug: 'caeli', name: 'Caeli', years: '2025 to present', drawing: 'Stream',
    title: 'Parenting answers with their sources attached',
    text: 'An iOS and Android app where mothers find each other and ask health questions, answered by an AI chat grounded in the work of Dr. Bill Sears. The server keeps writing if you lock your phone mid-answer, so it’s finished when you come back.',
    stack: 'React Native, Expo, NestJS, GraphQL, PostgreSQL, Contentful, Stripe, AWS',
  },
  {
    slug: 'cardsync', name: 'CardSync', years: '2026', drawing: 'Cards',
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

// Which projects used what, from each case study's stack and feature list.
export const skills: { name: string; detail: string; in: string[] }[] = [
  { name: 'AI agents and LLM features', detail: 'Claude, OpenAI, Claude Agent SDK, MCP', in: ['amira', 'telvana', 'servicemob', 'hilina', 'caeli', 'myxar', 'intertru'] },
  { name: 'Voice and text messaging', detail: 'Pipecat, Deepgram, Twilio, Telnyx', in: ['telvana', 'hilina'] },
  { name: 'Web apps', detail: 'React, Next.js, TypeScript', in: ['amira', 'butterfli', 'telvana', 'caeli', 'cardsync', 'myxar', 'intertru', 'zyyah', 'cheekymd', 'clarus', 'expresso'] },
  { name: 'Mobile apps', detail: 'React Native, Expo', in: ['butterfli', 'caeli', 'zyyah', 'expresso'] },
  { name: 'Node services', detail: 'Node, Express, NestJS, GraphQL', in: ['amira', 'butterfli', 'servicemob', 'caeli', 'myxar', 'intertru', 'zyyah', 'cheekymd', 'clarus', 'expresso'] },
  { name: 'Python services', detail: 'Python, Django, Pipecat', in: ['amira', 'telvana', 'hilina', 'clarus'] },
  { name: 'Databases and analytics', detail: 'PostgreSQL, MySQL, DynamoDB, MongoDB, ClickHouse, Athena', in: ['amira', 'butterfli', 'servicemob', 'hilina', 'caeli', 'intertru', 'cheekymd', 'expresso'] },
  { name: 'Cloud', detail: 'AWS, Azure, Cloudflare', in: ['amira', 'butterfli', 'telvana', 'servicemob', 'hilina', 'caeli', 'cardsync', 'myxar', 'intertru', 'zyyah', 'cheekymd', 'expresso'] },
  { name: 'Payments', detail: 'Stripe, Stripe Connect, subscriptions, in-app purchases', in: ['caeli', 'cardsync', 'cheekymd', 'expresso'] },
  { name: 'Health and security compliance', detail: 'HIPAA, SOC 2 practices', in: ['butterfli', 'servicemob', 'cheekymd', 'clarus'] },
  { name: 'Fractional CTO', detail: 'Architecture, roadmap, delivery, technical risk', in: ['butterfli', 'servicemob'] },
];
