import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookA,
  BookOpen,
  Calculator,
  Calendar,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  FileText,
  FlaskConical,
  Globe2,
  GraduationCap,
  HelpCircle,
  MessageCircle,
  Play,
  Search,
  Shapes,
  SlidersHorizontal,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
  Wifi,
  X,
} from 'lucide-react';
import {
  CAREER_GUIDES,
  CLASS_THEMES,
  CURRENT_AFFAIRS,
  DAILY_QUOTES,
  UI_COPY,
} from '../data/curriculum.ts';
import { AI_BRAIN_PACKS } from '../data/aiBrainKnowledge.ts';
import { getSubjectPalette, TOTAL_FEATURE_COUNT } from '../data/featureCatalog.ts';
import type { DirectoryFeatureItem } from '../data/allFeaturesRegistry.ts';
import { AiBrainSection } from './AiBrainSection.tsx';
import { SocialLinksBar } from './SocialLinksBar.tsx';
import { AdSenseSlot } from './AdSenseSlot.tsx';
import type {
  AcademicStream,
  AdSenseConfig,
  BannerItem,
  BoardName,
  ChapterNote,
  ClassTheme,
  FeatureControlConfig,
  FeatureControlMode,
  FeatureDeepLink,
  LanguageMode,
  NavTab,
  PracticeToolId,
  StudentAccount,
} from '../types.ts';

export type HubCategoryFilter = 'all' | 'learn' | 'practice' | 'ai' | 'focus';

export interface LastLearningActivity {
  title: string;
  subtitle: string;
  targetTab: NavTab;
  noteId?: string;
  toolId?: PracticeToolId;
  updatedAt: string;
}

interface HomeHubProps {
  language: LanguageMode;
  classTheme: ClassTheme;
  board: BoardName;
  student: StudentAccount;
  notes: ChapterNote[];
  completedChapterIds: string[];
  onToggleChapterComplete: (id: string) => void;
  onSelectClass: (classNum: number) => void;
  onSelectStream?: (stream: AcademicStream) => void;
  banners: BannerItem[];
  onNavigate: (tab: NavTab) => void;
  onOpenNote: (note: ChapterNote) => void;
  onOpenTool: (tool: PracticeToolId, deepLink?: Omit<FeatureDeepLink, 'nonce'>) => void;
  onOpenSupport: () => void;
  onAskDoubt?: (q: {
    prompt: string;
    mode?: 'doubt' | 'notes' | 'mcq' | 'study_plan';
    detailLevel?: 'fast' | 'long' | 'ultra';
  }) => void;
  onEarnCoins?: (amount: number) => void;
  lastActivity?: LastLearningActivity | null;
  onOpenPersonalize?: () => void;
  lowDataMode?: boolean;
  onToggleLowData?: () => void;
  searchFocusNonce?: number;
  categoryFilter?: HubCategoryFilter;
  onChangeCategoryFilter?: (cat: HubCategoryFilter) => void;
  featureControls?: FeatureControlConfig;
  adsenseConfig?: AdSenseConfig;
}

export const HomeHub: React.FC<HomeHubProps> = ({
  language,
  classTheme,
  board,
  student,
  notes,
  completedChapterIds,
  onToggleChapterComplete,
  onSelectClass,
  onSelectStream,
  banners,
  onNavigate,
  onOpenNote,
  onOpenTool,
  onOpenSupport,
  onAskDoubt,
  onEarnCoins,
  lastActivity,
  onOpenPersonalize,
  lowDataMode = false,
  onToggleLowData,
  searchFocusNonce,
  categoryFilter,
  onChangeCategoryFilter,
  featureControls,
  adsenseConfig,
}) => {
  const mods = featureControls?.modules;
  const plat = featureControls?.platformControls;
  const maintenanceBanner = plat?.maintenanceBanner?.trim() || '';
  const coinsEnabled = plat ? plat.enableCoinsAndRewards : true;
  const chapterCoinReward = plat?.chapterCoinReward ?? 25;
  const minClass = plat?.minClass ?? 1;
  const maxClass = plat?.maxClass ?? 12;
  const copy = UI_COPY[language];
  const isHi = language === 'hi';
  const [heroImgError, setHeroImgError] = useState(false);
  const [showParentView, setShowParentView] = useState(false);
  const [showAllClassesStrip, setShowAllClassesStrip] = useState(true);
  const [localCategory, setLocalCategory] = useState<HubCategoryFilter>('all');
  const activeCategory = categoryFilter ?? localCategory;
  const setCategory = (cat: HubCategoryFilter) => {
    setLocalCategory(cat);
    onChangeCategoryFilter?.(cat);
  };

  // Smart Cmd+K Search state (lazily loads 1,146+ directory features on demand)
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [registryFeatures, setRegistryFeatures] = useState<DirectoryFeatureItem[] | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const ensureRegistryLoaded = () => {
    if (registryFeatures) return;
    void import('../data/allFeaturesRegistry.ts')
      .then((m) => setRegistryFeatures(m.ALL_FEATURES_LIST))
      .catch(() => {});
  };

  useEffect(() => {
    if (searchFocusNonce) {
      ensureRegistryLoaded();
      setSearchFocused(true);
      searchInputRef.current?.focus();
      searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchFocusNonce]);

  const classNotes = notes.filter(
    (n) => classTheme.classNum >= n.classRange[0] && classTheme.classNum <= n.classRange[1]
  );
  const activeNotes = classNotes.length > 0 ? classNotes : notes.slice(0, 4);
  const completedInClass = activeNotes.filter((n) => completedChapterIds.includes(n.id)).length;
  const masteryPct = activeNotes.length > 0 ? Math.round((completedInClass / activeNotes.length) * 100) : 0;

  const daysToBoard = 98;
  const quoteIndex = new Date().getDate() % DAILY_QUOTES.length;
  const dailyQuote = DAILY_QUOTES[quoteIndex];

  const smartSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const hits: Array<{
      id: string;
      title: string;
      subtitle: string;
      tag: string;
      run: () => void;
    }> = [];

    // 1. Class Notes match
    for (const note of notes) {
      const hay = `${note.title} ${note.titleHi} ${note.subject} ${note.summary}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `note-${note.id}`,
          title: isHi ? note.titleHi : note.title,
          subtitle: `Class ${note.classRange[0]}–${note.classRange[1]} · ${note.subject} Notes`,
          tag: 'Notes',
          run: () => onOpenNote(note),
        });
        if (hits.length >= 4) break;
      }
    }

    // 2. AI Brain Instant Formula & Diagram packs
    for (const pack of AI_BRAIN_PACKS) {
      const hay = `${pack.titleEn} ${pack.titleHi} ${pack.subject} ${pack.keywords.join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `brain-${pack.id}`,
          title: isHi ? pack.titleHi : pack.titleEn,
          subtitle: `${pack.classTag} · ${pack.subject} · Complete Formulas & Scratch Sketch`,
          tag: 'AI Brain',
          run: () => {
            document.getElementById('ai-brain-section')?.scrollIntoView({ behavior: 'smooth' });
          },
        });
      }
    }

    // 3. All 1,146+ Named Features
    if (registryFeatures) {
      for (const feat of registryFeatures) {
        const hay = `${feat.title} ${feat.subtitle} ${feat.category} ${feat.badge}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            id: `feat-${feat.id}`,
            title: feat.title,
            subtitle: `${feat.category} · ${feat.subtitle}`,
            tag: `#${feat.num}`,
            run: () => {
              const act = feat.action;
              if (act.type === 'tool') {
                onOpenTool(act.tool, act.deepLink);
                onNavigate('practice');
              } else if (act.type === 'note') {
                const found = notes.find((n) => n.id === act.noteId);
                if (found) onOpenNote(found);
                else onNavigate('library');
              } else if (act.type === 'library') {
                onNavigate('library');
              } else if (act.type === 'nav') {
                onNavigate(act.tab);
              } else if (act.type === 'ask_doubt' && onAskDoubt) {
                onAskDoubt({ prompt: act.prompt, mode: act.mode, detailLevel: act.detailLevel });
              } else if (act.type === 'support') {
                onOpenSupport();
              } else {
                onNavigate('features');
              }
            },
          });
          if (hits.length >= 12) break;
        }
      }
    }

    return hits.slice(0, 12);
  }, [searchQuery, notes, registryFeatures, isHi, onOpenNote, onOpenTool, onNavigate, onAskDoubt, onOpenSupport]);

  const launchpadItems: Array<{
    moduleKey: keyof FeatureControlConfig['modules'];
    hubCategory: Exclude<HubCategoryFilter, 'all'>;
    title: string;
    desc: string;
    icon: typeof HelpCircle;
    action: () => void;
    meta: string;
    gradient: string;
    surface: string;
    iconText: string;
  }> = [
    {
      moduleKey: 'doubtAi',
      hubCategory: 'ai',
      title: 'Doubt Saathi AI',
      desc: 'Type, speak, or snap a photo for step-by-step Hindi/English answers in 1–2s.',
      icon: HelpCircle,
      action: () => onNavigate('ai'),
      meta: 'Instant Solver · Notes · MCQ Maker',
      gradient: 'from-cyan-500 to-blue-600',
      surface: 'bg-cyan-50/75 dark:bg-cyan-950/30 border-cyan-200 dark:border-cyan-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'advancedAiSuite',
      hubCategory: 'ai',
      title: '30 Advanced AI & Exam Suite',
      desc: 'AI Weakness Detector, Adaptive Quiz, Question Paper Generator, Voice Tutor, Certificates, Labs & Peer Study Groups.',
      icon: GraduationCap,
      action: () => onNavigate('advanced'),
      meta: '30 Complete Features · Class 1–12 · CBSE/BSEB/JAC',
      gradient: 'from-indigo-600 via-purple-600 to-pink-600',
      surface: 'bg-indigo-50/80 dark:bg-indigo-950/35 border-indigo-200 dark:border-indigo-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'mathsTools',
      hubCategory: 'learn',
      title: 'Class 1–12 A–Z Formula Vault',
      desc: 'Chapter-wise A-to-Z formulas for Maths, Physics, Chemistry, Science & Commerce with derivations & common mistakes.',
      icon: TrendingUp,
      action: () => {
        onOpenTool('formulas');
        onNavigate('practice');
      },
      meta: 'Class 1 to 12 · Chapter-Wise A–Z',
      gradient: 'from-sky-600 to-indigo-600',
      surface: 'bg-sky-50/75 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'notesLibrary',
      hubCategory: 'learn',
      title: 'Chapter Notes & Topper Vault',
      desc: 'NCERT & State Board structured summaries, formulas & key diagrams.',
      icon: BookOpen,
      action: () => onNavigate('library'),
      meta: `${activeNotes.length} Chapters · Offline Ready`,
      gradient: 'from-violet-500 to-purple-600',
      surface: 'bg-violet-50/75 dark:bg-violet-950/30 border-violet-200 dark:border-violet-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'mcqQuiz',
      hubCategory: 'practice',
      title: 'Timed Mock Tests & Ranks',
      desc: 'Real board exam clock, question palette, rank card & bonus coins.',
      icon: Clock,
      action: () => {
        onOpenTool('mock');
        onNavigate('practice');
      },
      meta: 'All-Board Pattern Simulator',
      gradient: 'from-emerald-500 to-teal-600',
      surface: 'bg-emerald-50/75 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'scienceLabs',
      hubCategory: 'learn',
      title: 'Interactive Science Labs',
      desc: 'Live Circuit Ohm’s Law, Optics Lens Bench & pH Indicator simulations.',
      icon: FlaskConical,
      action: () => {
        onOpenTool('labs');
        onNavigate('practice');
      },
      meta: 'Physics · Chemistry · Periodic Table',
      gradient: 'from-amber-500 to-orange-600',
      surface: 'bg-amber-50/75 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'mathsTools',
      hubCategory: 'practice',
      title: 'Sci-Calc, Tables & Units',
      desc: 'Scientific calculator, 1–30 multiplication tables, 30s speed quiz & SI units.',
      icon: Calculator,
      action: () => {
        onOpenTool('calculator');
        onNavigate('practice');
      },
      meta: 'Trig · Log · Mental Maths Arena',
      gradient: 'from-indigo-500 to-sky-600',
      surface: 'bg-indigo-50/75 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'vocabAndLanguages',
      hubCategory: 'learn',
      title: 'Vocab, Idioms & Vyakaran',
      desc: 'Board vocabulary, Active-Passive rules, idioms & Hindi Sandhi-Samas.',
      icon: BookA,
      action: () => {
        onOpenTool('vocab');
        onNavigate('practice');
      },
      meta: 'English · हिन्दी व्याकरण',
      gradient: 'from-purple-500 to-fuchsia-600',
      surface: 'bg-purple-50/75 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'studyPlanner',
      hubCategory: 'focus',
      title: 'Pomodoro & Study Planner',
      desc: '25/50m deep focus timer, daily timetable checklist & water tracker.',
      icon: Timer,
      action: () => {
        onOpenTool('pomodoro');
        onNavigate('practice');
      },
      meta: 'Focus Mode · Habit Tracker',
      gradient: 'from-rose-500 to-pink-600',
      surface: 'bg-rose-50/75 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'mathsTools',
      hubCategory: 'practice',
      title: 'Geometry & 3D Graph Lab',
      desc: 'Quadratic parabola plotter, Pythagoras triangle & 3D Cylinder/Cone/Sphere lab.',
      icon: Shapes,
      action: () => {
        onOpenTool('geometry');
        onNavigate('practice');
      },
      meta: 'Live Graphs · 3D Volumes',
      gradient: 'from-blue-600 to-cyan-500',
      surface: 'bg-sky-50/75 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'codingAndGk',
      hubCategory: 'practice',
      title: 'Coding, Binary & Logic Gates',
      desc: 'Base converter, interactive AND/OR/XOR gates, Python/SQL Board practicals.',
      icon: Code2,
      action: () => {
        onOpenTool('coding');
        onNavigate('practice');
      },
      meta: 'Binary · Truth Tables · Python',
      gradient: 'from-fuchsia-600 to-indigo-600',
      surface: 'bg-fuchsia-50/75 dark:bg-fuchsia-950/30 border-fuchsia-200 dark:border-fuchsia-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'featureAtlas',
      hubCategory: 'practice',
      title: '12+ Premium Toppers Suite',
      desc: 'Rank Predictor, Live OMR Sheet, Practical Viva Lab, 3D Mensuration, Scholarships & Merit Certificate.',
      icon: Award,
      action: () => {
        onOpenTool('premium_12_suite');
        onNavigate('practice');
      },
      meta: '12 Top Board Tools · English & हिन्दी',
      gradient: 'from-slate-900 via-indigo-700 to-amber-500',
      surface: 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'codingAndGk',
      hubCategory: 'practice',
      title: 'India Atlas, History & GK',
      desc: 'States & capitals, 1857–1950 freedom timeline & Constitution coin quiz.',
      icon: Globe2,
      action: () => {
        onOpenTool('gk_atlas');
        onNavigate('practice');
      },
      meta: 'Geography · History · Olympiad GK',
      gradient: 'from-orange-500 to-rose-500',
      surface: 'bg-orange-50/75 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'examStudio',
      hubCategory: 'focus',
      title: 'Board Marks, CGPA & Writing',
      desc: 'Percentage & CGPA predictor, 95% target tracker & letter/notice formats.',
      icon: FileText,
      action: () => {
        onOpenTool('exam_studio');
        onNavigate('practice');
      },
      meta: 'CGPA Predictor · Writing Studio',
      gradient: 'from-emerald-500 to-lime-600',
      surface: 'bg-emerald-50/75 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'featureAtlas',
      hubCategory: 'practice',
      title: 'Top Features 100% (10 New Essential Tools)',
      desc: 'Commerce ratios, Arts history quiz, Econ elasticity, exam time split, CGPA, NCERT keywords & practical checklist.',
      icon: Sparkles,
      action: () => {
        onOpenTool('top_100_essential');
        onNavigate('practice');
      },
      meta: '10 Top 100% Free Tools · Science, Commerce & Arts',
      gradient: 'from-emerald-600 via-teal-500 to-sky-500',
      surface: 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'featureAtlas',
      hubCategory: 'learn',
      title: 'Top 10 Best Study Lab',
      desc: 'Mind-maps, equation balancer, bio diagrams, trig unit circle, spaced revision & mistake log.',
      icon: Sparkles,
      action: () => {
        onOpenTool('top_edu');
        onNavigate('practice');
      },
      meta: '10 Interactive Study Features',
      gradient: 'from-indigo-600 via-cyan-500 to-emerald-500',
      surface: 'bg-indigo-50/75 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'featureAtlas',
      hubCategory: 'learn',
      title: '52+ Best Edu Features Lab',
      desc: '52 interactive SVG Physics, Chemistry Bohr/pH, Maths Graphers, Biology Systems, Hindi/English & Strategy Labs.',
      icon: Sparkles,
      action: () => {
        onOpenTool('edu_30_plus');
        onNavigate('practice');
      },
      meta: '52 Compulsory Interactive Edu Tools',
      gradient: 'from-violet-600 via-fuchsia-500 to-amber-500',
      surface: 'bg-violet-50/75 dark:bg-violet-950/30 border-violet-200 dark:border-violet-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'featureAtlas',
      hubCategory: 'practice',
      title: '20 Top Edu Boosters Lab',
      desc: 'Board answer evaluator, blurting recall, linear grapher, circuit workbench, mnemonics, ABO blood lab & IQ sprint.',
      icon: Award,
      action: () => {
        onOpenTool('top_20_edu');
        onNavigate('practice');
      },
      meta: '20 Interactive Student Helpers',
      gradient: 'from-rose-600 via-orange-500 to-amber-500',
      surface: 'bg-rose-50/75 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'paidBatches',
      hubCategory: 'learn',
      title: 'Topper Paid Batches (Class 1–12)',
      desc: 'All-class Live/Recorded Classes, PDF Notes, DPPs, Mock Tests, Board PYQs & Jharkhand Board Class 9–12 Batches under ₹99.',
      icon: GraduationCap,
      action: () => onNavigate('premium'),
      meta: 'Class 1–12 · JAC <₹99 · Direct UPI',
      gradient: 'from-emerald-600 via-teal-500 to-cyan-600',
      surface: 'bg-emerald-50/75 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'featureAtlas',
      hubCategory: 'ai',
      title: `All ${TOTAL_FEATURE_COUNT}+ Features Directory`,
      desc: 'Browse all 1,200+ named features — click any feature card to open & use immediately.',
      icon: Sparkles,
      action: () => onNavigate('features'),
      meta: 'Every Feature Listed & Working',
      gradient: 'from-fuchsia-600 to-cyan-600',
      surface: 'bg-fuchsia-50/75 dark:bg-fuchsia-950/30 border-fuchsia-200 dark:border-fuchsia-800/70',
      iconText: 'text-white',
    },
    {
      moduleKey: 'directUpiPremium',
      hubCategory: 'focus',
      title: 'Direct UPI Pro & Support',
      desc: 'Instant QR/GPay/PhonePe unlock at ₹49 + 24/7 private WhatsApp Support.',
      icon: TrendingUp,
      action: () => onNavigate('premium'),
      meta: 'Zero Gateway Fees · Coupons Ready',
      gradient: 'from-yellow-500 to-amber-600',
      surface: 'bg-yellow-50/75 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800/70',
      iconText: 'text-white',
    },
  ];

  const visibleLaunchpadItems = launchpadItems.filter((item) => {
    const mode: FeatureControlMode = mods?.[item.moduleKey] ?? 'enabled';
    if (mode === 'disabled') return false;
    if (activeCategory !== 'all' && item.hubCategory !== activeCategory) return false;
    return true;
  });

  const fallbackContinueNote = activeNotes[0];
  const dailyGoalTarget = Math.max(1, Math.min(4, activeNotes.length));
  const dailyGoalDone = Math.min(dailyGoalTarget, completedInClass);
  const dailyGoalPct = Math.round((dailyGoalDone / dailyGoalTarget) * 100);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Live Admin Notice / Maintenance Banner */}
      {maintenanceBanner && (
        <div className="px-5 py-3.5 rounded-2xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-xs font-bold text-amber-900 dark:text-amber-200">
          {maintenanceBanner}
        </div>
      )}

      {/* Live Vibrant Admin Banner */}
      {banners.length > 0 && (
        <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-gradient-to-r ${classTheme.heroGradient} text-white shadow-sm`}>
          <div className="space-y-0.5">
            <p className="text-sm font-bold">{banners[0].title}</p>
            {banners[0].subtitle && (
              <p className="text-xs text-white/90">{banners[0].subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onNavigate(banners[0].targetTab)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-900 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {banners[0].ctaLabel}
          </button>
        </div>
      )}

      {/* Smart Cmd+K Top Search Bar + Quick Personalization / Low-Data Controls */}
      <section className="space-y-3">
        <div className="relative">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onFocus={() => {
                  ensureRegistryLoaded();
                  setSearchFocused(true);
                }}
                onChange={(e) => {
                  ensureRegistryLoaded();
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder={
                  isHi
                    ? `${TOTAL_FEATURE_COUNT}+ टूल्स, सूत्र या नोट्स खोजें (जैसे "Quadratic Graph", "Ohm's Law", "Trigonometry")... [Ctrl+K]`
                    : `Smart Search across ${TOTAL_FEATURE_COUNT}+ tools, formulas & notes (e.g., "Quadratic Graph", "Ohm's Law")... [Ctrl+K]`
                }
                className="w-full min-h-[46px] pl-10 pr-10 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {onOpenPersonalize && (
                <button
                  type="button"
                  onClick={onOpenPersonalize}
                  className="min-h-[46px] px-3.5 py-2 rounded-2xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/40 text-xs font-bold text-indigo-700 dark:text-indigo-200 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>{classTheme.label} · {board}</span>
                </button>
              )}
              {onToggleLowData && (
                <button
                  type="button"
                  onClick={onToggleLowData}
                  title="Village Low-Data Mode saves mobile data & speeds up slow 2G/3G networks"
                  className={`min-h-[46px] px-3.5 py-2 rounded-2xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    lowDataMode
                      ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Wifi className="w-3.5 h-3.5" />
                  <span>{lowDataMode ? 'Lite Mode ON' : 'Low-Data'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Jump Suggestions */}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mr-1">
              {isHi ? 'तुरंत खोलें:' : 'Quick Jump:'}
            </span>
            {[
              { label: 'Quadratic Graph', q: 'Quadratic Parabola' },
              { label: "Ohm's Law Lab", q: "Ohm's Law" },
              { label: 'Trigonometry Complete', q: 'Trigonometry' },
              { label: 'Mock Test', q: 'Mock Test' },
              { label: 'Periodic Table', q: 'Periodic' },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  ensureRegistryLoaded();
                  setSearchQuery(item.q);
                  setSearchFocused(true);
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-[11px] font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate('ai')}
              className="px-2.5 py-1 rounded-lg bg-cyan-50 dark:bg-cyan-950/50 border border-cyan-200 dark:border-cyan-800 text-[11px] font-bold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-100 cursor-pointer"
            >
              Doubt Saathi AI →
            </button>
            <button
              type="button"
              onClick={() => onNavigate('features')}
              className="px-2.5 py-1 rounded-lg bg-fuchsia-50 dark:bg-fuchsia-950/50 border border-fuchsia-200 dark:border-fuchsia-800 text-[11px] font-bold text-fuchsia-700 dark:text-fuchsia-300 hover:bg-fuchsia-100 cursor-pointer"
            >
              All {TOTAL_FEATURE_COUNT}+ Features →
            </button>
          </div>

          {/* Search Results Popover */}
          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="mt-2 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl space-y-2 max-h-[360px] overflow-y-auto z-30">
              <div className="flex items-center justify-between px-1">
                <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  {smartSearchResults.length} instant matches for "{searchQuery.trim()}"
                </p>
                <button
                  type="button"
                  onClick={() => setSearchFocused(false)}
                  className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 cursor-pointer"
                >
                  Close
                </button>
              </div>
              {smartSearchResults.length === 0 ? (
                <div className="p-3 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between gap-2">
                  <span>No exact title match — ask Doubt Saathi AI directly!</span>
                  {onAskDoubt && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        onAskDoubt({ prompt: searchQuery.trim(), mode: 'doubt', detailLevel: 'fast' });
                      }}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
                    >
                      Ask AI
                    </button>
                  )}
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {smartSearchResults.map((hit) => (
                    <button
                      key={hit.id}
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        hit.run();
                      }}
                      className="w-full text-left py-2.5 px-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/80 flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                          {hit.title}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {hit.subtitle}
                        </p>
                      </div>
                      <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
                        {hit.tag} →
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Continue Learning & Daily Goal Card */}
        <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center shadow-sm">
          <div className="lg:col-span-7 flex items-center gap-3.5 min-w-0">
            <div className={`w-11 h-11 rounded-2xl ${classTheme.accentBg} text-white flex items-center justify-center shrink-0`}>
              <Play className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isHi ? 'पढ़ाई जारी रखें · Continue Learning' : 'Continue Learning · Personalized for You'}
              </p>
              <p className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-50 truncate">
                {lastActivity
                  ? lastActivity.title
                  : fallbackContinueNote
                  ? (isHi ? fallbackContinueNote.titleHi : fallbackContinueNote.title)
                  : `${classTheme.label} ${board} Study Vault`}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {lastActivity
                  ? lastActivity.subtitle
                  : fallbackContinueNote
                  ? `${fallbackContinueNote.subject} · Ch. ${fallbackContinueNote.chapterNumber} · ${fallbackContinueNote.readMinutes} min read`
                  : `${classTheme.stage} · ${board}`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (lastActivity?.noteId) {
                  const n = notes.find((item) => item.id === lastActivity.noteId);
                  if (n) {
                    onOpenNote(n);
                    return;
                  }
                }
                if (lastActivity?.toolId) {
                  onOpenTool(lastActivity.toolId);
                  onNavigate('practice');
                  return;
                }
                if (lastActivity?.targetTab) {
                  onNavigate(lastActivity.targetTab);
                  return;
                }
                if (fallbackContinueNote) {
                  onOpenNote(fallbackContinueNote);
                } else {
                  onNavigate('library');
                }
              }}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold text-white shrink-0 inline-flex items-center gap-1.5 cursor-pointer ${classTheme.accentBg}`}
            >
              <span>{isHi ? 'शुरू करें' : 'Resume'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-slate-100 lg:dark:border-slate-800 lg:pl-5 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <Target className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{isHi ? 'आज का लक्ष्य' : 'Daily Study Goal'}</span>
              </span>
              <span className="tabular-nums text-emerald-600 dark:text-emerald-400">
                {dailyGoalDone}/{dailyGoalTarget} Units · {student.streakDays}d Streak
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                style={{ width: `${dailyGoalPct}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {isHi
                ? `केवल ${classTheme.label} (${board}) के लिए फ़िल्टर किया गया · ${activeNotes.length} अध्याय तैयार`
                : `Filtered for ${classTheme.label} (${board}) · ${activeNotes.length} core chapters ready`}
            </p>
          </div>
        </div>
      </section>

      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className={`lg:col-span-7 min-w-0 flex flex-col justify-between p-5 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 ${classTheme.softSurface}`}>
          <div className="space-y-4 min-w-0">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-950 border border-yellow-400/60 shadow-sm max-w-full min-w-0">
              <Sparkles className="w-4 h-4 text-yellow-300 shrink-0" />
              <span className="text-xs sm:text-base font-black uppercase tracking-wider text-yellow-300 break-words min-w-0">
                WELCOME {student.name.toUpperCase()}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span className={classTheme.accentText}>{classTheme.label}</span>
              <span aria-hidden="true">·</span>
              <span>{classTheme.stage}</span>
              {classTheme.classNum >= 11 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">
                    {student.stream || 'Science'} Stream
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{board}</span>
              <span aria-hidden="true">·</span>
              <span>{student.isPremium ? 'Saathi Pro Active' : `${TOTAL_FEATURE_COUNT}+ Features Ready`}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.14] [text-wrap:balance] max-w-2xl">
              {copy.heroHeadline}
            </h1>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl">
              {copy.heroSub}
            </p>
          </div>

          <div className="pt-8 flex flex-wrap items-center gap-3">
            {(!mods || mods.doubtAi !== 'disabled') && (
              <button
                type="button"
                onClick={() => onNavigate('ai')}
                className={`min-h-[44px] px-5 py-3 rounded-xl text-sm font-bold text-white flex items-center gap-2 transition-transform active:scale-[0.98] whitespace-nowrap cursor-pointer ${classTheme.accentBg}`}
              >
                <Sparkles className="w-4 h-4" />
                <span>{copy.askDoubtCta}</span>
              </button>
            )}
            {(!mods || mods.notesLibrary !== 'disabled') && (
              <button
                type="button"
                onClick={() => onNavigate('library')}
                className="min-h-[44px] px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{copy.exploreNotesCta}</span>
              </button>
            )}
            {(!mods || mods.whatsappSupport !== 'disabled') && (
              <button
                type="button"
                onClick={onOpenSupport}
                className="min-h-[44px] px-4 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 flex items-center gap-2 transition-transform active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Support</span>
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 min-h-[260px] bg-slate-900">
          {!heroImgError && !lowDataMode ? (
            <img
              src="/src/assets/images/hero_student_learning_1795928661810.jpg"
              alt="Indian students studying together with textbooks and tablet"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full lg:h-full object-cover"
            />
          ) : (
            <div className={`w-full h-full min-h-[260px] bg-gradient-to-br ${classTheme.heroGradient} flex flex-col items-center justify-center p-6 text-center`}>
              <GraduationCap className="w-12 h-12 text-white mb-3" />
              <p className="text-sm font-semibold text-white">
                {lowDataMode ? 'Fast Village Low-Data Desk' : 'Educations Saathi Study Desk'}
              </p>
              <p className="text-xs text-white/85 mt-1">Class 1–12 Bilingual Learning · Instant Mode</p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-end p-6">
            <p className="text-xs font-medium text-slate-200">
              {student.name} · {classTheme.label} · {board}
            </p>
            <p className="text-lg font-bold text-white mt-1">
              {dailyQuote.text}
            </p>
          </div>
        </div>
      </section>

      {/* AI Brain Widget on Homepage: 1-Sec Complete Formula Sheets & Scratch Diagrams */}
      <AiBrainSection
        language={language}
        classTheme={classTheme}
        board={board}
        lowDataMode={lowDataMode}
        onEarnCoins={onEarnCoins}
        onAskDoubt={onAskDoubt}
      />

      {/* Multi-Color 4-Column KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm min-w-0">
          <div className="flex items-center justify-between text-xs font-semibold text-amber-50">
            <span className="truncate">{copy.dailyStreak}</span>
            <Sparkles className="w-4 h-4 shrink-0" />
          </div>
          <p className="mt-2 text-xl sm:text-2xl font-extrabold tabular-nums">
            {student.streakDays} Days
          </p>
          <p className="mt-1 text-[11px] sm:text-xs text-amber-50">Daily active study habit</p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm min-w-0">
          <div className="flex items-center justify-between text-xs font-semibold text-emerald-50">
            <span className="truncate">{copy.saathiCoins}</span>
            <Award className="w-4 h-4 shrink-0" />
          </div>
          <p className="mt-2 text-xl sm:text-2xl font-extrabold tabular-nums">
            {coinsEnabled ? student.coins.toLocaleString() : 'Paused'}
          </p>
          <p className="mt-1 text-[11px] sm:text-xs text-emerald-50">
            {coinsEnabled ? 'Earned from quizzes & streaks' : 'Coins paused by Admin'}
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-sm min-w-0">
          <div className="flex items-center justify-between text-xs font-semibold text-sky-50">
            <span className="truncate">{copy.syllabusProgress}</span>
            <Target className="w-4 h-4 shrink-0" />
          </div>
          <p className="mt-2 text-xl sm:text-2xl font-extrabold tabular-nums">
            {masteryPct}%
          </p>
          <div className="mt-2 h-1.5 w-full rounded-full bg-white/25 overflow-hidden">
            <div
              className="h-full rounded-full bg-white transition-all duration-300"
              style={{ width: `${masteryPct}%` }}
            />
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-sm min-w-0">
          <div className="flex items-center justify-between text-xs font-semibold text-rose-50">
            <span className="truncate">{copy.boardCountdown}</span>
            <Calendar className="w-4 h-4 shrink-0" />
          </div>
          <p className="mt-2 text-xl sm:text-2xl font-extrabold tabular-nums">
            {daysToBoard} Days
          </p>
          <p className="mt-1 text-[11px] sm:text-xs text-rose-50">Final exam target schedule</p>
        </div>
      </section>

      {/* Personalized Class Focus + Optional Class 1-12 Spectrum Switcher */}
      <section className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
            {showAllClassesStrip
              ? `Class ${minClass}–${maxClass} Color Spectrum (Tap any class to switch theme & syllabus)`
              : `Personalized for ${classTheme.label} · ${board} (Other classes hidden cleanly)`}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAllClassesStrip((prev) => !prev)}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              {showAllClassesStrip ? `Focus only ${classTheme.label}` : `Switch Class (${minClass}–${maxClass})`}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('features')}
              className="text-xs font-bold text-fuchsia-600 dark:text-fuchsia-400 hover:underline cursor-pointer"
            >
              All {TOTAL_FEATURE_COUNT}+ Features →
            </button>
          </div>
        </div>
        {showAllClassesStrip && (
          <div className="grid grid-cols-3 min-[360px]:grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-1.5 sm:gap-2">
            {CLASS_THEMES.filter((ct) => ct.classNum >= minClass && ct.classNum <= maxClass).map((ct) => {
              const active = ct.classNum === classTheme.classNum;
              return (
                <button
                  key={ct.classNum}
                  type="button"
                  onClick={() => onSelectClass(ct.classNum)}
                  className={`py-2 px-1.5 sm:px-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? `bg-gradient-to-r ${ct.heroGradient} text-white shadow-sm scale-[1.03]`
                      : `${ct.softSurface} ${ct.accentText} border border-slate-200/70 dark:border-slate-700 hover:opacity-90`
                  }`}
                >
                  Class {ct.classNum}
                </button>
              );
            })}
          </div>
        )}

        {/* Senior Secondary Stream Explorer (Science · Commerce · Arts) */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Class 11–12 Academic Streams · Science, Commerce &amp; Arts (स्ट्रीम चुनें)
            </p>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Active Stream:{' '}
              <strong className="text-indigo-600 dark:text-indigo-400">
                {student.stream || 'Science'}
              </strong>
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                id: 'Science' as AcademicStream,
                title: 'Science Stream (PCM / PCB)',
                desc: 'Physics, Chemistry, Mathematics, Biology & Computer Science',
                gradient: 'from-sky-600 to-indigo-600',
                surface: 'bg-sky-50/80 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800/70',
              },
              {
                id: 'Commerce' as AcademicStream,
                title: 'Commerce Stream (कॉर्मस)',
                desc: 'Accountancy, Business Studies, Economics, Applied Maths & Entrepreneurship',
                gradient: 'from-emerald-600 to-teal-600',
                surface: 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70',
              },
              {
                id: 'Arts' as AcademicStream,
                title: 'Arts / Humanities (कला संकाय)',
                desc: 'History, Political Science, Geography, Economics, Sociology & Psychology',
                gradient: 'from-rose-600 to-orange-500',
                surface: 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/70',
              },
            ].map((st) => {
              const isSelected = (student.stream || 'Science') === st.id && classTheme.classNum >= 11;
              return (
                <div
                  key={st.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col justify-between gap-3 ${
                    isSelected
                      ? `bg-gradient-to-r ${st.gradient} text-white border-transparent shadow-md`
                      : `${st.surface} text-slate-900 dark:text-slate-100`
                  }`}
                >
                  <div>
                    <p className="text-sm font-extrabold">{st.title}</p>
                    <p className={`text-[11px] mt-1 leading-relaxed ${isSelected ? 'text-white/90' : 'text-slate-600 dark:text-slate-300'}`}>
                      {st.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectStream?.(st.id);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-white text-slate-900'
                          : `bg-gradient-to-r ${st.gradient} text-white`
                      }`}
                    >
                      {isSelected ? 'Active Stream' : `Select ${st.id}`}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectStream?.(st.id);
                        onNavigate('library');
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border ${
                        isSelected
                          ? 'border-white/40 text-white hover:bg-white/10'
                          : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800'
                      }`}
                    >
                      Open Notes
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Category Smart Study Launchpad */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {isHi ? 'स्मार्ट अध्ययन श्रेणियाँ (4-Tab Hub)' : 'Smart 4-Category Study Launchpad'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isHi
                ? 'Learn, Practice, AI Tools और Focus में आसानी से चुनें (सभी फीचर्स सुरक्षित)'
                : 'Filter cleanly across Learn, Practice, AI Tools & Focus — zero clutter'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowParentView((prev) => !prev)}
            className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:underline cursor-pointer self-start sm:self-auto"
          >
            {showParentView ? 'Switch to Student View' : 'Parent Progress View'}
          </button>
        </div>

        {/* 4-Tab Mental Model Category Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 w-fit max-w-full">
          {[
            { id: 'all', label: 'All Modules', icon: Compass },
            { id: 'learn', label: 'Learn (Notes & Labs)', icon: BookOpen },
            { id: 'practice', label: 'Practice (Mock & PYQs)', icon: Calculator },
            { id: 'ai', label: 'AI Tools (Doubt & 30 AI)', icon: Sparkles },
            { id: 'focus', label: 'Focus (Pomodoro & Pro)', icon: Timer },
          ].map((tab) => {
            const TabIcon = tab.icon;
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id as HubCategoryFilter)}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? `${classTheme.accentBg} text-white shadow-sm`
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900'
                }`}
              >
                <TabIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {showParentView ? (
          <div className="p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/50 dark:bg-slate-900 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Parent Progress Digest — {student.name}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {classTheme.label} · {board} · Weekly attendance and syllabus completion summary
                </p>
              </div>
              <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                On Track · {student.streakDays}-Day Streak
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-indigo-100 dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Chapters Completed</p>
                <p className="text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                  {completedInClass} of {activeNotes.length} Core Units
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Recommended Focus</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mt-1">
                  Practice 10-year PYQs in Science & Mathematics
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Subscription Status</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mt-1">
                  {student.isPremium ? `${student.premiumPlanName} (Active)` : 'Free Foundation Plan'}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleLaunchpadItems.map((item) => {
              const Icon = item.icon;
              const isProLocked = mods?.[item.moduleKey] === 'pro' && !student.isPremium;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={item.action}
                  className={`text-left p-5 rounded-2xl border transition-all hover:-translate-y-0.5 flex flex-col justify-between gap-4 cursor-pointer group ${item.surface}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-sm`}>
                        <Icon className={`w-5 h-5 ${item.iconText}`} />
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {item.meta}{isProLocked ? ' · Pro Only' : ''}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Two-Column Syllabus Tracker & Current Affairs / Career */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Syllabus Tracker */}
        <div className="lg:col-span-7 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Syllabus Tracker · {classTheme.label}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {coinsEnabled
                  ? `Mark chapters complete to earn +${chapterCoinReward} Saathi Coins each`
                  : 'Mark chapters complete to track your syllabus mastery'}
              </p>
            </div>
            <span className="text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {completedInClass}/{activeNotes.length} Done
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {activeNotes.map((note) => {
              const done = completedChapterIds.includes(note.id);
              const pal = getSubjectPalette(note.subject);
              return (
                <div
                  key={note.id}
                  className="py-3.5 flex items-center justify-between gap-2 sm:gap-4"
                >
                  <button
                    type="button"
                    onClick={() => onToggleChapterComplete(note.id)}
                    className="flex items-center gap-3 text-left min-h-[44px] flex-1 min-w-0 cursor-pointer"
                  >
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 transition-colors ${
                        done
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-300 dark:text-slate-600'
                      }`}
                    />
                    <div className="min-w-0">
                      <p className={`text-sm font-semibold truncate ${done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-slate-100'}`}>
                        {language === 'hi' ? note.titleHi : note.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        <span className={`font-semibold ${pal.text}`}>{note.subject}</span> · Ch. {note.chapterNumber} · {note.readMinutes} min
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenNote(note)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold text-white bg-gradient-to-r ${pal.gradient} whitespace-nowrap shrink-0 cursor-pointer`}
                  >
                    Read Notes
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Current Affairs & Career */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl border border-cyan-200 dark:border-cyan-800/70 bg-cyan-50/40 dark:bg-slate-900 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Current Affairs & Scholarships
            </h2>
            <div className="space-y-4 divide-y divide-cyan-100 dark:divide-slate-800">
              {CURRENT_AFFAIRS.map((item, idx) => (
                <div key={item.id} className={idx > 0 ? 'pt-3.5' : ''}>
                  <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                    {item.category} · {item.date}
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-purple-200 dark:border-purple-800/70 bg-purple-50/40 dark:bg-slate-900 space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Stream & Career Guidance
            </h2>
            <div className="space-y-3">
              {CAREER_GUIDES.map((guide) => (
                <div key={guide.stream} className="text-xs space-y-0.5">
                  <p className="font-bold text-purple-800 dark:text-purple-300">{guide.stream}</p>
                  <p className="text-slate-600 dark:text-slate-400">{guide.careers}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AdSenseSlot placement="homepage" adsenseConfig={adsenseConfig} />

      {/* Official Community Channels (WhatsApp · YouTube · Instagram) */}
      <section className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Join Educations Saathi Official Channels
          </h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Daily notes, revision alerts &amp; updates on WhatsApp, YouTube &amp; Instagram.
          </p>
        </div>
        <SocialLinksBar variant="cards" />
      </section>
    </div>
  );
};
