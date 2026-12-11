import React from 'react';
import { renderToString } from 'react-dom/server';
import { PublicRouteRenderer } from '../public/PublicRouteRenderer.tsx';
import {
  PUBLIC_ARTICLES,
  PUBLIC_CLASS_CATALOG,
} from '../data/publicEducationalCatalog.ts';
import {
  getPublicPageSeo,
  isPrivateNoindexRoute,
  isPublicBrowseRoute,
  normalizePublicPathname,
  OFFICIAL_CONTACT_EMAIL,
  OFFICIAL_SITE_ORIGIN,
  parseClassNumFromPathname,
} from '../lib/publicPagesSeo.ts';
import type { AdSenseConfig } from '../types.ts';

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeJsonLd(value: unknown): string {
  return JSON.stringify(value, null, 2).replace(/</g, '\\u003c');
}

const SAME_AS_LINKS = [
  `${OFFICIAL_SITE_ORIGIN}/`,
  'https://whatsapp.com/channel/0029VbE12UD8kyyIEaWAoV2n',
  'https://www.youtube.com/@EDUCATIONSSAATHI',
  'https://www.instagram.com/educationssaathi?utm_source=qr&hvrq=MW1oYTE2dm5zdHU3Ng==',
];

function buildRouteJsonLd(pathname: string, canonicalUrl: string, title: string, description: string): Record<string, unknown> {
  const norm = normalizePublicPathname(pathname);
  const classNum = parseClassNumFromPathname(norm);

  const organizationNode = {
    '@type': 'EducationalOrganization',
    '@id': `${OFFICIAL_SITE_ORIGIN}/#organization`,
    name: 'EDUCATIONSSAATHI / EDUPLAY PREMIUM',
    alternateName: ['EducationSaathi', 'EduPlay Premium'],
    url: `${OFFICIAL_SITE_ORIGIN}/`,
    email: OFFICIAL_CONTACT_EMAIL,
    founder: {
      '@id': `${OFFICIAL_SITE_ORIGIN}/about-founder#founder`,
    },
    sameAs: SAME_AS_LINKS,
  };

  const founderNode = {
    '@type': 'Person',
    '@id': `${OFFICIAL_SITE_ORIGIN}/about-founder#founder`,
    name: 'ABHISHEK YADAV',
    alternateName: ['Abhishek Yadav'],
    jobTitle: 'Founder & Developer',
    description:
      'Founder of EducationSaathi / EduPlay Premium. Class 10 CBSE 465/500 (93%) marks, pursuing 3rd year of Polytechnic Diploma.',
    url: `${OFFICIAL_SITE_ORIGIN}/about-founder`,
    worksFor: {
      '@id': `${OFFICIAL_SITE_ORIGIN}/#organization`,
    },
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${OFFICIAL_SITE_ORIGIN}/#website`,
    name: 'EDUCATIONSSAATHI / EDUPLAY PREMIUM',
    url: `${OFFICIAL_SITE_ORIGIN}/`,
    publisher: { '@id': `${OFFICIAL_SITE_ORIGIN}/#organization` },
    inLanguage: ['en', 'hi'],
  };

  const breadcrumbItems: Array<{ '@type': 'ListItem'; position: number; name: string; item: string }> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${OFFICIAL_SITE_ORIGIN}/`,
    },
  ];

  if (classNum !== null) {
    breadcrumbItems.push(
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Classes 1-12',
        item: `${OFFICIAL_SITE_ORIGIN}/classes`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `Class ${classNum}`,
        item: canonicalUrl,
      }
    );
  } else if (norm !== '/') {
    const labelMap: Record<string, string> = {
      '/features': 'All 1,168+ Features & Labs',
      '/classes': 'Classes 1-12',
      '/notes': 'Notes & Formulas',
      '/mcqs': 'MCQs & Solutions',
      '/quizzes': 'Online Quizzes',
      '/pyqs': 'Solved Board PYQs',
      '/competitive': 'Competitive Exams',
      '/samples': 'Sample Notes & MCQs',
      '/articles': 'Educational Articles',
      '/about': 'About Us',
      '/contact': 'Contact Us',
      '/privacy-policy': 'Privacy Policy',
      '/terms-and-conditions': 'Terms & Conditions',
      '/disclaimer': 'Disclaimer',
      '/about-founder': 'About Founder',
      '/login': 'Admin Portal',
    };
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: labelMap[norm] || 'Page',
      item: canonicalUrl,
    });
  }

  const graph: Array<Record<string, unknown>> = [
    websiteNode,
    organizationNode,
    founderNode,
    {
      '@type': norm === '/contact' ? 'ContactPage' : norm === '/about' ? 'AboutPage' : 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      isPartOf: { '@id': `${OFFICIAL_SITE_ORIGIN}/#website` },
      about: { '@id': `${OFFICIAL_SITE_ORIGIN}/#organization` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems,
      },
    },
  ];

  if (classNum !== null) {
    const cls = PUBLIC_CLASS_CATALOG.find((c) => c.classNum === classNum);
    if (cls) {
      graph.push({
        '@type': 'Course',
        name: `Class ${cls.classNum} Study Guides & Practice (${cls.stage})`,
        description: cls.description,
        url: canonicalUrl,
        provider: { '@id': `${OFFICIAL_SITE_ORIGIN}/#organization` },
        educationalLevel: `Class ${cls.classNum}`,
        inLanguage: ['en', 'hi'],
        teaches: cls.subjects.join(', '),
      });
    }
  } else if (norm === '/articles') {
    graph.push({
      '@type': 'ItemList',
      name: 'EducationSaathi Study Guides & Educational Articles',
      itemListElement: PUBLIC_ARTICLES.map((art, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Article',
          headline: art.title,
          description: art.summary,
          author: { '@id': `${OFFICIAL_SITE_ORIGIN}/about-founder#founder` },
          publisher: { '@id': `${OFFICIAL_SITE_ORIGIN}/#organization` },
        },
      })),
    });
  } else if (norm === '/' || norm === '/about-founder') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${OFFICIAL_SITE_ORIGIN}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Who founded EducationSaathi / EduPlay Premium?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'EducationSaathi (EduPlay Premium) was founded by Abhishek Yadav (Class 10 CBSE: 465/500, 93%; currently pursuing 3rd year of Polytechnic Diploma).',
          },
        },
        {
          '@type': 'Question',
          name: 'Can students and visitors browse Class 1 to 12 study resources without signing in?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. EducationSaathi provides free public Class 1-12 curriculum guides, chapter notes, formulas, MCQs, quizzes, PYQs, and 1,168+ educational features without login.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the official support email for EducationSaathi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `Official support email is ${OFFICIAL_CONTACT_EMAIL}.`,
          },
        },
      ],
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function renderPrivatePortalShell(pathname: string): string {
  const norm = normalizePublicPathname(pathname);
  const heading =
    norm === '/payments'
      ? 'EducationSaathi Payment Verification'
      : 'EducationSaathi Admin Portal';
  return `<div class="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900 p-6"><main class="max-w-md w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3 text-center"><h1 class="text-xl font-extrabold">${escapeAttr(heading)}</h1><p class="text-sm text-slate-600">Authorized Admin credentials are required to access the management console. Public Classes 1–12 study materials remain open without login.</p><p class="text-xs text-slate-500"><a href="/" class="text-indigo-600 underline">Return to Public EducationSaathi Website</a></p></main></div>`;
}

export interface RenderDocumentOptions {
  templateHtml: string;
  rawPathname: string;
  canonicalBase?: string;
  adsenseConfig?: AdSenseConfig | null;
}

export function renderFullDocumentHtml({
  templateHtml,
  rawPathname,
  canonicalBase = OFFICIAL_SITE_ORIGIN,
  adsenseConfig = null,
}: RenderDocumentOptions): string {
  const norm = normalizePublicPathname(rawPathname);
  const seo = getPublicPageSeo(norm);
  const canonicalUrl = `${canonicalBase.replace(/\/+$/, '')}${norm === '/' ? '/' : norm}`;
  const isPrivate = isPrivateNoindexRoute(norm);
  const isPublic = isPublicBrowseRoute(norm) && !isPrivate;

  const appHtml = isPublic
    ? renderToString(
        React.createElement(PublicRouteRenderer, {
          pathname: norm,
          onToggleDark: () => {},
          adsenseConfig,
        })
      )
    : renderPrivatePortalShell(norm);

  const pubIdRaw = (adsenseConfig?.publisherId || 'ca-pub-7095445108398286').trim().toLowerCase();
  const validPubId = /^ca-pub-\d{10,20}$/.test(pubIdRaw) ? pubIdRaw : 'ca-pub-7095445108398286';
  const shouldInjectLiveAdSenseScript = Boolean(
    isPublic &&
      adsenseConfig &&
      adsenseConfig.enabled &&
      adsenseConfig.autoAdsEnabled &&
      adsenseConfig.approvalStatus === 'ready_approved' &&
      /^ca-pub-\d{10,20}$/.test(pubIdRaw)
  );

  const jsonLd = buildRouteJsonLd(norm, canonicalUrl, seo.title, seo.description);

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeAttr(seo.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta name="description" content="${escapeAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta name="robots" content="${escapeAttr(seo.robots)}" />`
  );
  html = html.replace(
    /<meta\s+name="google-adsense-account"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta name="google-adsense-account" content="${escapeAttr(validPubId)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    () => `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="og:type" content="${escapeAttr(seo.ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="og:title" content="${escapeAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="og:description" content="${escapeAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`
  );
  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    () => `<script type="application/ld+json">\n${escapeJsonLd(jsonLd)}\n    </script>`
  );

  // Cleanly strip any prior AdSense / initial config scripts and inject current state
  html = html.replace(
    /<script[^>]*id="initial-adsense-config"[^>]*>[\s\S]*?<\/script>\s*/gi,
    ''
  );
  html = html.replace(
    /<script[^>]*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^>]*><\/script>\s*/gi,
    ''
  );
  const safeAdConfigJson = adsenseConfig ? JSON.stringify(adsenseConfig).replace(/</g, '\\u003c') : 'null';
  const headInjections: string[] = [
    `    <script id="initial-adsense-config">window.__INITIAL_ADSENSE_CONFIG__=${safeAdConfigJson};</script>`,
  ];
  if (shouldInjectLiveAdSenseScript) {
    headInjections.push(
      `    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${escapeAttr(validPubId)}" crossorigin="anonymous"></script>`
    );
  }
  html = html.replace(/<\/head>/i, () => `${headInjections.join('\n')}\n  </head>`);

  html = html.replace(
    /<div\s+id="root"(?:\s[^>]*)?>(?:<!--ssr-outlet-->|[\s\S]*?)<\/div>/i,
    () => `<div id="root">${appHtml}</div>`
  );

  return html;
}
