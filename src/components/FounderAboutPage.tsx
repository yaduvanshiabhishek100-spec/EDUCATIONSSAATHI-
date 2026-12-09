import React from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Compass,
  ExternalLink,
  GraduationCap,
  Instagram,
  MessageCircle,
  Moon,
  Sparkles,
  Sun,
  Youtube,
} from 'lucide-react';
import { OFFICIAL_SOCIAL_LINKS } from '../lib/api.ts';
import type { PublicPagePath } from '../lib/publicPagesSeo.ts';
import { getScreenTheme } from '../data/screenThemes.ts';
import { PublicLegalFooterLinks } from './PublicLegalFooterLinks.tsx';

interface FounderAboutPageProps {
  screenThemeId?: string;
  darkMode?: boolean;
  onToggleDark?: () => void;
  onNavigateHome: () => void;
  onNavigatePath?: (path: PublicPagePath) => void;
}

export const FounderAboutPage: React.FC<FounderAboutPageProps> = ({
  screenThemeId,
  darkMode = false,
  onToggleDark,
  onNavigateHome,
  onNavigatePath,
}) => {
  const screenTheme = getScreenTheme(screenThemeId);

  const socialChannels = [
    {
      id: 'whatsapp',
      name: 'WhatsApp Channel',
      handle: 'Official Channel Updates',
      href: OFFICIAL_SOCIAL_LINKS.whatsappChannel,
      icon: MessageCircle,
      gradient: 'from-emerald-500 to-teal-600',
      borderClass: 'border-emerald-200 dark:border-emerald-800/70',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      handle: '@EDUCATIONSSAATHI',
      href: OFFICIAL_SOCIAL_LINKS.youtube,
      icon: Youtube,
      gradient: 'from-rose-600 to-red-600',
      borderClass: 'border-rose-200 dark:border-rose-800/70',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@educationssaathi',
      href: OFFICIAL_SOCIAL_LINKS.instagram,
      icon: Instagram,
      gradient: 'from-fuchsia-600 via-pink-600 to-amber-500',
      borderClass: 'border-pink-200 dark:border-pink-800/70',
    },
  ];

  return (
    <div className={`min-h-screen ${screenTheme.appBg} text-slate-900 dark:text-slate-100 flex flex-col justify-between transition-colors`}>
      {/* Public Header */}
      <header className={`sticky top-0 z-40 border-b ${screenTheme.headerBg} backdrop-blur-md`}>
        <div className="max-w-5xl mx-auto px-3 sm:px-6 min-h-16 py-2 flex flex-wrap items-center justify-between gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="text-left min-w-0 cursor-pointer"
          >
            <span className="block text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-none">
              EDUCATIONSSAATHI
            </span>
            <span className="block text-[10px] sm:text-xs font-extrabold rainbow-text tracking-wide leading-tight mt-0.5">
              DEVELOPED BY: ABHISHEK YADAV
            </span>
          </a>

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
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r ${screenTheme.accentGradient} inline-flex items-center gap-1.5 shadow-sm hover:opacity-95 cursor-pointer`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Public Founder Content */}
      <main className="max-w-4xl w-full mx-auto px-3 sm:px-6 py-8 sm:py-12 space-y-6">
        {/* Hero Card */}
        <section className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${screenTheme.accentGradient} text-white shadow-xl space-y-3`}>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-200">
                EDUCATIONSSAATHI / EDUPLAY PREMIUM
              </p>
              <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight leading-tight break-words">
                ABOUT THE DEVELOPER / FOUNDER
              </h1>
            </div>
          </div>
        </section>

        {/* Founder Identity & Qualification */}
        <section className="p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                FOUNDER NAME
              </p>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                ABHISHEK YADAV
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                PROJECT NAME
              </p>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 break-words">
                EDUCATIONSSAATHI / EDUPLAY PREMIUM
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3">
            <Award className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1 min-w-0">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                EDUCATIONAL QUALIFICATION
              </h2>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
                CLASS 10 (CBSE BOARD) — 465/500 (93%) MARKS. CURRENTLY PURSUING THE 3RD YEAR OF A POLYTECHNIC DIPLOMA.
              </p>
            </div>
          </div>
        </section>

        {/* About the Project */}
        <section className="p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-3">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
              ABOUT THE PROJECT
            </h2>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            EDUCATIONSSAATHI / EDUPLAY PREMIUM IS AN EDUCATIONAL PLATFORM DESIGNED TO MAKE QUALITY EDUCATION ACCESSIBLE AND AFFORDABLE FOR STUDENTS FROM CLASS 1 TO CLASS 12. THE PLATFORM AIMS TO PROVIDE DIGITAL LEARNING RESOURCES, STUDY NOTES, QUIZZES, MULTIPLE-CHOICE QUESTIONS (MCQs), AND INTERACTIVE LEARNING TOOLS. OUR MISSION IS TO HELP STUDENTS LEARN MORE EFFECTIVELY THROUGH AFFORDABLE ONLINE EDUCATION, ACCESSIBLE STUDY MATERIALS, AND TECHNOLOGY-DRIVEN LEARNING EXPERIENCES.
          </p>
        </section>

        {/* Founder's Vision */}
        <section className="p-5 sm:p-7 rounded-3xl border border-emerald-200 dark:border-emerald-800/70 bg-gradient-to-br from-emerald-50 via-teal-50/70 to-sky-50 dark:from-emerald-950/35 dark:via-slate-900 dark:to-sky-950/30 shadow-sm space-y-2.5">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-base sm:text-lg font-extrabold text-emerald-900 dark:text-emerald-200">
              FOUNDER&apos;S VISION
            </h2>
          </div>
          <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 leading-relaxed flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
            <span>
              TO MAKE QUALITY EDUCATION ACCESSIBLE TO EVERY STUDENT, REGARDLESS OF THEIR LOCATION OR FINANCIAL BACKGROUND.
            </span>
          </p>
        </section>

        {/* Official Social Media Links */}
        <section className="p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-4">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
              OFFICIAL SOCIAL MEDIA LINKS
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Connect with official EDUCATIONSSAATHI channels for study resources and platform updates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {socialChannels.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 rounded-2xl border ${item.borderClass} bg-slate-50/70 dark:bg-slate-950/50 hover:shadow-md transition-all flex items-center justify-between gap-3 group`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} text-white flex items-center justify-center shrink-0 shadow-sm`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100 truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {item.handle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 shrink-0" />
                </a>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-4xl w-full mx-auto px-3 sm:px-6 py-6 border-t border-slate-200 dark:border-slate-800 space-y-3 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} EDUCATIONSSAATHI / EDUPLAY PREMIUM · DEVELOPED BY: ABHISHEK YADAV
          </p>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Open Study Portal →
          </a>
        </div>
        <PublicLegalFooterLinks currentPath="/about-founder" onNavigatePath={onNavigatePath} />
      </footer>
    </div>
  );
};
