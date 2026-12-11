/**
 * Site content, from the client's "Website Content Update" (December 2026).
 *
 * Figures the client has not supplied yet are null and show as "—". Never fill
 * them with sample numbers: use audited figures or load them from the API.
 */

export const brand = {
  motto: "Reconnect | Celebrate | Give Back",
  tagline: "United by Roots. Driven by Purpose.",
};

export const contact = {
  email: "info@backtoruhuna.com",
  website: "www.backtoruhuna.com",
  address: "University of Ruhuna, Matara, Sri Lanka",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Members", href: "/members" },
  { label: "Our Programmes", href: "/campaigns" },
  { label: "Contact", href: "/contact" },
] as const;

export type Stat = {
  value: number | null; // null: no data yet
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

export const headlineStats: Stat[] = [
  { value: null, label: "Registered Members" },
  { value: null, label: "Total Contributions (LKR)" },
  { value: 3, label: "Fundraising Programmes" },
  { value: null, label: "Projects Supported" },
];

export const impactStats: Stat[] = [
  { value: null, label: "Students Supported" },
  { value: null, label: "Research Projects Supported" },
  { value: null, label: "Community Projects Supported" },
  { value: null, label: "Total Funds Disbursed" },
  { value: null, label: "Alumni Contributed" },
];

// Set `upcoming` to false only once the milestone has actually happened.
export const timeline = [
  {
    date: "December 2026",
    title: "The Beginning of Back to Ruhuna",
    text: "The inaugural gathering of Ruhuna Science alumni from the 36th, 37th, 38th, 39th and 40th batches, marking the beginning of a collective journey of reconnecting, celebrating and giving back.",
    upcoming: true,
  },
  {
    date: "12 December 2026",
    title: "Launch of the Back to Ruhuna Platform",
    text: "The planned launch of a dedicated digital platform enabling alumni to contribute towards selected fundraising programmes and follow their collective impact.",
    upcoming: true,
  },
];

/** A committee-approved project, published on its programme page. Protect personal details. */
export type Project = {
  name: string;
  description: string;
  owner: string; // responsible person or university unit
  approvedOn: string;
  approved: string; // LKR amounts, formatted
  disbursed: string;
  utilised: string;
  status: "Approved" | "Ongoing" | "Completed";
  outcomes?: string;
  documents?: { label: string; href: string }[];
};

export type Campaign = {
  slug: string;
  title: string;
  heading?: string; // full title on the programme page
  tagline?: string;
  category?: string;
  text: string; // home page card
  summary?: string; // programmes page card
  description?: string[];
  cta?: string;
  // Money is undefined until real figures exist.
  contributed?: string;
  approved?: string;
  disbursed?: string;
  balance?: string;
  projectsSupported?: number;
  target?: string; // only for an approved target; shows the progress bar
  percent?: number;
  projects?: Project[];
  image: string;
  imageAlt: string;
};

export const campaigns: Campaign[] = [
  {
    slug: "mansala-programme",
    title: "Mansala Programme",
    heading: "Mansala Programme – Ruhuna Science",
    tagline: "Together for a Better Community",
    category: "Community & Social Impact",
    text: "Supporting meaningful community initiatives undertaken through the Mansala Programme of Ruhuna Science, creating positive and lasting social impact.",
    summary: "Supporting meaningful community initiatives undertaken through the Mansala Programme of Ruhuna Science.",
    description: [
      "The Mansala Programme fundraising initiative brings together contributions from Ruhuna Science alumni to support meaningful projects undertaken through the Mansala Programme. Through this fund, Back to Ruhuna aims to strengthen the university’s contribution to society by supporting initiatives that create positive and lasting social impact.",
      "Alumni can contribute towards this programme at any time, regardless of the size of their contribution. Individual project proposals will be evaluated by the Back to Ruhuna Committee, and approved funding will be allocated to the respective project owners.",
      "Details of approved projects, funding allocations, progress and outcomes will be published on this platform, ensuring transparency and accountability. Together, we can extend the positive impact of Ruhuna Science beyond the university.",
    ],
    cta: "Contribute to Mansala",
    image: "/images/fisheries-building.jpg",
    imageAlt: "Faculty building on the Wellamadama campus",
  },
  {
    slug: "research-support-fund",
    title: "Research Support Fund",
    tagline: "Investing in Knowledge, Innovation and Discovery",
    category: "Research & Innovation",
    text: "Supporting scientific research, innovation and academic development within the Faculty of Science, University of Ruhuna.",
    summary: "Supporting scientific research, innovation and academic development within the Faculty of Science.",
    description: [
      "Scientific research plays a vital role in addressing challenges, advancing knowledge and creating opportunities for a better future. The Back to Ruhuna Research Support Fund enables graduates of the Faculty of Science to collectively support research and innovation initiatives within the University of Ruhuna.",
      "Through our contributions, we aim to create opportunities for promising scientific research, support research-related resources and strengthen the academic and research capabilities of our university.",
      "Research project proposals submitted under this programme will be evaluated by the Back to Ruhuna Committee. Approved funding will be allocated to the respective project owners. Project details, funding allocations, implementation progress and research outcomes will be published on this platform to ensure transparency.",
      "Together, we can invest in the next generation of scientific discoveries.",
    ],
    cta: "Contribute to Research",
    image: "/images/coast-aerial-wide.jpg",
    imageAlt: "Aerial view of the campus beside the sea",
  },
  {
    slug: "scholarship-fund",
    title: "Scholarship Fund",
    tagline: "Creating Opportunities. Changing Futures.",
    category: "Education & Student Support",
    text: "Providing financial support to deserving students of the Faculty of Science, helping them overcome financial barriers and achieve their academic aspirations.",
    summary: "Providing financial support to deserving students, enabling them to continue their education and achieve their full potential.",
    description: [
      "Every deserving student should have the opportunity to pursue higher education and achieve their full potential, regardless of financial circumstances. The Back to Ruhuna Scholarship Fund brings together alumni contributions to support students of the Faculty of Science who require financial assistance to continue their academic journey.",
      "Through collective giving, we aim to help students overcome financial barriers, focus on their education and build a brighter future. Scholarship initiatives and funding allocations will be reviewed and approved by the Back to Ruhuna Committee through appropriate selection and approval procedures.",
      "Funding allocations and programme outcomes will be published transparently while respecting the privacy and dignity of scholarship recipients. Together, we can create opportunities that transform lives.",
    ],
    cta: "Contribute to Scholarships",
    image: "/images/quadrangle-red-roofs.jpg",
    imageAlt: "Red-roofed buildings around the quadrangle",
  },
];

export const reasons = [
  { title: "Give Back", text: "Express our gratitude by supporting meaningful university initiatives." },
  { title: "Empower Students", text: "Create opportunities for deserving students to pursue their education." },
  { title: "Support Research", text: "Encourage scientific research, innovation and academic development." },
  { title: "Create Social Impact", text: "Support meaningful community initiatives through Ruhuna Science." },
  { title: "Reconnect & Celebrate", text: "Renew friendships and celebrate shared memories through annual alumni gatherings." },
  { title: "Build Networks", text: "Strengthen professional relationships and collaboration across the alumni community." },
];

export const fundingSteps = [
  {
    icon: "contribute",
    title: "Contribute",
    text: "Alumni contribute to one or more of our three selected fundraising programmes through the Back to Ruhuna platform.",
  },
  {
    icon: "approve",
    title: "Evaluate & Approve",
    text: "The Back to Ruhuna Committee evaluates project proposals submitted under each programme and approves appropriate funding allocations.",
  },
  {
    icon: "report",
    title: "Implement & Report",
    text: "Approved funds are allocated to project owners, with funding details, project progress and outcomes published on the platform to ensure transparency.",
  },
] as const;

// An organisational message, until a genuine (consented) testimonial is available.
export const testimonial = {
  quote:
    "We came to Ruhuna to learn, grew together through shared experiences, and left with friendships and memories that will last a lifetime. Now, together, we have an opportunity to give something back.",
  name: "The Back to Ruhuna Community",
};

export const community = [
  { src: "/images/river-campus.jpg", alt: "River winding through the green campus" },
  { src: "/images/coastal-aerial.jpg", alt: "Aerial view of the coastal campus" },
  { src: "/images/university-sign.jpg", alt: "University of Ruhuna name stone" },
  { src: "/images/evening-birds.jpg", alt: "Birds over the campus at dusk" },
  { src: "/images/campus-canopy.jpg", alt: "Red roofs among the campus trees" },
];

export const about = {
  lead: "A lifelong community of Ruhuna Science graduates, united by our shared roots and commitment to giving back to the university that shaped our lives.",
  intro: [
    "Back to Ruhuna is an alumni-led initiative of graduates from the Faculty of Science, University of Ruhuna, bringing together alumni across different batches, professions and geographical locations.",
    "Our initiative is founded on a simple belief — that we have a responsibility to give something back to the place where our journeys began and where we were shaped into who we are today.",
    "Through a dedicated digital platform, we enable alumni to collectively contribute towards selected fundraising programmes that support education, scientific research and meaningful community initiatives.",
    "The funds raised through each programme are allocated to individual projects following evaluation and approval by the Back to Ruhuna Committee. Details of approved projects, funding allocations and project outcomes are published on the platform, ensuring transparency and accountability.",
    "Beyond fundraising, Back to Ruhuna provides opportunities for alumni to reconnect with friends, celebrate shared memories and strengthen professional networks through our annual gathering and other alumni activities. Together, we aim to build a culture of gratitude, unity and collective responsibility that continues across generations.",
  ],
  mission:
    "To unite graduates of the Faculty of Science, University of Ruhuna, through a transparent and inclusive platform that enables collective contributions, supports meaningful university initiatives and strengthens lifelong alumni relationships.",
  vision:
    "To build a united alumni community that gives back to the university that shaped us, creating lasting opportunities and a better future for generations to come.",
  values: [
    { title: "Gratitude", text: "Giving back to the university that shaped our knowledge, character and future." },
    { title: "Transparency", text: "Ensuring accountability and visibility in every contribution, funding decision and supported project." },
    { title: "Unity & Inclusion", text: "Bringing together all Ruhuna Science graduates, regardless of batch, profession or location." },
    { title: "Collective Responsibility", text: "Working together to create meaningful opportunities and lasting value for future generations." },
  ],
};

/**
 * Launch screen shown over the home page before the content (see
 * components/sections/LaunchIntro.tsx). Memories first, then the celebration.
 *
 * Visitors see it only on `day`, until their browser has launched it `maxRuns`
 * times. Add ?launch=preview to the home page address to run it on any day
 * without using up a run, or ?launch=reset to start the count again.
 */
export const launch = {
  enabled: true, // false hides it everywhere, preview link included
  day: "2026-12-12",
  timeZone: "Asia/Colombo", // `day` runs midnight to midnight, Sri Lanka time
  maxRuns: 3, // per browser; raise it if a device needs more
  badge: "Official Website Launch",
  date: "Alumni Gathering · 12 December 2026",
  // Your own music file in /public (one you may use), e.g. "/audio/launch.mp3".
  // Empty plays the built-in original theme.
  music: "",
  // Swap in real alumni photos (with permission) when they arrive.
  memories: [
    { image: "/images/university-sign.jpg", line: "A place where our journey began…" },
    { image: "/images/hillside-building.jpg", line: "Where knowledge shaped our minds…" },
    { image: "/images/green-quad.jpg", line: "Where friendships became lifelong bonds…" },
    { image: "/images/coast-aerial-wide.jpg", line: "Where we became who we are today…" },
    { image: "/images/science-gate.jpg", line: "It is time to reconnect, celebrate and give back." },
  ],
  // Photo cards that drift in around the welcome words.
  keepsakes: [
    { image: "/images/evening-birds.jpg", caption: "Campus evenings" },
    { image: "/images/campus-across-water.jpg", caption: "By the water" },
    { image: "/images/river-campus.jpg", caption: "Green days" },
    { image: "/images/hillside-building.jpg", caption: "Faculty days" },
  ],
  eyebrow: "Faculty of Science · University of Ruhuna",
  greeting: "Welcome to",
  title: "Back to Ruhuna",
  tagline: brand.tagline,
};
