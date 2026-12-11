import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { AdSenseSlot } from '../components/AdSenseSlot.tsx';
import { PUBLIC_SAMPLE_MCQS } from '../data/publicEducationalCatalog.ts';
import {
  PUBLIC_CURATED_MCQS,
  PUBLIC_QUIZ_SETS,
} from '../data/publicStudyMaterials.ts';
import { getScreenTheme } from '../data/screenThemes.ts';
import type { PublicPagePath } from '../lib/publicPagesSeo.ts';
import type { AdSenseConfig } from '../types.ts';

interface PublicMcqsAndQuizzesPageProps {
  mode: 'mcqs' | 'quizzes';
  screenThemeId?: string;
  onNavigatePath?: (path: PublicPagePath) => void;
  adsenseConfig?: AdSenseConfig | null;
}

export const PublicMcqsAndQuizzesPage: React.FC<PublicMcqsAndQuizzesPageProps> = ({
  mode,
  screenThemeId,
  onNavigatePath,
  adsenseConfig,
}) => {
  const screenTheme = getScreenTheme(screenThemeId);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [selectedQuizId, setSelectedQuizId] = useState<string>(PUBLIC_QUIZ_SETS[0]?.id || 'quiz-primary-1-5');
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: PublicPagePath) => {
    if (onNavigatePath && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigatePath(path);
    }
  };

  if (mode === 'quizzes') {
    const activeQuiz = PUBLIC_QUIZ_SETS.find((q) => q.id === selectedQuizId) || PUBLIC_QUIZ_SETS[0];
    const totalQ = activeQuiz.questions.length;
    const answeredQ = activeQuiz.questions.filter((q) => selectedAnswers[q.id] !== undefined).length;
    const score = activeQuiz.questions.filter((q) => selectedAnswers[q.id] === q.correctIndex).length;

    return (
      <div className="space-y-8">
        <section className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${screenTheme.accentGradient} text-white shadow-xl space-y-3`}>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-200">
            CLASSES 1 TO 12 FREE PRACTICE QUIZZES &amp; TESTS
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Online Practice Quizzes &amp; Mock Self-Tests (No Login Needed)
          </h1>
          <p className="text-sm sm:text-base text-white/95 max-w-3xl leading-relaxed">
            Choose a practice quiz from Primary Foundation (Classes 1–5), Middle School (Classes 6–8), Class 9–10 Board Readiness, or Class 11–12 &amp; Competitive Prep. Attempt questions in English and हिन्दी and check instant scores with explanations.
          </p>
        </section>

        {/* Quiz Set Selector */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PUBLIC_QUIZ_SETS.map((qset) => {
            const isSelected = qset.id === activeQuiz.id;
            return (
              <button
                key={qset.id}
                type="button"
                onClick={() => {
                  setSelectedQuizId(qset.id);
                  setQuizSubmitted(false);
                }}
                className={`p-4 rounded-2xl border text-left space-y-1.5 cursor-pointer transition-colors ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 dark:border-indigo-400 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400'
                }`}
              >
                <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {qset.questions.length} Questions · {qset.recommendedMinutes} min
                </p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  {qset.title}
                </p>
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {qset.titleHi}
                </p>
              </button>
            );
          })}
        </section>

        {/* Active Quiz Card */}
        <section className="p-5 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="space-y-1">
              <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                {activeQuiz.levelLabel}
              </p>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                {activeQuiz.title} — {activeQuiz.titleHi}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {activeQuiz.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-800 dark:text-slate-100 tabular-nums">
                Answered: {answeredQ}/{totalQ}
              </div>
              <button
                type="button"
                onClick={() => setQuizSubmitted(true)}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>Submit Quiz</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = { ...selectedAnswers };
                  activeQuiz.questions.forEach((q) => {
                    delete next[q.id];
                  });
                  setSelectedAnswers(next);
                  setQuizSubmitted(false);
                }}
                className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {quizSubmitted && (
            <div className="p-4 sm:p-5 rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Trophy className="w-7 h-7 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div>
                  <p className="text-base font-extrabold text-emerald-950 dark:text-emerald-100">
                    Quiz Score: {score} / {totalQ} ({totalQ > 0 ? Math.round((score / totalQ) * 100) : 0}%)
                  </p>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300">
                    Review every explanation below to strengthen your board and entrance accuracy.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-5">
            {activeQuiz.questions.map((q, idx) => {
              const picked = selectedAnswers[q.id];
              const isAnswered = picked !== undefined || quizSubmitted;
              return (
                <article
                  key={q.id}
                  className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-3"
                >
                  <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    Question {idx + 1} · {q.subject}
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100">
                      {q.question}
                    </p>
                    {q.questionHi && (
                      <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
                        {q.questionHi}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isPicked = picked === optIdx;
                      const isRight = optIdx === q.correctIndex;
                      let cls =
                        'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-indigo-400';
                      if (isAnswered) {
                        if (isRight) {
                          cls =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                        } else if (isPicked) {
                          cls =
                            'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                        }
                      }
                      const optHi = q.optionsHi?.[optIdx];
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`text-left px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${cls}`}
                        >
                          <span>
                            {String.fromCharCode(65 + optIdx)}. {opt}
                            {optHi && optHi !== opt ? ` (${optHi})` : ''}
                          </span>
                          {isAnswered && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                          {isAnswered && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-1 text-slate-700 dark:text-slate-300">
                    <p>
                      <strong>Answer &amp; Explanation:</strong> ({String.fromCharCode(65 + q.correctIndex)}) {q.explanation}
                    </p>
                    {q.explanationHi && (
                      <p className="text-slate-600 dark:text-slate-400">
                        <strong>व्याख्या (हिन्दी):</strong> {q.explanationHi}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <AdSenseSlot placement="quiz" adsenseConfig={adsenseConfig} />

        <div className="flex flex-wrap gap-3">
          <a
            href="/mcqs"
            onClick={(e) => handleLinkClick(e, '/mcqs')}
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-extrabold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
          >
            <span>Open Complete MCQ Bank</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/pyqs"
            onClick={(e) => handleLinkClick(e, '/pyqs')}
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-extrabold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
          >
            <span>Browse Solved PYQs</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  }

  // mode === 'mcqs'
  const allPublicMcqs = [
    ...PUBLIC_CURATED_MCQS.map((q) => ({
      id: q.id,
      classLabel: `Class ${q.classNum}`,
      subject: q.subject,
      topic: q.topic,
      question: q.question,
      questionHi: q.questionHi,
      options: q.options,
      optionsHi: q.optionsHi,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      explanationHi: q.explanationHi,
    })),
    ...PUBLIC_SAMPLE_MCQS.map((q) => ({
      id: `sample-${q.id}`,
      classLabel: q.classLabel,
      subject: q.subject,
      topic: 'NCERT Concept Check',
      question: q.question,
      questionHi: undefined,
      options: q.options,
      optionsHi: undefined,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      explanationHi: undefined,
    })),
  ];

  const subjects = ['All', ...Array.from(new Set(allPublicMcqs.map((m) => m.subject)))];
  const visibleMcqs =
    selectedSubject === 'All'
      ? allPublicMcqs
      : allPublicMcqs.filter((m) => m.subject === selectedSubject);

  const answeredCount = visibleMcqs.filter((q) => selectedAnswers[q.id] !== undefined).length;
  const correctCount = visibleMcqs.filter((q) => selectedAnswers[q.id] === q.correctIndex).length;

  return (
    <div className="space-y-8">
      <section className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${screenTheme.accentGradient} text-white shadow-xl space-y-3`}>
        <p className="text-xs font-bold uppercase tracking-wider text-amber-200">
          CLASS 1–12 BILINGUAL MCQS, ANSWERS &amp; EXPLANATIONS
        </p>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          Multiple Choice Questions (MCQs) with Bilingual Answers &amp; Solutions
        </h1>
        <p className="text-sm sm:text-base text-white/95 max-w-3xl leading-relaxed">
          Explore solved and interactive MCQs in English and हिन्दी across Science, Mathematics, Social Science, Commerce, Arts, Reasoning, and Competitive Exams without logging in.
        </p>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300 mr-1">
            Filter Subject:
          </span>
          {subjects.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSelectedSubject(sub)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                selectedSubject === sub
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs font-extrabold text-slate-700 dark:text-slate-200 tabular-nums">
          <span>
            Score: {correctCount}/{answeredCount || visibleMcqs.length}
          </span>
          <button
            type="button"
            onClick={() => setSelectedAnswers({})}
            className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span>Solved Bilingual MCQs ({visibleMcqs.length} Questions)</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {visibleMcqs.map((q, idx) => {
            const picked = selectedAnswers[q.id];
            const isAnswered = picked !== undefined;
            return (
              <article
                key={q.id}
                className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3"
              >
                <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {q.classLabel} · {q.subject} · {q.topic}
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100">
                    Q{idx + 1}. {q.question}
                  </h3>
                  {q.questionHi && (
                    <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
                      {q.questionHi}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = picked === optIdx;
                    const isRight = optIdx === q.correctIndex;
                    let cls =
                      'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/60 text-slate-800 dark:text-slate-200 hover:border-indigo-400';
                    if (isAnswered) {
                      if (isRight) {
                        cls =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                      } else if (isPicked) {
                        cls =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                      }
                    }
                    const optHi = q.optionsHi?.[optIdx];
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`w-full text-left px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${cls}`}
                      >
                        <span>
                          {String.fromCharCode(65 + optIdx)}. {opt}
                          {optHi && optHi !== opt ? ` (${optHi})` : ''}
                        </span>
                        {isAnswered && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                        {isAnswered && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-xs space-y-1 text-slate-700 dark:text-slate-300">
                  <p>
                    <strong>Correct Answer ({String.fromCharCode(65 + q.correctIndex)}):</strong> {q.options[q.correctIndex]} — {q.explanation}
                  </p>
                  {q.explanationHi && (
                    <p className="text-slate-600 dark:text-slate-400">
                      <strong>व्याख्या:</strong> {q.explanationHi}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <AdSenseSlot placement="mcq" adsenseConfig={adsenseConfig} />

      <div className="flex flex-wrap gap-3">
        <a
          href="/quizzes"
          onClick={(e) => handleLinkClick(e, '/quizzes')}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
        >
          <span>Start Timed Online Quizzes</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href="/notes"
          onClick={(e) => handleLinkClick(e, '/notes')}
          className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-extrabold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
        >
          <span>Read Notes &amp; Formulas</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
