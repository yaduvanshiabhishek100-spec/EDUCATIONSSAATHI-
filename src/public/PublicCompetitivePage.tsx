import React from 'react';
import { ArrowRight, Award, Compass, Target } from 'lucide-react';
import { AdSenseSlot } from '../components/AdSenseSlot.tsx';
import {
  CAREER_GUIDES,
  PUBLIC_COMPETITIVE_TRACKS,
  PUBLIC_CURATED_MCQS,
} from '../data/publicStudyMaterials.ts';
import { getScreenTheme } from '../data/screenThemes.ts';
import type { PublicPagePath } from '../lib/publicPagesSeo.ts';
import type { AdSenseConfig } from '../types.ts';

interface PublicCompetitivePageProps {
  screenThemeId?: string;
  onNavigatePath?: (path: PublicPagePath) => void;
  adsenseConfig?: AdSenseConfig | null;
}

export const PublicCompetitivePage: React.FC<PublicCompetitivePageProps> = ({
  screenThemeId,
  onNavigatePath,
  adsenseConfig,
}) => {
  const screenTheme = getScreenTheme(screenThemeId);
  const competitiveMcqs = PUBLIC_CURATED_MCQS.filter((m) => m.id.startsWith('pub-comp-'));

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
          COMPETITIVE EXAM PREPARATION HUB
        </p>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          Competitive Exam Preparation: Navodaya, Sainik School, NTSE, Polytechnic, JEE, NEET &amp; CUET
        </h1>
        <p className="text-sm sm:text-base text-white/95 max-w-3xl leading-relaxed">
          Structured English and हिन्दी preparation roadmaps, key formulas, career guides, and sample MCQs connecting Class 1–12 school syllabi to national and state competitive examinations.
        </p>
      </section>

      {/* Competitive Tracks */}
      <section className="space-y-5">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Target className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span>Major School &amp; Entrance Exam Preparation Tracks</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {PUBLIC_COMPETITIVE_TRACKS.map((track) => (
            <article
              key={track.id}
              className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3.5"
            >
              <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Target Group: {track.eligibility}
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                  {track.examName}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-indigo-700 dark:text-indigo-300">
                  {track.examNameHi}
                </p>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                <strong>Core Syllabus Areas:</strong> {track.keySubjects.join(' · ')}
              </p>

              <div className="space-y-2 pt-1">
                <p className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                  Preparation Strategy (English &amp; हिन्दी):
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {track.strategyPoints.map((pt, idx) => (
                    <li key={`en-${idx}`}>{pt}</li>
                  ))}
                  {track.strategyPointsHi.map((pt, idx) => (
                    <li key={`hi-${idx}`} className="text-slate-600 dark:text-slate-400">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Essential Shortcuts &amp; Formulas:
                </p>
                <p className="text-xs font-mono text-indigo-700 dark:text-indigo-300 leading-relaxed">
                  {track.sampleFormulaOrRule}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AdSenseSlot placement="homepage" adsenseConfig={adsenseConfig} />

      {/* Career & Stream Roadmap after Class 10 & 12 */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Compass className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span>After Class 10 &amp; 12 Career &amp; Competitive Stream Guide</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CAREER_GUIDES.map((g) => (
            <article
              key={g.stream}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2"
            >
              <h3 className="text-base font-extrabold text-indigo-700 dark:text-indigo-300">
                {g.stream}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <strong>Career Paths:</strong> {g.careers}
              </p>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                <strong>Key Competitive Exams:</strong> {g.examFocus}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Solved Competitive Practice Questions */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span>Sample Competitive Exam Questions with Solutions ({competitiveMcqs.length})</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {competitiveMcqs.map((q, idx) => (
            <article
              key={q.id}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5"
            >
              <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                {q.topic} · Class {q.classNum} · {q.subject}
              </p>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100">
                Q{idx + 1}. {q.question}
              </h3>
              {q.questionHi && (
                <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {q.questionHi}
                </p>
              )}
              <p className="text-xs text-slate-700 dark:text-slate-300">
                <strong>Options:</strong> {q.options.map((o, i) => `${String.fromCharCode(65 + i)}) ${o}`).join('  |  ')}
              </p>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-xs space-y-1 text-slate-700 dark:text-slate-300">
                <p>
                  <strong>Answer ({String.fromCharCode(65 + q.correctIndex)}):</strong> {q.options[q.correctIndex]} — {q.explanation}
                </p>
                {q.explanationHi && (
                  <p className="text-slate-600 dark:text-slate-400">
                    <strong>व्याख्या:</strong> {q.explanationHi}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <a
          href="/quizzes"
          onClick={(e) => handleLinkClick(e, '/quizzes')}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
        >
          <span>Practice Interactive Quizzes</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href="/mcqs"
          onClick={(e) => handleLinkClick(e, '/mcqs')}
          className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-extrabold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
        >
          <span>Open Full Public MCQ Bank</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
