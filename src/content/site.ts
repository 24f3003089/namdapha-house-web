export const PORTAL_URL = "https://namdapha.iitmbs.org/";
export const PROGRAMME_URL = "https://study.iitm.ac.in/ds/";
export const WHATSAPP_URL = "https://namdapha.iitmbs.org/whatsapp";

export const SOCIALS = [
  { label: "YouTube", href: "https://www.youtube.com/@Namdapha_IITM" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/namdapha-iitm/",
  },
  { label: "Instagram", href: "https://www.instagram.com/namdapha_iitm" },
] as const;

export const HOUSE = {
  name: "Namdapha House",
  short: "Namdapha",
  subbrand: "K U T U M B A",
  programme: "IIT Madras BS Degree Programme",
  tagline: "Different roots. One family.",
  motto: "Different roots. One family.",
  founded: "2021",
  coords: "27°29'N 96°23'E",
  location: "Changlang, Arunachal Pradesh",
  river: "Noa-Dihing River",
  hills: "Patkai & Mishmi Hills",
  members: "5,000+",
  events: "50+",
  communities: 11,
  support: "24/7",
  mascot: "Clouded Leopard",
} as const;

export const BIODIVERSITY = [
  {
    name: "Clouded Leopard",
    scientific: "Neofelis nebulosa",
    note: "Native to Arunachal's dense hill forests; listed as Vulnerable on the IUCN Red List.",
    tag: "House mascot",
  },
  {
    name: "White-bellied Heron",
    scientific: "Ardea insignis",
    note: "Critically Endangered heron observed along Namdapha's undisturbed river valleys.",
    tag: "River species",
  },
  {
    name: "Western Hoolock Gibbon",
    scientific: "Hoolock hoolock",
    note: "India's only ape species, known for its loud morning canopy duets in Namdapha.",
    tag: "Canopy species",
  },
  {
    name: "Austen's Brown Hornbill",
    scientific: "Anorrhinus austeni",
    note: "Near Threatened hornbill recorded in Namdapha's evergreen forests; breeds cooperatively.",
    tag: "Forest species",
  },
] as const;

export const HERO_SLIDES = [
  {
    src: "/images/namdapha-forest.webp",
    alt: "Dense evergreen canopy and hills of Namdapha National Park, Arunachal Pradesh",
    caption: "Namdapha forest, Arunachal Pradesh",
  },
  {
    src: "/images/namdapha-river.webp",
    alt: "Noa-Dihing river running past pebble banks and forested mountains in Namdapha",
    caption: "Namdapha River, Changlang",
  },
  {
    src: "/images/namdapha-peaks.webp",
    alt: "Snow-dusted Eastern Himalayan peaks visible above Namdapha near Deban",
    caption: "Near Deban, Namdapha",
  },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "The House", href: "/the-house" },
  { label: "Events", href: "/events" },
  { label: "Resources", href: "/resources" },
  { label: "Council", href: "/council" },
] as const;

export const PULSE_UPDATES = [
  "Paradox '26 qualifiers live — Namdapha leads Group B in Culturals & Cricket",
  "Prompt to Pixel: Generative AI Showdown · 14 Nov, 8:00 PM IST",
  "Term 3 PYQ Vault refreshed with MLP, DBMS & Stats II walkthroughs",
  "Patna, Delhi NCR & Bengaluru chapter meetups open for RSVP",
  "Kavya: Monsoon in the Valley poetry slam · 04 Nov, Online",
] as const;

export const WHAT_WE_DO = [
  {
    icon: "book",
    title: "Academic support",
    blurb:
      "Study pods before every quiz, senior-led doubt calls, PYQ walkthroughs and a shared formula bank that stays open all term.",
    note: "Peer tutoring · PYQ vault · exam bootcamps",
  },
  {
    icon: "sparkles",
    title: "Activities & domains",
    blurb:
      "Eleven student-run communities — from Geek Squad hackathons to Kavya poetry slams, BGMI scrimmages and Knights64 blitz nights.",
    note: "11 communities · 50+ events a year",
  },
  {
    icon: "users",
    title: "Leadership & regions",
    blurb:
      "An elected council, ten city chapters and a regional lead network that turns an online degree into a room full of familiar faces.",
    note: "10 city chapters · council of 6",
  },
] as const;

export const STATS = [
  { value: HOUSE.members, label: "Verified members" },
  { value: String(HOUSE.communities), label: "Activity communities" },
  { value: HOUSE.events, label: "Events every year" },
] as const;

export type Chronicle = {
  title: string;
  tag: string;
  caption: string;
  image: string;
  alt: string;
  tone: "forest" | "amber" | "neutral";
};

export const CHRONICLES: Chronicle[] = [
  {
    title: "Paradox '25 reunion",
    tag: "Chennai Campus",
    caption: "Meeting the voice behind the Discord avatar for the first time.",
    image: "/images/namdapha-moments-celebration.jpg",
    alt: "Students celebrating together at an outdoor campus festival",
    tone: "amber",
  },
  {
    title: "Weekend trail, Patna chapter",
    tag: "Regional Meetup",
    caption: "Sunrise above the clouds with the people from your study group.",
    image: "/images/namdapha-moments-hiking.jpg",
    alt: "Three hikers talking on a mountain ridge at sunrise",
    tone: "forest",
  },
  {
    title: "The 2 AM study pod",
    tag: "The Hub",
    caption: "Caffeine, PYQs and a group chat that always answers at midnight.",
    image: "/images/namdapha-hub.jpg",
    alt: "A warm study desk with a laptop, books and a view of the forest",
    tone: "neutral",
  },
  {
    title: "The forest we're named for",
    tag: "Changlang, AR",
    caption: "27°29'N 96°23'E — mist, rivers and a name that carries weight.",
    image: "/images/namdapha-corridor.jpg",
    alt: "Mist drifting through the forested hills of Namdapha",
    tone: "forest",
  },
];

export type Gateway = {
  href: string;
  division: string;
  title: string;
  blurb: string;
  cta: string;
  icon: "shield" | "box";
  tone: "forest" | "amber" | "blue";
};

export const GATEWAYS: Gateway[] = [
  {
    href: "/the-house",
    division: "Division 2.1",
    title: "The House — Identity & Culture",
    blurb:
      "Our Arunachal rainforest roots, the Clouded Leopard totem, the four pillars we actually live by, and the people elected to carry them.",
    cta: "Open the house",
    icon: "shield",
    tone: "forest",
  },
  {
    href: "/the-hub",
    division: "Division 2.2",
    title: "The Hub — Tools & 2 AM Survival",
    blurb:
      "Forecast your end-term target with the grade predictor, verify a house certificate, and find the PYQ vault before the next quiz.",
    cta: "Open the hub",
    icon: "box",
    tone: "blue",
  },
];

export type Pillar = {
  number: string;
  title: string;
  blurb: string;
};

export const PILLARS: Pillar[] = [
  {
    number: "01",
    title: "Academic honour",
    blurb:
      "Zero tolerance for plagiarism in OPPEs and graded assignments. We teach and learn honestly.",
  },
  {
    number: "02",
    title: "Resilience",
    blurb:
      "A low Quiz 1 score does not define your term. We analyse mistakes and recover in Quiz 2.",
  },
  {
    number: "03",
    title: "Open commons",
    blurb:
      "PYQ answers, handwritten formulas and lecture summaries are pooled openly for everyone.",
  },
  {
    number: "04",
    title: "Camaraderie",
    blurb:
      "Wherever an IITM BS exam centre exists, you will find Namdapha students grabbing lunch together.",
  },
];

export type CouncilMember = {
  name: string;
  initials: string;
  role: string;
  tag: string;
  roll: string;
  quote: string;
  accent: "forest" | "amber" | "emerald";
};

export const COUNCIL: Record<"2026" | "2025" | "2024", CouncilMember[]> = {
  "2026": [
    {
      name: "Aarav Sharma",
      initials: "AS",
      role: "House Secretary",
      tag: "Governance",
      roll: "23f2001180",
      quote:
        "Strengthening inter-house competition and peer support pods this term.",
      accent: "forest",
    },
    {
      name: "Meera Iyer",
      initials: "MI",
      role: "Joint Secretary",
      tag: "Operations",
      roll: "23f3000492",
      quote:
        "Ensuring smooth event permissions, budget and Discord logistics.",
      accent: "amber",
    },
    {
      name: "Satyam Raj",
      initials: "SR",
      role: "WebOps Lead",
      tag: "Technical",
      roll: "23f2003891",
      quote:
        "Architected the new portal, the live sheets sync and the grade predictor.",
      accent: "emerald",
    },
    {
      name: "Rohan Deshmukh",
      initials: "RD",
      role: "Activity Coordinator (Sports)",
      tag: "Athletics",
      roll: "24f1002241",
      quote: "Leading our Kho Kho and cricket squads to Paradox gold.",
      accent: "forest",
    },
    {
      name: "Pooja Nair",
      initials: "PN",
      role: "Activity Coordinator (Culturals)",
      tag: "Creative",
      roll: "24f1001889",
      quote: "Running Kavya, Rhythm and visual arts across ten regions.",
      accent: "amber",
    },
    {
      name: "Kunal Verma",
      initials: "KV",
      role: "Technical & Geek Squad Lead",
      tag: "AI / Tech",
      roll: "23f1004510",
      quote: "Organising weekly hackathons and ML reading groups.",
      accent: "emerald",
    },
  ],
  "2025": [
    {
      name: "Vikramaditya Roy",
      initials: "VR",
      role: "Former Secretary",
      tag: "Alumni",
      roll: "22f1000921",
      quote: "Built the first regional meetup networks across five cities.",
      accent: "forest",
    },
    {
      name: "Sneha Sengupta",
      initials: "SS",
      role: "Former Culturals Head",
      tag: "Alumni",
      roll: "22f2001402",
      quote: "Championed the first Paradox trophy for Namdapha.",
      accent: "amber",
    },
    {
      name: "Tanmay Bhatt",
      initials: "TB",
      role: "Former Web Lead",
      tag: "Alumni",
      roll: "22f1003112",
      quote: "Established our Discord server infrastructure.",
      accent: "emerald",
    },
  ],
  "2024": [
    {
      name: "Aditya Narayan",
      initials: "AN",
      role: "Founding General Secretary",
      tag: "Founder",
      roll: "21f1000104",
      quote: "Established the Namdapha constitution and identity in 2021.",
      accent: "forest",
    },
    {
      name: "Rhea Kurian",
      initials: "RK",
      role: "Founding Activity Lead",
      tag: "Founder",
      roll: "21f1000219",
      quote: "Named our house mascot: the Clouded Leopard.",
      accent: "amber",
    },
  ],
};

export const REGIONS = [
  { zone: "Patna / Bihar", lead: "Satyam K.", members: "140+" },
  { zone: "Delhi NCR", lead: "Ananya S.", members: "280+" },
  { zone: "Chennai / TN", lead: "Karthik R.", members: "310+" },
  { zone: "Kolkata / WB", lead: "Debjit M.", members: "190+" },
  { zone: "Bengaluru / KA", lead: "Niharika V.", members: "250+" },
  { zone: "Hyderabad / TS", lead: "Aditi P.", members: "170+" },
  { zone: "Mumbai / MH", lead: "Rahul J.", members: "220+" },
  { zone: "Pune / MH", lead: "Shreya D.", members: "130+" },
  { zone: "Lucknow / UP", lead: "Aman T.", members: "110+" },
  { zone: "Guwahati / Assam", lead: "Priyanka B.", members: "90+" },
] as const;

export type DomainInfo = {
  name: string;
  focus: string;
  category: "Tech" | "Creative" | "Esports" | "Sports";
  lead: string;
  meetingTime: string;
  joinUrl: string;
};

export const DOMAINS: DomainInfo[] = [
  {
    name: "Geek Squad",
    focus: "Coding, hackathons, robotics",
    category: "Tech",
    lead: "Kunal Verma",
    meetingTime: "Sundays · 7:00 PM IST",
    joinUrl: "",
  },
  {
    name: "The Battleground",
    focus: "BGMI squads and scrimmages",
    category: "Esports",
    lead: "To be announced",
    meetingTime: "Fridays · 9:00 PM IST",
    joinUrl: "",
  },
  {
    name: "Valorant Vanguards",
    focus: "Tactical FPS tournaments",
    category: "Esports",
    lead: "To be announced",
    meetingTime: "Saturdays · 9:00 PM IST",
    joinUrl: "",
  },
  {
    name: "Clanforge",
    focus: "Clash of Clans strategy",
    category: "Esports",
    lead: "To be announced",
    meetingTime: "Thursdays · 8:30 PM IST",
    joinUrl: "",
  },
  {
    name: "Knights64",
    focus: "Chess, puzzles and blitz nights",
    category: "Sports",
    lead: "To be announced",
    meetingTime: "Wednesdays · 8:00 PM IST",
    joinUrl: "",
  },
  {
    name: "ElectroSphere",
    focus: "ES students, IoT and hardware",
    category: "Tech",
    lead: "To be announced",
    meetingTime: "Saturdays · 6:00 PM IST",
    joinUrl: "",
  },
  {
    name: "Trivia Titans",
    focus: "Quizzes and practice sessions",
    category: "Sports",
    lead: "To be announced",
    meetingTime: "Sundays · 5:00 PM IST",
    joinUrl: "",
  },
  {
    name: "Kavya",
    focus: "Poetry, prose and storytelling",
    category: "Creative",
    lead: "Pooja Nair",
    meetingTime: "Alt. Saturdays · 7:30 PM IST",
    joinUrl: "",
  },
  {
    name: "Pulse of Arts",
    focus: "Photography, dance, music, sketching",
    category: "Creative",
    lead: "Pooja Nair",
    meetingTime: "Sundays · 6:00 PM IST",
    joinUrl: "",
  },
  {
    name: "The Podium",
    focus: "Debate, JAM and public speaking",
    category: "Creative",
    lead: "To be announced",
    meetingTime: "Tuesdays · 8:00 PM IST",
    joinUrl: "",
  },
  {
    name: "WebOps",
    focus: "The portal, tooling and design",
    category: "Tech",
    lead: "Satyam Raj",
    meetingTime: "Saturdays · 8:00 PM IST",
    joinUrl: "",
  },
];

export type ArenaEvent = {
  title: string;
  host: string;
  date: string;
  category: "Esports" | "Creative" | "Tech" | "Sports";
  blurb: string;
};

export const ARENA_EVENTS: ArenaEvent[] = [
  {
    title: "BGMI House Scrimmage: Erangel Showdown",
    host: "The Battleground",
    date: "31 Oct 2026 · 8:00 PM",
    category: "Esports",
    blurb:
      "Squad scrimmage with house points on the line. Bring a full squad or join the pick-up lobby.",
  },
  {
    title: "Kavya: Monsoon in the Valley poetry slam",
    host: "Kavya",
    date: "04 Nov 2026 · Online",
    category: "Creative",
    blurb:
      "Bilingual poetry and micro-prose. Three minutes on the mic, open to every house member.",
  },
  {
    title: "Prompt to Pixel: Generative AI Showdown",
    host: "Geek Squad × Pulse of Arts",
    date: "14 Nov 2026 · 8:00 PM",
    category: "Tech",
    blurb:
      "Build algorithmic art and multimodal pipelines. Verified activity points and certificates for the podium.",
  },
];

export const LEADERBOARD = [
  {
    rank: "01",
    name: "Ayush Kumar Singh",
    roll: "23f2001844",
    domain: "Geek Squad",
    points: 840,
  },
  {
    rank: "02",
    name: "Tanvi Rajesh",
    roll: "23f3002910",
    domain: "The Battleground",
    points: 790,
  },
  {
    rank: "03",
    name: "Devashish Roy",
    roll: "24f1003411",
    domain: "Pulse of Arts",
    points: 715,
  },
  {
    rank: "04",
    name: "Sneha Bansal",
    roll: "23f1000842",
    domain: "Kavya",
    points: 690,
  },
  {
    rank: "05",
    name: "Riddhiman Ghosh",
    roll: "23f2004112",
    domain: "Knights64",
    points: 660,
  },
  {
    rank: "06",
    name: "Priya Sundaram",
    roll: "24f2001923",
    domain: "ElectroSphere",
    points: 625,
  },
  {
    rank: "07",
    name: "Karanvir Sidhu",
    roll: "23f1001902",
    domain: "Trivia Titans",
    points: 590,
  },
  {
    rank: "08",
    name: "Anik Bhattacharya",
    roll: "24f1004812",
    domain: "Geek Squad",
    points: 560,
  },
] as const;

export const GALLERY = [
  {
    image: "/images/namdapha-moments-celebration.jpg",
    alt: "Namdapha students celebrating at the Paradox campus festival",
    caption: "Paradox '25, Chennai",
    stamp: "CAMPUS",
  },
  {
    image: "/images/namdapha-moments-hiking.jpg",
    alt: "Hikers on a ridge at sunrise",
    caption: "Trail day, Patna chapter",
    stamp: "REGIONAL",
  },
  {
    image: "/images/namdapha-moments-waterfall.jpg",
    alt: "A waterfall in the Namdapha rainforest",
    caption: "Monsoon trek, Arunachal",
    stamp: "WILD",
  },
  {
    image: "/images/namdapha-moments-exploration.jpg",
    alt: "Students exploring a forest trail",
    caption: "Canopy walk, Namdapha",
    stamp: "FIELD",
  },
  {
    image: "/images/namdapha-hub.jpg",
    alt: "A warm study desk with a laptop and books",
    caption: "The 2 AM study pod",
    stamp: "STUDY",
  },
  {
    image: "/images/namdapha-corridor.jpg",
    alt: "Mist drifting through a forest corridor",
    caption: "The forest we're named for",
    stamp: "LORE",
  },
] as const;

export const VAULT = [
  { course: "Machine Learning Practice (MLP)", kind: "PYQ bundle", size: "18 MB" },
  { course: "DBMS Graded Assignments", kind: "Cheat sheet", size: "2.4 MB" },
  {
    course: "Mathematics for Data Science II",
    kind: "PYQ + solutions",
    size: "4.1 MB",
  },
  { course: "Statistics for Data Science I", kind: "Formula sheet", size: "1.2 MB" },
  { course: "Programming in Python", kind: "Lecture notes", size: "6.8 MB" },
  { course: "English II", kind: "Writing templates", size: "0.9 MB" },
] as const;

export const CERTIFICATES: Record<
  string,
  { student: string; roll: string; award: string; issued: string }
> = {
  "NAM-2026-GS09": {
    student: "Ayush Kumar Singh",
    roll: "23f2001844",
    award: "1st Place — Prompt to Pixel Hackathon",
    issued: "15 Oct 2026",
  },
  "NAM-2026-KV14": {
    student: "Sneha Bansal",
    roll: "23f1000842",
    award: "Winner — Monsoon Valley Poetry Slam",
    issued: "22 Sep 2026",
  },
};

export const FEATURED_EVENT = {
  title: "Prompt to Pixel: Generative AI Showdown",
  date: "Sat 14 Nov 2026 · 8:00 PM IST",
  blurb:
    "Organised by Geek Squad and Pulse of Arts. Build high-fidelity algorithmic art and multimodal pipelines — winners take verified activity points and a house certificate.",
  host: "Geek Squad × Pulse of Arts",
  seats: 120,
  taken: 96,
};

export const DISCLOSURE =
  "This is a student-built demo portal. Council names, standings, certificate codes and event listings are illustrative sample data — check the official Namdapha House channels before relying on them.";

export type ResourceCategory =
  | "all"
  | "pyqs"
  | "notes"
  | "documents"
  | "contacts"
  | "whatsapp"
  | "portals";

export type AcademicResource = {
  id: string;
  title: string;
  category: Exclude<ResourceCategory, "all" | "contacts" | "whatsapp" | "portals">;
  level: "Foundation" | "Diploma" | "Degree";
  course: string;
  year: string;
  term: "Jan Term" | "May Term" | "Sep Term";
  format: string;
  size: string;
  updated: string;
  summary: string;
  href: string;
};

export const ACADEMIC_RESOURCES: AcademicResource[] = [
  {
    id: "pyq-math2-2026",
    title: "Mathematics for Data Science II — Quiz 1, 2 & End-Term",
    category: "pyqs",
    level: "Foundation",
    course: "Mathematics II",
    year: "2026",
    term: "Jan Term",
    format: "PDF Bundle",
    size: "4.1 MB",
    updated: "Oct 2026",
    summary: "Annotated PYQs with step-by-step linear algebra and multivariable calculus solutions.",
    href: "",
  },
  {
    id: "pyq-stats1-2025",
    title: "Statistics for Data Science I — Complete Term Pack",
    category: "pyqs",
    level: "Foundation",
    course: "Statistics I",
    year: "2025",
    term: "Sep Term",
    format: "PDF + Sheet",
    size: "3.4 MB",
    updated: "Sep 2026",
    summary: "Past papers, probability distributions cheat-sheet and worked mock exams.",
    href: "",
  },
  {
    id: "pyq-mlp-2026",
    title: "Machine Learning Practice (MLP) — OPPE & Viva Bank",
    category: "pyqs",
    level: "Diploma",
    course: "MLP",
    year: "2026",
    term: "May Term",
    format: "ZIP / Notebook",
    size: "18.2 MB",
    updated: "Oct 2026",
    summary: "Sklearn pipelines, past coding prompts and model evaluation checklists.",
    href: "",
  },
  {
    id: "pyq-dbms-2025",
    title: "Database Management Systems — SQL & Normalization Papers",
    category: "pyqs",
    level: "Diploma",
    course: "DBMS",
    year: "2025",
    term: "May Term",
    format: "PDF Bundle",
    size: "2.8 MB",
    updated: "Aug 2026",
    summary: "Solved ER diagrams, relational algebra drills and end-term query sets.",
    href: "",
  },
  {
    id: "notes-python-2026",
    title: "Programming in Python — Visual Lecture Notes",
    category: "notes",
    level: "Foundation",
    course: "Python",
    year: "2026",
    term: "Jan Term",
    format: "Markdown / PDF",
    size: "6.8 MB",
    updated: "Oct 2026",
    summary: "Week 1–12 concise revision guide with recursion traces and OPPE patterns.",
    href: "",
  },
  {
    id: "notes-dl-2026",
    title: "Deep Learning — Architecture & Backprop Field Guide",
    category: "notes",
    level: "Degree",
    course: "Deep Learning",
    year: "2026",
    term: "Sep Term",
    format: "PDF Notes",
    size: "9.4 MB",
    updated: "Oct 2026",
    summary: "CNNs, Transformers, attention derivations and PyTorch debugging notes.",
    href: "",
  },
  {
    id: "notes-stats2-2025",
    title: "Statistics II — Hypothesis Testing Formula Book",
    category: "notes",
    level: "Foundation",
    course: "Statistics II",
    year: "2025",
    term: "Sep Term",
    format: "PDF Summary",
    size: "1.9 MB",
    updated: "Jul 2026",
    summary: "Two-page printable formula reference plus senior doubt-session annotations.",
    href: "",
  },
  {
    id: "notes-appdev-2026",
    title: "Modern Application Development I — Flask & API Compendium",
    category: "notes",
    level: "Diploma",
    course: "MAD I",
    year: "2026",
    term: "Jan Term",
    format: "PDF + Repo",
    size: "5.2 MB",
    updated: "Sep 2026",
    summary: "MVC patterns, SQLAlchemy quick reference and project viva preparation guide.",
    href: "",
  },
  {
    id: "doc-handbook-2026",
    title: "IITM BS Student Handbook & Grading Policy (2026)",
    category: "documents",
    level: "Foundation",
    course: "General",
    year: "2026",
    term: "Jan Term",
    format: "Official Portal",
    size: "Online",
    updated: "Oct 2026",
    summary: "Updated credit structure, attendance rules, makeup exam process and scholarship slabs.",
    href: PROGRAMME_URL,
  },
  {
    id: "doc-project-proposal",
    title: "Diploma Project Proposal & Viva Evaluation Rubric",
    category: "documents",
    level: "Diploma",
    course: "Project",
    year: "2026",
    term: "May Term",
    format: "DOCX / PDF",
    size: "0.8 MB",
    updated: "Sep 2026",
    summary: "Editable proposal template, milestone checklist and sample submission deck.",
    href: "",
  },
  {
    id: "doc-bonafide-form",
    title: "Bonafide Certificate, ID & Exam Centre Change Forms",
    category: "documents",
    level: "Degree",
    course: "General",
    year: "2025",
    term: "Sep Term",
    format: "Official Portal",
    size: "Online",
    updated: "Aug 2026",
    summary: "Direct instructions for administrative requests via the IITM BS support desk.",
    href: PROGRAMME_URL,
  },
];

export const IMPORTANT_CONTACTS = [
  {
    title: "House Secretary — Aarav Sharma",
    scope: "Governance, inter-house disputes & approvals",
    email: "secretary@namdapha.iitmbs.org",
    hours: "Mon–Sat · 10 AM – 8 PM IST",
  },
  {
    title: "WebOps & Portal Support",
    scope: "Resource vault access, certificates & bug reports",
    email: "webops@namdapha.iitmbs.org",
    hours: "24/7 ticket response",
  },
  {
    title: "Academic Mentorship Desk",
    scope: "Study pod pairing, OPPE prep & senior doubt calls",
    email: "academics@namdapha.iitmbs.org",
    hours: "Daily before quizzes",
  },
  {
    title: "IITM BS Official Support",
    scope: "Hall tickets, exam city, fee receipts & portal issues",
    email: "support@study.iitm.ac.in",
    hours: "Official office hours",
  },
] as const;

export const WHATSAPP_GROUPS = [
  {
    name: "Namdapha Official Announcements",
    audience: "All members · Read-only broadcast",
    desc: "Flagship Paradox updates, exam schedules, townhalls and verified vault drops.",
    href: WHATSAPP_URL,
  },
  {
    name: "Foundation Study Commons",
    audience: "Math, Stats, Python & English",
    desc: "Active doubt threads, PYQ sprint timers and Quiz 1/2 walkthrough links.",
    href: WHATSAPP_URL,
  },
  {
    name: "Diploma & Degree Builders",
    audience: "ML, DBMS, MAD I/II & Projects",
    desc: "Project viva feedback, Git reviews, hackathon teammates and internships.",
    href: WHATSAPP_URL,
  },
  {
    name: "Regional Chapters Hub",
    audience: "10 city hubs across India",
    desc: "Find your exam centre squad in Delhi NCR, Patna, Chennai, Bengaluru, Kolkata & more.",
    href: WHATSAPP_URL,
  },
] as const;

export const OFFICIAL_PORTALS = [
  {
    name: "Namdapha Official House Portal",
    url: PORTAL_URL,
    desc: "Primary house dashboard, announcements and student verification.",
  },
  {
    name: "IIT Madras BS Degree Portal",
    url: PROGRAMME_URL,
    desc: "Course registration, lectures, grading documents and official handbook.",
  },
  {
    name: "Student Certificate Verifier",
    url: "/verify",
    desc: "Instant verification of Namdapha competition & council certificates.",
  },
  {
    name: "Namdapha YouTube Archive",
    url: "https://www.youtube.com/@Namdapha_IITM",
    desc: "Recorded doubt sessions, documentary reels and event highlights.",
  },
] as const;
