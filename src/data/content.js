/* ============================================================
   Centralized site content — edit copy here without touching JSX.
   ============================================================ */

export const PROFILE = {
  name: 'Niharika Dangwal',
  initials: 'ND',
  title: 'MBA HR Aspirant | Future Human Resource Professional',
  tagline:
    'Motivated and enthusiastic HR fresher with strong communication skills, adaptability, and a passion for recruitment, employee engagement, and workforce management.',
  phone: '8126467600',
  email: 'niharikadangwal0@gmail.com',
  location: 'Srinagar Garhwal, Uttarakhand',
  objective:
    'Seeking an entry-level Human Resource role where I can apply strong communication, recruitment, and people-management skills while growing into a strategic HR professional.',
  // Downloadable resume in /public. TIP: export cv2.docx to PDF, drop it in
  // /public, and change this to '/Niharika-Dangwal-Resume.pdf'.
  resumeUrl: '/Niharika-Dangwal-Resume.docx',
  // Social profiles.
  social: {
    linkedin: 'https://www.linkedin.com/in/niharika-dangwal-04a312353/',
  },
}

// Contact form delivery (Formspree). Create a free form at formspree.io,
// then paste the endpoint here, e.g. 'https://formspree.io/f/abcdwxyz'.
// While empty, the form gracefully falls back to opening the mail client.
export const FORMSPREE_ENDPOINT = ''

// About-section value cards (glassmorphism, arranged as a bento grid).
// `span` controls each card's footprint on the lg 6-column grid; `featured`
// flips a card to the gradient-filled accent style.
export const ABOUT_CARDS = [
  {
    icon: 'Users',
    title: 'HR Management Passion',
    text: 'Driven to build people-first workplaces where culture, fairness, and growth go hand in hand.',
    span: 'lg:col-span-4',
    featured: true,
  },
  {
    icon: 'Search',
    title: 'Recruitment Interest',
    text: 'Excited by talent acquisition — sourcing, screening, and matching the right people to the right roles.',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    icon: 'HeartHandshake',
    title: 'Employee Engagement',
    text: 'Keen on initiatives that boost morale, belonging, and retention across teams.',
    span: 'lg:col-span-2',
  },
  {
    icon: 'Sparkles',
    title: 'Positive Mindset',
    text: 'An optimistic, solution-oriented attitude that keeps energy high under pressure.',
    span: 'lg:col-span-2',
  },
  {
    icon: 'TrendingUp',
    title: 'Growth Mindset',
    text: 'Always learning — embracing feedback and new challenges as paths to professional growth.',
    span: 'lg:col-span-3',
  },
  {
    icon: 'MessageCircle',
    title: 'Communication & Adaptability',
    text: 'Clear communicator who adapts quickly to new people, tools, and environments.',
    span: 'lg:col-span-3',
  },
]

// Animated counters for the About stats strip
export const STATS = [
  { value: 6, suffix: '+', label: 'Core HR Strengths' },
  { value: 2, suffix: '', label: 'Languages' },
  { value: 4, suffix: '', label: 'Academic Milestones' },
  { value: 100, suffix: '%', label: 'Commitment' },
]

export const TECHNICAL_SKILLS = [
  { name: 'Computer Application & Programming', short: 'DCA', level: 80, icon: 'Code2' },
  { name: 'MS Excel', short: 'Excel', level: 85, icon: 'Table2' },
  { name: 'Excel Crash Course', short: 'Excel+', level: 78, icon: 'LineChart' },
]

export const SOFT_SKILLS = [
  { name: 'Sociable', level: 92, icon: 'Smile' },
  { name: 'Advisor', level: 84, icon: 'Lightbulb' },
  { name: 'Good Listener', level: 90, icon: 'Ear' },
  { name: 'Problem Solving', level: 86, icon: 'Puzzle' },
  { name: 'Adaptability', level: 88, icon: 'Repeat' },
  { name: 'Communication', level: 91, icon: 'MessagesSquare' },
]

// Ordered latest-first — the most recent milestone appears at the top.
export const EDUCATION = [
  {
    school: 'H.N.B Garhwal University',
    degree: 'MBA in Human Resource Management',
    period: '2023 — Present',
    score: 'Pursuing',
    status: 'Current',
    location: 'Srinagar Garhwal, Uttarakhand',
    description:
      'Specializing in talent acquisition, employee engagement, organizational behavior, and strategic workforce management.',
    icon: 'Award',
  },
  {
    school: 'H.N.B Garhwal University',
    degree: 'Bachelor of Commerce (B.Com)',
    period: '2020 — 2023',
    score: '67%',
    status: 'Completed',
    location: 'Srinagar Garhwal, Uttarakhand',
    description:
      'Built a strong foundation in commerce, accounting, economics, and business fundamentals.',
    icon: 'GraduationCap',
  },
  {
    school: 'Shri Guru Ram Rai Public School',
    degree: 'Class 12 — CBSE (Commerce)',
    period: '2019 — 2020',
    score: '77%',
    status: 'Completed',
    location: 'Uttarakhand',
    description:
      'Completed senior secondary education in the commerce stream with consistent academic performance.',
    icon: 'BookOpen',
  },
  {
    school: 'Rainbow Public School',
    degree: 'Class 10 — CBSE',
    period: '2017 — 2018',
    score: '73%',
    status: 'Completed',
    location: 'Uttarakhand',
    description:
      'Completed secondary education with a well-rounded academic record across core subjects.',
    icon: 'School',
  },
]

export const HOBBIES = [
  {
    icon: 'Palette',
    title: 'Art & Crafts',
    tag: 'Creativity',
    text: 'Channeling creativity into handmade pieces — a calming, detail-oriented escape that sharpens focus and patience.',
  },
  {
    icon: 'Tent',
    title: 'Trekking & Camping',
    tag: 'Adventure',
    text: 'Trekking the Himalayan trails of Garhwal — including the sacred Madmaheshwar (Madhyamaheshwar) route, one of the revered Panch Kedar temples dedicated to Lord Shiva. Building resilience, teamwork, and a love for the outdoors.',
  },
]

export const LANGUAGES = [
  {
    name: 'English',
    level: 'Professional',
    greeting: 'Hello',
    proficiency: 85,
    skills: { Speaking: 4, Reading: 5, Writing: 4 },
  },
  {
    name: 'Hindi',
    level: 'Native',
    greeting: 'नमस्ते',
    proficiency: 100,
    skills: { Speaking: 5, Reading: 5, Writing: 5 },
  },
]

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Hobbies', href: '#hobbies' },
  { label: 'Contact', href: '#contact' },
]
