/** The public content source. Null values are intentionally not rendered as links or claims. */
export const profile = {
  name: 'Robert Greenwood',
  location: 'Fowler, Colorado',
  headline: 'Technical support by trade. I build tools on the side.',
  introduction: 'Nine years at Spectrum, from internet and phone tech support to Level 3 account management. I also build software, mostly small tools that take the tedious parts out of a job, plus the odd experiment like an autonomous virtual spider.',
  role: 'Technical support · Independent builder',
  availability: 'Open to remote work',
  contact: { email: 'robertgreenwood27@gmail.com', linkedin: 'https://www.linkedin.com/in/robert-greenwood-9383aa189/', github: 'https://github.com/Robertgreenwood27', resume: '/robert-greenwood-resume.pdf' } as {
    email: string | null; linkedin: string | null; github: string | null; resume: string | null;
  },
  interests: ['Technical operations', 'Application & systems analysis', 'AI implementation & automation', 'Technology integration', 'Technical special projects', 'Product support & implementation', 'Software & hardware testing', 'Virtual & augmented reality', 'Process improvement', 'Complex troubleshooting'],
  recognitions: [
    { value: '9 yrs', label: 'At Spectrum, since 2017' },
    { value: 'Top 2%', label: '2026 Gold Award, company-wide' },
    { value: '$500', label: 'Company award for a tool I built' },
  ],
};

export const navigation = [
  { href: '/projects', label: 'Work' },
  { href: '/experience', label: 'Experience' },
  { href: '/knowledge', label: 'Skills' },
  { href: '/thinking', label: 'Process' },
  { href: '/ai', label: 'On AI' },
];

export type CaseField = 'problem' | 'importance' | 'observations' | 'approach' | 'tools' | 'ai' | 'challenges' | 'solution' | 'outcomes' | 'learning' | 'improvements';
export const caseLabels: Record<CaseField, string> = {
  problem: 'The problem', importance: 'Why it mattered', observations: 'What I noticed',
  approach: 'Approach', tools: 'Tools', ai: 'Where AI helped',
  challenges: 'What went wrong', solution: 'What I built',
  outcomes: 'Results', learning: 'What I learned', improvements: 'What I’d change',
};
export type Project = {
  slug: string; name: string; category: 'Workflow tools' | 'Apps & sites' | '3D & VR';
  kind: string; summary: string; question: string;
  tags: string[]; employerRelated: boolean; featured?: boolean;
  links?: { label: string; href: string }[];
  /** Screenshots in /public/work, 1440×900. The first one is used in project lists. */
  images?: { src: string; alt: string }[];
  sections: Partial<Record<CaseField, string>>;
};
export const projects: Project[] = [
  {
    slug: 'sidekick', name: 'Sidekick', category: 'Workflow tools', kind: 'Built at work, on my own initiative',
    images: [{ src: '/work/sidekick.jpg', alt: 'Sidekick’s channel sorter with sample picks: a fuzzy-match suggestion, a sorted list of nine channels, and a duplicate warning' }],
    summary: 'A one-page toolkit that sits next to the systems I use on calls. Its channel sorter turned a fiddly part of the job into a few keystrokes, and a supervisor nominated me for a company award for building it.',
    question: 'Could the repetitive part just go away?',
    tags: ['Workflow', 'Fuzzy search'], employerRelated: true, featured: true,
    links: [{ label: 'Source on GitHub', href: 'https://github.com/Robertgreenwood27/choiceinorder' }],
    sections: {
      problem: 'With Spectrum’s Choice TV package, customers pick up to 15 channels. Reps type them in one at a time, in a set order, while the customer is still deciding. It’s slow, and it’s easy to miss one or enter one twice.',
      approach: 'You type whatever the customer says (“fs1”, “disney jr”, “nat geo”) and it matches the real channel name through aliases and fuzzy search. The list sorts itself into the right order, flags duplicates, caps at 15, and copies with one click.',
      solution: 'The channel sorter grew into a small toolkit: an address splitter, pinned notes that recognize phone numbers and do quick math, a call and transfer counter, and a scorecard tab that tracks my metrics against their goals for the cycle. It’s one HTML file with no install. It runs offline and never sends data anywhere, so customer information stays on the rep’s computer.',
      outcomes: 'I estimate it saves one to two minutes on each call where it applies. Supervisors and reps shared it around the call center, and a supervisor nominated me for a company award for building it, which came with $500. It was never an official IT tool, and use faded once I stopped promoting it, but reps still ask me for copies and updates.',
      tools: 'Plain HTML, CSS and JavaScript in a single file.',
    },
  },
  {
    slug: 'sacred-hoof-and-hand', name: 'Sacred Hoof & Hand', category: 'Apps & sites', kind: 'Built for a friend’s practice, by referral',
    images: [{ src: '/work/shh.jpg', alt: 'Sacred Hoof & Hand home page: two horses in a mountain meadow, with a Book your session button' }],
    summary: 'A friend runs a Reiki and equine-assisted wellness practice, and a mutual friend sent her my way. I built her a site that takes bookings and payments, handles the waiver, and gives her a dashboard to run it.',
    question: 'What does a small practice need so bookings just work?',
    tags: ['Supabase', 'Stripe'], employerRelated: false, featured: true,
    links: [{ label: 'sacredhoofandhand.com', href: 'https://sacredhoofandhand.com' }],
    sections: {
      problem: 'She needed booking, payment, a liability waiver and reminders to happen without anyone chasing them by hand.',
      approach: 'Supabase holds accounts, availability and appointments. Stripe takes payments and donations. Resend sends the booking emails.',
      tools: 'Next.js, TypeScript, Supabase, Stripe, Resend, Vercel.',
      solution: 'A live site with online booking (couples sessions included), payment, a liability waiver, donations, and a dashboard for availability and appointments.',
      ai: 'I scoped the site, directed the build with AI coding tools, and tested and deployed it.',
      outcomes: 'She runs her appointments and advertising on it, and still brings me additions.',
    },
  },
  {
    slug: 'a-plus-drill', name: 'A+ Drill', category: 'Apps & sites', kind: 'Study app',
    images: [{ src: '/work/aplus.jpg', alt: 'A+ Drill dashboard showing today’s practice and progress across 800 cards' }],
    summary: 'The study app I built for my own CompTIA A+ prep. 800 flashcards across 19 decks, spaced repetition, and drills for the concepts that are easy to mix up.',
    question: 'How do you actually remember 800 A+ concepts?',
    tags: ['CompTIA A+', 'Spaced repetition'], employerRelated: false, featured: true,
    links: [{ label: 'Open the app', href: 'https://aplusstudy-delta.vercel.app' }],
    sections: {
      problem: 'The A+ exams cover a huge amount of material, and reading it once doesn’t make it stick.',
      approach: 'An SM-2 style review schedule, plus reverse recall, command recall, and contrast drills for pairs like DNS and DHCP or incremental and differential backups.',
      tools: 'Next.js and TypeScript. Progress stays in the browser, with a JSON export to move it between devices.',
      solution: 'A phone-friendly study app that needs no account. I use it to study for the A+ exams.',
    },
  },
  {
    slug: 'black-widow-museum', name: 'Black Widow Museum', category: '3D & VR', kind: 'Personal project',
    images: [{ src: '/work/museum.jpg', alt: 'Black Widow Museum entrance: a 3D web whose strands lead to seven vaults' }, { src: '/work/vesper.jpg', alt: 'Vesper’s habitat: a 3D jar with branches and silk, and controls to offer a moth or touch the web' }],
    summary: 'A research museum built like a content system. Every exhibit is a data file with cited sources, the build checks all of it, and the same catalogue becomes a walkable VR museum on Meta Quest.',
    question: 'How do you keep a big body of research organized and accurate as it grows?',
    tags: ['Three.js', 'WebXR'], employerRelated: false, featured: true,
    links: [{ label: 'The museum', href: 'https://blackwidowmuseum.vercel.app' }, { label: 'Vesper', href: 'https://vesper-kohl-pi.vercel.app' }],
    sections: {
      problem: 'A lot of research, and a site that has to stay accurate as it keeps growing.',
      approach: 'Each exhibit is a YAML file holding its facts and citations. Pages, the catalogue and the cross-references are generated from those files, and the build fails on any broken citation, link or ID.',
      tools: 'Next.js, TypeScript, Three.js, WebXR, Zod, YAML.',
      solution: 'A live museum with a 3D entrance and a VR walkthrough for Meta Quest 3. It also houses Vesper, an autonomous 3D spider that picks her own routes, hunts, and reacts when you touch the web, in the browser or in VR.',
    },
  },
  {
    slug: 'thermalnote', name: 'Thermalnote', category: 'Apps & sites', kind: 'Personal app',
    summary: 'Three things I use daily behind one sign-in: a fast workout log, a cycle tracker, and a notebook where text cools from red to white so you can see what still needs studying.',
    question: 'What would I actually open every day?',
    tags: ['Node.js', 'Supabase'], employerRelated: false,
    sections: {
      approach: 'A small Node.js server with no framework, and Supabase for storage. Each person gets a private profile.',
      solution: 'A working daily app. It needs a login, so there’s no public demo.',
    },
  },
  {
    slug: 'xuvia', name: 'Xuvia', category: 'Apps & sites', kind: 'Online store',
    images: [{ src: '/work/xuvia.jpg', alt: 'Xuvia store home page with a Shop collection button' }],
    summary: 'A print-on-demand store for tarantula keepers. I’ve kept tarantulas for twenty years and draw every design from a real species. Products come from Printify, checkout runs through Stripe, and orders send their own emails.',
    question: 'What does it take to run a store, not just build one?',
    tags: ['Stripe', 'Printify'], employerRelated: false,
    links: [{ label: 'xuvia.co', href: 'https://xuvia.co' }],
    sections: { problem: 'A store is more than a website. It needs products, payments and fulfilment behind it.', approach: 'A Next.js storefront that pulls products from Printify, takes payment with Stripe, and hands orders off for printing and shipping.', tools: 'Next.js, Stripe, Printify API, Vercel.', solution: 'A live store at xuvia.co.' },
  },
];

export const knowledge = [
  { title: 'At work', description: 'What I do in my job.', items: ['Complex technical troubleshooting', 'Internet, phone, cable & mobile support', 'Network & equipment configuration', 'Router & wireless connectivity', 'Phone service troubleshooting through back-end provisioning', 'Port forwarding & home network setup', 'Billing & account systems', 'Explaining technical issues to customers', 'Independent remote work', 'Two-way radio configuration, testing & support'] },
  { title: 'On my own', description: 'What I’ve used in my own projects.', items: ['Next.js, React & TypeScript', 'Supabase (auth & Postgres)', 'Stripe payments', 'Three.js & WebXR (Meta Quest)', 'Blender & Unreal Engine', 'Deploying on Vercel', 'Workflow automation', 'AI-assisted development', 'PC building, repair & data recovery', 'Phone & tablet screen and battery repair', 'Linux as my daily system (Omarchy, Arch-based)'] },
  { title: 'Coursework', description: 'Covered in courses I’ve finished.', items: ['Frontend web development (Thinkful, 2023)', 'PC technician fundamentals', 'Computer hardware', 'CompTIA A+ coursework, exams pending'] },
  { title: 'Learning now', description: 'What I’m currently digging into.', items: ['Software, hardware & networking', 'AI & new tools', 'Procedural movement & inverse kinematics', 'Web physics & interactive systems'] },
];

export const process = [
  { title: 'Figure out the actual problem', text: 'What’s going on, who it affects, and what a good outcome looks like. I’d rather start there than with a tool I happen to like.', prompt: 'What is happening, and what should be happening?' },
  { title: 'Look at the whole system', text: 'Where a problem shows up isn’t always where it starts, so I look at how the pieces connect.', prompt: 'Which parts, people and steps are connected?' },
  { title: 'Find the patterns and limits', text: 'What repeats, what depends on what, and what can’t change. Knowing the limits keeps the fix practical.', prompt: 'What repeats? What depends on something else?' },
  { title: 'Chase the root cause', text: 'I list the possible explanations and look for evidence that rules each one in or out.', prompt: 'What could explain the behavior? What would tell the causes apart?' },
  { title: 'Try things', text: 'Small experiments. Watch what changes, then decide the next move.', prompt: 'What’s the smallest test worth running?' },
  { title: 'Build the simple version', text: 'The simplest thing that solves the real problem. Anything extra has to earn its place.', prompt: 'What’s enough to solve this well?' },
  { title: 'Check that it works', text: 'Something that looks fixed isn’t done until it holds up against the original problem.', prompt: 'Does it work, and how do I know?' },
  { title: 'Write it down', text: 'I note what I learned and tidy things up so it’s easier to maintain later.', prompt: 'What should the next person know?' },
];

export const aiContent = {
  introduction: 'I use AI every day for research, learning, debugging and building, and I’m upfront about it.',
  tools: ['ChatGPT', 'Codex', 'Claude', 'Claude Code', 'Local models'],
  uses: ['Research & learning', 'Technical investigation', 'Writing & debugging code', 'Picking up unfamiliar tech', 'Automation experiments', 'Documentation', 'Weighing options'],
  principles: [
    { title: 'Context first', text: 'AI is only as useful as what you give it. Defining the problem and the constraints is still my job.' },
    { title: 'Check everything', text: 'A confident answer can still be wrong. I read what comes back and question it.' },
    { title: 'Test it', text: 'Code that runs isn’t proof that anything is fixed. I test until it actually works.' },
    { title: 'Be straight about who did what', text: 'I didn’t hand-write every line of my projects. My part is finding the problem, directing the work, making the calls, troubleshooting and testing. Using AI with a technology doesn’t make me an expert in it.' },
  ],
};

export const timeline = [
  { label: '2017 – now', title: 'Spectrum', subtitle: 'Level 3 Account Management Representative', text: 'Started in internet and telephone tech support and moved to Level 3 account management around 2020. Billing is my main queue now, and I still take the troubleshooting calls that come in, including Cox accounts during the Cox–Spectrum merger. I diagnose equipment, connectivity, configuration and app problems remotely, walk people through setups they find intimidating, and escalate when something needs more hands.', detail: 'I’ve worked from home since 2021. Keeping that means staying in the top half of agents every quarter. I take part in operational roundtables, I’ve reported form-handling defects in our internal tools that were then fixed, and I’ve been offered a team lead role.' },
  { label: 'Recognition', title: 'Awards at Spectrum', subtitle: '2026 Gold Award · Bronze & Silver awards · Sidekick award', text: 'The 2026 Gold Award (top 2% company-wide) for a near-perfect scorecard, attendance and helping others, nominated through my supervisor, manager and the call center VP. Several Bronze and Silver awards, and a company award for building Sidekick, nominated by a supervisor, which came with $500.' },
  { label: '2016 – 2017', title: 'Blair Communications', subtitle: 'Two-way radio technician’s assistant · Dallas', text: 'Programmed, tested, delivered and supported two-way radios for Dallas Cowboys games, concerts, state fairs and golf tournaments: setup, troubleshooting on site, retrieval and equipment records. I also took radios apart to clean and inspect them, logged repairs for the technician, and laser-engraved equipment IDs using CorelDRAW.' },
  { label: '2010 – 2016', title: 'Banking, security & service', subtitle: 'Branch supervisor · Security officer · Service associate', text: 'Worked up from associate to branch supervisor at First Convenience Bank: supervised about eight staff, managed the vault at a branch with an estimated $1M in daily cash flow, and trained staff on software and procedures. Before and after that: building access, patrols and incident reports as a security officer, and high-volume customer service.' },
  { label: 'Education', title: 'Coursework', subtitle: 'MedCerts PC Technician · Thinkful frontend certificate · SQL', text: 'MedCerts PC Technician certificate (112 hours, finished October 2026), the Thinkful (Chegg Skills) Frontend Web Development certificate (September–December 2023), and SQL coursework at Brookhaven College. I haven’t taken the CompTIA A+ exams yet, so I’m not certified.' },
  { label: 'On my own', title: 'Personal projects', subtitle: 'Software, 3D, VR, AI', text: 'Workflow tools, a booking site for a small business, a study app, a VR museum and an online store, plus 3D work in Blender and Unreal Engine. These are my own projects. I haven’t held a software engineering job.' },
];
