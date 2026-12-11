import React, { useState } from 'react';
import { BookOpen, CheckCircle2, FileText, RotateCcw, XCircle } from 'lucide-react';
import {
  PUBLIC_CLASS_CATALOG,
  PUBLIC_SAMPLE_MCQS,
} from '../data/publicEducationalCatalog.ts';
import { getScreenTheme } from '../data/screenThemes.ts';
import type { PublicPagePath } from '../lib/publicPagesSeo.ts';

interface PublicSamplesPageProps {
  screenThemeId?: string;
  onNavigatePath?: (path: PublicPagePath) => void;
}

export const PublicSamplesPage: React.FC<PublicSamplesPageProps> = ({
  screenThemeId,
  onNavigatePath,
}) => {
  const screenTheme = getScreenTheme(screenThemeId);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const sampleChapters = PUBLIC_CLASS_CATALOG.flatMap((c) => c.chapters.slice(0, 1));
  const correctCount = PUBLIC_SAMPLE_MCQS.filter((q) => answers[q.id] === q.correctIndex).length;
  const answeredCount = PUBLIC_SAMPLE_MCQS.filter((q) => answers[q.id] !== undefined).length;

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
          PUBLIC SAMPLE NOTES &amp; INTERACTIVE MCQS
        </p>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          Free Sample Notes, Demo Questions &amp; Concept Previews (Class 1–12)
        </h1>
        <p className="text-sm sm:text-base text-white/95 max-w-3xl leading-relaxed">
          Try sample MCQs with instant explanations and read free chapter revision previews from Class 1 to Class 12 without signing in.
        </p>
      </section>

      {/* Interactive Sample MCQs */}
      <section className="p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
              Interactive Sample MCQ Practice
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Attempted: {answeredCount}/{PUBLIC_SAMPLE_MCQS.length} · Score: {correctCount}/{PUBLIC_SAMPLE_MCQS.length}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Answers</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PUBLIC_SAMPLE_MCQS.map((q, idx) => {
            const picked = answers[q.id];
            const answered = picked !== undefined;
            return (
              <div
                key={q.id}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-2.5"
              >
                <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {q.classLabel} · {q.subject}
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Q{idx + 1}. {q.question}
                </p>
                <div className="space-y-1.5">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = picked === optIdx;
                    const isRight = optIdx === q.correctIndex;
                    let cls =
                      'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200';
                    if (answered) {
                      if (isRight) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                      else if (isPicked) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`w-full text-left px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 cursor-pointer ${cls}`}
                      >
                        <span>
                          {String.fromCharCode(65 + optIdx)}. {opt}
                        </span>
                        {answered && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                        {answered && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <p className="text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                    <strong>Explanation:</strong> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Class 1–12 Chapter Previews List */}
      <section className="space-y-5">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
          Sample Chapter Notes Across Classes 1 to 12
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sampleChapters.map((ch) => (
            <article
              key={ch.id}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3"
            >
              <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                Class {ch.classNum} · {ch.subject}
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                {ch.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {ch.introSummary}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {ch.sampleNotes.slice(0, 2).map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-bold border-t border-slate-100 dark:border-slate-800">
                <a
                  href={`/class-${ch.classNum}` as PublicPagePath}
                  onClick={(e) => handleLinkClick(e, `/class-${ch.classNum}` as PublicPagePath)}
                  className="text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Full Class {ch.classNum} Preview</span>
                </a>
                <a
                  href="/notes"
                  onClick={(e) => handleLinkClick(e, '/notes')}
                  className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 inline-flex items-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open All Notes &amp; Formulas →</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
