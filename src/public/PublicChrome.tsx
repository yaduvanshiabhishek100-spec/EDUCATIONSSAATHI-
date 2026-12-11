import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { getScreenTheme } from '../data/screenThemes.ts';
import { normalizePublicPathname, type PublicPagePath } from '../lib/publicPagesSeo.ts';
import { PublicLegalFooterLinks } from '../components/PublicLegalFooterLinks.tsx';
import { SocialLinksBar } from '../components/SocialLinksBar.tsx';
import { AdSenseSlot } from '../components/AdSenseSlot.tsx';
import type { AdSenseConfig } from '../types.ts';

export interface PublicChromeProps {
  currentPath: string;
  screenThemeId?: string;
  darkMode?: boolean;
  onToggleDark?: () => void;
  onNavigatePath?: (path: PublicPagePath) => void;
  isAuthenticated?: boolean;
  onOpenDashboard?: () => void;
  adsenseConfig?: AdSenseConfig | null;
  children: React.ReactNode;
}

const TOP_NAV_LINKS: Array<{ label: string; path: PublicPagePath }> = [
  { label: 'Home', path: '/' },
  { label: 'Classes 1–12', path: '/classes' },
  { label: 'All Features', path: '/features' },
  { label: 'Notes', path: '/notes' },
  { label: 'MCQs', path: '/mcqs' },
  { label: 'Quizzes', path: '/quizzes' },
  { label: 'PYQs', path: '/pyqs' },
  { label: 'Competitive', path: '/competitive' },
];

export const PublicChrome: React.FC<PublicChromeProps> = ({
  currentPath,
  screenThemeId,
  darkMode = false,
  onToggleDark,
  onNavigatePath,
  isAuthenticated = false,
  onOpenDashboard,
  adsenseConfig,
  children,
}) => {
  const screenTheme = getScreenTheme(screenThemeId);
  const normPath = normalizePublicPathname(currentPath);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: PublicPagePath) => {
    if (onNavigatePath && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigatePath(path);
    }
  };

  return (
    <div className={`min-h-screen ${screenTheme.appBg} text-slate-900 dark:text-slate-100 flex flex-col justify-between transition-colors`}>
      {/* 3-Zone Top Bar */}
      <header className={`sticky top-0 z-40 border-b ${screenTheme.headerBg} backdrop-blur-md no-print`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 min-h-16 py-2 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0"
          >
            EducationSaathi
          </a>

          <nav
            aria-label="Primary Public Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-5 text-xs xl:text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            {TOP_NAV_LINKS.map((item) => {
              const isActive =
                normPath === item.path ||
                (item.path === '/classes' && /^\/class-\d{1,2}$/.test(normPath));
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'border-indigo-600 text-indigo-700 dark:text-indigo-300 dark:border-indigo-400'
                      : 'border-transparent hover:text-indigo-600 dark:hover:text-indigo-300 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {onToggleDark && (
              <button
                type="button"
                onClick={onToggleDark}
                aria-label="Toggle Dark Mode"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>
            )}

            {isAuthenticated && onOpenDashboard ? (
              <button
                type="button"
                onClick={onOpenDashboard}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r ${screenTheme.accentGradient} whitespace-nowrap shrink-0 shadow-sm hover:opacity-95 cursor-pointer`}
              >
                My Dashboard
              </button>
            ) : (
              <a
                href="/features"
                onClick={(e) => handleLinkClick(e, '/features')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r ${screenTheme.accentGradient} whitespace-nowrap shrink-0 shadow-sm hover:opacity-95`}
              >
                All Features
              </a>
            )}
          </div>
        </div>

        {/* Compact Mobile Navigation Row */}
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-slate-200/70 dark:border-slate-800/70 px-3 py-1.5 flex items-center justify-between gap-2 overflow-x-auto text-xs font-semibold text-slate-700 dark:text-slate-200"
        >
          {TOP_NAV_LINKS.map((item) => {
            const isActive =
              normPath === item.path ||
              (item.path === '/classes' && /^\/class-\d{1,2}$/.test(normPath));
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`px-2 py-1 rounded-lg whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-8">
        <AdSenseSlot placement="header" adsenseConfig={adsenseConfig} className="my-0" />
        {children}
        <AdSenseSlot placement="footer" adsenseConfig={adsenseConfig} className="my-0" />
      </main>

      {/* Global Public Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70 no-print">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-8 space-y-5 text-xs text-slate-600 dark:text-slate-400">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                EDUCATIONSSAATHI / EDUPLAY PREMIUM
              </p>
              <p className="leading-relaxed">
                Independent bilingual educational platform for Classes 1 to 12 offering study notes, formulas, sample MCQs, quizzes, and previous-year question patterns.
              </p>
              <p className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                Founded &amp; Developed by Abhishek Yadav
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-bold text-slate-800 dark:text-slate-200">Quick Academic Links</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                <a href="/features" onClick={(e) => handleLinkClick(e, '/features')} className="hover:underline font-bold text-indigo-600 dark:text-indigo-400">
                  All 1,168+ Features
                </a>
                <a href="/classes" onClick={(e) => handleLinkClick(e, '/classes')} className="hover:underline">
                  All Classes (1–12)
                </a>
                <a href="/notes" onClick={(e) => handleLinkClick(e, '/notes')} className="hover:underline">
                  Notes &amp; Formulas
                </a>
                <a href="/mcqs" onClick={(e) => handleLinkClick(e, '/mcqs')} className="hover:underline">
                  Bilingual MCQs
                </a>
                <a href="/quizzes" onClick={(e) => handleLinkClick(e, '/quizzes')} className="hover:underline">
                  Online Quizzes
                </a>
                <a href="/pyqs" onClick={(e) => handleLinkClick(e, '/pyqs')} className="hover:underline">
                  Solved Board PYQs
                </a>
                <a href="/competitive" onClick={(e) => handleLinkClick(e, '/competitive')} className="hover:underline">
                  Competitive Exams
                </a>
                <a href="/class-10" onClick={(e) => handleLinkClick(e, '/class-10')} className="hover:underline">
                  Class 10 Board Prep
                </a>
                <a href="/class-12" onClick={(e) => handleLinkClick(e, '/class-12')} className="hover:underline">
                  Class 12 Senior Prep
                </a>
                <a href="/samples" onClick={(e) => handleLinkClick(e, '/samples')} className="hover:underline">
                  Free Sample MCQs
                </a>
                <a href="/articles" onClick={(e) => handleLinkClick(e, '/articles')} className="hover:underline">
                  Study Articles
                </a>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-bold text-slate-800 dark:text-slate-200">Admin &amp; Official Channels</p>
              <div className="flex flex-wrap items-center gap-3 pb-1">
                <a
                  href="/login"
                  onClick={(e) => handleLinkClick(e, '/login')}
                  className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Admin Portal →
                </a>
              </div>
              <SocialLinksBar variant="compact" />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-3">
            <p className="text-center lg:text-left">
              © 2026 EducationSaathi (EduPlay Premium). Educational purpose platform · Contact: krkumod449@gmail.com
            </p>
            <PublicLegalFooterLinks currentPath={normPath} onNavigatePath={onNavigatePath} />
          </div>
        </div>
      </footer>
    </div>
  );
};
