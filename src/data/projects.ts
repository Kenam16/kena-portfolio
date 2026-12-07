export type Shot = { src: string; alt: string; kind: 'phone' | 'web' };
export type Block = {
  h: string;
  p?: string;
  list?: string[];
  links?: { label: string; href: string }[];
  gallery?: Shot[];
  ill?: boolean;
  size?: 'wide' | 'full';
  cols?: boolean;
};
export type Project = {
  slug: string;
  kind: 'build' | 'qa';
  title: string;
  cat: string;
  lede: string;
  summary: string;
  status?: string;
  progress?: number;
  dash?: boolean;
  notmine?: string;
  ill?: 'Agri' | 'Menu' | 'Gebya' | 'Drowsy' | 'Ethio';
  blocks: Block[];
};

export const SHOT_SIZE = { phone: { w: 440, h: 923 }, web: { w: 1400, h: 672 } };
const GH = 'https://github.com/Kenam16';
const TOOLS = 'Playwright for automated tests, JMeter for performance tests, and manual testing on real devices.';

export const projects: Project[] = [
  {
    slug: 'zebegna', kind: 'build', tone: 'saffron', title: 'Zebegna',
    cat: 'Founder project · Next.js · Supabase · Playwright',
    status: 'Live · free to use, still growing', progress: 1,
    summary: 'Automated website journey testing and monitoring. A real browser walks the important paths on a website, step by step with screenshots, and tells you the moment one breaks. In English, Amharic and Afaan Oromo.',
    lede: 'Zebegna (ዘበኛ, “the watchman”) tests the journeys that matter on a website, like logging in, searching and paying, in a real browser, on a schedule, and reports every step as it happens.',
    blocks: [
      { h: 'The problem', p: 'A website can look fine while its checkout or login is quietly broken. Teams usually find out from angry customers, because testing every path by hand after every change takes too long.' },
      { h: 'What it is for', p: 'Let anyone describe a customer journey once, without code, and have it checked automatically: on demand or every hour, with a clear answer when something breaks and the evidence to fix it.' },
      { h: 'My role', p: 'Everything: product idea, design, architecture, development, security and testing. It brings together the two things I do, building software and testing it.' },
      { h: 'What it does', size: 'wide', cols: true, list: [
        'Journey builder without code: steps like “Click the Sign in button” and “Check the page says Welcome”, with templates',
        'Runs in real headless Chrome, with a screenshot of every step',
        'Live view: each run moves along a transit line, station by station',
        'Honest results: passed, failed, timed out or error, and flaky when a retry passes',
        'Plain-language failure reasons, a downloadable bug report and Playwright code export',
        'Schedules from hourly to daily, with one email when a journey breaks and one when it recovers',
        'Dashboard with pass rate, failing journeys and runs per day',
        'A demo coffee shop with ready-made journeys, one with a planted bug',
      ] },
      { h: 'Security by design', size: 'wide', cols: true, list: [
        'The test browser goes through a proxy that resolves addresses itself and refuses private, local and cloud-metadata networks',
        'Test-account passwords are encrypted (AES-256-GCM) and never shown again',
        'Schedules only run on websites the owner has verified (DNS record or meta tag)',
        'Row-level security in the database, so one customer can never see another’s data',
      ] },
      { h: 'How I tested it', p: 'About a hundred automated tests: the database security rules run on a real Postgres, the address-safety rules, and the test runner itself driving real Chrome through logins, wrong passwords, missing buttons and blocked addresses. The demo journeys run end to end against the live site.' },
      { h: 'Languages', p: 'The whole product, from the landing page to error messages and alert emails, in English, Amharic and Afaan Oromo.' },
      { h: 'Technologies', p: 'Next.js and React on Vercel, Supabase (Postgres, auth, storage, pg_cron), Playwright with serverless Chromium, TypeScript, Zod and Vitest, built to run entirely on free tiers.' },
      { h: 'Links', links: [{ label: 'Live: zebegna.vercel.app', href: 'https://zebegna.vercel.app' }, { label: 'Code on GitHub', href: `${GH}/zebegna` }] },
      { h: 'Screens', size: 'full', gallery: [
        { src: 'zebegna-run-passed', alt: 'A real run on the live site: all 11 steps passed, each with its own screenshot', kind: 'web' },
        { src: 'zebegna-run-failed', alt: 'The planted bug caught: step 10 fails with a plain reason, the rest is skipped, and a bug report is one click away', kind: 'web' },
        { src: 'zebegna-landing', alt: 'Landing page: “Is your search working right now?”, with an animated test run of the demo shop', kind: 'web' },
      ] },
    ],
  },
  {
    slug: 'waph', kind: 'build', tone: 'madder', title: 'WAPh',
    cat: 'Progressive web app · React · Supabase · Cloudflare',
    status: 'Live · look around as a guest, no account needed', progress: 1,
    summary: 'The digital system of the Saint Paul Congregation: members, groups, learning, hymns, contributions, letters, elections and reports in one installable app. In Afaan Oromo, Amharic and English, with the Ethiopian calendar.',
    lede: 'WAPh runs the daily life of a whole congregation from a phone: 12 groups, 4 executive offices and 2 school branches, each person seeing exactly what their role allows.',
    blocks: [
      { h: 'The problem', p: 'A congregation with many groups keeps its work in paper registers, chat messages and people’s memories. Contributions, attendance, letters and tasks are hard to follow, and private matters are hard to keep private.' },
      { h: 'What it is for', p: 'Give every member, group leader and executive one trusted place for the work they share, in their own language, on the phone they already have.' },
      { h: 'My role', p: 'Everything: requirements with the congregation, design, database, development, security, testing and deployment.' },
      { h: 'What it does', size: 'wide', cols: true, list: [
        'Sign-in with Telegram and a digital member card with a QR code',
        'Groups with their own page, members, chat, tasks, plans and tools',
        'Calendar in the Ethiopian calendar, with attendance by scanning member cards',
        'Library that counts the pages read, with quizzes and reading progress',
        'Hymns with lyrics that follow the singing, also offline',
        'Monthly contributions with receipts that the treasurers check',
        'Official letters approved step by step, then numbered and printed',
        'Elections with a secret ballot, forms, certificates that anyone can verify',
        'Voice and video meetings with screen sharing inside the app',
        'Work tracker, group scores and reports for the leaders',
      ] },
      { h: 'Security by design', size: 'wide', cols: true, list: [
        'The database itself decides who sees what: row-level security on every table',
        'Private help requests and mentoring talks stay between the people involved',
        'An audit log keeps the important actions',
        'The guest view runs on invented data and never connects to the real database',
      ] },
      { h: 'How I tested it', p: '868 automated checks run every migration on a real Postgres and try each role against the rules: what a member, a leader, a treasurer or an outsider may read and change, and what must be refused.' },
      { h: 'Languages', p: 'The whole app in Afaan Oromo, Amharic and English. Dates follow the Ethiopian calendar. Each person chooses the light or the dark view.' },
      { h: 'Technologies', p: 'React, TypeScript and Vite as an installable web app that also opens offline, PostgreSQL and edge functions on Supabase, the Telegram bot API, web push, and Cloudflare for hosting. Built to run on free tiers.' },
      { h: 'Links', links: [{ label: 'Look around as a guest', href: 'https://waph.waph-eotc.workers.dev/?guest&lang=en' }] },
      { h: 'Screens, light and dark, with example data', size: 'full', gallery: [
        { src: 'waph-card', alt: 'Member card with the member number, and the member’s roles in the groups', kind: 'phone' },
        { src: 'waph-reading-dark', alt: 'Library with reading progress and book covers, in the dark view', kind: 'phone' },
        { src: 'waph-scores', alt: 'Group scores: every group measured the same way, with its place', kind: 'phone' },
        { src: 'waph-calendar-dark', alt: 'The Ethiopian calendar with coming events, in the dark view', kind: 'phone' },
        { src: 'waph-reports', alt: 'Report for a month: contributions, members and attendance', kind: 'phone' },
        { src: 'waph-elections-dark', alt: 'Elections where nobody sees who voted for whom, in the dark view', kind: 'phone' },
      ] },
    ],
  },
  {
    slug: 'afripath', kind: 'build', tone: 'leaf', title: 'AfriPath', ill: 'Agri',
    cat: 'AI · Machine learning · Agriculture · Ethiopia',
    status: 'Planned · planning and requirements definition', progress: 0.4, dash: true,
    summary: 'An agricultural intelligence system for Ethiopian farmers, in Afan Oromo, Amharic and English.',
    lede: 'An agricultural intelligence and decision-support system that will help Ethiopian farmers decide what to plant, when to irrigate and what a season is likely to earn, explained in the language each farmer uses.',
    blocks: [
      { h: 'The problem', p: 'Farmers make high-stakes choices about crops, water and selling with little access to data about their own soil, local conditions and market prices.' },
      { h: 'What it is for', p: 'Bring soil, environmental and market information together into recommendations a farmer can act on, with explanations in their own language.' },
      { h: 'My role', p: 'Everything, from requirements to product design, development and testing.' },
      { h: 'Planned capabilities', size: 'wide', cols: true, list: ['Recommend the three most suitable crops from agricultural and environmental factors', 'Analyse soil and environmental conditions', 'Irrigation recommendations based on soil moisture', 'Estimate harvest outcomes', 'Local market prices', 'Estimated income, expenses and net profit', 'Localized explanations and recommendations'] },
      { h: 'Languages', p: 'The whole experience in Afan Oromo, Amharic and English: interface, recommendations, explanations and notifications.' },
      { h: 'Status', p: 'In planning and requirements definition. Nothing here is presented as built yet.' },
      { h: 'Technologies', p: 'To be decided during planning.' },
      { h: 'Picture', ill: true, size: 'full' },
    ],
  },
  {
    slug: 'menu-pulse', kind: 'build', tone: 'clay', title: 'Menu Pulse', ill: 'Menu',
    cat: 'Next.js · React Native · Supabase',
    status: 'Ongoing', progress: 0.7,
    summary: 'QR menus, ordering and staff workflows for Ethiopian restaurants, hotels and cafés.',
    lede: 'A QR-based digital menu and online ordering platform for Ethiopian restaurants, hotels and cafés.',
    blocks: [
      { h: 'The problem', p: 'Food businesses need a simpler way to modernize how they run, and customers want a convenient way to browse and order.' },
      { h: 'What it is for', p: 'Give restaurants digital menus, ordering and staff workflows in one place, and give their customers a smooth way to order.' },
      { h: 'My role', p: 'Designing, building and testing it end to end.' },
      { h: 'What it does', size: 'wide', cols: true, list: ['QR-code digital menus', 'Digital browsing and ordering', 'Food ratings and reviews', 'Role-based workflows for managers, waitresses and cashiers', 'Restaurant management and operational workflows', 'Planned: payments through CBE Birr, Telebirr and bank transfer'] },
      { h: 'Technologies', p: 'Next.js for the web, React Native for mobile, Supabase for data and auth, designed in Figma.' },
      { h: 'Picture', ill: true, size: 'full' },
    ],
  },
  {
    slug: 'betlink', kind: 'build', tone: 'saffron', title: 'BetLink',
    cat: 'Freelance · Python · Telegram · Android',
    status: 'Delivered · sold to a private client', progress: 1,
    summary: "Ethiopia's rental marketplace on Telegram, web and Android, connecting landlords with renters. Built from concept to deployment and sold to a private client.",
    lede: "Ethiopia's rental marketplace: an app that connects landlords with people looking for a place to rent.",
    blocks: [
      { h: 'The problem', p: 'Landlords and renters need a direct, trustworthy way to find each other without relying on word of mouth.' },
      { h: 'What it is for', p: "Turn a client's business idea into a working product, take it to deployment and hand it over." },
      { h: 'My role', p: 'Freelance developer. I built it from concept to deployment and sold it to a private client.' },
      { h: 'What it does', size: 'wide', cols: true, list: ['One marketplace reached three ways: a Telegram bot, a web app and an Android app', 'Phone-number sign-in with a one-time code', 'Separate experiences for renters, landlords and admins', 'Landlords list houses and shops by area, with rent, photos and details', "Renters filter by neighborhood and unlock a listing's contact details", 'Payments through Chapa, or manual payment with a screenshot for admin review', 'In-app notifications'] },
      { h: 'Technologies', p: 'Python, Flask REST API, Telegram bot (pyTelegramBotAPI), SQLite, an HTML and JavaScript web app, Capacitor for the Android build, Chapa payments, Gunicorn, deployed on Railway.' },
      { h: 'Screens', size: 'full', gallery: [
        { src: 'betlink-splash', alt: 'BetLink opening screen', kind: 'phone' },
        { src: 'betlink-signup', alt: 'Sign-up: mobile number, first name and role (renter, landlord or admin)', kind: 'phone' },
      ] },
    ],
  },
  {
    slug: 'betgebya', kind: 'build', tone: 'leaf', title: 'BetGebya', ill: 'Gebya',
    cat: 'Full-stack · Real-time marketplace',
    status: 'Live · deployed on Vercel', progress: 1,
    summary: 'A local marketplace where people post items and buyers browse, search and call sellers directly. Listings update live for everyone.',
    lede: 'A local marketplace where people post items for sale and buyers browse, search and call sellers directly. Everyone sees the same listings, on any device, as they change.',
    blocks: [
      { h: 'The problem', p: 'Local buying and selling still runs on word of mouth and scattered posts, so buyers miss what is for sale near them.' },
      { h: 'What it does', size: 'wide', list: ['Post an item with photos, price, category and location', 'Browse, search and filter by category', 'Call the seller directly', 'New listings appear for everyone without refreshing', 'Photos stored in cloud storage'] },
      { h: 'My role', p: 'I designed, built and deployed it: schema, access rules, real-time sync and production deployment.' },
      { h: 'Technologies', p: 'React, TypeScript, Vite, PostgreSQL on Supabase (real-time and storage), Vercel.' },
      { h: 'Links', links: [{ label: 'bet-gebya.vercel.app', href: 'https://bet-gebya.vercel.app' }, { label: 'Source on GitHub', href: `${GH}/BetGebya` }] },
      { h: 'Picture', ill: true, size: 'full' },
    ],
  },
  {
    slug: 'drowsiness-detector', kind: 'build', tone: 'madder', title: 'Drowsiness Detector', ill: 'Drowsy',
    cat: 'AI · Computer vision',
    status: 'Built · open source', progress: 1,
    summary: "Watches a driver's face in real time and raises an alert on eye closure or repeated yawning, to help prevent accidents.",
    lede: "A computer-vision system that watches a driver's face through a camera and raises an alert on signs of drowsiness, such as eyes closing or repeated yawning, in real time.",
    blocks: [
      { h: 'The problem', p: 'Tired drivers cause accidents, and a driver rarely notices the moment their attention slips.' },
      { h: 'How it works', size: 'wide', list: ['MediaPipe Face Mesh tracks facial landmarks in each camera frame', 'Eye Aspect Ratio (EAR): below 0.25 for 20 frames in a row counts as eyes closed', 'Mouth Aspect Ratio (MAR): above 0.65 for 15 frames counts as a yawn', 'Too many yawns in a minute also raises the drowsy alert', 'Every event is logged to a JSON file with its EAR and MAR values'] },
      { h: 'My role', p: 'I built it on my own.' },
      { h: 'Technologies', p: 'Python, OpenCV, MediaPipe, NumPy, pygame.' },
      { h: 'Links', links: [{ label: 'Source on GitHub', href: `${GH}/Drowsiness-detector` }] },
      { h: 'Picture', ill: true, size: 'full' },
    ],
  },
  {
    slug: 'ethiofood-delivery', kind: 'build', tone: 'clay', title: 'EthioFood Delivery', ill: 'Ethio',
    cat: 'Java · Desktop',
    status: 'Built', progress: 1,
    summary: 'A food-delivery desktop app in Java Swing, with a 40 ETB delivery fee.',
    lede: 'A food-delivery desktop application built with Java Swing.',
    blocks: [
      { h: 'What it is', p: 'A smaller project that shows my Java programming and desktop application development.' },
      { h: 'What it does', list: ['Food-delivery ordering', 'A delivery fee of 40 ETB'] },
      { h: 'My role', p: 'I built the application on my own.' },
      { h: 'Technologies', p: 'Java, Swing.' },
      { h: 'Picture', ill: true, size: 'full' },
    ],
  },
  {
    slug: 'lijgo', kind: 'qa', tone: 'test', title: 'LijGo',
    cat: 'Case file 01 · Mobile, web and system testing',
    summary: 'School transport in Addis Ababa that parents can see, tested end to end across three user roles.',
    lede: 'School transport in Addis Ababa that parents can see. LijGo connects parents and families, drivers, and transportation companies around the daily trip between home and school.',
    notmine: 'My role: software testing and quality assurance, manual and automated. I did not develop LijGo.',
    blocks: [
      { h: 'Who it serves', list: ['Parents and families', 'Drivers', 'Transportation companies and administrators'] },
      { h: 'What the platform does', size: 'wide', list: ['Live GPS tracking of the bus carrying each child', 'A message to parents when the child boards', "QR-verified handover: the driver scans the student's QR at pickup, and without it the child cannot board", 'Fayda-checked drivers', 'A record of every trip', 'Payment on Telebirr', 'English and Amharic', 'Account deletion as a privacy and account-management workflow'] },
      { h: 'What I tested', size: 'wide', cols: true, list: ['Functional testing, manual and automated', 'Regression testing', 'End-to-end workflows', 'User roles and permissions', 'Student transportation workflows', 'Parent and family tracking', 'QR-code functionality', 'Account management and deletion', 'Security-conscious testing', 'Performance testing', 'Bug identification, documentation and reporting', 'Mobile and web application testing'] },
      { h: 'Tools', p: TOOLS },
      { h: 'Why it is hard to test', p: "Three user groups with different permissions share the same trips, in real time, about children. Every role's view has to agree with every other role's." },
      { h: 'Screens', size: 'full', gallery: [
        { src: 'lijgo-web', alt: 'LijGo website', kind: 'web' },
        { src: 'lijgo-app', alt: 'Parent app on a test build: route to school and the student QR step', kind: 'phone' },
      ] },
    ],
  },
  {
    slug: 'selam-cars', kind: 'qa', tone: 'test', title: 'Selam Cars',
    cat: 'Case file 02 · Marketplace testing',
    summary: 'Renting, buying, selling and listing cars in Addis Ababa, all in one app.',
    lede: 'An automotive platform in Addis Ababa that brings renting, buying, selling and listing cars together in one app.',
    notmine: 'My role: software testing and quality assurance, manual and automated. I did not develop Selam Cars.',
    blocks: [
      { h: 'What the platform does', list: ['Rent a car by the day', 'Buy and sell cars', 'List a car for rent or sale, with a free trial for new sellers', 'Search, sort and filter by type: SUV, sedan, hatchback', 'Bookings, messages and favorites'] },
      { h: 'What I tested', size: 'wide', cols: true, list: ['Car listing and browsing', 'Vehicle rental workflows', 'Buying and selling workflows', 'Listing management', 'Search, filters and sorting', 'User interactions and functional validation', 'Regression testing', 'Bug identification and reporting', 'Mobile and web testing'] },
      { h: 'Tools', p: TOOLS },
      { h: 'Screens', size: 'full', gallery: [
        { src: 'selam-home', alt: 'Home: featured cars, rent or buy, and categories', kind: 'phone' },
        { src: 'selam-list', alt: 'All vehicles: search, sort, filters and listings for rent and sale', kind: 'phone' },
      ] },
    ],
  },
  {
    slug: 'sanao', kind: 'qa', tone: 'test', title: 'Sanao',
    cat: 'Case file 03 · Health technology',
    summary: 'Natural remedies explained simply, an AI symptom chat and personal health tracking.',
    lede: 'A health app that explains natural remedies simply, lets people describe a symptom to an AI chat, and tracks their wellness over time.',
    notmine: 'My role: functional and regression testing, manual and automated. I did not develop Sanao.',
    blocks: [
      { h: 'What the app does', list: ['A library of herbs and natural remedies, with how to use each one safely', 'Describe a symptom to start an AI chat session', 'Care tips and special blends', 'Wellness score, wellness trend and sleep quality tracking', 'A clear notice that the information is not medical advice'] },
      { h: 'What I tested', size: 'wide', list: ['Functionality on real devices', 'Bugs and usability issues', 'Issue documentation with screenshots', 'Regression testing', 'User workflows, from symptom search to health tracking'] },
      { h: 'Tools', p: TOOLS },
      { h: 'Screens', size: 'full', gallery: [
        { src: 'sanao-home', alt: 'Home: describe a symptom, AI chat, remedies and care tips', kind: 'phone' },
        { src: 'sanao-wellness', alt: 'Wellness: natural remedies explained simply, with a not-medical-advice notice', kind: 'phone' },
        { src: 'sanao-health', alt: 'My Health: wellness trend, wellness score and sleep quality', kind: 'phone' },
      ] },
    ],
  },
];

export const bySlug = (s: string) => projects.find((p) => p.slug === s)!;
