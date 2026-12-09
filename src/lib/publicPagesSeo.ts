export const OFFICIAL_CONTACT_EMAIL = 'krkumod449@gmail.com';
export const OFFICIAL_SITE_ORIGIN = 'https://educationssaathi.vercel.app';

export type PublicPagePath =
  | '/'
  | '/about'
  | '/contact'
  | '/privacy-policy'
  | '/terms-and-conditions'
  | '/disclaimer'
  | '/about-founder';

export interface PageSeoMeta {
  path: PublicPagePath;
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'profile' | 'article';
}

export const PUBLIC_PAGE_SEO: Record<PublicPagePath, PageSeoMeta> = {
  '/': {
    path: '/',
    title: 'EDUCATIONSSAATHI | EDUPLAY PREMIUM — Classes 1–12 Learning',
    description:
      'EDUCATIONSSAATHI / EDUPLAY PREMIUM offers Class 1–12 NCERT notes, PYQs, MCQs, formulas, and AI doubt solving in Hindi and English.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/`,
    ogType: 'website',
  },
  '/about': {
    path: '/about',
    title: 'About Us — EducationSaathi | Classes 1–12 Learning Platform',
    description:
      'Learn about EducationSaathi (EduPlay Premium), founded by Abhishek Yadav to provide Classes 1–12 NCERT notes, MCQs, quizzes, and PYQs.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/about`,
    ogType: 'website',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Us — EducationSaathi Support & Inquiries',
    description:
      'Contact EducationSaathi at krkumod449@gmail.com or submit an inquiry via our official contact form for student support and platform queries.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/contact`,
    ogType: 'website',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy — EducationSaathi | Student Data & AdSense',
    description:
      'Read the EducationSaathi Privacy Policy covering student account data, cookies, Google AdSense advertising practices, data security, and rights.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/privacy-policy`,
    ogType: 'website',
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    title: 'Terms & Conditions — EducationSaathi Learning Platform',
    description:
      'Review EducationSaathi Terms and Conditions for student accounts, Class 1–12 educational content usage, direct UPI course access, and policies.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/terms-and-conditions`,
    ogType: 'website',
  },
  '/disclaimer': {
    path: '/disclaimer',
    title: 'Disclaimer — EducationSaathi Educational Platform',
    description:
      'Read the EducationSaathi Disclaimer on educational purpose, syllabus accuracy, independent non-government status, and third-party links.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/disclaimer`,
    ogType: 'website',
  },
  '/about-founder': {
    path: '/about-founder',
    title: 'About the Founder — Abhishek Yadav | EDUCATIONSSAATHI',
    description:
      'Learn about Abhishek Yadav, founder of EDUCATIONSSAATHI / EDUPLAY PREMIUM, an educational platform for students from Class 1 to Class 12.',
    canonical: `${OFFICIAL_SITE_ORIGIN}/about-founder`,
    ogType: 'profile',
  },
};

export function normalizePublicPathname(rawPathname: string): string {
  const cleaned = (rawPathname || '/').split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  return cleaned;
}

export function getPublicPageSeo(rawPathname: string): PageSeoMeta {
  const norm = normalizePublicPathname(rawPathname) as PublicPagePath;
  return PUBLIC_PAGE_SEO[norm] || PUBLIC_PAGE_SEO['/'];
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
