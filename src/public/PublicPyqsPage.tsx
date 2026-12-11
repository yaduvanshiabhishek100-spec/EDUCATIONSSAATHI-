import React, { useState } from 'react';
import { ArrowRight, FileCheck2, Printer } from 'lucide-react';
import { AdSenseSlot } from '../components/AdSenseSlot.tsx';
import {
  PUBLIC_IMPORTANT_QAS,
  PUBLIC_PYQS_LIST,
} from '../data/publicStudyMaterials.ts';
import { getScreenTheme } from '../data/screenThemes.ts';
import type { PublicPagePath } from '../lib/publicPagesSeo.ts';
import type { AdSenseConfig } from '../types.ts';

interface PublicPyqsPageProps {
  screenThemeId?: string;
  onNavigatePath?: (path: PublicPagePath) => void;
  adsenseConfig?: AdSenseConfig | null;
}

export const PublicPyqsPage: React.FC<PublicPyqsPageProps> = ({
  screenThemeId,
  onNavigatePath,
  adsenseConfig,
}) => {
  const screenTheme = getScreenTheme(screenThemeId);
  const [selectedBoard, setSelectedBoard] = useState<string>('All');
  const [mediumView, setMediumView] = useState<'both' | 'en' | 'hi'>('both');

  const boards = ['All', ...Array.from(new Set(PUBLIC_PYQS_LIST.map((p) => p.board)))];
  const filteredPyqs =
    selectedBoard === 'All'
      ? PUBLIC_PYQS_LIST
      : PUBLIC_PYQS_LIST.filter((p) => p.board === selectedBoard);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: PublicPagePath) => {
    if (onNavigatePath && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigatePath(path);
    }
  };

  return (
    <div className="space-y-8">
      <section className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${screenTheme.accentGradient} text-white shadow-xl space-y-4`}>
        <p className="text-xs font-bold uppercase tracking-wider text-amber-200">
          PREVIOUS YEAR QUESTIONS (PYQS) &amp; IMPORTANT QUESTIONS
        </p>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          Solved Board Previous Year Papers &amp; Important Questions (English &amp; हिन्दी)
        </h1>
        <p className="text-sm sm:text-base text-white/95 max-w-3xl leading-relaxed">
          Review previous year board questions, marking weights, and stepwise model answers across CBSE, UP Board, Bihar Board, and Jharkhand Board without login.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl bg-white text-slate-900 text-xs sm:text-sm font-extrabold hover:bg-slate-100 inline-flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PYQs PDF</span>
          </button>
          <a
            href="/notes"
            onClick={(e) => handleLinkClick(e, '/notes')}
            className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold border border-white/25 inline-flex items-center gap-1.5"
          >
            <span>Open Notes &amp; Formulas</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Filters */}
      <section className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-4 no-print">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300 mr-1">
            Board:
          </span>
          {boards.map((board) => (
            <button
              key={board}
              type="button"
              onClick={() => setSelectedBoard(board)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                selectedBoard === board
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {board}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300 mr-1">
            Medium:
          </span>
          {(
            [
              { id: 'both', label: 'English + हिन्दी' },
              { id: 'en', label: 'English' },
              { id: 'hi', label: 'हिन्दी' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMediumView(m.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                mediumView === m.id
                  ? 'bg-slate-900 dark:bg-indigo-500 text-white border-slate-900 dark:border-indigo-500'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </section>

      {/* Solved PYQ Papers */}
      <section className="space-y-5">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <FileCheck2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span>Solved Previous Year Papers ({filteredPyqs.length} Papers)</span>
        </h2>

        <div className="space-y-6">
          {filteredPyqs.map((paper) => (
            <article
              key={paper.id}
              className="p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {paper.board} · Class {paper.classNum} · {paper.subject} · Year {paper.year}
                </p>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {paper.marks} Marks · {paper.durationMins} mins
                </span>
              </div>

              <div className="space-y-1">
                {mediumView !== 'hi' && (
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
                    {paper.title}
                  </h3>
                )}
                {mediumView !== 'en' && (
                  <p className="text-sm sm:text-base font-extrabold text-indigo-700 dark:text-indigo-300">
                    {paper.titleHi}
                  </p>
                )}
              </div>

              <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                {paper.questions.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2"
                  >
                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      Question {idx + 1} ({item.marks} Marks)
                    </p>
                    {mediumView !== 'hi' && (
                      <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                        Q: {item.q}
                      </p>
                    )}
                    {mediumView !== 'en' && item.qHi && (
                      <p className="text-sm font-bold text-indigo-800 dark:text-indigo-200">
                        प्र: {item.qHi}
                      </p>
                    )}
                    {mediumView !== 'hi' && (
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-1">
                        <strong>Model Solution:</strong> {item.solution}
                      </p>
                    )}
                    {mediumView !== 'en' && item.solutionHi && (
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        <strong>आदर्श हल (हिन्दी):</strong> {item.solutionHi}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <AdSenseSlot placement="pyq" adsenseConfig={adsenseConfig} />

      {/* Important High-Weightage Board Q&As */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            Important Board Questions &amp; Concept Answers (Classes 7–12)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            High-probability board questions across Physics, Chemistry, Biology, Mathematics, Accountancy &amp; Political Science.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PUBLIC_IMPORTANT_QAS.map((qa) => (
            <article
              key={qa.id}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5"
            >
              <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                {qa.classLabel} · {qa.subject} · {qa.marks} Marks
              </div>
              {mediumView !== 'hi' && (
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100">
                  {qa.question}
                </h3>
              )}
              {mediumView !== 'en' && (
                <p className="text-xs sm:text-sm font-bold text-indigo-700 dark:text-indigo-300">
                  {qa.questionHi}
                </p>
              )}
              {mediumView !== 'hi' && (
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>Answer:</strong> {qa.answer}
                </p>
              )}
              {mediumView !== 'en' && (
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  <strong>उत्तर (हिन्दी):</strong> {qa.answerHi}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="p-6 rounded-3xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 flex flex-wrap items-center justify-between gap-4 no-print">
        <div className="space-y-1">
          <p className="text-base font-extrabold text-slate-900 dark:text-slate-100">
            Ready to Test Your Speed on Solved Board Patterns?
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Attempt free bilingual MCQ quizzes and mock tests across Classes 1 to 12 with instant explanations—no login required.
          </p>
        </div>
        <a
          href="/quizzes"
          onClick={(e) => handleLinkClick(e, '/quizzes')}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
        >
          <span>Practice Online Quizzes</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </section>
    </div>
  );
};
