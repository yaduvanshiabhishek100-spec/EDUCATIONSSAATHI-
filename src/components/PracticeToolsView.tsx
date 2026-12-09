import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Atom,
  Award,
  BookA,
  Calculator,
  CheckCircle2,
  Clock,
  Code2,
  Droplets,
  FileText,
  FlaskConical,
  Globe2,
  Grid3X3,
  Layers,
  Lock,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Search,
  Shapes,
  Sigma,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  FORMULAS,
  INITIAL_FLASHCARDS,
  PERIODIC_ELEMENTS,
} from '../data/curriculum.ts';
import { TOTAL_FEATURE_COUNT } from '../data/featureCatalog.ts';
import { ExtraToolsSuite } from './ExtraToolsSuite.tsx';
import { MegaFeatureSuite } from './MegaFeatureSuite.tsx';
import { TopTenEduSuite } from './TopTenEduSuite.tsx';
import { FiftyPlusEduSuite } from './FiftyPlusEduSuite.tsx';
import { TopTwentyFeaturesSuite } from './TopTwentyFeaturesSuite.tsx';
import { PremiumTopTwelveSuite } from './PremiumTopTwelveSuite.tsx';
import { TopHundredPercentFeaturesSuite } from './TopHundredPercentFeaturesSuite.tsx';
import { AdSenseSlot } from './AdSenseSlot.tsx';
import type {
  AdSenseConfig,
  ClassTheme,
  ElementData,
  FeatureControlConfig,
  FeatureControlMode,
  FeatureDeepLink,
  LanguageMode,
  McqQuestion,
  NavTab,
  PracticeToolId,
  StudentAccount,
} from '../types.ts';

interface PracticeToolsViewProps {
  language?: LanguageMode;
  onChangeLanguage?: (lang: LanguageMode) => void;
  classTheme: ClassTheme;
  student: StudentAccount;
  mcqs: McqQuestion[];
  activeTool: PracticeToolId;
  onChangeTool: (tool: PracticeToolId) => void;
  onNavigateTab: (tab: NavTab) => void;
  onEarnCoins: (amount: number) => void;
  featureControls?: FeatureControlConfig;
  adsenseConfig?: AdSenseConfig;
  onGoPremium?: () => void;
  onBack?: () => void;
  deepLink?: FeatureDeepLink | null;
}

function getToolAccessMode(tool: PracticeToolId, fc?: FeatureControlConfig): FeatureControlMode {
  if (!fc) return 'enabled';
  const m = fc.modules;
  switch (tool) {
    case 'mock':
      return m.mcqQuiz;
    case 'labs':
    case 'periodic':
      return m.scienceLabs;
    case 'geometry':
    case 'tables':
    case 'calculator':
    case 'formulas':
      return m.mathsTools;
    case 'vocab':
    case 'flashcards':
      return m.vocabAndLanguages;
    case 'pomodoro':
      return m.studyPlanner;
    case 'coding':
    case 'gk_atlas':
      return m.codingAndGk;
    case 'exam_studio':
      return m.examStudio;
    case 'atlas':
    case 'top_edu':
    case 'top_100_essential':
    case 'edu_30_plus':
    case 'top_20_edu':
    case 'premium_12_suite':
      return m.featureAtlas;
    case 'rewards':
      return fc.platformControls.enableCoinsAndRewards ? 'enabled' : 'disabled';
    default:
      return 'enabled';
  }
}

export const PracticeToolsView: React.FC<PracticeToolsViewProps> = ({
  language = 'en',
  onChangeLanguage,
  classTheme,
  student,
  mcqs,
  activeTool,
  onChangeTool,
  onNavigateTab,
  onEarnCoins,
  featureControls,
  adsenseConfig,
  onGoPremium,
  onBack,
  deepLink,
}) => {
  const [toolHistory, setToolHistory] = useState<PracticeToolId[]>([]);
  const [isFullScreen, setIsFullScreen] = useState<boolean>(true);
  const [localLang, setLocalLang] = useState<'en' | 'hi'>(language === 'hi' ? 'hi' : 'en');
  useEffect(() => {
    setLocalLang(language === 'hi' ? 'hi' : 'en');
  }, [language]);
  useEffect(() => {
    if (!isFullScreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isFullScreen]);
  const isHi = localLang === 'hi';
  const handleToggleMedium = (lng: 'en' | 'hi') => {
    setLocalLang(lng);
    onChangeLanguage?.(lng);
  };
  const activeToolMode = getToolAccessMode(activeTool, featureControls);
  // Mock Test & Chapter Quiz Engine state
  const [quizClass, setQuizClass] = useState<'all' | number>('all');
  const [quizStream, setQuizStream] = useState<'All' | 'Science' | 'Commerce' | 'Arts'>('All');
  const [quizSubject, setQuizSubject] = useState<string>('All');
  const [quizChapterTopic, setQuizChapterTopic] = useState<string>('All');
  const [quizMode, setQuizMode] = useState<'all' | 'mcq' | 'quiz'>('mcq');
  const [quizDifficulty, setQuizDifficulty] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');

  const baseBank = mcqs.filter((q) => {
    const clsOk = quizClass === 'all' || q.classNum === quizClass;
    const stOk = quizStream === 'All' || !q.stream || q.stream === 'General' || q.stream === quizStream;
    const subOk = quizSubject === 'All' || q.subject === quizSubject;
    const modeOk = quizMode === 'all' || (quizMode === 'quiz' ? Boolean(q.isQuiz) : !q.isQuiz);
    const diffOk = quizDifficulty === 'All' || q.difficulty === quizDifficulty;
    return clsOk && stOk && subOk && modeOk && diffOk;
  });

  const availableSubjects = Array.from(
    new Set(
      mcqs
        .filter((q) => (quizClass === 'all' || q.classNum === quizClass) && (quizStream === 'All' || !q.stream || q.stream === 'General' || q.stream === quizStream))
        .map((m) => m.subject)
    )
  ).sort((a, b) => a.localeCompare(b));

  const availableChapters = Array.from(
    new Set(baseBank.map((q) => q.chapterPackId || q.topic).filter(Boolean))
  );

  const filteredMcqs = baseBank.filter(
    (q) => quizChapterTopic === 'All' || (q.chapterPackId || q.topic) === quizChapterTopic
  );
  const quizSet = (filteredMcqs.length > 0 ? filteredMcqs : mcqs.slice(0, 20)).slice(
    0,
    quizChapterTopic === 'All' && quizSubject === 'All' ? 20 : 100
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning || submitted) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSubmitted(true);
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, submitted]);

  const currentQuestion = quizSet[currentIdx] || quizSet[0];
  const scoreCount = quizSet.filter((q) => answers[q.id] === q.correctIndex).length;

  const handleSubmitTest = () => {
    setSubmitted(true);
    setTimerRunning(false);
    onEarnCoins(scoreCount * 15 + 10);
  };

  const handleResetTest = () => {
    setAnswers({});
    setSubmitted(false);
    setCurrentIdx(0);
    setSecondsLeft(300);
    setTimerRunning(true);
  };

  // Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState<string[]>([]);
  const activeCard = INITIAL_FLASHCARDS[cardIdx];

  // Formulas Class 1-12 + Chapter-wise A-to-Z filter state
  const [formulaQuery, setFormulaQuery] = useState('');
  const [formulaSubject, setFormulaSubject] = useState<'All' | 'Mathematics' | 'Physics' | 'Chemistry' | 'Science' | 'Commerce'>('All');
  const [formulaClass, setFormulaClass] = useState<number | 'all'>('all');
  const [formulaChapter, setFormulaChapter] = useState<string>('All');
  const [expandedFormulaId, setExpandedFormulaId] = useState<string | null>(null);
  const [formulaPracticeRevealed, setFormulaPracticeRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (deepLink?.formulaSubject) {
      setFormulaSubject(deepLink.formulaSubject);
      setFormulaChapter('All');
    }
    if (deepLink?.formulaClass !== undefined) {
      setFormulaClass(deepLink.formulaClass);
      setFormulaChapter('All');
    }
  }, [deepLink]);

  const availableFormulaChapters = Array.from(
    new Set(
      FORMULAS.filter(
        (f) =>
          (formulaSubject === 'All' || f.subject === formulaSubject) &&
          (formulaClass === 'all' || f.classNum === formulaClass)
      )
        .map((f) => f.chapter || f.topic)
        .filter(Boolean)
    )
  ).sort((a, b) => a.localeCompare(b));

  const filteredFormulas = FORMULAS.filter((f) => {
    const subOk = formulaSubject === 'All' || f.subject === formulaSubject;
    const clsOk = formulaClass === 'all' || f.classNum === formulaClass;
    const chLabel = f.chapter || f.topic;
    const chOk = formulaChapter === 'All' || chLabel === formulaChapter;
    const q = formulaQuery.trim().toLowerCase();
    const qOk =
      !q ||
      f.name.toLowerCase().includes(q) ||
      (f.nameHi || '').toLowerCase().includes(q) ||
      f.subject.toLowerCase().includes(q) ||
      f.topic.toLowerCase().includes(q) ||
      (f.chapter || '').toLowerCase().includes(q) ||
      (f.chapterHi || '').toLowerCase().includes(q) ||
      f.expression.toLowerCase().includes(q);
    return subOk && clsOk && chOk && qOk;
  });

  // Periodic table (All 118 Elements) selection & filters
  const [selectedElement, setSelectedElement] = useState<ElementData>(PERIODIC_ELEMENTS[5]);
  const [periodicQuery, setPeriodicQuery] = useState('');
  const [periodicCategory, setPeriodicCategory] = useState<string>('All');

  const filteredPeriodicElements = PERIODIC_ELEMENTS.filter((el) => {
    const catOk = periodicCategory === 'All' || el.category === periodicCategory;
    const q = periodicQuery.trim().toLowerCase();
    const qOk =
      !q ||
      String(el.number) === q ||
      el.symbol.toLowerCase().includes(q) ||
      el.name.toLowerCase().includes(q) ||
      (el.nameHi || '').toLowerCase().includes(q) ||
      el.category.toLowerCase().includes(q);
    return catOk && qOk;
  });

  useEffect(() => {
    if (deepLink?.elementNum) {
      const found = PERIODIC_ELEMENTS.find((el) => el.number === deepLink.elementNum);
      if (found) setSelectedElement(found);
    }
  }, [deepLink]);

  // Pomodoro & Study Planner state
  const [pomoMode, setPomoMode] = useState<25 | 50 | 5>(25);
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoActive, setPomoActive] = useState(false);
  const [waterGlasses, setWaterGlasses] = useState(4);
  const [plannerTasks, setPlannerTasks] = useState([
    { id: 't1', label: 'Revise Light Reflection Ray Diagrams (30 min)', done: true },
    { id: 't2', label: 'Solve 20 Quadratic Equation MCQs', done: false },
    { id: 't3', label: 'Review 2025 Science Board PYQ Paper', done: false },
  ]);
  const [newTaskLabel, setNewTaskLabel] = useState('');

  useEffect(() => {
    if (!pomoActive) return;
    const id = setInterval(() => {
      setPomoSeconds((prev) => {
        if (prev <= 1) {
          setPomoActive(false);
          onEarnCoins(20);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [pomoActive, onEarnCoins]);

  const formatMmSs = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSelectTool = (nextTool: PracticeToolId) => {
    if (nextTool !== activeTool) {
      setToolHistory((prev) => [...prev.slice(-14), activeTool]);
    }
    setIsFullScreen(true);
    onChangeTool(nextTool);
  };

  const handlePracticeBack = () => {
    if (toolHistory.length > 0) {
      const prevTool = toolHistory[toolHistory.length - 1];
      setToolHistory((prev) => prev.slice(0, -1));
      onChangeTool(prevTool);
      return;
    }
    if (activeTool !== 'mock') {
      onChangeTool('mock');
      return;
    }
    if (onBack) {
      onBack();
    } else {
      onNavigateTab('home');
    }
  };

  const outerWrapperClass = isFullScreen
    ? 'fixed inset-0 z-50 bg-slate-50 dark:bg-slate-950 overflow-y-auto'
    : 'space-y-6';

  return (
    <div className={outerWrapperClass}>
      <div
        className={
          isFullScreen
            ? 'sticky top-0 z-20 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3 sm:px-6 lg:px-8 py-3'
            : ''
        }
      >
        <div
          className={`${
            isFullScreen ? 'w-full max-w-[1520px] mx-auto' : ''
          } flex flex-wrap items-center justify-between gap-2`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePracticeBack}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-extrabold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                {toolHistory.length > 0
                  ? 'Back to Previous Tool'
                  : activeTool !== 'mock'
                  ? 'Back to Mock Test'
                  : 'Back'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab('home')}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Home Dashboard
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              {([
                { id: 'en', label: 'EN' },
                { id: 'hi', label: 'हिन्दी' },
              ] as const).map((lng) => (
                <button
                  key={lng.id}
                  type="button"
                  onClick={() => handleToggleMedium(lng.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-extrabold cursor-pointer ${
                    localLang === lng.id
                      ? `${classTheme.accentBg} text-white`
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lng.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsFullScreen((fs) => !fs)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                isFullScreen
                  ? 'border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100'
                  : `${classTheme.accentBg} text-white`
              }`}
            >
              {isFullScreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{isFullScreen ? 'Exit Full Screen' : 'Full Screen'}</span>
            </button>
          </div>
        </div>
      </div>

      <div
        className={
          isFullScreen
            ? 'w-full max-w-[1520px] mx-auto px-3 sm:px-6 lg:px-8 py-5 space-y-6'
            : 'space-y-6'
        }
      >

      {/* Colorful Multi-Tool Switcher */}
      <div className="flex flex-wrap items-center gap-2 p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
        {[
          { id: 'mock', label: 'Mock Test', icon: Clock, activeGrad: 'from-emerald-500 to-teal-600' },
          { id: 'top_100_essential', label: 'Top 10 (100% Features)', icon: Sparkles, activeGrad: 'from-emerald-600 via-teal-500 to-sky-500' },
          { id: 'top_edu', label: 'Top 10 Edu Lab', icon: Sparkles, activeGrad: 'from-indigo-600 via-cyan-500 to-emerald-500' },
          { id: 'edu_30_plus', label: '52+ Edu Lab', icon: Sparkles, activeGrad: 'from-violet-600 via-fuchsia-500 to-amber-500' },
          { id: 'top_20_edu', label: '20 Top Features', icon: Award, activeGrad: 'from-rose-600 via-orange-500 to-amber-500' },
          { id: 'premium_12_suite', label: '12+ Premium Suite', icon: Sparkles, activeGrad: 'from-slate-900 via-indigo-700 to-amber-500' },
          { id: 'labs', label: 'Science Labs', icon: FlaskConical, activeGrad: 'from-orange-500 to-rose-600' },
          { id: 'geometry', label: 'Geometry & Graphs', icon: Shapes, activeGrad: 'from-blue-600 to-cyan-600' },
          { id: 'coding', label: 'Coding & Logic', icon: Code2, activeGrad: 'from-fuchsia-600 to-indigo-600' },
          { id: 'gk_atlas', label: 'India & GK Atlas', icon: Globe2, activeGrad: 'from-orange-500 to-amber-600' },
          { id: 'exam_studio', label: 'Marks & Writing', icon: FileText, activeGrad: 'from-emerald-500 to-lime-600' },
          { id: 'tables', label: 'Tables & Speed', icon: Grid3X3, activeGrad: 'from-indigo-500 to-blue-600' },
          { id: 'calculator', label: 'Sci-Calc & Units', icon: Calculator, activeGrad: 'from-cyan-500 to-sky-600' },
          { id: 'vocab', label: 'Vocab & Tenses', icon: BookA, activeGrad: 'from-violet-500 to-purple-600' },
          { id: 'flashcards', label: 'Flashcards', icon: Layers, activeGrad: 'from-fuchsia-500 to-pink-600' },
          { id: 'formulas', label: 'Class 1–12 Formulas', icon: Sigma, activeGrad: 'from-amber-500 to-orange-600' },
          { id: 'periodic', label: 'Periodic Table', icon: Atom, activeGrad: 'from-teal-500 to-cyan-600' },
          { id: 'pomodoro', label: 'Pomodoro', icon: Droplets, activeGrad: 'from-rose-500 to-pink-600' },
          { id: 'rewards', label: 'Ranks & Badges', icon: Trophy, activeGrad: 'from-yellow-500 to-amber-600' },
          { id: 'atlas', label: `${TOTAL_FEATURE_COUNT}+ Atlas`, icon: Sparkles, activeGrad: 'from-purple-600 to-fuchsia-600' },
        ]
          .filter((t) => getToolAccessMode(t.id as PracticeToolId, featureControls) !== 'disabled')
          .map((t) => {
            const Icon = t.icon;
            const isActive = activeTool === t.id;
            const mode = getToolAccessMode(t.id as PracticeToolId, featureControls);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTool(t.id as PracticeToolId)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? `bg-gradient-to-r ${t.activeGrad} text-white shadow-sm`
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
                {mode === 'pro' && !student.isPremium && <Lock className="w-3 h-3 opacity-80" />}
              </button>
            );
          })}
      </div>

      {activeToolMode === 'disabled' ? (
        <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-2">
          <p className="text-base font-bold text-slate-900 dark:text-slate-100">
            This Tool Is Paused by Admin
          </p>
          <p className="text-xs text-slate-500">
            Please pick another active tool above or check back once the Admin enables it.
          </p>
        </div>
      ) : activeToolMode === 'pro' && !student.isPremium ? (
        <div className="p-8 rounded-2xl border border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 text-center space-y-4">
          <Lock className="w-8 h-8 text-amber-500 mx-auto" />
          <p className="text-base font-bold text-slate-900 dark:text-slate-100">
            Saathi Pro Required for This Tool
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            The Admin has configured this module as Pro Only. Unlock instant access via Direct UPI.
          </p>
          {onGoPremium && (
            <button
              type="button"
              onClick={onGoPremium}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              Unlock with Direct UPI
            </button>
          )}
        </div>
      ) : (
        <>
          {/* TOOL 1: TIMED MOCK TEST */}
          {activeTool === 'mock' && currentQuestion && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {isHi ? `प्रश्न ${currentIdx + 1} / ${quizSet.length}` : `Question ${currentIdx + 1} of ${quizSet.length}`} · {currentQuestion.subject} · {currentQuestion.difficulty}
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {isHi ? 'बोर्ड मॉक टेस्ट एवं MCQ सिम्युलेटर' : 'Board Mock Test Simulator'}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {/* Hindi / English Medium Selector */}
                <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                  {([
                    { id: 'en', label: 'English' },
                    { id: 'hi', label: 'हिन्दी' },
                  ] as const).map((lng) => (
                    <button
                      key={lng.id}
                      type="button"
                      onClick={() => handleToggleMedium(lng.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                        localLang === lng.id
                          ? `${classTheme.accentBg} text-white`
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {lng.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono tabular-nums text-sm font-bold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100">
                  {formatMmSs(secondsLeft)}
                </span>
                {!timerRunning && !submitted && (
                  <button
                    type="button"
                    onClick={() => setTimerRunning(true)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white cursor-pointer ${classTheme.accentBg}`}
                  >
                    {isHi ? 'टाइमर शुरू करें' : 'Start Timer'}
                  </button>
                )}
              </div>
            </div>

            {submitted ? (
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {isHi ? 'परीक्षा परिणाम विश्लेषण' : 'Exam Result Analysis'}
                    </p>
                    <p className="text-2xl font-extrabold tabular-nums text-slate-900 dark:text-slate-100">
                      {scoreCount} / {quizSet.length} {isHi ? 'सही' : 'Correct'} ({Math.round((scoreCount / quizSet.length) * 100)}%)
                    </p>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      <span>+{scoreCount * 15 + 10} Saathi Coins earned!</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetTest}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer ${classTheme.accentBg}`}
                  >
                    {isHi ? 'पुनः परीक्षा दें' : 'Retake Test'}
                  </button>
                </div>

                <AdSenseSlot placement="quiz" adsenseConfig={adsenseConfig} />

                <div className="space-y-4">
                  {quizSet.map((q, idx) => {
                    const userPick = answers[q.id];
                    const correct = userPick === q.correctIndex;
                    const qOpts = isHi && q.optionsHi ? q.optionsHi : q.options;
                    return (
                      <div key={q.id} className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                            {idx + 1}. {isHi && q.questionHi ? q.questionHi : q.question}
                          </p>
                          {correct ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                          )}
                        </div>
                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          {isHi ? 'आपका उत्तर:' : 'Your answer:'}{' '}
                          <span className="font-bold">{userPick !== undefined ? qOpts[userPick] : isHi ? 'छोड़ा गया' : 'Skipped'}</span> ·{' '}
                          {isHi ? 'सही उत्तर:' : 'Correct:'}{' '}
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">{qOpts[q.correctIndex]}</span>
                        </p>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                          {isHi && q.explanationHi ? q.explanationHi : q.explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <p className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 leading-relaxed">
                  {isHi && currentQuestion.questionHi ? currentQuestion.questionHi : currentQuestion.question}
                </p>

                <div className="space-y-3">
                  {(isHi && currentQuestion.optionsHi ? currentQuestion.optionsHi : currentQuestion.options).map((opt, oi) => {
                    const selected = answers[currentQuestion.id] === oi;
                    return (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => {
                          if (!timerRunning) setTimerRunning(true);
                          setAnswers((prev) => ({ ...prev, [currentQuestion.id]: oi }));
                        }}
                        className={`w-full text-left px-5 py-4 rounded-xl border text-sm sm:text-base font-bold transition-colors cursor-pointer ${
                          selected
                            ? `${classTheme.accentBorder} bg-sky-50/70 dark:bg-sky-950/40 text-slate-900 dark:text-slate-100`
                            : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <span className="font-mono mr-2.5 text-sm font-extrabold text-slate-500">
                          {String.fromCharCode(65 + oi)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                  >
                    {isHi ? 'पिछला प्रश्न' : 'Previous'}
                  </button>
                  <div className="flex items-center gap-2">
                    {currentIdx < quizSet.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setCurrentIdx((i) => Math.min(quizSet.length - 1, i + 1))}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer ${classTheme.accentBg}`}
                      >
                        {isHi ? 'सहेजें और आगे बढ़ें' : 'Save & Next'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSubmitTest}
                        className="px-5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                      >
                        {isHi ? 'परीक्षा सबमिट करें' : 'Submit Exam'}
                      </button>
                    )}
                  </div>
                </div>

                <AdSenseSlot placement="mcq" adsenseConfig={adsenseConfig} />
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                {isHi ? 'प्रैक्टिस मोड चुनें' : 'Practice Mode (20 MCQ vs 20 Quiz)'}
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {([
                  { id: 'mcq', label: isHi ? '20 MCQ' : 'Chapter MCQs' },
                  { id: 'quiz', label: isHi ? '20 क्विज़' : 'Chapter Quiz' },
                  { id: 'all', label: isHi ? 'सभी' : 'Mixed' },
                ] as const).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setQuizMode(m.id);
                      setCurrentIdx(0);
                      setSubmitted(false);
                    }}
                    className={`py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                      quizMode === m.id
                        ? `${classTheme.accentBg} text-white border-transparent`
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Class
                </label>
                <select
                  value={quizClass}
                  onChange={(e) => {
                    const v = e.target.value;
                    setQuizClass(v === 'all' ? 'all' : Number(v));
                    setQuizSubject('All');
                    setQuizChapterTopic('All');
                    setCurrentIdx(0);
                    setSubmitted(false);
                  }}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="all">All (9–12)</option>
                  <option value={9}>Class 9</option>
                  <option value={10}>Class 10</option>
                  <option value={11}>Class 11</option>
                  <option value={12}>Class 12</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Stream (11–12)
                </label>
                <select
                  value={quizStream}
                  onChange={(e) => {
                    setQuizStream(e.target.value as 'All' | 'Science' | 'Commerce' | 'Arts');
                    setQuizSubject('All');
                    setQuizChapterTopic('All');
                    setCurrentIdx(0);
                    setSubmitted(false);
                  }}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="All">All Streams</option>
                  <option value="Science">Science</option>
                  <option value="Commerce">Commerce</option>
                  <option value="Arts">Arts</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Filter Subject Bank
              </label>
              <select
                value={quizSubject}
                onChange={(e) => {
                  setQuizSubject(e.target.value);
                  setQuizChapterTopic('All');
                  setCurrentIdx(0);
                  setSubmitted(false);
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
              >
                {['All', ...availableSubjects].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {availableChapters.length > 0 && (
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {isHi ? 'अध्याय / सेट चुनें (20 प्रश्न प्रति अध्याय)' : 'Chapter Set (20 Questions / Chapter)'}
                </label>
                <select
                  value={quizChapterTopic}
                  onChange={(e) => {
                    setQuizChapterTopic(e.target.value);
                    setCurrentIdx(0);
                    setSubmitted(false);
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="All">{isHi ? 'सभी अध्याय (शीर्ष 20 प्रश्न)' : 'All Sets (Top 20 Preview)'}</option>
                  {availableChapters.map((ch) => (
                    <option key={ch} value={ch}>
                      {ch}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Difficulty Level Selector
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['All', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => {
                      setQuizDifficulty(diff);
                      setCurrentIdx(0);
                      setSubmitted(false);
                      setAnswers({});
                    }}
                    className={`py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      quizDifficulty === diff
                        ? `${classTheme.accentBg} text-white border-transparent`
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Question Palette
              </p>
              <div className="grid grid-cols-5 gap-2">
                {quizSet.map((q, idx) => {
                  const answered = answers[q.id] !== undefined;
                  const active = idx === currentIdx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-10 rounded-lg text-xs font-mono tabular-nums font-bold border transition-colors cursor-pointer ${
                        active
                          ? `${classTheme.accentClass} text-white border-transparent`
                          : answered
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {!submitted && (
              <button
                type="button"
                onClick={handleSubmitTest}
                className="w-full py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Finish & View Score
              </button>
            )}
          </aside>
        </div>
      )}

      {/* TOOL 2: FLASHCARDS */}
      {activeTool === 'flashcards' && activeCard && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>
              {isHi ? `कार्ड ${cardIdx + 1} / ${INITIAL_FLASHCARDS.length}` : `Card ${cardIdx + 1} of ${INITIAL_FLASHCARDS.length}`} ·{' '}
              {activeCard.subject} · {isHi && activeCard.topicHi ? activeCard.topicHi : activeCard.topic}
            </span>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                {(['en', 'hi'] as const).map((lng) => (
                  <button
                    key={lng}
                    type="button"
                    onClick={() => handleToggleMedium(lng)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                      localLang === lng ? `${classTheme.accentBg} text-white` : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lng === 'en' ? 'English' : 'हिन्दी'}
                  </button>
                ))}
              </div>
              <span>{isHi ? 'याद हुए:' : 'Mastered:'} {knownCards.length}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full min-h-[240px] p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center flex flex-col items-center justify-center gap-4 hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
          >
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {flipped
                ? isHi ? 'उत्तर / अवधारणा' : 'Answer / Concept'
                : isHi ? 'प्रश्न (उत्तर देखने के लिए टैप करें)' : 'Question Prompt (Tap to Flip)'}
            </p>
            <p className="text-xl font-bold text-slate-900 dark:text-slate-100 leading-relaxed max-w-lg">
              {flipped
                ? isHi && activeCard.backHi ? activeCard.backHi : activeCard.back
                : isHi && activeCard.frontHi ? activeCard.frontHi : activeCard.front}
            </p>
          </button>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i - 1 + INITIAL_FLASHCARDS.length) % INITIAL_FLASHCARDS.length);
              }}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {isHi ? 'पिछला कार्ड' : 'Previous Card'}
            </button>
            <button
              type="button"
              onClick={() => {
                if (!knownCards.includes(activeCard.id)) {
                  setKnownCards((prev) => [...prev, activeCard.id]);
                  onEarnCoins(10);
                }
                setFlipped(false);
                setCardIdx((i) => (i + 1) % INITIAL_FLASHCARDS.length);
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              {isHi ? 'समझ आ गया (+10 कॉइन्स)' : 'Got It (+10 Coins)'}
            </button>
          </div>
        </div>
      )}

      {/* TOOL 3: FORMULA BOOK (CLASS 1 TO 12 COMPLETE A-TO-Z CHAPTER-WISE — HINDI & ENGLISH) */}
      {activeTool === 'formulas' && (
        <div className="space-y-5">
          {/* Header Banner + English/Hindi Toggle */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Sigma className="w-5 h-5" />
                <span>
                  {isHi
                    ? 'कक्षा 1 से 12 संपूर्ण A-to-Z अध्याय-वार सूत्र बैंक'
                    : 'Class 1 to 12 Complete A–Z Chapter-Wise Formula Box'}
                </span>
              </h2>
              <p className="text-xs text-amber-50 mt-1">
                {isHi
                  ? 'कक्षा 1 से 12 तक हर अध्याय का A-to-Z सूत्र, अर्थ, मात्रक, उदाहरण और सामान्य गलतियाँ'
                  : 'All Classes (1–12) A–Z Chapter Formulas with Meaning, Units, Derivations, Examples & Mistakes'}
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-black/20">
              {(['en', 'hi'] as const).map((lng) => (
                <button
                  key={lng}
                  type="button"
                  onClick={() => handleToggleMedium(lng)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                    localLang === lng ? 'bg-yellow-300 text-slate-950' : 'text-white hover:bg-white/15'
                  }`}
                >
                  {lng === 'en' ? 'English' : 'हिन्दी'}
                </button>
              ))}
            </div>
          </div>

          {/* Subject Pills + Class 1-12 Pills + Chapter Select + Search */}
          <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {([
                  { id: 'All', labelEn: 'All Subjects', labelHi: 'सभी विषय' },
                  { id: 'Mathematics', labelEn: 'Maths Formula', labelHi: 'गणित (Maths)' },
                  { id: 'Physics', labelEn: 'Physics Formula', labelHi: 'भौतिकी (Physics)' },
                  { id: 'Chemistry', labelEn: 'Chemistry Formula', labelHi: 'रसायन (Chemistry)' },
                  { id: 'Science', labelEn: 'EVS / Science (1–5)', labelHi: 'विज्ञान (कक्षा 1–5)' },
                  { id: 'Commerce', labelEn: 'Commerce / Eco', labelHi: 'वाणिज्य / अर्थशास्त्र' },
                ] as const).map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setFormulaSubject(sub.id);
                      setFormulaChapter('All');
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                      formulaSubject === sub.id
                        ? `${classTheme.accentBg} text-white`
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {isHi ? sub.labelHi : sub.labelEn}
                  </button>
                ))}
              </div>

              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {filteredFormulas.length} {isHi ? 'सूत्र उपलब्ध' : 'formulas shown'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setFormulaClass('all');
                  setFormulaChapter('All');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  formulaClass === 'all'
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
                    setFormulaClass(cls);
                    setFormulaChapter('All');
                  }}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    formulaClass === cls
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
                value={formulaChapter}
                onChange={(e) => setFormulaChapter(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100"
              >
                <option value="All">{isHi ? 'सभी अध्याय A–Z (All Chapters)' : 'All Chapters A–Z'}</option>
                {availableFormulaChapters.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={formulaQuery}
                  onChange={(e) => setFormulaQuery(e.target.value)}
                  placeholder={
                    isHi
                      ? 'अध्याय, सूत्र या विषय खोजें (जैसे: जोड़, क्षेत्रफल, ओम, मोल)...'
                      : 'Search formula by name, chapter A–Z, class, or expression...'
                  }
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFormulas.map((f) => {
              const isExpanded = expandedFormulaId === f.id;
              return (
                <div
                  key={f.id}
                  className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300">
                        {f.subject} {f.classNum ? `· ${isHi ? `कक्षा ${f.classNum}` : `Class ${f.classNum}`}` : ''}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate max-w-[180px]">
                        {isHi ? f.chapterHi || f.topicHi || f.topic : f.chapter || f.topic}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {isHi && f.nameHi ? f.nameHi : f.name}
                    </h3>
                    <div className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 break-words">
                      {f.expression}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {isHi && f.variablesHi ? f.variablesHi : f.variables}
                    </p>

                    {isExpanded && (
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                        {f.meaning && (
                          <p className="text-slate-700 dark:text-slate-300">
                            <strong>{isHi ? 'अर्थ:' : 'Meaning:'}</strong> {isHi && f.meaningHi ? f.meaningHi : f.meaning}
                          </p>
                        )}
                        {f.units && (
                          <p className="text-slate-700 dark:text-slate-300">
                            <strong>{isHi ? 'मात्रक:' : 'Units:'}</strong> {f.units}
                          </p>
                        )}
                        {f.derivation && (
                          <p className="text-slate-700 dark:text-slate-300">
                            <strong>{isHi ? 'व्युत्पत्ति:' : 'Derivation:'}</strong> {isHi && f.derivationHi ? f.derivationHi : f.derivation}
                          </p>
                        )}
                        {f.solvedExample && (
                          <p className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200">
                            <strong>{isHi ? 'उदाहरण:' : 'Solved Example:'}</strong> {isHi && f.solvedExampleHi ? f.solvedExampleHi : f.solvedExample}
                          </p>
                        )}
                        {f.commonMistake && (
                          <p className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200">
                            <strong>{isHi ? 'सामान्य गलती:' : 'Common Mistake:'}</strong> {isHi && f.commonMistakeHi ? f.commonMistakeHi : f.commonMistake}
                          </p>
                        )}
                        {f.practiceQuestion && (
                          <div className="p-2 rounded-lg bg-sky-50 dark:bg-sky-950/30 text-sky-900 dark:text-sky-200 space-y-1">
                            <p><strong>Practice:</strong> {f.practiceQuestion}</p>
                            {formulaPracticeRevealed[f.id] ? (
                              <p className="font-bold text-emerald-700 dark:text-emerald-300">Answer: {f.practiceAnswer}</p>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setFormulaPracticeRevealed((p) => ({ ...p, [f.id]: true }))}
                                className="text-[11px] font-bold underline cursor-pointer"
                              >
                                Show Answer
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedFormulaId(isExpanded ? null : f.id)}
                    className="mt-2 w-full py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    {isExpanded
                      ? isHi ? 'विवरण छुपाएँ' : 'Hide Breakdown'
                      : isHi ? 'अर्थ, उदाहरण व प्रैक्टिस देखें' : 'Meaning, Example & Practice'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TOOL 4: INTERACTIVE PERIODIC TABLE (ALL 118 ELEMENTS — HINDI & ENGLISH) */}
      {activeTool === 'periodic' && (
        <div className="space-y-5">
          {/* Home > Features > Chemistry > Periodic Table Navigation Bar */}
          <nav
            aria-label="Chemistry Periodic Table Navigation"
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/70 dark:bg-teal-950/30 text-xs font-bold"
          >
            <div className="flex flex-wrap items-center gap-1.5 text-slate-700 dark:text-slate-200">
              <button
                type="button"
                onClick={() => onNavigateTab('home')}
                className="px-2.5 py-1 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-teal-700 dark:text-teal-300 cursor-pointer"
              >
                {isHi ? 'होम (Home)' : 'Home'}
              </button>
              <span className="text-slate-400">›</span>
              <button
                type="button"
                onClick={() => onNavigateTab('features')}
                className="px-2.5 py-1 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-teal-700 dark:text-teal-300 cursor-pointer"
              >
                {isHi ? 'फ़ीचर्स (Features)' : 'Features'}
              </button>
              <span className="text-slate-400">›</span>
              <button
                type="button"
                onClick={() => {
                  setFormulaSubject('Chemistry');
                  handleSelectTool('formulas');
                }}
                className="px-2.5 py-1 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-teal-700 dark:text-teal-300 cursor-pointer"
              >
                {isHi ? 'रसायन (Chemistry)' : 'Chemistry'}
              </button>
              <span className="text-slate-400">›</span>
              <span className="px-2.5 py-1 rounded-lg bg-teal-600 text-white">
                {isHi ? 'आवर्त सारणी (118 तत्व)' : 'Periodic Table (118 Elements)'}
              </span>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              {(['en', 'hi'] as const).map((lng) => (
                <button
                  key={lng}
                  type="button"
                  onClick={() => handleToggleMedium(lng)}
                  className={`px-3 py-1 rounded-lg text-xs font-extrabold cursor-pointer ${
                    localLang === lng ? `${classTheme.accentBg} text-white` : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lng === 'en' ? 'English' : 'हिन्दी'}
                </button>
              ))}
            </div>
          </nav>

          {/* Header & Filters for all 118 Elements */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-teal-500 via-cyan-600 to-indigo-600 text-white space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Atom className="w-5 h-5" />
                  <span>
                    {isHi
                      ? 'संपूर्ण आधुनिक आवर्त सारणी — सभी 118 तत्व (हिन्दी एवं अंग्रेज़ी)'
                      : 'Complete Modern Periodic Table — All 118 Elements (Hindi & English)'}
                  </span>
                </h2>
                <p className="text-xs text-cyan-50 mt-1">
                  {isHi
                    ? 'हाइड्रोजन (1) से ऑगनेसन (118) तक प्रत्येक तत्व का परमाणु भार, इलेक्ट्रॉनिक विन्यास और उपयोग जानें'
                    : 'Tap any element from Hydrogen (1) to Oganesson (118) to inspect atomic mass, configuration & daily uses'}
                </p>
              </div>
              <span className="px-3.5 py-1.5 rounded-xl bg-white/20 text-xs font-extrabold tabular-nums">
                {filteredPeriodicElements.length} / {PERIODIC_ELEMENTS.length} {isHi ? 'तत्व' : 'Elements'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-auto sm:flex-1 sm:min-w-[220px] min-w-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={periodicQuery}
                  onChange={(e) => setPeriodicQuery(e.target.value)}
                  placeholder={
                    isHi
                      ? 'तत्व खोजें (जैसे: Carbon, कार्बन, Fe, 79)...'
                      : 'Search element by #, symbol, English or Hindi name...'
                  }
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-xs font-medium"
                />
              </div>
              <select
                value={periodicCategory}
                onChange={(e) => setPeriodicCategory(e.target.value)}
                className="px-3 py-2 rounded-xl bg-white text-slate-900 text-xs font-bold"
              >
                {[
                  'All',
                  'Nonmetal',
                  'Noble Gas',
                  'Alkali Metal',
                  'Alkaline Earth',
                  'Metalloid',
                  'Halogen',
                  'Transition Metal',
                  'Post-Transition',
                  'Lanthanide',
                  'Actinide',
                ].map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? (isHi ? 'सभी श्रेणियाँ (All 118)' : 'All Categories (118)') : cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2.5 max-h-[680px] overflow-y-auto pr-1">
              {filteredPeriodicElements.map((el) => {
                const active = selectedElement.number === el.number;
                const catTint: Record<ElementData['category'], string> = {
                  Nonmetal: 'border-sky-200 dark:border-sky-800/70 bg-sky-50/75 dark:bg-sky-950/35',
                  'Noble Gas': 'border-fuchsia-200 dark:border-fuchsia-800/70 bg-fuchsia-50/75 dark:bg-fuchsia-950/35',
                  'Alkali Metal': 'border-rose-200 dark:border-rose-800/70 bg-rose-50/75 dark:bg-rose-950/35',
                  'Alkaline Earth': 'border-orange-200 dark:border-orange-800/70 bg-orange-50/75 dark:bg-orange-950/35',
                  Metalloid: 'border-teal-200 dark:border-teal-800/70 bg-teal-50/75 dark:bg-teal-950/35',
                  Halogen: 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/75 dark:bg-emerald-950/35',
                  'Transition Metal': 'border-amber-200 dark:border-amber-800/70 bg-amber-50/75 dark:bg-amber-950/35',
                  'Post-Transition': 'border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/75 dark:bg-indigo-950/35',
                  Lanthanide: 'border-pink-200 dark:border-pink-800/70 bg-pink-50/75 dark:bg-pink-950/35',
                  Actinide: 'border-violet-200 dark:border-violet-800/70 bg-violet-50/75 dark:bg-violet-950/35',
                };
                return (
                  <button
                    key={el.number}
                    type="button"
                    onClick={() => setSelectedElement(el)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? `bg-gradient-to-br ${classTheme.heroGradient} text-white border-transparent shadow-sm`
                        : `${catTint[el.category]} hover:scale-[1.02]`
                    }`}
                  >
                    <p className={`text-[11px] font-mono tabular-nums ${active ? 'text-white/85' : 'text-slate-500 dark:text-slate-400'}`}>
                      {el.number}
                    </p>
                    <p className={`text-xl font-extrabold ${active ? 'text-white' : 'text-slate-900 dark:text-slate-100'}`}>
                      {el.symbol}
                    </p>
                    <p className={`text-xs truncate font-semibold ${active ? 'text-white/95' : 'text-slate-700 dark:text-slate-300'}`}>
                      {isHi && el.nameHi ? el.nameHi : el.name}
                    </p>
                    <p className={`text-[10px] truncate ${active ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'}`}>
                      {isHi ? el.name : el.nameHi || ''}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-4 lg:sticky lg:top-20 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-4xl font-extrabold text-slate-900 dark:text-slate-100">
                  {selectedElement.symbol}
                </span>
                <span className="font-mono tabular-nums text-sm font-semibold text-slate-500">
                  {isHi ? `परमाणु क्रमांक #${selectedElement.number}` : `Atomic #${selectedElement.number}`}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {isHi && selectedElement.nameHi
                    ? `${selectedElement.nameHi} (${selectedElement.name})`
                    : `${selectedElement.name}${selectedElement.nameHi ? ` (${selectedElement.nameHi})` : ''}`}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {isHi && selectedElement.categoryHi ? selectedElement.categoryHi : selectedElement.category} ·{' '}
                  {isHi ? `समूह ${selectedElement.group} · आवर्त ${selectedElement.period}` : `Group ${selectedElement.group} · Period ${selectedElement.period}`}
                  {selectedElement.block ? ` · ${selectedElement.block}-block` : ''}
                </p>
              </div>
              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">{isHi ? 'परमाणु भार (Atomic Mass)' : 'Atomic Mass'}</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">{selectedElement.mass} u</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400">{isHi ? 'इलेक्ट्रॉनिक विन्यास' : 'Electron Configuration'}</span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 text-right">{selectedElement.config}</span>
                </div>
                {(selectedElement.usesEn || selectedElement.usesHi) && (
                  <div className="p-3 rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-800/50 space-y-1">
                    <p className="text-[11px] font-bold text-teal-700 dark:text-teal-300">
                      {isHi ? 'प्रमुख उपयोग एवं विशेषता' : 'Key Uses & Exam Fact'}
                    </p>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {isHi && selectedElement.usesHi ? selectedElement.usesHi : selectedElement.usesEn}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 5: POMODORO & STUDY PLANNER */}
      {activeTool === 'pomodoro' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-6 text-center">
            <div className="flex items-center justify-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit mx-auto">
              {[
                { mins: 25 as const, label: 'Focus 25m' },
                { mins: 50 as const, label: 'Deep 50m' },
                { mins: 5 as const, label: 'Break 5m' },
              ].map((m) => (
                <button
                  key={m.mins}
                  type="button"
                  onClick={() => {
                    setPomoActive(false);
                    setPomoMode(m.mins);
                    setPomoSeconds(m.mins * 60);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    pomoMode === m.mins
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="font-mono tabular-nums text-5xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight py-4">
              {formatMmSs(pomoSeconds)}
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setPomoActive((a) => !a)}
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold text-white flex items-center gap-2 cursor-pointer ${classTheme.accentBg}`}
              >
                {pomoActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{pomoActive ? 'Pause' : 'Start Focus'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPomoActive(false);
                  setPomoSeconds(pomoMode * 60);
                }}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-sky-500" />
                <span>Hydration Tracker: {waterGlasses}/8 glasses</span>
              </span>
              <button
                type="button"
                onClick={() => setWaterGlasses((g) => Math.min(12, g + 1))}
                className="px-3 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 font-semibold cursor-pointer"
              >
                +1 Glass
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Daily Study Timetable & Habit Checklist
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newTaskLabel.trim()) return;
                setPlannerTasks((prev) => [
                  ...prev,
                  { id: `t-${Date.now()}`, label: newTaskLabel.trim(), done: false },
                ]);
                setNewTaskLabel('');
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={newTaskLabel}
                onChange={(e) => setNewTaskLabel(e.target.value)}
                placeholder="Add study goal (e.g., Revise Chapter 4 Physics numericals)..."
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
              />
              <button
                type="submit"
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer ${classTheme.accentBg}`}
              >
                Add Goal
              </button>
            </form>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {plannerTasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() =>
                    setPlannerTasks((prev) =>
                      prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t))
                    )
                  }
                  className="w-full py-3 flex items-center gap-3 text-left cursor-pointer"
                >
                  <CheckCircle2
                    className={`w-5 h-5 shrink-0 ${
                      task.done ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'
                    }`}
                  />
                  <span
                    className={`text-sm ${
                      task.done
                        ? 'line-through text-slate-400 dark:text-slate-500'
                        : 'text-slate-800 dark:text-slate-200 font-medium'
                    }`}
                  >
                    {task.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* EXTRA INTERACTIVE TOOLS SUITE */}
      {['tables', 'calculator', 'vocab', 'labs', 'rewards', 'atlas'].includes(activeTool) && (
        <ExtraToolsSuite
          activeTool={activeTool}
          classTheme={classTheme}
          student={student}
          onEarnCoins={onEarnCoins}
          onNavigateTab={onNavigateTab}
          onSelectTool={onChangeTool}
          deepLink={deepLink}
        />
      )}

      {/* MEGA 540+ NEW FEATURES SUITE */}
      {['geometry', 'coding', 'gk_atlas', 'exam_studio'].includes(activeTool) && (
        <MegaFeatureSuite
          activeTool={activeTool}
          classTheme={classTheme}
          student={student}
          language={language}
          onChangeLanguage={onChangeLanguage}
          onEarnCoins={onEarnCoins}
          deepLink={deepLink}
        />
      )}

      {/* TOP 10 BEST EDUCATIONAL FEATURES LAB */}
      {activeTool === 'top_edu' && (
        <TopTenEduSuite classTheme={classTheme} onEarnCoins={onEarnCoins} deepLink={deepLink} />
      )}

      {/* 52+ BEST ATTRACTIVE EDUCATIONAL FEATURES LAB */}
      {activeTool === 'edu_30_plus' && (
        <FiftyPlusEduSuite classTheme={classTheme} onEarnCoins={onEarnCoins} deepLink={deepLink} />
      )}

      {/* 20 TOP EDUCATIONAL BOOSTERS LAB */}
      {activeTool === 'top_20_edu' && (
        <TopTwentyFeaturesSuite classTheme={classTheme} onEarnCoins={onEarnCoins} deepLink={deepLink} />
      )}

      {/* 12+ PREMIUM TOPPERS SPECIAL SUITE */}
      {activeTool === 'premium_12_suite' && (
        <PremiumTopTwelveSuite
          classTheme={classTheme}
          student={student}
          language={language}
          onChangeLanguage={onChangeLanguage}
          onEarnCoins={onEarnCoins}
          deepLink={deepLink}
        />
      )}

      {/* TOP FEATURES 100% — 10 ESSENTIAL BOARD TOOLS */}
      {activeTool === 'top_100_essential' && (
        <TopHundredPercentFeaturesSuite
          classTheme={classTheme}
          student={student}
          language={language}
          onEarnCoins={onEarnCoins}
          deepLink={deepLink}
        />
      )}
        </>
      )}
      </div>
    </div>
  );
};
