import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  GraduationCap,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  PUBLIC_ARTICLES,
  PUBLIC_CLASS_CATALOG,
  PUBLIC_SAMPLE_MCQS,
} from '../data/publicEducationalCatalog.ts';
import { getScreenTheme } from '../data/screenThemes.ts';
import type { PublicPagePath } from '../lib/publicPagesSeo.ts';
import { AdSenseSlot } from '../components/AdSenseSlot.tsx';
import type { AdSenseConfig } from '../types.ts';

interface PublicHomePageProps {
  screenThemeId?: string;
  onNavigatePath?: (path: PublicPagePath) => void;
  adsenseConfig?: AdSenseConfig | null;
}

export const PublicHomePage: React.FC<PublicHomePageProps> = ({
  screenThemeId,
  onNavigatePath,
  adsenseConfig,
}) => {
  const screenTheme = getScreenTheme(screenThemeId);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const featuredChapters = [
    PUBLIC_CLASS_CATALOG[9]?.chapters[0], // Class 10
    PUBLIC_CLASS_CATALOG[11]?.chapters[0], // Class 12
    PUBLIC_CLASS_CATALOG[7]?.chapters[0], // Class 8
    PUBLIC_CLASS_CATALOG[4]?.chapters[0], // Class 5
  ].filter(Boolean);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: PublicPagePath) => {
    if (onNavigatePath && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigatePath(path);
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className={`p-6 sm:p-10 rounded-3xl bg-gradient-to-br ${screenTheme.accentGradient} text-white shadow-xl space-y-6`}>
        <div className="max-w-3xl space-y-4">
          <p className="text-xs sm:text-sm font-bold tracking-wide text-amber-200">
            EDUCATIONSSAATHI / EDUPLAY PREMIUM · CLASSES 1 TO 12
          </p>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-balance">
            Accessible Bilingual Study Notes, Formulas &amp; Practice MCQs for Classes 1–12
          </h1>
          <p className="text-sm sm:text-base text-white/95 leading-relaxed">
            Explore structured chapter previews, worked examples, formulas, and sample MCQs in English and Hindi across CBSE, ICSE, Bihar, Jharkhand (JAC), UP, MP, Rajasthan, and Maharashtra Board syllabi—open for every student to browse without barriers.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="/classes"
              onClick={(e) => handleLinkClick(e, '/classes')}
              className="px-5 py-3 rounded-xl bg-white text-slate-900 text-sm font-extrabold hover:bg-slate-100 transition-colors inline-flex items-center gap-2 shadow-sm"
            >
              <span>Browse Classes 1–12</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/features"
              onClick={(e) => handleLinkClick(e, '/features')}
              className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-extrabold transition-colors"
            >
              All 1,168+ Features Unlocked
            </a>
            <a
              href="/samples"
              onClick={(e) => handleLinkClick(e, '/samples')}
              className="px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold border border-white/25 transition-colors"
            >
              Try Free Sample MCQs
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/20 text-sm">
          <div>
            <p className="text-xl sm:text-2xl font-extrabold tabular-nums">Classes 1 to 12</p>
            <p className="text-xs sm:text-sm text-white/85">Primary, Middle, Board &amp; Senior Streams (Science, Commerce, Arts)</p>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-extrabold tabular-nums">8+ School Boards</p>
            <p className="text-xs sm:text-sm text-white/85">CBSE, ICSE, JAC, Bihar, UP, MP, Rajasthan &amp; Maharashtra Boards</p>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-extrabold tabular-nums">English &amp; हिन्दी</p>
            <p className="text-xs sm:text-sm text-white/85">Clear bilingual study notes, key formulas, and exam tips</p>
          </div>
        </div>
      </section>

      {/* Class 1 to 12 Public Landing Grid */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Select Your Class (Class 1 to Class 12)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Open any class page to view subject lists, syllabus outcomes, chapter previews, formulas, and sample questions without logging in.
            </p>
          </div>
          <a
            href="/classes"
            onClick={(e) => handleLinkClick(e, '/classes')}
            className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
          >
            <span>View Full Directory</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {PUBLIC_CLASS_CATALOG.map((cls) => (
            <a
              key={cls.classNum}
              href={cls.slug}
              onClick={(e) => handleLinkClick(e, cls.slug as PublicPagePath)}
              className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors space-y-2 group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-base sm:text-lg font-extrabold ${cls.accentText}`}>
                  {cls.label}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-transform group-hover:translate-x-0.5" />
              </div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {cls.stage} · {cls.subjects.length} Subjects
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                {cls.subjects.slice(0, 4).join(' · ')}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Open Public Study Library Links */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            Free Bilingual Study Library (No Login Required)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Direct public access to English and हिन्दी medium Notes, A–Z Formulas, MCQs, Practice Quizzes, Board PYQs &amp; Competitive Prep.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              path: '/features' as PublicPagePath,
              title: 'All 1,168+ Features Directory',
              desc: '1,529 unlocked tools, 52+ Edu Labs & 118-Element Periodic Table',
            },
            {
              path: '/notes' as PublicPagePath,
              title: 'Notes & A–Z Formulas',
              desc: 'Chapter notes in English & हिन्दी + printable study sheets',
            },
            {
              path: '/mcqs' as PublicPagePath,
              title: 'Bilingual MCQ Bank',
              desc: 'Solved MCQs with instant answers & detailed explanations',
            },
            {
              path: '/quizzes' as PublicPagePath,
              title: 'Online Practice Quizzes',
              desc: 'Class 1–12 mock quizzes with live scoring & review',
            },
            {
              path: '/pyqs' as PublicPagePath,
              title: 'Solved PYQs & Q&A',
              desc: 'CBSE, UP, Bihar & Jharkhand Board previous papers',
            },
            {
              path: '/competitive' as PublicPagePath,
              title: 'Competitive Prep',
              desc: 'Navodaya, Sainik, NTSE, Polytechnic, JEE, NEET & CUET',
            },
          ].map((hub) => (
            <a
              key={hub.path}
              href={hub.path}
              onClick={(e) => handleLinkClick(e, hub.path)}
              className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-500 transition-colors space-y-2 flex flex-col justify-between group"
            >
              <div className="space-y-1.5">
                <p className="text-sm font-extrabold text-indigo-700 dark:text-indigo-300 group-hover:underline">
                  {hub.title}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {hub.desc}
                </p>
              </div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1 pt-1">
                <span>Open</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <AdSenseSlot placement="homepage" adsenseConfig={adsenseConfig} />

      {/* Public Sample Chapter Previews */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Public Chapter Previews &amp; Revision Notes
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Read selected key concepts, formulas, and board-style sample Q&amp;As directly on the open web.
            </p>
          </div>
          <a
            href="/samples"
            onClick={(e) => handleLinkClick(e, '/samples')}
            className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
          >
            <span>Explore All Free Samples</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {featuredChapters.map((ch) => (
            <article
              key={ch.id}
              className="p-5 sm:p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">Class {ch.classNum}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ch.subject}</span>
                  <span aria-hidden="true">·</span>
                  <span>Chapter {ch.chapterNumber}</span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                  {ch.title}
                </h3>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {ch.titleHi}
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {ch.introSummary}
                </p>

                <div className="space-y-1.5 pt-1">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Key Revision Points (Sample Preview):
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {ch.sampleNotes.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>

                {ch.sampleFormulas.length > 0 && (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Key Formulas:</p>
                    <p className="text-xs font-mono text-indigo-700 dark:text-indigo-300 leading-relaxed">
                      {ch.sampleFormulas.join('  |  ')}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`/class-${ch.classNum}` as PublicPagePath}
                  onClick={(e) => handleLinkClick(e, `/class-${ch.classNum}` as PublicPagePath)}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Open Class {ch.classNum} Previews</span>
                </a>
                <a
                  href="/notes"
                  onClick={(e) => handleLinkClick(e, '/notes')}
                  className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-indigo-600 inline-flex items-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open Notes &amp; Formulas →</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Public Sample MCQs */}
      <section className="p-5 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Practice Free Sample MCQs (Instant Feedback)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Test your concepts below with sample multiple-choice questions across Classes 5 to 12.
            </p>
          </div>
          <a
            href="/samples"
            onClick={(e) => handleLinkClick(e, '/samples')}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            All Sample Questions →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PUBLIC_SAMPLE_MCQS.slice(0, 4).map((q, qIdx) => {
            const picked = selectedAnswers[q.id];
            const isAnswered = picked !== undefined;
            return (
              <div
                key={q.id}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-3"
              >
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {q.classLabel} · {q.subject}
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Q{qIdx + 1}. {q.question}
                </p>
                <div className="space-y-1.5">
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
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`w-full text-left px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${cls}`}
                      >
                        <span>
                          {String.fromCharCode(65 + optIdx)}. {opt}
                        </span>
                        {isAnswered && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                        {isAnswered && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <p className="text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                    <strong>Explanation:</strong> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Public Educational Articles & Free Demo Lessons */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Free Demo Lessons &amp; Exam Preparation Articles
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Original study guides, NCERT preparation strategies, and step-by-step concept breakdowns.
            </p>
          </div>
          <a
            href="/articles"
            onClick={(e) => handleLinkClick(e, '/articles')}
            className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
          >
            <span>Read All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PUBLIC_ARTICLES.slice(0, 3).map((art) => (
            <article
              key={art.id}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {art.category} · {art.targetClasses} · {art.readMinutes} min read
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                  {art.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {art.summary}
                </p>
              </div>
              <a
                href="/articles"
                onClick={(e) => handleLinkClick(e, '/articles')}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline pt-2 inline-flex items-center gap-1"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Read Full Lesson</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* About Platform & Account Portal Callout */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              About EducationSaathi &amp; Founder
            </h2>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            EducationSaathi (EduPlay Premium) was founded by <strong>Abhishek Yadav</strong> (Class 10 CBSE — 93% marks, 3rd Year Polytechnic Diploma student) to help Class 1–12 learners revise NCERT and State Board syllabi clearly and affordably. EducationSaathi is an independent platform with no government or official board affiliation.
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-bold pt-1">
            <a href="/about" onClick={(e) => handleLinkClick(e, '/about')} className="text-indigo-600 dark:text-indigo-400 hover:underline">
              About Us →
            </a>
            <a href="/about-founder" onClick={(e) => handleLinkClick(e, '/about-founder')} className="text-indigo-600 dark:text-indigo-400 hover:underline">
              Founder Profile →
            </a>
            <a href="/contact" onClick={(e) => handleLinkClick(e, '/contact')} className="text-indigo-600 dark:text-indigo-400 hover:underline">
              Contact Us →
            </a>
          </div>
        </div>

        <div className="p-6 rounded-3xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/30 space-y-3">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              All 1,168+ Features, Notes, MCQs &amp; PYQs Unlocked
            </h2>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Browse bilingual Class 1–12 chapter notes, A–Z formulas, interactive MCQs, timed practice quizzes, solved board PYQs, and the 118-element periodic table openly without login.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-3">
            <a
              href="/features"
              onClick={(e) => handleLinkClick(e, '/features')}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r ${screenTheme.accentGradient} inline-flex items-center gap-2 shadow-sm`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Explore All 1,168+ Features</span>
            </a>
            <a
              href="/notes"
              onClick={(e) => handleLinkClick(e, '/notes')}
              className="text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:underline"
            >
              Notes &amp; Formulas →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
