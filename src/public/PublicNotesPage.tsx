import React, { useState } from 'react';
import { ArrowRight, BookOpen, Calculator, Printer, Sparkles } from 'lucide-react';
import { AdSenseSlot } from '../components/AdSenseSlot.tsx';
import { PUBLIC_CLASS_CATALOG } from '../data/publicEducationalCatalog.ts';
import {
  PUBLIC_CHAPTER_NOTES,
  PUBLIC_FORMULAS_LIST,
} from '../data/publicStudyMaterials.ts';
import { getScreenTheme } from '../data/screenThemes.ts';
import type { PublicPagePath } from '../lib/publicPagesSeo.ts';
import type { AdSenseConfig } from '../types.ts';

interface PublicNotesPageProps {
  screenThemeId?: string;
  onNavigatePath?: (path: PublicPagePath) => void;
  adsenseConfig?: AdSenseConfig | null;
}

export const PublicNotesPage: React.FC<PublicNotesPageProps> = ({
  screenThemeId,
  onNavigatePath,
  adsenseConfig,
}) => {
  const screenTheme = getScreenTheme(screenThemeId);
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [selectedFormulaClass, setSelectedFormulaClass] = useState<number | 'all'>('all');
  const [mediumView, setMediumView] = useState<'both' | 'en' | 'hi'>('both');

  const subjects = ['All', ...Array.from(new Set(PUBLIC_CHAPTER_NOTES.map((n) => n.subject)))];

  const filteredNotes =
    selectedSubject === 'All'
      ? PUBLIC_CHAPTER_NOTES
      : PUBLIC_CHAPTER_NOTES.filter((n) => n.subject === selectedSubject);

  const filteredFormulas =
    selectedFormulaClass === 'all'
      ? PUBLIC_FORMULAS_LIST
      : PUBLIC_FORMULAS_LIST.filter((f) => f.classNum === selectedFormulaClass);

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
          CLASS 1 TO 12 BILINGUAL NOTES, FORMULAS &amp; PRINTABLE SHEETS
        </p>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          Public Study Notes, A–Z Formulas &amp; Revision PDFs (English &amp; हिन्दी)
        </h1>
        <p className="text-sm sm:text-base text-white/95 max-w-3xl leading-relaxed">
          Read chapter-wise study notes, important questions, topper tips, and Class 1–12 A–Z Mathematics &amp; Science formulas in both English and Hindi medium without logging in. Save any public study sheet as PDF using your browser print dialog.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl bg-white text-slate-900 text-xs sm:text-sm font-extrabold hover:bg-slate-100 inline-flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save Study Sheet PDF</span>
          </button>
          <a
            href="/classes"
            onClick={(e) => handleLinkClick(e, '/classes')}
            className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold border border-white/25 inline-flex items-center gap-1.5"
          >
            <span>Browse Classes 1–12</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Medium & Subject Controls */}
      <section className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-4 no-print">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300 mr-1">
            Medium / माध्यम:
          </span>
          {(
            [
              { id: 'both', label: 'English + हिन्दी (Bilingual)' },
              { id: 'en', label: 'English Only' },
              { id: 'hi', label: 'केवल हिन्दी' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMediumView(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                mediumView === item.id
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300 mr-1">
            Subject:
          </span>
          {subjects.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSelectedSubject(sub)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                selectedSubject === sub
                  ? 'bg-slate-900 dark:bg-indigo-500 text-white border-slate-900 dark:border-indigo-500'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      </section>

      {/* Bilingual Chapter Notes */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Bilingual Chapter Revision Notes ({filteredNotes.length} Chapters)</span>
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Covering Classes 1–12 across Science, Mathematics, Social Science, English, Computer Science, Commerce &amp; Arts streams.
          </p>
        </div>

        <div className="space-y-6">
          {filteredNotes.map((note) => (
            <article
              key={note.id}
              className="p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  Classes {note.classRange[0]}–{note.classRange[1]} · {note.subject} · Chapter {note.chapterNumber} · {note.board}
                </p>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {note.readMinutes} min study guide
                </span>
              </div>

              <div className="space-y-1">
                {mediumView !== 'hi' && (
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
                    {note.title}
                  </h3>
                )}
                {mediumView !== 'en' && (
                  <p className="text-base sm:text-lg font-extrabold text-indigo-700 dark:text-indigo-300">
                    {note.titleHi}
                  </p>
                )}
              </div>

              <div className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {mediumView !== 'hi' && <p>{note.summary}</p>}
                {mediumView !== 'en' && (
                  <p className="text-slate-600 dark:text-slate-400">{note.summaryHi}</p>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {mediumView !== 'hi' && (
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                    <p className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                      Key Revision Points (English)
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      {note.keyPoints.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {mediumView !== 'en' && note.keyPointsHi && note.keyPointsHi.length > 0 && (
                  <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/25 border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                    <p className="text-xs font-extrabold text-indigo-900 dark:text-indigo-200">
                      मुख्य बिंदु (हिन्दी माध्यम)
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      {note.keyPointsHi.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {note.formulas.length > 0 && (
                <div className="p-3.5 rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20 space-y-1">
                  <p className="text-xs font-extrabold text-amber-900 dark:text-amber-200">
                    Key Formulas &amp; Rules:
                  </p>
                  <p className="text-xs font-mono text-slate-800 dark:text-slate-200 leading-relaxed">
                    {note.formulas.join('  |  ')}
                  </p>
                </div>
              )}

              <div className="p-3.5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-xs sm:text-sm space-y-1 text-slate-800 dark:text-slate-200">
                {mediumView !== 'hi' && (
                  <p>
                    <strong>Topper Exam Tip:</strong> {note.topperTip}
                  </p>
                )}
                {mediumView !== 'en' && (
                  <p className="text-slate-700 dark:text-slate-300">
                    <strong>टॉपर टिप:</strong> {note.topperTipHi}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <AdSenseSlot placement="notes" adsenseConfig={adsenseConfig} />

      {/* Complete Class 1 to 12 A-Z Formulas Vault */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>Class 1–12 A to Z Formulas &amp; Reference Sheet ({filteredFormulas.length})</span>
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Complete open-access A–Z formulas with variables, units, Hindi meanings, and solved examples.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 no-print">
          <button
            type="button"
            onClick={() => setSelectedFormulaClass('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
              selectedFormulaClass === 'all'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            All Classes (1–12)
          </button>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelectedFormulaClass(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                selectedFormulaClass === c
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              Class {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredFormulas.map((f) => (
            <article
              key={f.id}
              className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2"
            >
              <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Class {f.classNum} · {f.subject} · {f.chapter}
              </div>
              {mediumView !== 'hi' && (
                <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                  {f.name}
                </h3>
              )}
              {mediumView !== 'en' && f.nameHi && (
                <p className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
                  {f.nameHi}
                </p>
              )}
              <p className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-slate-100">
                {f.expression}
              </p>
              {mediumView !== 'hi' && (
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {f.meaning}
                </p>
              )}
              {mediumView !== 'en' && f.meaningHi && (
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {f.meaningHi}
                </p>
              )}
              <p className="text-xs text-emerald-700 dark:text-emerald-300">
                <strong>Example:</strong> {f.solvedExample}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Links to Class Pages & All Features */}
      <section className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 space-y-4 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              Class 1–12 Dedicated Pages &amp; 1,168+ Educational Tools
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Open individual Class pages for syllabus previews, or explore all 1,168+ bilingual tools and science labs without logging in.
            </p>
          </div>
          <a
            href="/features"
            onClick={(e) => handleLinkClick(e, '/features')}
            className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Explore All 1,168+ Features →</span>
          </a>
        </div>
        <div className="flex flex-wrap gap-2">
          {PUBLIC_CLASS_CATALOG.map((cls) => (
            <a
              key={cls.classNum}
              href={cls.slug}
              onClick={(e) => handleLinkClick(e, cls.slug as PublicPagePath)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-indigo-500"
            >
              {cls.label}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
