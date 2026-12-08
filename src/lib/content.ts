/**
 * Home page content.
 *
 * SAMPLE DATA: every figure, amount, year (except the 1978 founding year),
 * name and quote below is placeholder content from the design. Replace with
 * audited figures and consented quotes before launch, or load from the CMS/API.
 */

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Members", href: "/members" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "Contact", href: "/contact" },
] as const;

export type Stat = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  note?: string;
};

export const headlineStats: Stat[] = [
  { value: 12500, label: "Registered Members", suffix: "+" },
  { value: 8.5, label: "Funds Raised", prefix: "LKR", suffix: "M+", decimals: 1 },
  { value: 18, label: "Active Campaigns" },
  { value: 125, label: "Scholarships Supported", suffix: "+" },
];

export const impactStats: Stat[] = [
  { value: 320, label: "Scholarships Awarded", suffix: "+", note: "across all departments" },
  { value: 1150, label: "Students Supported", suffix: "+", note: "through bursaries and awards" },
  { value: 42, label: "Campaigns Completed", note: "fully funded and delivered" },
  { value: 27, label: "Projects Funded", note: "labs, library and facilities" },
  { value: 3400, label: "Alumni Involved", suffix: "+", note: "as donors, mentors and volunteers" },
];

export const timeline = [
  { year: "2019", text: "Back to Ruhuna founded by alumni volunteers" },
  { year: "2020", text: "First alumni scholarship awarded" },
  { year: "2022", text: "Science Library Renewal launched" },
  { year: "2024", text: "1,000 students supported" },
  { year: "2026", text: "Members directory opens" },
];

export type Campaign = {
  slug: string;
  title: string;
  text: string;
  raised: string;
  target: string;
  percent: number;
  status: "active" | "ending" | "funded" | "closed";
  image: string;
  imageAlt: string;
};

export const campaigns: Campaign[] = [
  {
    slug: "science-library-renewal",
    title: "Science Library Renewal",
    text: "New reading spaces, digital journals and research databases for undergraduates and postgraduate researchers.",
    raised: "LKR 2.4M",
    target: "LKR 3.5M",
    percent: 69,
    status: "active",
    image: "/images/fisheries-building.jpg",
    imageAlt: "Faculty building on the Wellamadama campus",
  },
  {
    slug: "laboratory-equipment-fund",
    title: "Laboratory Equipment Fund",
    text: "Modern instruments for chemistry, physics and molecular biology teaching laboratories.",
    raised: "LKR 1.1M",
    target: "LKR 4.0M",
    percent: 28,
    status: "ending",
    image: "/images/coast-aerial-wide.jpg",
    imageAlt: "Aerial view of the campus beside the sea",
  },
  {
    slug: "first-year-bursary",
    title: "First-Year Bursary",
    text: "Helping students from rural Southern Province families settle into their first year at Wellamadama.",
    raised: "LKR 1.5M",
    target: "LKR 1.5M",
    percent: 100,
    status: "funded",
    image: "/images/quadrangle-red-roofs.jpg",
    imageAlt: "Red-roofed buildings around the quadrangle",
  },
];

export const reasons = [
  { title: "Supporting current students", text: "Bursaries, books and hostel help when it matters most." },
  { title: "Creating scholarships", text: "Named awards that recognise talent in every department." },
  { title: "Strengthening the Faculty", text: "Labs, library and learning spaces fit for modern science." },
  { title: "Supporting academic initiatives", text: "Research seminars, conferences and visiting lecturers." },
  { title: "Connecting alumni", text: "Reunions, batch networks and a members directory." },
  { title: "Building future opportunities", text: "Mentoring, internships and careers advice from alumni." },
];

export const scholarships = [
  {
    slug: "alumni-merit-scholarship",
    title: "Alumni Merit Scholarship",
    focus: "Academic excellence",
    text: "Annual awards for the highest-achieving students in each Science department.",
    supported: 48,
    image: "/images/green-quad.jpg",
    imageAlt: "Green lawns between the Faculty buildings",
  },
  {
    slug: "rural-access-bursary",
    title: "Rural Access Bursary",
    focus: "First-generation students",
    text: "Monthly support for students who are the first in their family to attend university.",
    supported: 72,
    image: "/images/rainy-lawn.jpg",
    imageAlt: "Campus lawn after the rain",
  },
  {
    slug: "women-in-science-fund",
    title: "Women in Science Fund",
    focus: "Research and mentoring",
    text: "Research grants and mentoring for women pursuing postgraduate study in science.",
    supported: 31,
    image: "/images/main-buildings-aerial.jpg",
    imageAlt: "Aerial view of the main University buildings",
  },
];

export const testimonial = {
  quote:
    "Ruhuna gave me far more than a degree. The friends I made in those labs are still the first people I call, and giving back is how we say thank you.",
  name: "Nadeesha Perera",
  detail: "Class of 2009 · Chemistry",
};

export const community = [
  { src: "/images/river-campus.jpg", alt: "River winding through the green campus" },
  { src: "/images/coastal-aerial.jpg", alt: "Aerial view of the coastal campus" },
  { src: "/images/university-sign.jpg", alt: "University of Ruhuna name stone" },
  { src: "/images/evening-birds.jpg", alt: "Birds over the campus at dusk" },
  { src: "/images/campus-canopy.jpg", alt: "Red roofs among the campus trees" },
];

/**
 * About page content. SAMPLE COPY: replace the wording with text approved by
 * the Back to Ruhuna committee before launch.
 */
export const about = {
  intro: [
    "Back to Ruhuna is a community of Faculty of Science alumni, academics, students and friends of the University of Ruhuna. We stay connected to the place that shaped us and to each other.",
    "What began as a small group of alumni volunteers is now a growing network that funds scholarships, equips laboratories and renews learning spaces, so the Faculty keeps opening doors for the students who follow us.",
  ],
  mission: "To bring Faculty of Science alumni together and turn that goodwill into practical support for students, staff and facilities.",
  vision: "A Faculty of Science where every talented student can learn, research and thrive, whatever their background.",
  values: [
    { title: "Gratitude", text: "We give back because Ruhuna gave to us." },
    { title: "Transparency", text: "Every campaign reports where the money goes." },
    { title: "Inclusion", text: "Every batch, department and background belongs here." },
    { title: "Volunteering", text: "We are run by alumni who give their time freely." },
  ],
};

/**
 * Launch screen shown over the home page before the content (see
 * components/sections/LaunchIntro.tsx). Memories first, then the celebration.
 * Set `enabled` to false after the event.
 */
export const launch = {
  enabled: true,
  badge: "Official Website Launch",
  date: "Alumni Gathering · 12 December 2026",
  // Your own music file in /public (one you may use), e.g. "/audio/launch.mp3".
  // Empty plays the built-in original theme.
  music: "",
  // Swap in real alumni photos (with permission) when they arrive.
  memories: [
    { image: "/images/university-sign.jpg", line: "Remember where it all began?" },
    { image: "/images/hillside-building.jpg", line: "The lecture halls. The friends." },
    { image: "/images/coast-aerial-wide.jpg", line: "Those evenings by the sea." },
    { image: "/images/science-gate.jpg", line: "It's time to come back." },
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
  tagline: "Reconnect. Give Back. Grow Together.",
};
