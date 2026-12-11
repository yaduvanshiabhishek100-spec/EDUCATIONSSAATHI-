import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  XCircle,
} from 'lucide-react';
import {
  getPublicClassByNum,
  PUBLIC_CLASS_CATALOG,
} from '../data/publicEducationalCatalog.ts';
import { getScreenTheme } from '../data/screenThemes.ts';
import type { PublicPagePath } from '../lib/publicPagesSeo.ts';

interface PublicClassesDirectoryProps {
  screenThemeId?: string;
  onNavigatePath?: (path: PublicPagePath) => void;
}

export const PublicClassesDirectoryPage: React.FC<PublicClassesDirectoryProps> = ({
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
          CLASSES 1 TO 12 PUBLIC CURRICULUM HUB
        </p>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          Classes 1 to 12 Syllabus, Notes Previews &amp; Sample MCQs
        </h1>
        <p className="text-sm sm:text-base text-white/95 max-w-3xl leading-relaxed">
          Browse every class from Primary (Class 1–5) and Middle School (Class 6–8) to Secondary (Class 9–10) and Senior Secondary Science, Commerce &amp; Arts (Class 11–12).
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PUBLIC_CLASS_CATALOG.map((cls) => (
          <article
            key={cls.classNum}
            className="p-5 sm:p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {cls.stage} · {cls.chapters.length} Chapter Previews Available
              </div>
              <h2 className={`text-xl font-extrabold ${cls.accentText}`}>
                {cls.label}
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {cls.description}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <strong>Subjects:</strong> {cls.subjects.slice(0, 6).join(', ')}
                {cls.subjects.length > 6 ? ` +${cls.subjects.length - 6} more` : ''}
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              <a
                href={cls.slug}
                onClick={(e) => handleLinkClick(e, cls.slug as PublicPagePath)}
                className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1.5"
              >
                <span>Open {cls.label} Page</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

interface PublicSingleClassPageProps {
  classNum: number;
  screenThemeId?: string;
  onNavigatePath?: (path: PublicPagePath) => void;
}

export const PublicSingleClassPage: React.FC<PublicSingleClassPageProps> = ({
  classNum,
  screenThemeId,
  onNavigatePath,
}) => {
  const screenTheme = getScreenTheme(screenThemeId);
  const cls = getPublicClassByNum(classNum) || PUBLIC_CLASS_CATALOG[9];
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: PublicPagePath) => {
    if (onNavigatePath && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigatePath(path);
    }
  };

  return (
    <div className="space-y-8">
      {/* Breadcrumb & Hero */}
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
        <a href="/" onClick={(e) => handleLinkClick(e, '/')} className="hover:text-indigo-600">
          Home
        </a>
        <span aria-hidden="true">/</span>
        <a href="/classes" onClick={(e) => handleLinkClick(e, '/classes')} className="hover:text-indigo-600">
          Classes 1–12
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100 font-bold">{cls.label}</span>
      </nav>

      <section className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${cls.heroGradient || screenTheme.accentGradient} text-white shadow-xl space-y-3`}>
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-100">
              {cls.stage} · CBSE, ICSE &amp; STATE BOARDS
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {cls.headline}
            </h1>
          </div>
        </div>
        <p className="text-sm sm:text-base text-white/95 max-w-3xl leading-relaxed">
          {cls.description}
        </p>
      </section>

      {/* Subjects & Study Outcomes */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
            {cls.label} Subjects &amp; Curriculum Coverage
          </h2>
          {cls.streams ? (
            <div className="space-y-3">
              {cls.streams.map((st) => (
                <div key={st.name} className="space-y-1">
                  <h3 className="text-sm font-extrabold text-indigo-700 dark:text-indigo-300">
                    {st.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {st.subjects.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {cls.subjects.join(' · ')}
            </p>
          )}

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
              Core Learning Outcomes
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {cls.learningOutcomes.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
            {cls.label} Exam &amp; Daily Study Tips
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {cls.studyTips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
            <p className="text-xs font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
              <span>Full {cls.label} Notes, MCQs, Quizzes &amp; Solved PYQs</span>
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Public chapter previews below are open for all visitors. Explore full <a href="/notes" onClick={(e) => handleLinkClick(e, '/notes')} className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">Bilingual Notes &amp; A–Z Formulas</a>, <a href="/mcqs" onClick={(e) => handleLinkClick(e, '/mcqs')} className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">MCQs</a>, <a href="/quizzes" onClick={(e) => handleLinkClick(e, '/quizzes')} className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">Practice Quizzes</a>, and <a href="/pyqs" onClick={(e) => handleLinkClick(e, '/pyqs')} className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">Solved PYQs</a> without login.
            </p>
            <a
              href="/features"
              onClick={(e) => handleLinkClick(e, '/features')}
              className="inline-block text-xs font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Explore All 1,168+ Features &amp; Labs →
            </a>
          </div>
        </div>
      </section>

      {/* Public Chapter Previews for Class N */}
      <section className="space-y-5">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
          {cls.label} Public Chapter Previews &amp; Sample Questions
        </h2>

        <div className="space-y-6">
          {cls.chapters.map((ch) => (
            <article
              key={ch.id}
              className="p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
            >
              <div className="space-y-1">
                <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {cls.label} · {ch.subject} · Chapter {ch.chapterNumber}
                </p>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
                  {ch.title}
                </h3>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {ch.titleHi}
                </p>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {ch.introSummary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <p className="text-xs font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    <span>Sample Revision Notes</span>
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {ch.sampleNotes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <p className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                    Sample Important Question &amp; Answer
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                    Q: {ch.sampleQa.question}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong>Ans:</strong> {ch.sampleQa.answer}
                  </p>
                </div>
              </div>

              {ch.sampleFormulas.length > 0 && (
                <div className="p-3.5 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/50 dark:bg-indigo-950/20">
                  <p className="text-xs font-bold text-indigo-900 dark:text-indigo-200 mb-1">
                    Key Chapter Formulas &amp; Rules:
                  </p>
                  <p className="text-xs font-mono text-indigo-800 dark:text-indigo-300 leading-relaxed">
                    {ch.sampleFormulas.join('  |  ')}
                  </p>
                </div>
              )}

              {ch.sampleMcqs.length > 0 && (
                <div className="space-y-3 pt-1">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Sample Chapter MCQs
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {ch.sampleMcqs.map((q, qIdx) => {
                      const picked = selectedAnswers[q.id];
                      const answered = picked !== undefined;
                      return (
                        <div
                          key={q.id}
                          className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50 space-y-2"
                        >
                          <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                            Q{qIdx + 1}. {q.question}
                          </p>
                          <div className="space-y-1">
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
                                  onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                                  className={`w-full text-left px-2.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer ${cls}`}
                                >
                                  <span>
                                    {String.fromCharCode(65 + optIdx)}. {opt}
                                  </span>
                                  {answered && isRight && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                                  {answered && isPicked && !isRight && <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                          {answered && (
                            <p className="text-xs text-slate-600 dark:text-slate-300">
                              <strong>Ans:</strong> {q.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                  <span>Bilingual Notes, A–Z Formulas &amp; Practice Tests Unlocked</span>
                </span>
                <a
                  href="/notes"
                  onClick={(e) => handleLinkClick(e, '/notes')}
                  className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
                >
                  Open Full Public Study Library →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Prev / Next Class Links */}
      <nav aria-label="Adjacent Classes" className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-sm font-bold">
        {cls.classNum > 1 ? (
          <a
            href={`/class-${cls.classNum - 1}`}
            onClick={(e) => handleLinkClick(e, `/class-${cls.classNum - 1}` as PublicPagePath)}
            className="text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Class {cls.classNum - 1}</span>
          </a>
        ) : (
          <a
            href="/classes"
            onClick={(e) => handleLinkClick(e, '/classes')}
            className="text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Classes 1–12</span>
          </a>
        )}

        {cls.classNum < 12 && (
          <a
            href={`/class-${cls.classNum + 1}`}
            onClick={(e) => handleLinkClick(e, `/class-${cls.classNum + 1}` as PublicPagePath)}
            className="text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1.5"
          >
            <span>Class {cls.classNum + 1}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        )}
      </nav>
    </div>
  );
};
