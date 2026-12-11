export const OFFICIAL_CONTACT_EMAIL = 'krkumod449@gmail.com';
export const OFFICIAL_SITE_ORIGIN = 'https://educationssaathi.vercel.app';

export type ClassLandingPath =
  | '/class-1'
  | '/class-2'
  | '/class-3'
  | '/class-4'
  | '/class-5'
  | '/class-6'
  | '/class-7'
  | '/class-8'
  | '/class-9'
  | '/class-10'
  | '/class-11'
  | '/class-12';

export type PublicPagePath =
  | '/'
  | '/classes'
  | ClassLandingPath
  | '/features'
  | '/notes'
  | '/mcqs'
  | '/quizzes'
  | '/pyqs'
  | '/competitive'
  | '/samples'
  | '/articles'
  | '/about'
  | '/contact'
  | '/privacy-policy'
  | '/terms-and-conditions'
  | '/disclaimer'
  | '/about-founder'
  | '/login';

export type PrivateNoindexPath = '/login' | '/dashboard' | '/student' | '/admin' | '/payments';

export interface PageSeoMeta {
  path: string;
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'profile' | 'article';
  robots: string;
  isPrivateNoindex: boolean;
}

const INDEX_ROBOTS = 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';
const NOINDEX_ROBOTS = 'noindex, nofollow';

const CLASS_STAGE_DESCRIPTIONS: Record<number, { stage: string; focus: string }> = {
  1: { stage: 'Primary Foundation', focus: 'phonics, basic addition, subtraction, shapes, numbers 1-100, and EVS awareness' },
  2: { stage: 'Primary Foundation', focus: '3-digit place value, tables, metric units, Hindi-English grammar, and science basics' },
  3: { stage: 'Primary Explorer', focus: 'multiplication, division, fractions, environmental science, and reading comprehension' },
  4: { stage: 'Primary Explorer', focus: 'perimeter, decimals introduction, multi-digit arithmetic, and NCERT science concepts' },
  5: { stage: 'Primary Bridge', focus: 'fractions, percentage basics, area-volume, grammar, and middle school readiness' },
  6: { stage: 'Middle School', focus: 'integers, ratios, algebra foundation, magnets, electricity basics, and history' },
  7: { stage: 'Middle School', focus: 'rational numbers, linear equations, heat, acids-bases, triangle properties, and civics' },
  8: { stage: 'Middle Scholars', focus: 'algebraic identities, mensuration, force-pressure, crop science, and board readiness' },
  9: { stage: 'Secondary Foundation', focus: 'polynomials, coordinate geometry, laws of motion, atoms, and board foundation notes' },
  10: { stage: 'Board Examination', focus: 'quadratic equations, trigonometry, light optics, electricity, nationalism, and sample MCQs' },
  11: { stage: 'Senior Secondary', focus: 'Science (Physics, Chemistry, Maths, Biology), Commerce (Accountancy, BST, Eco), and Arts' },
  12: { stage: 'Senior Board & Entrance', focus: 'electrostatics, calculus, solutions, accountancy, macroeconomics, and board exam prep' },
};

export const PUBLIC_PAGE_SEO: Record<string, PageSeoMeta> = {
  '/': {
    path: '/',
    title: 'EducationSaathi — Class 1–12 Notes, MCQs, Formulas & Study Guides',
    description:
      'EducationSaathi (EduPlay Premium) provides bilingual Class 1 to 12 study notes, sample MCQs, formulas, demo lessons, and CBSE/State Board exam resources.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/classes': {
    path: '/classes',
    title: 'Classes 1 to 12 Syllabus & Study Hub — EducationSaathi',
    description:
      'Browse Class 1 to Class 12 curriculum guides, NCERT/State Board subjects, sample chapter notes, formulas, and practice MCQs on EducationSaathi.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/classes`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/features': {
    path: '/features',
    title: 'All 1,168+ Educational Features, Formula Labs & Periodic Table — EducationSaathi',
    description:
      'Explore all 1,529 (1,168+) publicly unlocked educational features on EducationSaathi: 52+ Edu Labs, 20 Top Boosters, 118-Element Periodic Table, Class 1–12 Formula Boxes, Notes, MCQs, Quizzes, and PYQs.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/features`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/notes': {
    path: '/notes',
    title: 'Class 1–12 Bilingual Study Notes, A–Z Formulas & PDF Sheets — EducationSaathi',
    description:
      'Access free Class 1 to 12 bilingual English and Hindi chapter notes, A–Z Math and Science formulas, topper tips, and printable study sheets on EducationSaathi.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/notes`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/mcqs': {
    path: '/mcqs',
    title: 'Class 1–12 Bilingual MCQs, Answers & Explanations — EducationSaathi',
    description:
      'Practice bilingual English and Hindi multiple-choice questions with step-by-step answers and explanations for Classes 1 to 12 and competitive exams.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/mcqs`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/quizzes': {
    path: '/quizzes',
    title: 'Free Online Practice Quizzes & Mock Tests (Class 1–12) — EducationSaathi',
    description:
      'Take free Class 1 to 12 bilingual online quizzes and board readiness practice tests with instant score reports and explanations without login.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/quizzes`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/pyqs': {
    path: '/pyqs',
    title: 'Previous Year Question Papers (PYQs) & Important Questions — EducationSaathi',
    description:
      'Browse CBSE, UP Board, Bihar Board, and Jharkhand Board solved Previous Year Questions (PYQs) and important board Q&As in English and Hindi.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/pyqs`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/competitive': {
    path: '/competitive',
    title: 'Competitive Exam Prep: Navodaya, Sainik School, NTSE, Polytechnic & JEE/NEET — EducationSaathi',
    description:
      'Free preparation guides, formulas, and practice MCQs for Navodaya Vidyalaya (JNVST), Sainik School, NTSE, Olympiads, Polytechnic, JEE, NEET, and CUET.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/competitive`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/samples': {
    path: '/samples',
    title: 'Free Sample Notes, Demo Lessons & MCQs (Class 1–12) — EducationSaathi',
    description:
      'Practice free sample MCQs, read bilingual chapter previews, and explore Class 1–12 demo lessons without login on EducationSaathi.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/samples`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/articles': {
    path: '/articles',
    title: 'Study Guides & Educational Articles (Class 1–12) — EducationSaathi',
    description:
      'Read exam preparation articles, NCERT revision guides, stream selection tips, and concept tutorials for Classes 1 to 12 on EducationSaathi.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/articles`,
    ogType: 'article',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/about': {
    path: '/about',
    title: 'About Us — EducationSaathi | Classes 1–12 Learning Platform',
    description:
      'Learn about EducationSaathi (EduPlay Premium), founded by Abhishek Yadav to provide Classes 1–12 NCERT notes, MCQs, quizzes, and PYQs.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/about`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Us — EducationSaathi Support & Inquiries',
    description:
      'Contact EducationSaathi at krkumod449@gmail.com or submit an inquiry via our official contact form for student support and platform queries.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/contact`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy — EducationSaathi | Student Data & AdSense',
    description:
      'Read the EducationSaathi Privacy Policy covering student account data, cookies, Google AdSense advertising practices, data security, and rights.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/privacy-policy`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    title: 'Terms & Conditions — EducationSaathi Learning Platform',
    description:
      'Review EducationSaathi Terms and Conditions for student accounts, Class 1–12 educational content usage, direct UPI course access, and policies.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/terms-and-conditions`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/disclaimer': {
    path: '/disclaimer',
    title: 'Disclaimer — EducationSaathi Educational Platform',
    description:
      'Read the EducationSaathi Disclaimer on educational purpose, syllabus accuracy, independent non-government status, and third-party links.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/disclaimer`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/about-founder': {
    path: '/about-founder',
    title: 'About the Founder — Abhishek Yadav | EducationSaathi',
    description:
      'Learn about Abhishek Yadav, founder of EducationSaathi / EduPlay Premium, an educational platform for students from Class 1 to Class 12.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/about-founder`,
    ogType: 'profile',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  },
  '/login': {
    path: '/login',
    title: 'Admin Portal Login — EducationSaathi',
    description:
      'Authorized Admin Console login portal for EducationSaathi.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/login`,
    ogType: 'website',
    robots: NOINDEX_ROBOTS,
    isPrivateNoindex: true,
  },
  '/dashboard': {
    path: '/dashboard',
    title: 'Student Dashboard — EducationSaathi',
    description: 'Private authenticated student dashboard for EducationSaathi.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/dashboard`,
    ogType: 'website',
    robots: NOINDEX_ROBOTS,
    isPrivateNoindex: true,
  },
  '/student': {
    path: '/student',
    title: 'Student Workspace — EducationSaathi',
    description: 'Private authenticated student workspace for EducationSaathi.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/student`,
    ogType: 'website',
    robots: NOINDEX_ROBOTS,
    isPrivateNoindex: true,
  },
  '/admin': {
    path: '/admin',
    title: 'Admin Console — EducationSaathi',
    description: 'Restricted admin console for EducationSaathi.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/admin`,
    ogType: 'website',
    robots: NOINDEX_ROBOTS,
    isPrivateNoindex: true,
  },
  '/payments': {
    path: '/payments',
    title: 'Payments & Subscriptions — EducationSaathi',
    description: 'Authenticated payment verification portal for EducationSaathi.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/payments`,
    ogType: 'website',
    robots: NOINDEX_ROBOTS,
    isPrivateNoindex: true,
  },
};

for (let cls = 1; cls <= 12; cls++) {
  const info = CLASS_STAGE_DESCRIPTIONS[cls];
  const p = `/class-${cls}`;
  PUBLIC_PAGE_SEO[p] = {
    path: p,
    title: `Class ${cls} Notes, Sample MCQs & Syllabus (${info.stage}) — EducationSaathi`,
    description: `Explore Class ${cls} study notes, chapter previews, formulas, and sample MCQs on EducationSaathi covering ${info.focus}.`,
    canonical: `${OFFICIAL_SITE_ORIGIN}${p}`,
    ogType: 'website',
    robots: INDEX_ROBOTS,
    isPrivateNoindex: false,
  };
}

export function normalizePublicPathname(rawPathname: string): string {
  let cleaned = (rawPathname || '/').split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  if (cleaned === '/all-features') {
    cleaned = '/features';
  }
  const classSlashMatch = cleaned.match(/^\/class\/(\d{1,2})$/i);
  if (classSlashMatch) {
    const n = Number(classSlashMatch[1]);
    if (n >= 1 && n <= 12) {
      cleaned = `/class-${n}`;
    }
  }
  return cleaned;
}

export function parseClassNumFromPathname(rawPathname: string): number | null {
  const norm = normalizePublicPathname(rawPathname);
  const m = norm.match(/^\/class-(\d{1,2})$/i);
  if (!m) return null;
  const n = Number(m[1]);
  return n >= 1 && n <= 12 ? n : null;
}

export function getPublicPageSeo(rawPathname: string): PageSeoMeta {
  const norm = normalizePublicPathname(rawPathname);
  if (PUBLIC_PAGE_SEO[norm]) {
    return PUBLIC_PAGE_SEO[norm];
  }
  if (norm.startsWith('/dashboard') || norm.startsWith('/student') || norm.startsWith('/admin') || norm.startsWith('/payments') || norm.startsWith('/login')) {
    return {
      path: norm,
      title: 'EducationSaathi Portal',
      description: 'Authenticated portal area for EducationSaathi.',
      canonical: `${OFFICIAL_SITE_ORIGIN}${norm}`,
      ogType: 'website',
      robots: NOINDEX_ROBOTS,
      isPrivateNoindex: true,
    };
  }
  return PUBLIC_PAGE_SEO['/'];
}

export function isDedicatedPublicInfoPath(rawPathname: string): boolean {
  const norm = normalizePublicPathname(rawPathname);
  return (
    norm === '/about' ||
    norm === '/contact' ||
    norm === '/privacy-policy' ||
    norm === '/terms-and-conditions' ||
    norm === '/disclaimer'
  );
}

export function isPublicBrowseRoute(rawPathname: string): boolean {
  const norm = normalizePublicPathname(rawPathname);
  if (
    norm === '/' ||
    norm === '/classes' ||
    norm === '/features' ||
    norm === '/notes' ||
    norm === '/mcqs' ||
    norm === '/quizzes' ||
    norm === '/pyqs' ||
    norm === '/competitive' ||
    norm === '/samples' ||
    norm === '/articles' ||
    norm === '/about' ||
    norm === '/contact' ||
    norm === '/privacy-policy' ||
    norm === '/terms-and-conditions' ||
    norm === '/disclaimer' ||
    norm === '/about-founder'
  ) {
    return true;
  }
  return parseClassNumFromPathname(norm) !== null;
}

export function isPrivateNoindexRoute(rawPathname: string): boolean {
  const norm = normalizePublicPathname(rawPathname);
  return (
    norm === '/login' ||
    norm === '/dashboard' ||
    norm === '/student' ||
    norm === '/admin' ||
    norm === '/payments'
  );
}

export function getAllSitemapUrls(): Array<{ loc: string; changefreq: string; priority: string }> {
  const urls: Array<{ loc: string; changefreq: string; priority: string }> = [
    { loc: '/', changefreq: 'daily', priority: '1.0' },
    { loc: '/features', changefreq: 'weekly', priority: '0.95' },
    { loc: '/classes', changefreq: 'weekly', priority: '0.95' },
    { loc: '/notes', changefreq: 'weekly', priority: '0.95' },
    { loc: '/mcqs', changefreq: 'weekly', priority: '0.9' },
    { loc: '/quizzes', changefreq: 'weekly', priority: '0.9' },
    { loc: '/pyqs', changefreq: 'weekly', priority: '0.9' },
    { loc: '/competitive', changefreq: 'weekly', priority: '0.9' },
    { loc: '/samples', changefreq: 'weekly', priority: '0.9' },
    { loc: '/articles', changefreq: 'weekly', priority: '0.9' },
  ];
  for (let c = 1; c <= 12; c++) {
    urls.push({
      loc: `/class-${c}`,
      changefreq: 'weekly',
      priority: c >= 9 ? '0.9' : '0.85',
    });
  }
  urls.push(
    { loc: '/about', changefreq: 'monthly', priority: '0.9' },
    { loc: '/contact', changefreq: 'monthly', priority: '0.8' },
    { loc: '/privacy-policy', changefreq: 'monthly', priority: '0.7' },
    { loc: '/terms-and-conditions', changefreq: 'monthly', priority: '0.7' },
    { loc: '/disclaimer', changefreq: 'monthly', priority: '0.7' },
    { loc: '/about-founder', changefreq: 'monthly', priority: '0.9' },
    { loc: '/llms.txt', changefreq: 'weekly', priority: '0.8' }
  );
  return urls;
}
