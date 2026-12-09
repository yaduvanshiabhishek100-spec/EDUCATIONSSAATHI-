import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { PUBLIC_ARTICLES } from '../data/publicEducationalCatalog.ts';
import { getScreenTheme } from '../data/screenThemes.ts';
import type { PublicPagePath } from '../lib/publicPagesSeo.ts';

interface PublicArticlesPageProps {
  screenThemeId?: string;
  onNavigatePath?: (path: PublicPagePath) => void;
}

export const PublicArticlesPage: React.FC<PublicArticlesPageProps> = ({
  screenThemeId,
  onNavigatePath,
}) => {
  const screenTheme = getScreenTheme(screenThemeId);
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: PublicPagePath) => {
    if (onNavigatePath && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigatePath(path);
    }
  };

  return (
    <div className="space-y-8">
      <section className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${screenTheme.accentGradient} text-white shadow-xl space-y-3`}>
        <p className="text-xs font-bold uppercase tracking-wider text-amber-200">
          EDUCATIONAL ARTICLES &amp; FREE DEMO LESSONS
        </p>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          Study Guides, Demo Lessons &amp; Board Exam Strategy Articles
        </h1>
        <p className="text-sm sm:text-base text-white/95 max-w-3xl leading-relaxed">
          Original guides for students and parents covering NCERT exam preparation, quadratic equations, mirror &amp; lens optics, active formula recall, and Class 11–12 stream planning.
        </p>
      </section>

      <div className="space-y-6">
        {PUBLIC_ARTICLES.map((article) => (
          <article
            key={article.id}
            id={article.slug}
            className="p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
          >
            <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              {article.category} · {article.targetClasses} · {article.readMinutes} min read
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
              {article.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {article.summary}
            </p>

            <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
              {article.sections.map((sec) => (
                <section key={sec.heading} className="space-y-2">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                    {sec.heading}
                  </h3>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                      {sec.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </article>
        ))}
      </div>

      <section className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            Ready to Practice Chapter Previews &amp; Sample MCQs?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Explore Class 1 to 12 syllabus pages or sign in to access your personalized student workspace.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="/classes"
            onClick={(e) => handleLinkClick(e, '/classes')}
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4" />
            <span>Browse Classes 1–12</span>
          </a>
          <a
            href="/samples"
            onClick={(e) => handleLinkClick(e, '/samples')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white inline-flex items-center gap-1.5"
          >
            <span>Try Sample MCQs</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
};
