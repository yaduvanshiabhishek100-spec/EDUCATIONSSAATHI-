import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Layers,
  Search,
  Sparkles,
  Unlock,
  X,
} from 'lucide-react';
import { AdSenseSlot } from '../components/AdSenseSlot.tsx';
import {
  ALL_FEATURE_CATEGORIES,
  ALL_FEATURES_LIST,
  type AllFeatureCategory,
  type DirectoryFeatureItem,
} from '../data/allFeaturesRegistry.ts';
import { FORMULAS, PERIODIC_ELEMENTS } from '../data/curriculum.ts';
import { TOTAL_FEATURE_COUNT } from '../data/featureCatalog.ts';
import { getScreenTheme } from '../data/screenThemes.ts';
import type { PublicPagePath } from '../lib/publicPagesSeo.ts';
import type { AdSenseConfig, ElementData } from '../types.ts';

interface PublicFeaturesPageProps {
  screenThemeId?: string;
  onNavigatePath?: (path: PublicPagePath) => void;
  adsenseConfig?: AdSenseConfig | null;
}

const ITEMS_PER_PAGE = 60;

export const PublicFeaturesPage: React.FC<PublicFeaturesPageProps> = ({
  screenThemeId,
  onNavigatePath,
  adsenseConfig,
}) => {
  const screenTheme = getScreenTheme(screenThemeId);
  const [activeTab, setActiveTab] = useState<'directory' | 'periodic' | 'formulas'>('directory');
  const [category, setCategory] = useState<AllFeatureCategory>('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedFeature, setSelectedFeature] = useState<DirectoryFeatureItem | null>(null);
  const [selectedElement, setSelectedElement] = useState<ElementData>(PERIODIC_ELEMENTS[5] || PERIODIC_ELEMENTS[0]);
  const [elementSearch, setElementSearch] = useState('');
  const [formulaSubject, setFormulaSubject] = useState<string>('All');

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: PublicPagePath) => {
    if (onNavigatePath && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigatePath(path);
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<AllFeatureCategory, number> = {
      All: ALL_FEATURES_LIST.length,
      'Top 10 (100% Features)': 0,
      '52+ Edu Lab': 0,
      '20 Top Boosters': 0,
      'Top 10 Study Lab': 0,
      'Maths & Formulas': 0,
      'Science & Periodic': 0,
      'Coding, GK & Writing': 0,
      'Library, PYQ & Batches': 0,
      'Themes, Class & Boards': 0,
      'AI 1-Sec Solvers': 0,
    };
    for (const item of ALL_FEATURES_LIST) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredFeatures = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_FEATURES_LIST.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        String(item.num) === q
      );
    });
  }, [category, search]);

  const totalPages = Math.max(1, Math.ceil(filteredFeatures.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visibleSlice = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredFeatures.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredFeatures, safePage]);

  const filteredElements = useMemo(() => {
    const q = elementSearch.trim().toLowerCase();
    if (!q) return PERIODIC_ELEMENTS;
    return PERIODIC_ELEMENTS.filter(
      (el) =>
        el.name.toLowerCase().includes(q) ||
        (el.nameHi || '').toLowerCase().includes(q) ||
        el.symbol.toLowerCase().includes(q) ||
        String(el.number) === q
    );
  }, [elementSearch]);

  const formulaSubjects = ['All', ...Array.from(new Set(FORMULAS.map((f) => f.subject)))];
  const visibleFormulas =
    formulaSubject === 'All'
      ? FORMULAS
      : FORMULAS.filter((f) => f.subject === formulaSubject);

  const getSuggestedPublicDestination = (item: DirectoryFeatureItem): { label: string; path: PublicPagePath } => {
    const act = item.action;
    if (act.type === 'note' || (act.type === 'library' && act.libraryTab === 'notes')) {
      return { label: 'Open Public Notes & Formulas', path: '/notes' };
    }
    if (act.type === 'library' && (act.libraryTab === 'pyq' || act.libraryTab === 'qa')) {
      return { label: 'Open Solved PYQs & Q&A', path: '/pyqs' };
    }
    if (act.type === 'class') {
      return { label: `Open Class ${act.classNum} Page`, path: `/class-${act.classNum}` as PublicPagePath };
    }
    if (item.category === 'Maths & Formulas' || item.title.toLowerCase().includes('formula')) {
      return { label: 'Open A–Z Formulas Library', path: '/notes' };
    }
    if (item.title.toLowerCase().includes('quiz') || item.title.toLowerCase().includes('blitz')) {
      return { label: 'Start Practice Quizzes', path: '/quizzes' };
    }
    if (item.title.toLowerCase().includes('mcq') || item.category === 'AI 1-Sec Solvers') {
      return { label: 'Open Bilingual MCQs Bank', path: '/mcqs' };
    }
    if (
      item.title.toLowerCase().includes('scholarship') ||
      item.title.toLowerCase().includes('career') ||
      item.title.toLowerCase().includes('jee') ||
      item.title.toLowerCase().includes('neet')
    ) {
      return { label: 'Open Competitive Exam Hub', path: '/competitive' };
    }
    return { label: 'Explore Classes 1–12 Hub', path: '/classes' };
  };

  const handleOpenFeature = (item: DirectoryFeatureItem) => {
    if (item.action.type === 'tool' && item.action.tool === 'periodic') {
      if (item.action.deepLink?.elementNum) {
        const targetNum = item.action.deepLink.elementNum;
        const elMatch = PERIODIC_ELEMENTS.find((el) => el.number === targetNum);
        if (elMatch) setSelectedElement(elMatch);
      }
      setActiveTab('periodic');
      return;
    }
    if (item.action.type === 'tool' && item.action.tool === 'formulas') {
      setActiveTab('formulas');
      return;
    }
    setSelectedFeature(item);
  };

  return (
    <div className="space-y-8">
      {/* Public Unlocked Showcase Header */}
      <section className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${screenTheme.accentGradient} text-white shadow-xl space-y-4`}>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-white/15 text-xs font-extrabold">
          <Unlock className="w-3.5 h-3.5 text-amber-200" />
          <span>ALL {TOTAL_FEATURE_COUNT}+ EDUCATIONAL FEATURES PUBLICLY UNLOCKED ({ALL_FEATURES_LIST.length} TOOLS)</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          Complete {TOTAL_FEATURE_COUNT}+ Features Directory, Edu Labs, Formulas &amp; 118-Element Periodic Table
        </h1>
        <p className="text-sm sm:text-base text-white/95 max-w-3xl leading-relaxed">
          Every feature module on EducationSaathi—{ALL_FEATURES_LIST.length} indexed educational tools across Classes 1–12, Top 10 Study Labs, 52+ Edu Labs, 20 Top Boosters, 118-Element Bilingual Periodic Table, A–Z Formulas, Bilingual Grammar, Coding, and Competitive Prep—is publicly open to browse without login.
        </p>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setActiveTab('directory')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'directory'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'bg-white/15 hover:bg-white/25 text-white border border-white/25'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>All {ALL_FEATURES_LIST.length} Features Directory</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('periodic')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'periodic'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'bg-white/15 hover:bg-white/25 text-white border border-white/25'
            }`}
          >
            <Atom className="w-4 h-4" />
            <span>118-Element Periodic Table</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('formulas')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'formulas'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'bg-white/15 hover:bg-white/25 text-white border border-white/25'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>Formula Boxes ({FORMULAS.length})</span>
          </button>
        </div>
      </section>

      {/* Unlocked Direct Workspace Tab */}
      {activeTab === 'periodic' && (
        <section className="p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-emerald-600" />
                <span>Interactive 118-Element Bilingual Periodic Table (आवर्त सारणी)</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Select any chemical element to view English &amp; Hindi names, atomic mass, electron configuration, and real-world uses.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={elementSearch}
                onChange={(e) => setElementSearch(e.target.value)}
                placeholder="Search H, Carbon, 6..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/25 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex flex-col items-center justify-center font-extrabold shrink-0">
                <span className="text-[11px]">{selectedElement.number}</span>
                <span className="text-2xl leading-none">{selectedElement.symbol}</span>
              </div>
              <div>
                <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                  {selectedElement.name}
                </p>
                <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  {selectedElement.nameHi}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {selectedElement.category} {selectedElement.categoryHi ? `(${selectedElement.categoryHi})` : ''} · Mass {selectedElement.mass}
                </p>
              </div>
            </div>
            <div className="text-xs space-y-1 text-slate-700 dark:text-slate-300">
              <p><strong>Electron Config:</strong> {selectedElement.config}</p>
              <p><strong>Period / Group:</strong> Period {selectedElement.period}, Group {selectedElement.group}</p>
              {selectedElement.block && <p><strong>Block:</strong> {selectedElement.block}-block</p>}
            </div>
            <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
              {selectedElement.usesEn && <p><strong>Uses:</strong> {selectedElement.usesEn}</p>}
              {selectedElement.usesHi && <p className="text-slate-600 dark:text-slate-400"><strong>उपयोग:</strong> {selectedElement.usesHi}</p>}
            </div>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-12 gap-2">
            {filteredElements.map((el) => (
              <button
                key={el.number}
                type="button"
                onClick={() => setSelectedElement(el)}
                className={`p-2 rounded-xl border text-left cursor-pointer transition-colors ${
                  selectedElement.number === el.number
                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 hover:border-emerald-400'
                }`}
              >
                <p className="text-[10px] font-bold text-slate-500">{el.number}</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">{el.symbol}</p>
                <p className="text-[10px] text-slate-600 dark:text-slate-400 truncate">{el.name}</p>
              </button>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'formulas' && (
        <section className="p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                Class 1–12 Bilingual Formula Boxes ({visibleFormulas.length})
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Filter all Maths, Physics, Chemistry, Science &amp; Commerce formulas in English and Hindi.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {formulaSubjects.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setFormulaSubject(sub)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    formulaSubject === sub
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleFormulas.map((f) => (
              <div
                key={f.id}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-1.5"
              >
                <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  Class {f.classNum} · {f.subject} · {f.chapter}
                </p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  {f.name} {f.nameHi ? `(${f.nameHi})` : ''}
                </p>
                <p className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                  {f.expression}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {f.meaning}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Main Directory View */}
      <section className="space-y-5">
        <div className="p-4 sm:p-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>Interactive Feature Search &amp; Category Explorer ({filteredFeatures.length} Unlocked)</span>
            </h2>
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search Optics, Ratio, SQL, समास..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {ALL_FEATURE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                  category === cat
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {cat} ({categoryCounts[cat]})
              </button>
            ))}
          </div>
        </div>

        {/* Selected Feature Detail Preview Panel */}
        {selectedFeature && (
          <div className="p-5 sm:p-6 rounded-3xl border-2 border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/35 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Feature #{selectedFeature.num} Unlocked · {selectedFeature.category} · {selectedFeature.badge}</span>
                </p>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                  {selectedFeature.title}
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {selectedFeature.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                aria-label="Close Feature Details"
                className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {(() => {
                const dest = getSuggestedPublicDestination(selectedFeature);
                return (
                  <a
                    href={dest.path}
                    onClick={(e) => handleLinkClick(e, dest.path)}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{dest.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                );
              })()}
              <button
                type="button"
                onClick={() => setActiveTab('formulas')}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                Open Formula Box
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('periodic')}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                Open Periodic Table
              </button>
            </div>
          </div>
        )}

        {/* Interactive Feature Cards (Page Slice) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleSlice.map((item) => {
            const dest = getSuggestedPublicDestination(item);
            return (
              <article
                key={item.id}
                className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="text-indigo-600 dark:text-indigo-400">
                      #{item.num} · {item.category}
                    </span>
                    <span className="px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-[11px]">
                      Unlocked · {item.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => handleOpenFeature(item)}
                    className="text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    Inspect Tool →
                  </button>
                  <a
                    href={dest.path}
                    onClick={(e) => handleLinkClick(e, dest.path)}
                    className="text-slate-600 dark:text-slate-300 hover:text-indigo-600"
                  >
                    Open Hub
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold">
          <span>
            Showing {(safePage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(safePage * ITEMS_PER_PAGE, filteredFeatures.length)} of {filteredFeatures.length} features (Page {safePage}/{totalPages})
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <AdSenseSlot placement="homepage" adsenseConfig={adsenseConfig} />

      {/* Complete Publicly Crawlable 1–1,529 Features Index (Identical for Visitors & AdSense Crawler) */}
      <section aria-label="Complete Public 1168+ Educational Features Index" className="p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            Complete Public Catalog of All {ALL_FEATURES_LIST.length} Unlocked Study Features (1168+ Modules)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Full A–Z index of every public tool, NCERT subject solver, formula card, lab, and practice module on EducationSaathi.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-xs text-slate-700 dark:text-slate-300">
          {ALL_FEATURES_LIST.map((item) => (
            <li key={`idx-${item.id}`} className="py-1 border-b border-slate-100 dark:border-slate-800/80">
              <strong className="text-slate-900 dark:text-slate-100">#{item.num} {item.title}</strong>
              <span className="text-slate-500 dark:text-slate-400"> — {item.category}: {item.subtitle}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};
