export const seedProjects = [
  {
    _id: '675000000000000000000001',
    projectCode: '01',
    title: 'JAN-JAWAB',
    tagline: 'Civic Tech | Voice-First Grievance & Municipal Accountability Platform',
    category: 'Web Applications',
    type: 'Civic Tech · Voice-First MERN',
    featured: true,
    tags: ['MERN Stack', 'Voice UI', 'Civic Tech', 'Tailwind CSS', 'REST API'],
    accentColor: '#2563EB',
    order: 1,
    overview:
      'Jan-Jawab is a voice-first civic engagement platform engineered to bridge the communication gap between citizens and municipal authorities. Designed for accessibility across literacy levels, it lets residents report local infrastructure issues using natural speech and track resolution timelines transparently.',
    impactNotice:
      'Designed to eliminate literacy and form-fatigue barriers in municipal grievance redressal by combining regional voice capture with structured civic routing.',
    problemStatement:
      'Traditional municipal portals rely on dense multi-page forms, complex department hierarchies, and English-only terminology—excluding senior citizens, daily-wage workers, and non-technical residents from reporting urgent civic issues.',
    targetUsers: [
      'Urban & semi-urban citizens facing civic infrastructure issues (water, roads, sanitation)',
      'Low-literacy or first-time smartphone users who prefer voice over typing',
      'Municipal ward officers needing geo-tagged, categorized ticket queues',
    ],
    designChallenges: [
      'Designing a zero-friction voice capture interface with clear visual feedback for ambient noise',
      'Structuring unstructured spoken complaints into actionable municipal categories and priority tiers',
      'Building trust through transparent, real-time SLA status timelines without overwhelming the user',
    ],
    userJourney:
      'Tap Mic → Speak Complaint Naturally → Auto-Transcribe & Categorize → Confirm Geo-Location → Receive Trackable Ticket ID → Follow Live Ward Resolution Timeline.',
    techImplementation: [
      'React.js frontend with Web Speech API integration and accessible high-contrast UI tokens',
      'Node.js & Express.js REST API with automated department routing and status state machine',
      'MongoDB + Mongoose schemas for citizen tickets, ward officer updates, and audit logs',
      'Framer Motion micro-interactions for voice waveform feedback and ticket stage transitions',
    ],
    keyFeatures: [
      'One-tap Voice-First complaint submission with live transcript preview',
      'Automated ward & department classification engine',
      'Public accountability dashboard with resolution SLA metrics',
      'Photo evidence attachment and GPS pin verification',
    ],
    outcomes:
      'Delivered a complete end-to-end civic-tech prototype reducing simulated grievance filing time from 6 minutes to under 45 seconds while maintaining 100% structured ticket metadata.',
    liveUrl: '',
    githubUrl: 'https://github.com/samyakdere',
  },
  {
    _id: '675000000000000000000002',
    projectCode: '02',
    title: 'SMART CLASSROOM & ATTENDANCE SYSTEM',
    tagline: 'Full-Stack Academic Attendance, Analytics & Faculty Operations Portal',
    category: 'Web Applications',
    type: 'EdTech · Full-Stack Analytics',
    featured: true,
    tags: ['React.js', 'Node.js', 'MongoDB', 'Analytics', 'Role-Based Auth'],
    accentColor: '#0F172A',
    order: 2,
    overview:
      'A unified academic operations portal built for engineering colleges to modernize classroom attendance tracking, automate defaulters alerts, and surface real-time subject-wise engagement analytics for faculty and department heads.',
    impactNotice:
      'Replaces error-prone paper registers and fragmented spreadsheets with a single real-time academic intelligence workspace.',
    problemStatement:
      'Manual roll calls consume 10–15% of lecture time and delay monthly attendance audits, leaving students unaware of shortage risks until exam eligibility is already compromised.',
    targetUsers: [
      'College faculty managing multiple theory and lab batches',
      'Students tracking subject-wise 75% attendance thresholds',
      'Department coordinators auditing batch-level engagement trends',
    ],
    designChallenges: [
      'Optimizing rapid bulk attendance marking for 70+ students in under 20 seconds',
      'Presenting dense multi-subject attendance percentages with clear visual hierarchy',
      'Separating Student, Faculty, and Admin permissions cleanly without UI clutter',
    ],
    userJourney:
      'Faculty Selects Batch & Slot → Marks Exceptions in 1-Tap Grid → Instant Sync to Student Dashboard → Automated Threshold Alerts at <75% → Monthly Exportable Audit Report.',
    techImplementation: [
      'React.js modular dashboard with filterable batch tables and visual threshold indicators',
      'Express.js REST endpoints with JWT role-based access control (Admin, Faculty, Student)',
      'MongoDB aggregation pipelines for real-time subject percentage & trend computation',
      'Responsive Tailwind CSS layout engineered for both classroom tablets and desktop',
    ],
    keyFeatures: [
      'Rapid exception-based attendance marking workflow',
      'Real-time 75% eligibility predictor and early-warning badges',
      'Department-wide analytics & downloadable CSV/PDF summaries',
      'Timetable slot mapping for theory and practical sessions',
    ],
    outcomes:
      'Cut simulated lecture roll-call overhead by ~70% and provided instant visibility into at-risk attendance cohorts across semesters.',
    liveUrl: '',
    githubUrl: 'https://github.com/samyakdere',
  },
  {
    _id: '675000000000000000000003',
    projectCode: '03',
    title: 'KALASATHI',
    tagline: 'Product Design & AI Concept Empowering Rural Artisans with Direct Digital Commerce',
    category: 'UI/UX & Design',
    type: 'Product Design · AI Commerce',
    featured: true,
    tags: ['Product Design', 'AI Concept', 'Figma', 'React.js', 'Vercel'],
    accentColor: '#2563EB',
    order: 3,
    overview:
      'Kalasathi is an AI-assisted marketplace and storytelling platform designed to connect traditional Indian artisans directly with urban and global buyers—eliminating middlemen and automating product cataloging.',
    impactNotice:
      'Live deployed concept bridging heritage craftsmanship with AI-generated product storytelling, fair pricing guidance, and vernacular onboarding.',
    problemStatement:
      'Skilled rural artisans lose up to 60% of retail value to intermediaries because they lack digital cataloging skills, English copywriting, and direct buyer trust.',
    targetUsers: [
      'Handicraft & handloom artisans in tier-3 towns and rural clusters',
      'Conscious consumers and boutique curators seeking authentic handmade goods',
      'SHG (Self-Help Group) coordinators managing artisan collectives',
    ],
    designChallenges: [
      'Making AI listing generation feel effortless—turning a single craft photo into a rich product story',
      'Balancing warm, tactile heritage aesthetics with modern e-commerce conversion clarity',
      'Designing low-bandwidth, mobile-first screens for artisans with intermittent connectivity',
    ],
    userJourney:
      'Artisan Uploads Craft Photo → AI Suggests Title, Heritage Story & Fair Price → One-Tap Publish → Buyer Explores Provenance Card → Direct Order & Transparent Payout.',
    techImplementation: [
      'High-fidelity UI/UX system prototyped in Figma with editorial typography and warm neutral tokens',
      'React.js + Tailwind CSS interactive web application deployed on Vercel',
      'AI-assisted listing workflow concept for automated craft descriptions and pricing',
      'Responsive lookbook grid highlighting artisan provenance and craft origin',
    ],
    keyFeatures: [
      'AI Craft Storyteller transforming raw photos into compelling product narratives',
      'Verified Artisan Provenance cards with origin and technique tags',
      'Fair-price calculator ensuring transparent margin distribution',
      'Curated discovery collections for handloom, pottery, and metalwork',
    ],
    outcomes:
      'Shipped a live interactive web experience on Vercel demonstrating end-to-end artisan onboarding and buyer discovery.',
    liveUrl: 'https://artisans-ten.vercel.app/',
    githubUrl: 'https://github.com/samyakdere',
  },
  {
    _id: '675000000000000000000004',
    projectCode: '04',
    title: 'CREDNEX',
    tagline: 'Security Deposit & Fixed Deposit Receipt (FDR) Lifecycle Management Portal',
    category: 'UI/UX & Design',
    type: 'FinTech UX · Enterprise Portal',
    featured: false,
    tags: ['FinTech UX', 'UI/UX Design', 'Design System', 'Prototyping', 'Wireframing'],
    accentColor: '#0F172A',
    order: 4,
    overview:
      'CredNex is an enterprise FinTech portal designed to centralize Security Deposits, Bank Guarantees, and Fixed Deposit Receipts (FDRs) for procurement teams, contractors, and finance controllers.',
    impactNotice:
      'Transforms scattered physical FDR records and missed maturity dates into an auditable, alert-driven financial command center.',
    problemStatement:
      'Organizations managing dozens of vendor security deposits and FDRs rely on manual spreadsheets, leading to missed renewals, unclaimed interest, and compliance audit friction.',
    targetUsers: [
      'Finance & Treasury controllers tracking locked capital and maturity dates',
      'Procurement officers verifying contractor security deposits',
      'Vendors & contractors checking deposit release status',
    ],
    designChallenges: [
      'Simplifying complex financial instrument lifecycles (issue, lien, renewal, release) into scannable cards',
      'Designing high-density data tables that remain readable and scannable under audit pressure',
      'Creating unmistakable visual urgency for upcoming FDR maturities without alarm fatigue',
    ],
    userJourney:
      'Log New FDR / Deposit → Automated Maturity & Lien Tracking → 30/15/7-Day Renewal Alerts → One-Click Audit Trail Export → Verified Release Closure.',
    techImplementation: [
      'Complete information architecture, user flows, and wireframes in Miro & Figma',
      'Modular component library featuring status badges, maturity timelines, and KPI summary cards',
      'Interactive clickable prototype validated for finance workflow clarity',
    ],
    keyFeatures: [
      'Unified FDR & Security Deposit ledger with maturity countdowns',
      'Automated renewal & release reminder timeline',
      'Vendor-wise locked capital breakdown and compliance status',
      'Audit-ready document vault for scanned receipts and bank letters',
    ],
    outcomes:
      'Established a cohesive FinTech design system that reduced simulated deposit lookup steps by 60% and eliminated blind spots around maturity deadlines.',
    liveUrl: '',
    githubUrl: 'https://github.com/samyakdere',
  },
  {
    _id: '675000000000000000000005',
    projectCode: '05',
    title: 'STUDENT MANAGEMENT SYSTEM',
    tagline: 'MERN Stack Academic Records & Enrollment CRUD Application',
    category: 'Web Applications',
    type: 'MERN Stack · CRUD Architecture',
    featured: false,
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST API'],
    accentColor: '#2563EB',
    order: 5,
    overview:
      'A clean, full-stack MERN CRUD application engineered for managing student profiles, academic enrollments, branch allocations, and real-time search/filtering with strict schema validation.',
    impactNotice:
      'Built as a rock-solid architectural foundation demonstrating clean RESTful API design, Mongoose validation, and responsive state management.',
    problemStatement:
      'Small institutions and departmental labs often lack lightweight, fast student directory tools without the bloat of legacy ERP suites.',
    targetUsers: [
      'Departmental administrators managing student rosters and roll numbers',
      'Faculty coordinators looking up student contact and branch details',
    ],
    designChallenges: [
      'Keeping CRUD modals, inline validations, and optimistic UI updates snappy and error-proof',
      'Designing an uncluttered table layout with instant search, branch filtering, and pagination',
    ],
    userJourney:
      'Open Directory → Search or Filter by Branch/Year → Add or Edit Student Record → Instant MongoDB Persistence → Real-Time Table Refresh.',
    techImplementation: [
      'React.js SPA with controlled form validation and toast feedback',
      'Node.js & Express.js RESTful routes (GET, POST, PUT, DELETE) with structured error handling',
      'MongoDB + Mongoose schema enforcing unique enrollment IDs and email formatting',
    ],
    keyFeatures: [
      'Full Create, Read, Update, Delete lifecycle with confirmation guards',
      'Instant multi-field search and branch/semester filtering',
      'Clean REST API architecture with Mongoose schema validation',
    ],
    outcomes:
      'Validated a reusable MERN CRUD blueprint with sub-100ms local API responses and zero unvalidated writes.',
    liveUrl: '',
    githubUrl: 'https://github.com/samyakdere',
  },
  {
    _id: '675000000000000000000006',
    projectCode: '06',
    title: 'PERSONAL PORTFOLIO WEBSITE',
    tagline: 'Editorial Lookbook & MERN-Powered Design Engineering Showcase',
    category: 'UI/UX & Design',
    type: 'Design System · MERN Portfolio',
    featured: false,
    tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'MERN Stack', 'Editorial UI'],
    accentColor: '#0F172A',
    order: 6,
    overview:
      'An editorial-style personal portfolio inspired by high-end Behance lookbooks, combining Swiss-inspired typography, asymmetrical grid compositions, and a live MERN backend for dynamic case studies and recruiter inquiries.',
    impactNotice:
      'Demonstrates the intersection of visual direction and full-stack engineering—every project, skill matrix, and inquiry flows through a real REST API.',
    problemStatement:
      'Most developer portfolios feel either overly templated or purely static, failing to communicate both design thinking depth and full-stack engineering rigor.',
    targetUsers: [
      'Product design leads and engineering recruiters evaluating hybrid UI/UX + MERN talent',
      'Startup founders and collaborators looking for end-to-end product builders',
    ],
    designChallenges: [
      'Balancing generous editorial whitespace with rich 10-step case study depth',
      'Crafting smooth Framer Motion micro-interactions that feel refined rather than distracting',
      'Designing bespoke visual cover compositions for each project card',
    ],
    userJourney:
      'Land on Editorial Hero → Explore Design Philosophy & Skills Matrix → Filter Lookbook Projects → Inspect 10-Step Case Study Modal → Submit Direct Recruiter Inquiry.',
    techImplementation: [
      'React.js + Vite + Tailwind CSS custom editorial palette (#FAFAFC, #0F172A, #2563EB)',
      'Framer Motion scroll reveals, layout transitions, and modal choreography',
      'Express.js + MongoDB backend serving Projects, Skills, Extracurriculars, and Contact persistence',
    ],
    keyFeatures: [
      'Behance-inspired asymmetrical lookbook gallery with category filtering',
      'Interactive 10-step Case Study modal with step-by-step navigation',
      'Database-driven Skills Matrix and Extracurriculars timeline',
      'Connected MERN Contact endpoint with instant confirmation feedback',
    ],
    outcomes:
      'Created a cohesive flagship digital identity unifying UI/UX storytelling and production MERN architecture.',
    liveUrl: '',
    githubUrl: 'https://github.com/samyakdere',
  },
];

export const seedSkills = [
  {
    _id: '675100000000000000000001',
    title: 'Technical Skills',
    category: 'Engineering & Stack',
    skills: [
      'Java',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'React.js',
      'Node.js',
      'Express.js',
      'MERN Stack',
      'MongoDB',
      'SQL',
      'Git & GitHub',
    ],
    accentColor: '#0F172A',
    order: 1,
  },
  {
    _id: '675100000000000000000002',
    title: 'UI/UX & Design Skills',
    category: 'Product & Experience',
    skills: [
      'UI/UX Design',
      'Wireframing',
      'Interactive Prototyping',
      'User Research',
      'Design Thinking',
      'User Journey Mapping',
    ],
    accentColor: '#2563EB',
    order: 2,
  },
  {
    _id: '675100000000000000000003',
    title: 'Design Tools',
    category: 'Visual & Craft',
    skills: ['Figma', 'Canva', 'Lunacy', 'Adobe XD', 'Miro'],
    accentColor: '#2563EB',
    order: 3,
  },
  {
    _id: '675100000000000000000004',
    title: 'AI & Creative Tools',
    category: 'Next-Gen Workflows',
    skills: [
      'Google Gemini',
      'Claude',
      'Figma Make',
      'Framer',
      'Lovable',
      'OpenDesign',
      'Moda',
    ],
    accentColor: '#0F172A',
    order: 4,
  },
  {
    _id: '675100000000000000000005',
    title: 'Development Platforms',
    category: 'IDEs & Environments',
    skills: [
      'VS Code',
      'NetBeans',
      'IntelliJ IDEA',
      'Jupyter Notebook',
      'Anaconda',
      'Google Colab',
      'Antigravity',
    ],
    accentColor: '#0F172A',
    order: 5,
  },
  {
    _id: '675100000000000000000006',
    title: 'Soft Skills',
    category: 'Leadership & Collaboration',
    skills: [
      'Communication',
      'Leadership',
      'Team Coordination',
      'Task Management',
      'Problem-Solving',
      'Public Speaking',
    ],
    accentColor: '#2563EB',
    order: 6,
  },
];

export const seedExtracurriculars = [
  // Extracurricular Roles
  {
    _id: '675200000000000000000001',
    title: "Readers' Club",
    organization: 'Bajaj Institute of Technology, Wardha',
    role: 'Active Member & Literary Contributor',
    period: '2023 – Present',
    type: 'extracurricular',
    description:
      'Cultivating critical thinking, editorial storytelling, and book discussions that directly sharpen UX narrative and communication clarity.',
    tags: ['Editorial Thinking', 'Public Speaking'],
    order: 1,
  },
  {
    _id: '675200000000000000000002',
    title: 'National Service Scheme (NSS)',
    organization: 'BIT Wardha Unit',
    role: 'Student Volunteer',
    period: '2023 – Present',
    type: 'extracurricular',
    description:
      'Participated in community outreach, rural digital literacy drives, and civic awareness campaigns—grounding tech solutions in real human needs.',
    tags: ['Community Impact', 'Teamwork'],
    order: 2,
  },
  {
    _id: '675200000000000000000003',
    title: 'Rotaract Club',
    organization: 'Rotaract District Organization',
    role: 'Member & Event Coordinator',
    period: '2024 – Present',
    type: 'extracurricular',
    description:
      'Coordinated youth leadership initiatives, social drives, and cross-college collaborative workshops with structured task ownership.',
    tags: ['Leadership', 'Coordination'],
    order: 3,
  },
  {
    _id: '675200000000000000000004',
    title: 'Network BIT Forum',
    organization: 'Computer Engineering Department, BIT Wardha',
    role: 'Tech & Design Contributor',
    period: '2024 – Present',
    type: 'extracurricular',
    description:
      'Collaborated with peers on technical seminars, coding sessions, and department-level design & web engineering initiatives.',
    tags: ['Peer Learning', 'Tech Community'],
    order: 4,
  },
  // Certifications
  {
    _id: '675200000000000000000005',
    title: 'Programming in Java',
    organization: 'NPTEL · IIT Kharagpur',
    role: 'Certified',
    period: 'NPTEL Online Certification',
    type: 'certification',
    description:
      'Comprehensive mastery of core Java syntax, OOP principles, exception handling, multithreading, and collections.',
    tags: ['Java', 'IIT Kharagpur', 'Core CS'],
    order: 1,
  },
  {
    _id: '675200000000000000000006',
    title: 'Data Analysis with Python',
    organization: 'freeCodeCamp',
    role: 'Developer Certification',
    period: 'Verified Certificate',
    type: 'certification',
    description:
      'Hands-on data cleaning, exploratory analysis, and visualization using NumPy, Pandas, Matplotlib, and Seaborn.',
    tags: ['Python', 'Pandas', 'Data Analytics'],
    order: 2,
  },
  {
    _id: '675200000000000000000007',
    title: 'Object Oriented Programming in Java',
    organization: 'Coursera · UC San Diego',
    role: 'Course Certificate',
    period: 'UC San Diego',
    type: 'certification',
    description:
      'Applied object-oriented design patterns, inheritance, polymorphism, and GUI data visualization in Java.',
    tags: ['OOP', 'UC San Diego', 'Software Design'],
    order: 3,
  },
  // Hobbies & Creative Interests
  {
    _id: '675200000000000000000008',
    title: 'UI/UX Lookbook Exploration',
    organization: 'Behance & Dribbble Studies',
    role: 'Visual Direction',
    period: 'Ongoing',
    type: 'hobby',
    description:
      'Deconstructing editorial typography, micro-interactions, and Swiss grid systems from award-winning digital lookbooks.',
    tags: ['Typography', 'Grid Systems'],
    order: 1,
  },
  {
    _id: '675200000000000000000009',
    title: 'AI Product Prototyping',
    organization: 'Experimental Sandbox',
    role: 'Rapid Ideation',
    period: 'Ongoing',
    type: 'hobby',
    description:
      'Testing emerging AI design & coding tools like Figma Make, Framer, Lovable, and Gemini to accelerate concept-to-code.',
    tags: ['AI Tools', 'Prototyping'],
    order: 2,
  },
  {
    _id: '675200000000000000000010',
    title: 'Reading & Public Speaking',
    organization: 'Literary & Debate Circles',
    role: 'Storytelling',
    period: 'Ongoing',
    type: 'hobby',
    description:
      'Exploring product psychology, design essays, and stage speaking to articulate ideas persuasively.',
    tags: ['Storytelling', 'Design Psychology'],
    order: 3,
  },
  {
    _id: '675200000000000000000011',
    title: 'Digital Sketching & Wireframing',
    organization: 'Pen, Paper & Miro',
    role: 'Ideation',
    period: 'Ongoing',
    type: 'hobby',
    description:
      'Translating messy real-world workflows into crisp low-fidelity wireframes before touching a single line of code.',
    tags: ['Sketching', 'Flows'],
    order: 4,
  },
];
