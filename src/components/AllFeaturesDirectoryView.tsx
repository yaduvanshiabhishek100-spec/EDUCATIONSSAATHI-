import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Layers,
  Search,
  Sigma,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { FORMULAS, PERIODIC_ELEMENTS } from '../data/curriculum.ts';
import {
  ALL_FEATURE_CATEGORIES,
  ALL_FEATURES_LIST,
  type AllFeatureCategory,
  type DirectoryFeatureItem,
} from '../data/allFeaturesRegistry.ts';
import type {
  BoardName,
  ChapterNote,
  ClassTheme,
  DoubtAutoQuery,
  FeatureDeepLink,
  LanguageMode,
  NavTab,
  PaidBatch,
  PracticeToolId,
  PyqPaper,
  QaItem,
  StudentAccount,
} from '../types.ts';

interface AllFeaturesDirectoryViewProps {
  language?: LanguageMode;
  classTheme: ClassTheme;
  student: StudentAccount;
  customNotes: ChapterNote[];
  customPyqs: PyqPaper[];
  customQas: QaItem[];
  allNotes: ChapterNote[];
  batches: PaidBatch[];
  onBack: () => void;
  onNavigateTab: (tab: NavTab) => void;
  onOpenTool: (tool: PracticeToolId, deepLink?: Omit<FeatureDeepLink, 'nonce'>) => void;
  onOpenNote: (note: ChapterNote) => void;
  onOpenLibrary: (libraryTab: 'notes' | 'pyq' | 'qa' | 'videos' | 'forum' | 'saved') => void;
  onAskDoubt: (query: Omit<DoubtAutoQuery, 'nonce'>) => void;
  onSwitchTheme: (themeId: string) => void;
  onToggleDark: () => void;
  onSelectClass: (classNum: number) => void;
  onSelectBoard: (board: BoardName) => void;
  onChangeLanguage: (lang: LanguageMode) => void;
  onOpenSupport: () => void;
}

const ITEMS_PER_PAGE = 60;

const CAT_GRADIENT: Record<Exclude<AllFeatureCategory, 'All'>, string> = {
  'Top 10 (100% Features)': 'from-emerald-600 via-teal-500 to-sky-500',
  '52+ Edu Lab': 'from-violet-600 to-fuchsia-600',
  '20 Top Boosters': 'from-rose-500 to-orange-500',
  'Top 10 Study Lab': 'from-indigo-600 to-cyan-500',
  'Maths & Formulas': 'from-blue-600 to-indigo-600',
  'Science & Periodic': 'from-emerald-500 to-teal-600',
  'Coding, GK & Writing': 'from-fuchsia-600 to-purple-600',
  'Library, PYQ & Batches': 'from-amber-500 to-orange-600',
  'Themes, Class & Boards': 'from-cyan-500 to-sky-600',
  'AI 1-Sec Solvers': 'from-emerald-600 via-teal-500 to-cyan-600',
};

export const AllFeaturesDirectoryView: React.FC<AllFeaturesDirectoryViewProps> = ({
  language = 'en',
  classTheme,
  student,
  customNotes,
  customPyqs,
  customQas,
  allNotes,
  batches,
  onBack,
  onNavigateTab,
  onOpenTool,
  onOpenNote,
  onOpenLibrary,
  onAskDoubt,
  onSwitchTheme,
  onToggleDark,
  onSelectClass,
  onSelectBoard,
  onChangeLanguage,
  onOpenSupport,
}) => {
  const [category, setCategory] = useState<AllFeatureCategory>('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // Interactive Home - Features - Chemistry - Periodic Table & 3 Formula Boxes state
  const [dirLang, setDirLang] = useState<'en' | 'hi'>(language === 'hi' ? 'hi' : 'en');
  useEffect(() => {
    setDirLang(language === 'hi' ? 'hi' : 'en');
  }, [language]);
  const isHi = dirLang === 'hi';
  const handleToggleDirLang = (lng: 'en' | 'hi') => {
    setDirLang(lng);
    onChangeLanguage(lng);
  };

  // Path inside Features: 'root' | 'chemistry' | 'formula_box'
  const [activePathMode, setActivePathMode] = useState<'root' | 'chemistry' | 'formula_box'>('root');
  const [boxSubject, setBoxSubject] = useState<'Chemistry' | 'Physics' | 'Mathematics' | 'Science' | 'Commerce'>('Chemistry');
  const [boxClass, setBoxClass] = useState<number | 'all'>('all');
  const [boxChapter, setBoxChapter] = useState<string>('All');
  const [boxSearch, setBoxSearch] = useState('');

  const openFormulaBoxInsideFeatures = (
    subject: 'Chemistry' | 'Physics' | 'Mathematics' | 'Science' | 'Commerce',
    cls: number | 'all' = 'all'
  ) => {
    setBoxSubject(subject);
    setBoxClass(cls);
    setBoxChapter('All');
    setBoxSearch('');
    setActivePathMode('formula_box');
  };

  const boxChapters = useMemo(() => {
    return Array.from(
      new Set(
        FORMULAS.filter(
          (f) => f.subject === boxSubject && (boxClass === 'all' || f.classNum === boxClass)
        )
          .map((f) => f.chapter || f.topic)
          .filter(Boolean)
      )
    );
  }, [boxSubject, boxClass]);

  const boxFormulas = useMemo(() => {
    const q = boxSearch.trim().toLowerCase();
    return FORMULAS.filter((f) => {
      if (f.subject !== boxSubject) return false;
      if (boxClass !== 'all' && f.classNum !== boxClass) return false;
      const ch = f.chapter || f.topic;
      if (boxChapter !== 'All' && ch !== boxChapter) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        (f.nameHi || '').toLowerCase().includes(q) ||
        (f.chapter || '').toLowerCase().includes(q) ||
        (f.chapterHi || '').toLowerCase().includes(q) ||
        f.expression.toLowerCase().includes(q)
      );
    });
  }, [boxSubject, boxClass, boxChapter, boxSearch]);

  const combinedFeatures = useMemo(() => {
    const dynamicItems: DirectoryFeatureItem[] = [];
    let nextNum = ALL_FEATURES_LIST.length + 1;

    for (const batch of batches) {
      if (!batch.active) continue;
      dynamicItems.push({
        id: `dyn-batch-${batch.id}`,
        num: nextNum++,
        title: `Paid Batch: ${batch.title} (₹${batch.priceInr})`,
        subtitle: `${batch.board} · Classes ${batch.targetClasses.join(', ')} · ${batch.tagline}`,
        category: 'Library, PYQ & Batches',
        badge: `₹${batch.priceInr} Batch`,
        action: { type: 'nav', tab: 'premium' },
      });
    }

    for (const n of customNotes) {
      dynamicItems.push({
        id: `dyn-note-${n.id}`,
        num: nextNum++,
        title: `Admin Note: ${n.title} (${n.subject})`,
        subtitle: `${n.board} · Class ${n.classRange[0]}–${n.classRange[1]} · ${n.readMinutes} min read`,
        category: 'Library, PYQ & Batches',
        badge: 'Uploaded Note',
        action: { type: 'note', noteId: n.id },
      });
    }

    for (const pyq of customPyqs) {
      dynamicItems.push({
        id: `dyn-pyq-${pyq.id}`,
        num: nextNum++,
        title: `Uploaded PYQ (${pyq.year}): ${pyq.title}`,
        subtitle: `${pyq.board} Class ${pyq.classNum} · ${pyq.subject}`,
        category: 'Library, PYQ & Batches',
        badge: 'Uploaded PYQ',
        action: { type: 'library', libraryTab: 'pyq' },
      });
    }

    for (const qa of customQas) {
      dynamicItems.push({
        id: `dyn-qa-${qa.id}`,
        num: nextNum++,
        title: `Q&A Bank: ${qa.title} (${qa.subject})`,
        subtitle: `${qa.board} Class ${qa.classNum} · ${qa.topic}`,
        category: 'Library, PYQ & Batches',
        badge: 'Uploaded Q&A',
        action: { type: 'library', libraryTab: 'qa' },
      });
    }

    return [...ALL_FEATURES_LIST, ...dynamicItems];
  }, [batches, customNotes, customPyqs, customQas]);

  const categoryCounts = useMemo(() => {
    const counts: Record<AllFeatureCategory, number> = {
      All: combinedFeatures.length,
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
    for (const item of combinedFeatures) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [combinedFeatures]);

  const filteredFeatures = useMemo(() => {
    const q = search.trim().toLowerCase();
    return combinedFeatures.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        String(item.num) === q
      );
    });
  }, [combinedFeatures, category, search]);

  const totalPages = Math.max(1, Math.ceil(filteredFeatures.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visibleSlice = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredFeatures.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredFeatures, safePage]);

  const handleLaunchFeature = (item: DirectoryFeatureItem) => {
    const act = item.action;
    switch (act.type) {
      case 'tool':
        onOpenTool(act.tool, act.deepLink);
        return;
      case 'note': {
        const found = allNotes.find((n) => n.id === act.noteId);
        if (found) {
          onOpenNote(found);
        } else {
          onOpenLibrary('notes');
        }
        return;
      }
      case 'library':
        onOpenLibrary(act.libraryTab);
        return;
      case 'nav':
        onNavigateTab(act.tab);
        return;
      case 'theme':
        onSwitchTheme(act.themeId);
        setStatusNotice(`Activated "${item.title}" across the entire website!`);
        return;
      case 'toggle_dark':
        onToggleDark();
        setStatusNotice('Switched Night / Day reading mode!');
        return;
      case 'class':
        onSelectClass(act.classNum);
        setStatusNotice(`Workspace switched to Class ${act.classNum}!`);
        return;
      case 'board':
        onSelectBoard(act.board);
        setStatusNotice(`Education Board switched to ${act.board}!`);
        return;
      case 'language':
        onChangeLanguage(act.lang);
        setStatusNotice(`App & AI language updated!`);
        return;
      case 'support':
        onOpenSupport();
        return;
      case 'ask_doubt':
        onAskDoubt({
          prompt: act.prompt,
          mode: act.mode || 'doubt',
          detailLevel: act.detailLevel || 'fast',
        });
        return;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Bar with Back Button + Home - Features - Chemistry - Periodic Table System + Lang Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (activePathMode !== 'root') {
                setActivePathMode('root');
              } else {
                onBack();
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{activePathMode !== 'root' ? 'Back to Features' : 'Back'}</span>
          </button>

          {/* Home - Features - Chemistry - Periodic Table Breadcrumb System */}
          <nav
            aria-label="Features Hierarchy Path"
            className="flex flex-wrap items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold"
          >
            <button
              type="button"
              onClick={() => onNavigateTab('home')}
              className="px-2 py-1 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {isHi ? 'होम (Home)' : 'Home'}
            </button>
            <span className="text-slate-400">›</span>
            <button
              type="button"
              onClick={() => setActivePathMode('root')}
              className={`px-2 py-1 rounded-lg cursor-pointer ${
                activePathMode === 'root'
                  ? 'bg-indigo-600 text-white'
                  : 'text-indigo-600 dark:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {isHi ? 'फ़ीचर्स (Features)' : 'Features'}
            </button>
            <span className="text-slate-400">›</span>
            <button
              type="button"
              onClick={() => setActivePathMode('chemistry')}
              className={`px-2 py-1 rounded-lg cursor-pointer ${
                activePathMode === 'chemistry'
                  ? 'bg-emerald-600 text-white'
                  : 'text-emerald-600 dark:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {isHi ? 'रसायन (Chemistry)' : 'Chemistry'}
            </button>
            <span className="text-slate-400">›</span>
            <button
              type="button"
              onClick={() =>
                onOpenTool('periodic', {
                  elementNum: 6,
                  fromPath: 'features-chemistry',
                })
              }
              className="px-2 py-1 rounded-lg text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/40 cursor-pointer"
            >
              {isHi ? `आवर्त सारणी (${PERIODIC_ELEMENTS.length} तत्व)` : `Periodic Table (${PERIODIC_ELEMENTS.length})`}
            </button>
          </nav>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            {(['en', 'hi'] as const).map((lng) => (
              <button
                key={lng}
                type="button"
                onClick={() => handleToggleDirLang(lng)}
                className={`px-2.5 py-1 rounded-lg text-xs font-extrabold cursor-pointer ${
                  dirLang === lng ? `${classTheme.accentBg} text-white` : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {lng === 'en' ? 'English' : 'हिन्दी'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab('ai')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-xs font-bold text-white shadow-sm cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Open 1-Sec Free Doubt Saathi AI</span>
          </button>
        </div>
      </div>

      {/* Gradient Showcase Header */}
      <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-orange-500 text-white shadow-md space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-white/15 text-xs font-bold">
              <Layers className="w-3.5 h-3.5" />
              <span>COMPLETE FEATURE DIRECTORY · {student.board} · {classTheme.label}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              All {combinedFeatures.length}+ Features — Tap Any Feature to Use Now
            </h1>
            <p className="text-xs sm:text-sm text-white/90 max-w-3xl">
              Har ek feature yahan naam ke saath likha hua hai — Interactive STEM Labs, Top 20 Boosters, Top 10 Study Lab, 1–30 Tables, Periodic Elements, Paid Batches (incl. JAC Under ₹99), 10 Screen Themes, aur 1-Second Free Doubt Saathi AI Solvers. Kisi bhi card par click karte hi feature turant kaam karega!
            </p>
          </div>
          <div className="px-5 py-3.5 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 text-center shrink-0">
            <p className="text-3xl font-extrabold tabular-nums">{combinedFeatures.length}+</p>
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/90">
              Working Features
            </p>
          </div>
        </div>

        {/* Search Box */}
        <div className="relative max-w-2xl">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder={`Search all ${combinedFeatures.length}+ features (e.g., Projectile, Bohr, JAC, Quadratic, Constitution, Sandhi, Theme, Batch)...`}
            className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-300 shadow-sm"
          />
          {search && (
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setPage(1);
              }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>

      {/* CHEMISTRY HUB DRILL-DOWN (Home › Features › Chemistry › Periodic Table / Chemistry Formula) */}
      {activePathMode === 'chemistry' && (
        <section className="p-6 rounded-3xl border-2 border-emerald-300 dark:border-emerald-700 bg-gradient-to-br from-emerald-50/90 via-teal-50/70 to-white dark:from-emerald-950/35 dark:via-teal-950/25 dark:to-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                {isHi ? 'होम › फ़ीचर्स › रसायन विज्ञान (Chemistry Hub)' : 'Home › Features › Chemistry Hub'}
              </p>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                {isHi
                  ? 'रसायन विज्ञान: आवर्त सारणी (118 तत्व) एवं कक्षा 6–12 सूत्र'
                  : 'Chemistry: Complete 118-Element Periodic Table & Class 6–12 Formulas'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActivePathMode('root')}
              className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold cursor-pointer"
            >
              {isHi ? '← सभी फ़ीचर्स पर लौटें' : '← Back to All Features'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() =>
                onOpenTool('periodic', {
                  elementNum: 1,
                  fromPath: 'features-chemistry',
                })
              }
              className="text-left p-6 rounded-2xl bg-gradient-to-br from-teal-500 via-cyan-600 to-indigo-600 text-white shadow-md hover:scale-[1.01] transition-transform space-y-3 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-xl bg-white/20">
                  <Atom className="w-6 h-6" />
                </span>
                <span className="px-3 py-1 rounded-lg bg-yellow-300 text-slate-950 text-xs font-extrabold">
                  {isHi ? 'सभी 118 तत्व' : 'All 118 Elements'}
                </span>
              </div>
              <h3 className="text-lg font-extrabold">
                {isHi
                  ? 'आधुनिक आवर्त सारणी (Periodic Table — हिन्दी एवं अंग्रेज़ी)'
                  : 'Modern Periodic Table — All 118 Elements (Hindi & English)'}
              </h3>
              <p className="text-xs text-cyan-50 leading-relaxed">
                {isHi
                  ? 'हाइड्रोजन (1) से ऑगनेसन (118) तक सभी तत्व, इलेक्ट्रॉनिक विन्यास, परमाणु द्रव्यमान और उपयोग।'
                  : 'Hydrogen (Z=1) to Oganesson (Z=118) with atomic mass, electron config & daily uses in Hindi and English.'}
              </p>
              <p className="text-xs font-extrabold text-yellow-300 flex items-center gap-1">
                <span>{isHi ? 'आवर्त सारणी खोलें (Home › Features › Chemistry › Periodic Table)' : 'Open Periodic Table Now'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </p>
            </button>

            <button
              type="button"
              onClick={() => openFormulaBoxInsideFeatures('Chemistry', 'all')}
              className="text-left p-6 rounded-2xl bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700 text-white shadow-md hover:scale-[1.01] transition-transform space-y-3 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-xl bg-white/20">
                  <FlaskConical className="w-6 h-6" />
                </span>
                <span className="px-3 py-1 rounded-lg bg-white/20 text-white text-xs font-extrabold">
                  {isHi ? 'कक्षा 6 से 12' : 'Class 6 to 12'}
                </span>
              </div>
              <h3 className="text-lg font-extrabold">
                {isHi ? 'Chemistry Formula Box (कक्षा 6 से 12 संपूर्ण सूत्र)' : 'Chemistry Formula Box (Class 6 to 12 Complete)'}
              </h3>
              <p className="text-xs text-emerald-50 leading-relaxed">
                {isHi
                  ? 'कक्षा-वार एवं अध्याय-वार सभी रसायन विज्ञान सूत्र — मोल, pH, आदर्श गैस, नेर्न्स्ट समीकरण व नामित अभिक्रियाएँ।'
                  : 'Class-wise & Chapter-wise Chemistry formulas — Mole Concept, pH, Ideal Gas, Nernst Eq & Organic Reactions.'}
              </p>
              <p className="text-xs font-extrabold text-yellow-300 flex items-center gap-1">
                <span>{isHi ? 'Chemistry Formula खोलें' : 'Open Chemistry Formula Box'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </p>
            </button>
          </div>
        </section>
      )}

      {/* 3 DEDICATED FORMULA BOXES + PERIODIC QUICK ACCESS INSIDE FEATURES SECTION */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              {isHi
                ? 'कक्षा 6 से 12 सूत्र बॉक्स — Chemistry, Physics & Maths Formula + Periodic Table'
                : 'Class 6 to 12 Formula Boxes (Chemistry, Physics, Maths) & Chemistry Periodic Table'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isHi
                ? 'किसी भी विषय या कक्षा (6–12) पर क्लिक करें — अध्याय-वार सूत्र हिन्दी एवं अंग्रेज़ी दोनों भाषाओं में खुलेंगे'
                : 'Click any subject box or class pill (Class 6–12) to open Chapter-wise Hindi & English formulas right here'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Box 1: Chemistry Formula (Class 6 to 12) */}
          <div className="p-5 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-gradient-to-br from-emerald-50 to-teal-50/70 dark:from-emerald-950/35 dark:to-teal-950/25 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="p-2 rounded-xl bg-emerald-600 text-white">
                  <FlaskConical className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300">
                  {FORMULAS.filter((f) => f.subject === 'Chemistry').length} {isHi ? 'सूत्र' : 'Formulas'}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                {isHi ? 'Chemistry Formula (रसायन सूत्र)' : 'Chemistry Formula'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isHi
                  ? 'कक्षा 6 से 12 अध्याय-वार रसायन सूत्र (हिन्दी / English)'
                  : 'Class 6 to 12 Class-wise & Chapter-wise Chemistry Formulas'}
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                {[6, 7, 8, 9, 10, 11, 12].map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => openFormulaBoxInsideFeatures('Chemistry', cls)}
                    className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white cursor-pointer"
                  >
                    {cls}th
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => openFormulaBoxInsideFeatures('Chemistry', 'all')}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>{isHi ? 'Chemistry Formula खोलें' : 'Open Chemistry Formula'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Box 2: Physics Formula (Class 6 to 12) */}
          <div className="p-5 rounded-2xl border border-sky-200 dark:border-sky-800/70 bg-gradient-to-br from-sky-50 to-blue-50/70 dark:from-sky-950/35 dark:to-blue-950/25 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="p-2 rounded-xl bg-sky-600 text-white">
                  <Sigma className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-extrabold text-sky-700 dark:text-sky-300">
                  {FORMULAS.filter((f) => f.subject === 'Physics').length} {isHi ? 'सूत्र' : 'Formulas'}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                {isHi ? 'Physics Formula (भौतिकी सूत्र)' : 'Physics Formula'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isHi
                  ? 'कक्षा 6 से 12 अध्याय-वार भौतिकी सूत्र (हिन्दी / English)'
                  : 'Class 6 to 12 Class-wise & Chapter-wise Physics Formulas'}
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                {[6, 7, 8, 9, 10, 11, 12].map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => openFormulaBoxInsideFeatures('Physics', cls)}
                    className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-800 text-[11px] font-bold text-sky-700 dark:text-sky-300 hover:bg-sky-600 hover:text-white cursor-pointer"
                  >
                    {cls}th
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => openFormulaBoxInsideFeatures('Physics', 'all')}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>{isHi ? 'Physics Formula खोलें' : 'Open Physics Formula'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Box 3: Maths Formula (Class 6 to 12) */}
          <div className="p-5 rounded-2xl border border-indigo-200 dark:border-indigo-800/70 bg-gradient-to-br from-indigo-50 to-purple-50/70 dark:from-indigo-950/35 dark:to-purple-950/25 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="p-2 rounded-xl bg-indigo-600 text-white">
                  <Calculator className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-extrabold text-indigo-700 dark:text-indigo-300">
                  {FORMULAS.filter((f) => f.subject === 'Mathematics').length} {isHi ? 'सूत्र' : 'Formulas'}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                {isHi ? 'Maths Formula (गणित सूत्र)' : 'Maths Formula'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isHi
                  ? 'कक्षा 6 से 12 अध्याय-वार गणित सूत्र (हिन्दी / English)'
                  : 'Class 6 to 12 Class-wise & Chapter-wise Maths Formulas'}
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                {[6, 7, 8, 9, 10, 11, 12].map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => openFormulaBoxInsideFeatures('Mathematics', cls)}
                    className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-600 hover:text-white cursor-pointer"
                  >
                    {cls}th
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => openFormulaBoxInsideFeatures('Mathematics', 'all')}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>{isHi ? 'Maths Formula खोलें' : 'Open Maths Formula'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Box 4: Chemistry → All 118 Periodic Table */}
          <div className="p-5 rounded-2xl border border-teal-200 dark:border-teal-800/70 bg-gradient-to-br from-teal-50 to-cyan-50/70 dark:from-teal-950/35 dark:to-cyan-950/25 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="p-2 rounded-xl bg-teal-600 text-white">
                  <Atom className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-extrabold text-teal-700 dark:text-teal-300">
                  {PERIODIC_ELEMENTS.length} {isHi ? 'तत्व' : 'Elements'}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                {isHi ? 'Chemistry › Periodic Table (118)' : 'Chemistry › Periodic Table (118)'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isHi
                  ? 'होम › फ़ीचर्स › रसायन › आवर्त सारणी (सभी 118 तत्व हिन्दी और अंग्रेज़ी में)'
                  : 'Home › Features › Chemistry › Periodic Table (All 118 elements in Hindi & English)'}
              </p>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setActivePathMode('chemistry')}
                className="w-full py-2 rounded-xl border border-teal-300 dark:border-teal-700 bg-white dark:bg-slate-900 text-xs font-bold text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 cursor-pointer"
              >
                {isHi ? 'Chemistry हब देखें' : 'Open Chemistry Hub'}
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenTool('periodic', {
                    elementNum: 1,
                    fromPath: 'features-chemistry',
                  })
                }
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>{isHi ? 'सभी 118 तत्व खोलें' : 'Open 118-Element Periodic Table'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 12+ NEW PREMIUM TOPPERS SUITE QUICK LAUNCHER */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-amber-400/40 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
          <div className="space-y-1">
            <p className="text-xs font-extrabold text-amber-300">
              {isHi ? 'नया · 12+ प्रीमियम टॉपर्स स्पेशल सूट' : 'NEW · 12+ PREMIUM TOPPERS SPECIAL SUITE'}
            </p>
            <h3 className="text-base sm:text-lg font-extrabold">
              {isHi
                ? 'बोर्ड रैंक प्रेडिक्टर, लाइव OMR शीट, प्रैक्टिकल वाइवा, 3D क्षेत्रमिति, छात्रवृत्ति और सर्टिफिकेट'
                : 'Board Rank Predictor, Live OMR Sheet, Practical Viva Lab, 3D SVG, Scholarships & Merit Certificate'}
            </h3>
            <p className="text-xs text-slate-300">
              {isHi
                ? '12 इंटरैक्टिव प्रीमियम फ़ीचर्स — हिन्दी और अंग्रेज़ी दोनों माध्यम में सीधे उपयोग करें।'
                : '12 interactive premium board tools ready to launch in English & Hindi.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {[
              { id: 'rank_predictor', label: isHi ? 'रैंक प्रेडिक्टर' : 'Rank Predictor' },
              { id: 'omr_sim', label: isHi ? 'OMR शीट' : 'OMR Simulator' },
              { id: 'viva_lab', label: isHi ? 'वाइवा लैब' : 'Viva Lab' },
              { id: 'merit_card', label: isHi ? 'सर्टिफिकेट' : 'Merit Certificate' },
            ].map((qbtn) => (
              <button
                key={qbtn.id}
                type="button"
                onClick={() => onOpenTool('premium_12_suite', { subTool: qbtn.id })}
                className="px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                {qbtn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Inline Interactive Class 6-12 Chapter-wise & Hindi/English Formula Drawer inside Features */}
        {activePathMode === 'formula_box' && (
          <div className="p-6 rounded-3xl border-2 border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-900 space-y-4 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {isHi
                    ? `होम › फ़ीचर्स › ${boxSubject} सूत्र (कक्षा 1 से 12)`
                    : `Home › Features › ${boxSubject} Formula Box (Class 1 to 12)`}
                </p>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                  {boxSubject === 'Chemistry'
                    ? isHi ? 'रसायन विज्ञान सूत्र (कक्षा 6 से 12 — A–Z)' : 'Chemistry Formula Box (Class 6–12, A–Z Chapters)'
                    : boxSubject === 'Physics'
                    ? isHi ? 'भौतिक विज्ञान सूत्र (कक्षा 6 से 12 — A–Z)' : 'Physics Formula Box (Class 6–12, A–Z Chapters)'
                    : boxSubject === 'Science'
                    ? isHi ? 'विज्ञान / EVS सूत्र (कक्षा 1 से 5 — A–Z)' : 'Science / EVS Formula Box (Class 1–5, A–Z)'
                    : boxSubject === 'Commerce'
                    ? isHi ? 'वाणिज्य एवं अर्थशास्त्र सूत्र (कक्षा 11–12)' : 'Commerce & Economics Formulas (Class 11–12)'
                    : isHi ? 'गणित सूत्र (कक्षा 1 से 12 — A–Z अध्याय-वार)' : 'Maths Formula Box (Class 1–12, A–Z Chapters)'}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenTool('formulas', {
                      formulaSubject: boxSubject,
                      formulaClass: boxClass,
                    })
                  }
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
                >
                  {isHi ? 'फुल स्क्रीन फॉर्मूला बुक में खोलें →' : 'Open Full Formula Book →'}
                </button>
                <button
                  type="button"
                  onClick={() => setActivePathMode('root')}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Close formula box"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Subject switch + Class 1-12 pills + Chapter filter + Search */}
            <div className="flex flex-wrap gap-1.5">
              {(['Mathematics', 'Physics', 'Chemistry', 'Science', 'Commerce'] as const).map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => {
                    setBoxSubject(sub);
                    setBoxChapter('All');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    boxSubject === sub
                      ? `${classTheme.accentBg} text-white`
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {sub === 'Mathematics' ? 'Maths Formula' : `${sub} Formula`}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setBoxClass('all');
                  setBoxChapter('All');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  boxClass === 'all'
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {isHi ? 'सभी कक्षा (1–12)' : 'All Classes (1–12)'}
              </button>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => {
                    setBoxClass(cls);
                    setBoxChapter('All');
                  }}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    boxClass === cls
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {isHi ? `कक्षा ${cls}` : `Class ${cls}`}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <select
                value={boxChapter}
                onChange={(e) => setBoxChapter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
              >
                <option value="All">{isHi ? 'सभी अध्याय (All Chapters)' : 'All Chapters'}</option>
                {boxChapters.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={boxSearch}
                  onChange={(e) => setBoxSearch(e.target.value)}
                  placeholder={isHi ? 'अध्याय या सूत्र खोजें...' : 'Search chapter or formula...'}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[520px] overflow-y-auto pr-1">
              {boxFormulas.map((f) => (
                <div
                  key={f.id}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">
                      {isHi ? `कक्षा ${f.classNum}` : `Class ${f.classNum}`}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                      {isHi ? f.chapterHi || f.chapter : f.chapter || f.topic}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {isHi && f.nameHi ? f.nameHi : f.name}
                  </h4>
                  <div className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-xs font-bold text-slate-900 dark:text-slate-100 break-words">
                    {f.expression}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    {isHi && f.variablesHi ? f.variablesHi : f.variables}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {statusNotice && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-xs font-bold text-emerald-800 dark:text-emerald-200">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusNotice}</span>
          </span>
          <button
            type="button"
            onClick={() => setStatusNotice(null)}
            className="p-1 hover:opacity-75 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Category Filter Strip */}
      <div className="flex flex-wrap gap-2">
        {ALL_FEATURE_CATEGORIES.map((cat) => {
          const active = category === cat;
          const cnt = categoryCounts[cat] || 0;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                active
                  ? `${classTheme.accentBg} text-white border-transparent shadow-sm`
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold tabular-nums ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {cnt}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results & Pagination Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
        <p className="font-semibold">
          Showing{' '}
          <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">
            {filteredFeatures.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1}–
            {Math.min(safePage * ITEMS_PER_PAGE, filteredFeatures.length)}
          </span>{' '}
          of{' '}
          <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">
            {filteredFeatures.length}
          </span>{' '}
          features
          {category !== 'All' ? ` in "${category}"` : ''}
        </p>

        {totalPages > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold disabled:opacity-40 cursor-pointer flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <span className="font-mono font-bold tabular-nums text-slate-800 dark:text-slate-200">
              Page {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold disabled:opacity-40 cursor-pointer flex items-center gap-1"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Clickable Grid of All Listed Features */}
      {visibleSlice.length === 0 ? (
        <div className="p-10 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-3">
          <Sparkles className="w-8 h-8 mx-auto text-indigo-500" />
          <p className="text-base font-bold text-slate-900 dark:text-slate-100">
            No matching feature found for "{search}"
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            You can ask Doubt Saathi AI directly for instant 1-second help on "{search}"!
          </p>
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategory('All');
              }}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer"
            >
              Reset Filter
            </button>
            {search.trim() && (
              <button
                type="button"
                onClick={() =>
                  onAskDoubt({
                    prompt: search.trim(),
                    mode: 'doubt',
                    detailLevel: 'fast',
                  })
                }
                className={`px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
              >
                Ask Doubt Saathi (1s) →
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {visibleSlice.map((item) => {
            const grad = CAT_GRADIENT[item.category] || 'from-indigo-600 to-blue-600';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLaunchFeature(item)}
                className="text-left p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all flex flex-col justify-between gap-3 group cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-lg bg-gradient-to-r ${grad} text-white text-[10px] font-extrabold tracking-wide`}
                    >
                      #{item.num} · {item.badge}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 truncate">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  <span>
                    {item.action.type === 'ask_doubt'
                      ? 'Solve in 1 Sec (Free AI)'
                      : item.action.type === 'theme' || item.action.type === 'class' || item.action.type === 'board'
                      ? 'Apply Instantly'
                      : 'Open Feature'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Bottom Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold disabled:opacity-40 cursor-pointer flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Page</span>
          </button>

          {Array.from({ length: Math.min(7, totalPages) }, (_, idx) => {
            let pNum: number;
            if (totalPages <= 7) pNum = idx + 1;
            else if (safePage <= 4) pNum = idx + 1;
            else if (safePage >= totalPages - 3) pNum = totalPages - 6 + idx;
            else pNum = safePage - 3 + idx;
            return (
              <button
                key={pNum}
                type="button"
                onClick={() => {
                  setPage(pNum);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`min-w-[36px] h-9 px-2.5 rounded-xl text-xs font-bold tabular-nums cursor-pointer ${
                  pNum === safePage
                    ? `${classTheme.accentBg} text-white shadow-sm`
                    : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                {pNum}
              </button>
            );
          })}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold disabled:opacity-40 cursor-pointer flex items-center gap-1"
          >
            <span>Next Page</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
