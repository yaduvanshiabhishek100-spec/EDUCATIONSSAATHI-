import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Brain,
  CalendarClock,
  CheckCircle2,
  FileSpreadsheet,
  GitBranch,
  Layers,
  Mic,
  MicOff,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Sparkles,
  Target,
  Volume2,
  XCircle,
} from 'lucide-react';
import { getSubjectsForClass } from '../../data/curriculum.ts';
import { apiUrl } from '../../lib/api.ts';
import type {
  AdvancedFeatureId,
  ChapterNote,
  ClassTheme,
  FeatureControlConfig,
  LanguageMode,
  McqQuestion,
  RevisionPlanItem,
  StudentAccount,
} from '../../types.ts';

export interface StudentTelemetryPayload {
  totalAttempts: number;
  correctCount: number;
  overallAccuracy: number;
  avgTimeSec: number;
  topicStats: Array<{ subject: string; chapter: string; topic: string; total: number; correct: number; accuracy: number; avgSec: number }>;
  weakTopics: Array<{ subject: string; chapter: string; topic: string; total: number; correct: number; accuracy: number; avgSec: number }>;
  strongTopics: Array<{ subject: string; chapter: string; topic: string; total: number; correct: number; accuracy: number; avgSec: number }>;
  revisions: RevisionPlanItem[];
  certificates: Array<{
    id: string;
    certificateId: string;
    studentName: string;
    classNum: number;
    board: string;
    subject: string;
    chapterOrCourse: string;
    accuracyPercent: number;
    issuedAt: string;
    status: 'valid' | 'revoked';
  }>;
  badges: string[];
  readinessScore: number;
  readinessDisclaimer: string;
}

interface AiLearningPart1Props {
  activeTool: AdvancedFeatureId;
  onSelectTool: (id: AdvancedFeatureId) => void;
  language: LanguageMode;
  classTheme: ClassTheme;
  student: StudentAccount;
  notes: ChapterNote[];
  mcqs: McqQuestion[];
  completedChapterIds: string[];
  telemetry: StudentTelemetryPayload | null;
  onLogQuizAttempt: (item: {
    subject: string;
    chapter: string;
    topic: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    correct: boolean;
    timeSpentSec: number;
  }) => Promise<void>;
  onRefreshTelemetry: () => Promise<void>;
  featureControls: FeatureControlConfig;
  onEarnCoins: (coins: number) => void;
}

export const AiLearningPart1: React.FC<AiLearningPart1Props> = ({
  activeTool,
  onSelectTool,
  language,
  classTheme,
  student,
  notes,
  mcqs,
  completedChapterIds,
  telemetry,
  onLogQuizAttempt,
  onRefreshTelemetry,
  featureControls,
  onEarnCoins,
}) => {
  const isHi = language === 'hi';
  const subjects = useMemo(() => getSubjectsForClass(student.classNum, student.stream), [student.classNum, student.stream]);
  const [selectedSubject, setSelectedSubject] = useState<string>(subjects[0] || 'Science');
  const [chapterInput, setChapterInput] = useState<string>(notes[0]?.title || 'Light - Reflection and Refraction');
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // #2 Adaptive Learning state
  const [adaptiveDiff, setAdaptiveDiff] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [adaptiveIndex, setAdaptiveIndex] = useState(0);
  const [adaptiveStreak, setAdaptiveStreak] = useState(0);
  const [adaptiveFeedback, setAdaptiveFeedback] = useState<{ correct: boolean; explanation: string; nextRule: string } | null>(null);
  const questionStartRef = useRef<number>(Date.now());

  const adaptivePool = useMemo(() => {
    const bySub = mcqs.filter((m) => m.subject === selectedSubject || selectedSubject === 'All');
    const byDiff = bySub.filter((m) => m.difficulty === adaptiveDiff);
    if (byDiff.length > 0) return byDiff;
    return bySub.length > 0 ? bySub : mcqs;
  }, [mcqs, selectedSubject, adaptiveDiff]);

  const currentAdaptiveQ = adaptivePool[adaptiveIndex % Math.max(1, adaptivePool.length)];

  const handleAdaptiveAnswer = async (optIdx: number) => {
    if (!currentAdaptiveQ || adaptiveFeedback) return;
    const isCorrect = optIdx === currentAdaptiveQ.correctIndex;
    const elapsed = Math.max(2, Math.round((Date.now() - questionStartRef.current) / 1000));
    const nextStreak = isCorrect ? adaptiveStreak + 1 : 0;
    setAdaptiveStreak(nextStreak);

    let nextDiff = adaptiveDiff;
    let nextRule = isHi ? 'उसी स्तर पर अभ्यास जारी रखें।' : 'Maintaining current difficulty level.';
    if (isCorrect && nextStreak >= 2 && adaptiveDiff !== 'Hard') {
      nextDiff = adaptiveDiff === 'Easy' ? 'Medium' : 'Hard';
      nextRule = isHi
        ? `लगातार ${nextStreak} सही उत्तर! कठिनाई स्तर बढ़कर ${nextDiff} हो गया।`
        : `${nextStreak} correct in a row! Difficulty adapted UP to ${nextDiff}.`;
    } else if (!isCorrect && adaptiveDiff !== 'Easy') {
      nextDiff = adaptiveDiff === 'Hard' ? 'Medium' : 'Easy';
      nextRule = isHi
        ? `कोई बात नहीं — बुनियादी समझ मज़बूत करने के लिए स्तर ${nextDiff} किया गया।`
        : `Incorrect answer logged — Difficulty adapted DOWN to ${nextDiff} with extra practice.`;
    }

    setAdaptiveFeedback({
      correct: isCorrect,
      explanation: isHi && currentAdaptiveQ.explanationHi ? currentAdaptiveQ.explanationHi : currentAdaptiveQ.explanation,
      nextRule,
    });
    if (isCorrect) onEarnCoins(10);
    await onLogQuizAttempt({
      subject: currentAdaptiveQ.subject,
      chapter: currentAdaptiveQ.topic,
      topic: currentAdaptiveQ.topic,
      difficulty: currentAdaptiveQ.difficulty,
      correct: isCorrect,
      timeSpentSec: elapsed,
    });
    if (nextDiff !== adaptiveDiff) {
      setAdaptiveDiff(nextDiff);
    }
  };

  // #3 Smart Revision Scheduler state
  const [revSubject, setRevSubject] = useState(subjects[0] || 'Science');
  const [revChapter, setRevChapter] = useState('');
  const [savingRev, setSavingRev] = useState(false);

  const handleRevisionAction = async (payload: { action: 'add' | 'complete'; revisionId?: string; subject?: string; chapter?: string }) => {
    setSavingRev(true);
    try {
      await fetch(apiUrl(`/api/student/${encodeURIComponent(student.id)}/revision`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      await onRefreshTelemetry();
      if (payload.action === 'complete') onEarnCoins(15);
    } finally {
      setSavingRev(false);
    }
  };

  // #4 AI Question Paper Generator state
  const [qpBoard, setQpBoard] = useState<string>(student.board || 'CBSE');
  const [qpMarks, setQpMarks] = useState(40);
  const [qpDuration, setQpDuration] = useState(60);
  const [qpType, setQpType] = useState('Mixed (MCQ + Short + Long)');
  const [qpDiff, setQpDiff] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [qpResult, setQpResult] = useState<{
    title: string;
    instructions: string[];
    sections: Array<{
      name: string;
      questionType: string;
      marksPerQuestion: number;
      questions: Array<{ qNumber: number; question: string; marks: number; options?: string[]; answerKey: string; explanation: string }>;
    }>;
  } | null>(null);
  const [showQpAnswers, setShowQpAnswers] = useState(true);

  // #5 Interactive Concept Map state
  const CONCEPT_GRAPH = useMemo(() => [
    {
      id: 'c-num',
      subject: 'Mathematics',
      title: 'Number Systems & Real Numbers',
      prereq: 'Basic Arithmetic & Primes',
      next: 'Polynomials & Quadratic Equations',
      noteId: notes.find((n) => n.subject === 'Mathematics')?.id || 'mat-10-1',
      desc: 'Euclid Division, HCF/LCM, Rational & Irrational proofs.',
    },
    {
      id: 'c-poly',
      subject: 'Mathematics',
      title: 'Polynomials & Quadratics',
      prereq: 'Number Systems & Real Numbers',
      next: 'Coordinate Geometry & Calculus',
      noteId: 'mat-10-2',
      desc: 'Zeros, Discriminant D = b² - 4ac, Factorisation.',
    },
    {
      id: 'c-trig',
      subject: 'Mathematics',
      title: 'Trigonometry & Heights',
      prereq: 'Right-Angle Triangles & Pythagoras',
      next: 'Inverse Trig & Integrals (Class 11–12)',
      noteId: 'mat-10-8',
      desc: 'sin/cos/tan ratios, 0°–90° standard values, elevation.',
    },
    {
      id: 'c-light',
      subject: 'Science',
      title: 'Light: Reflection & Refraction',
      prereq: 'Straight-line Propagation & Angles',
      next: 'Ray Optics & Optical Instruments (Class 12)',
      noteId: 'sci-10-1',
      desc: 'Mirror formula, Lens formula, Snell Law & Power of Lens.',
    },
    {
      id: 'c-elec',
      subject: 'Science',
      title: 'Electricity & Circuits',
      prereq: 'Charge, Potential Difference & Units',
      next: 'Magnetism & Current Electricity (Class 12)',
      noteId: 'sci-10-3',
      desc: 'Ohm Law V = IR, Series/Parallel Resistors, Joule Heating.',
    },
    {
      id: 'c-chem',
      subject: 'Science',
      title: 'Chemical Reactions & Acids/Bases',
      prereq: 'Atoms, Valency & Periodic Symbols',
      next: 'Electrochemistry & Organic Synthesis',
      noteId: 'sci-10-2',
      desc: 'Balancing equations, pH scale, Neutralisation & Salts.',
    },
  ], [notes]);
  const [activeNodeId, setActiveNodeId] = useState(CONCEPT_GRAPH[0].id);

  // #7 AI Voice Tutor state
  const [voiceInput, setVoiceInput] = useState('');
  const [listening, setListening] = useState(false);
  const [voiceResponse, setVoiceResponse] = useState<{ spokenAnswer: string; keyTakeaways: string[]; followUpQuestion: string } | null>(null);
  const [speakingState, setSpeakingState] = useState<'idle' | 'playing' | 'paused'>('idle');

  const startVoiceRecognition = () => {
    if (!featureControls.aiControls.allowVoiceInput) {
      setAiError('Voice input is currently disabled by Admin.');
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: new () => { lang: string; interimResults: boolean; onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; onerror: () => void; onend: () => void; start: () => void };
      webkitSpeechRecognition?: new () => { lang: string; interimResults: boolean; onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; onerror: () => void; onend: () => void; start: () => void };
    };
    const Rec = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Rec) {
      setAiError('Browser speech recognition is unavailable here. Type your question below and click Speak Answer.');
      return;
    }
    const rec = new Rec();
    rec.lang = isHi ? 'hi-IN' : 'en-IN';
    rec.interimResults = false;
    setListening(true);
    rec.onresult = (e) => {
      const txt = e.results[0]?.[0]?.transcript || '';
      if (txt) setVoiceInput(txt);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = isHi ? 'hi-IN' : 'en-IN';
    utt.rate = 0.96;
    utt.onend = () => setSpeakingState('idle');
    setSpeakingState('playing');
    window.speechSynthesis.speak(utt);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // #9 AI Flashcard Generator state
  const [flashNotesInput, setFlashNotesInput] = useState('');
  const [generatedCards, setGeneratedCards] = useState<Array<{ id: string; cardType: string; front: string; back: string; memoryTip: string }>>([]);
  const [flippedCardIds, setFlippedCardIds] = useState<Record<string, boolean>>({});
  const [masteredCardIds, setMasteredCardIds] = useState<Record<string, boolean>>({});

  // #10 AI Chapter Summary Generator state
  const [summaryData, setSummaryData] = useState<{
    shortSummary: string;
    detailedSummary: string;
    definitions: Array<{ term: string; meaning: string }>;
    keyPoints: string[];
    importantFormulas: string[];
    quickRevisionChecklist: string[];
  } | null>(null);

  const callStructuredAi = async <T,>(featureType: string, extraBody: Record<string, unknown>): Promise<T | null> => {
    setLoadingAi(true);
    setAiError(null);
    try {
      const resp = await fetch(apiUrl('/api/ai/structured'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          featureType,
          studentId: student.id,
          studentName: student.name,
          classNum: student.classNum,
          board: student.board,
          subject: selectedSubject,
          chapter: chapterInput,
          language,
          ...extraBody,
        }),
      });
      const json = (await resp.json()) as { data?: T; error?: string };
      if (!resp.ok || !json.data) {
        setAiError(json.error || 'Unable to generate AI output right now.');
        return null;
      }
      return json.data;
    } catch {
      setAiError('Network error while contacting AI tutor.');
      return null;
    } finally {
      setLoadingAi(false);
    }
  };

  const PART1_TOOLS: Array<{ id: AdvancedFeatureId; num: number; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'weakness_detector', num: 1, label: 'AI Weakness Detector', icon: Activity },
    { id: 'adaptive_learning', num: 2, label: 'Adaptive Learning', icon: Brain },
    { id: 'revision_scheduler', num: 3, label: 'Revision Scheduler', icon: CalendarClock },
    { id: 'question_paper', num: 4, label: 'Question Paper AI', icon: FileSpreadsheet },
    { id: 'concept_map', num: 5, label: 'Concept Map', icon: GitBranch },
    { id: 'learning_path', num: 6, label: 'Learning Path', icon: Target },
    { id: 'voice_tutor', num: 7, label: 'AI Voice Tutor', icon: Volume2 },
    { id: 'recommendations', num: 8, label: 'Recommendations', icon: Sparkles },
    { id: 'ai_flashcards', num: 9, label: 'AI Flashcards', icon: Layers },
    { id: 'chapter_summary', num: 10, label: 'Chapter Summary AI', icon: BookOpen },
  ];

  return (
    <div className="space-y-6">
      {/* Sub-navigation for Features 1-10 */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {PART1_TOOLS.map((tool) => {
          const Icon = tool.icon;
          const active = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => {
                setAiError(null);
                onSelectTool(tool.id);
              }}
              className={`p-2.5 rounded-xl border text-left text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? `${classTheme.accentBg} text-white border-transparent shadow-sm`
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">#{tool.num} {tool.label}</span>
            </button>
          );
        })}
      </div>

      {aiError && (
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300">
          {aiError}
        </div>
      )}

      {/* #1 AI WEAKNESS DETECTOR */}
      {activeTool === 'weakness_detector' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                1. AI Weakness Detector & Chapter Accuracy
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Analyzes your recorded MCQ, Adaptive Quiz & Time-Trainer attempts to highlight weak chapters and recommended practice.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectTool('adaptive_learning')}
              className={`px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              Practice Questions Now
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70">
              <p className="text-[11px] text-slate-500 font-semibold">Total Attempts</p>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{telemetry?.totalAttempts || 0}</p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30">
              <p className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">Accuracy</p>
              <p className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">{telemetry?.overallAccuracy || 0}%</p>
            </div>
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30">
              <p className="text-[11px] text-rose-700 dark:text-rose-300 font-semibold">Weak Topics</p>
              <p className="text-2xl font-extrabold text-rose-700 dark:text-rose-300">{telemetry?.weakTopics.length || 0}</p>
            </div>
            <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/30">
              <p className="text-[11px] text-indigo-700 dark:text-indigo-300 font-semibold">Strong Topics</p>
              <p className="text-2xl font-extrabold text-indigo-700 dark:text-indigo-300">{telemetry?.strongTopics.length || 0}</p>
            </div>
          </div>

          {(!telemetry || telemetry.totalAttempts === 0) ? (
            <div className="p-5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-2">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                No quiz attempts logged yet for {student.name}
              </p>
              <p className="text-xs text-slate-500">
                Attempt at least 2 questions in #2 Adaptive Learning or Mock Test Simulator — your real weak & strong topics will appear automatically here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/40 dark:bg-rose-950/20 space-y-2.5">
                <h4 className="text-sm font-bold text-rose-800 dark:text-rose-200">
                  Needs Improvement (Accuracy &lt; 65%)
                </h4>
                {telemetry.weakTopics.length === 0 ? (
                  <p className="text-xs text-slate-600 dark:text-slate-400">Great job! No topics below 65% yet.</p>
                ) : (
                  telemetry.weakTopics.map((wt, i) => (
                    <div key={i} className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-rose-100 dark:border-rose-900 space-y-1">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span>{wt.subject} · {wt.chapter}</span>
                        <span className="text-rose-600">{wt.accuracy}% ({wt.correct}/{wt.total})</span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        Suggestion: Review core formulas for {wt.topic} and solve Easy → Medium adaptive questions.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSubject(wt.subject);
                          setAdaptiveDiff('Easy');
                          onSelectTool('adaptive_learning');
                        }}
                        className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                      >
                        Practice Weak Topic →
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-2.5">
                <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-200">
                  Strong Concepts & Mastery (≥ 75%)
                </h4>
                {telemetry.strongTopics.length === 0 ? (
                  <p className="text-xs text-slate-600 dark:text-slate-400">Keep practicing to reach 75%+ mastery in chapters.</p>
                ) : (
                  telemetry.strongTopics.map((st, i) => (
                    <div key={i} className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-emerald-100 dark:border-emerald-900 flex items-center justify-between text-xs font-bold">
                      <span>{st.subject} · {st.chapter}</span>
                      <span className="text-emerald-600">{st.accuracy}% ({st.correct}/{st.total})</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* #2 ADAPTIVE LEARNING SYSTEM */}
      {activeTool === 'adaptive_learning' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                2. Adaptive Learning System (Auto Difficulty)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                2 correct in a row raises difficulty (Easy → Medium → Hard). Wrong answers adjust difficulty down for guided mastery.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={selectedSubject}
                onChange={(e) => {
                  setSelectedSubject(e.target.value);
                  setAdaptiveIndex(0);
                  setAdaptiveFeedback(null);
                }}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
              >
                <option value="All">All Subjects</option>
                {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <span className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
                adaptiveDiff === 'Hard'
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
                  : adaptiveDiff === 'Medium'
                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                  : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
              }`}>
                Level: {adaptiveDiff} · Streak: {adaptiveStreak}
              </span>
            </div>
          </div>

          {currentAdaptiveQ && (
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>{currentAdaptiveQ.subject} · {currentAdaptiveQ.topic}</span>
                <span>{currentAdaptiveQ.difficulty} Question</span>
              </div>
              <p className="text-base font-bold text-slate-900 dark:text-slate-100">
                {isHi && currentAdaptiveQ.questionHi ? currentAdaptiveQ.questionHi : currentAdaptiveQ.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(isHi && currentAdaptiveQ.optionsHi ? currentAdaptiveQ.optionsHi : currentAdaptiveQ.options).map((opt, idx) => {
                  const answered = Boolean(adaptiveFeedback);
                  const isCorrectOpt = idx === currentAdaptiveQ.correctIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => void handleAdaptiveAnswer(idx)}
                      className={`p-3.5 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer ${
                        answered
                          ? isCorrectOpt
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'border-slate-200 dark:border-slate-800 text-slate-500 opacity-75'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                      }`}
                    >
                      <span className="font-mono font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {adaptiveFeedback && (
                <div className={`p-4 rounded-xl border space-y-2 text-xs ${
                  adaptiveFeedback.correct
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-200'
                    : 'bg-rose-50 border-rose-200 text-rose-900 dark:bg-rose-950/30 dark:border-rose-800 dark:text-rose-200'
                }`}>
                  <div className="flex items-center gap-2 font-extrabold">
                    {adaptiveFeedback.correct ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    <span>{adaptiveFeedback.nextRule}</span>
                  </div>
                  <p>{adaptiveFeedback.explanation}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setAdaptiveFeedback(null);
                      setAdaptiveIndex((i) => i + 1);
                      questionStartRef.current = Date.now();
                    }}
                    className={`mt-1 px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
                  >
                    Next Adaptive Question →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* #3 SMART REVISION SCHEDULER */}
      {activeTool === 'revision_scheduler' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              3. Smart Revision Scheduler (Spaced Repetition 1 → 3 → 7 → 14 → 30 Days)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Weak topics from quizzes are auto-scheduled for tomorrow; mark completed revisions to advance spaced repetition intervals.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!revChapter.trim()) return;
              void handleRevisionAction({ action: 'add', subject: revSubject, chapter: revChapter });
              setRevChapter('');
            }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <select
              value={revSubject}
              onChange={(e) => setRevSubject(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
            >
              {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <input
              type="text"
              value={revChapter}
              onChange={(e) => setRevChapter(e.target.value)}
              placeholder="Add chapter to revision schedule (e.g. Trigonometry)..."
              className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <button
              type="submit"
              disabled={savingRev}
              className={`px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              Add Revision Plan
            </button>
          </form>

          <div className="space-y-2.5">
            {(!telemetry?.revisions || telemetry.revisions.length === 0) ? (
              <p className="text-xs text-slate-500 p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                No revision reminders scheduled yet. Add a chapter above or answer quiz questions to generate daily spaced-repetition tasks.
              </p>
            ) : (
              telemetry.revisions.map((rev) => (
                <div key={rev.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {rev.subject}: {rev.chapter}
                    </p>
                    <p className="text-xs text-slate-500">
                      Next Due: <span className="font-mono font-semibold">{rev.nextDueDate}</span> · Interval: Every {rev.intervalDays} day(s) · Completed: {rev.completedCount}x
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={savingRev}
                    onClick={() => void handleRevisionAction({ action: 'complete', revisionId: rev.id })}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                  >
                    Mark Revised (+15 Coins)
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* #4 AI QUESTION PAPER GENERATOR */}
      {activeTool === 'question_paper' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              4. AI Question Paper Generator (With Answer Key & Marking Scheme)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Generate custom practice papers for CBSE, Bihar Board, Jharkhand Board & all Class 1–12 subjects.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
            <select value={qpBoard} onChange={(e) => setQpBoard(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">
              {(featureControls.platformControls.allowedBoards || ['CBSE', 'Bihar Board', 'Jharkhand Board']).map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
            <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">
              {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <input type="text" value={chapterInput} onChange={(e) => setChapterInput(e.target.value)} placeholder="Chapter Name" className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <select value={qpMarks} onChange={(e) => setQpMarks(Number(e.target.value))} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">
              {[20, 40, 60, 80, 100].map((m) => <option key={m} value={m}>{m} Marks</option>)}
            </select>
            <select value={qpDuration} onChange={(e) => setQpDuration(Number(e.target.value))} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">
              {[30, 60, 90, 180].map((d) => <option key={d} value={d}>{d} Mins</option>)}
            </select>
            <select value={qpDiff} onChange={(e) => setQpDiff(e.target.value as 'Easy' | 'Medium' | 'Hard')} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">
              {['Easy', 'Medium', 'Hard'].map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select value={qpType} onChange={(e) => setQpType(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold">
              <option value="Mixed (MCQ + Short + Long)">Mixed (MCQ + Short + Long)</option>
              <option value="Objective MCQs Only">Objective MCQs Only</option>
              <option value="Short & Long Subjective">Short & Long Subjective</option>
            </select>
            <button
              type="button"
              disabled={loadingAi}
              onClick={async () => {
                const res = await callStructuredAi<typeof qpResult>('question_paper', {
                  board: qpBoard,
                  totalMarks: qpMarks,
                  durationMins: qpDuration,
                  questionType: qpType,
                  difficulty: qpDiff,
                });
                if (res) setQpResult(res);
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              {loadingAi ? 'Generating Paper...' : 'Generate Question Paper'}
            </button>
            {qpResult && (
              <>
                <button type="button" onClick={() => setShowQpAnswers((v) => !v)} className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer">
                  {showQpAnswers ? 'Hide Answer Key' : 'Show Answer Key'}
                </button>
                <button type="button" onClick={() => window.print()} className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Paper</span>
                </button>
              </>
            )}
          </div>

          {qpResult && (
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-4">
              <h4 className="text-base font-extrabold text-slate-900 dark:text-white">{qpResult.title}</h4>
              <ul className="list-disc pl-5 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                {qpResult.instructions?.map((inst, i) => <li key={i}>{inst}</li>)}
              </ul>
              {qpResult.sections?.map((sec, idx) => (
                <div key={idx} className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">{sec.name}</p>
                  {sec.questions?.map((q) => (
                    <div key={q.qNumber} className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                      <div className="flex justify-between gap-2 font-bold text-slate-900 dark:text-slate-100">
                        <span>Q{q.qNumber}. {q.question}</span>
                        <span className="shrink-0 font-mono text-slate-500">[{q.marks}M]</span>
                      </div>
                      {q.options && q.options.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-slate-700 dark:text-slate-300">
                          {q.options.map((opt, oi) => <span key={oi}>({String.fromCharCode(65 + oi)}) {opt}</span>)}
                        </div>
                      )}
                      {showQpAnswers && (
                        <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200">
                          <p><strong>Answer Key:</strong> {q.answerKey}</p>
                          <p className="mt-0.5 text-[11px]">{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* #5 INTERACTIVE CONCEPT LEARNING MAP */}
      {activeTool === 'concept_map' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              5. Interactive Concept Learning Map
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click any concept node to see prerequisites, connected next topics, and completion status.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CONCEPT_GRAPH.map((node) => {
                const done = completedChapterIds.includes(node.noteId);
                const selected = activeNodeId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    className={`p-4 rounded-xl border text-left space-y-1.5 cursor-pointer transition-all ${
                      selected
                        ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/30 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-indigo-600 dark:text-indigo-400">{node.subject}</span>
                      <span className={done ? 'text-emerald-600' : 'text-slate-400'}>
                        {done ? '✓ Completed' : 'Explore'}
                      </span>
                    </div>
                    <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">{node.title}</p>
                    <p className="text-[11px] text-slate-500">Prereq: {node.prereq}</p>
                  </button>
                );
              })}
            </div>
            {(() => {
              const cur = CONCEPT_GRAPH.find((n) => n.id === activeNodeId) || CONCEPT_GRAPH[0];
              return (
                <div className="p-5 rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/20 space-y-3">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Selected Concept Node
                  </p>
                  <h4 className="text-base font-extrabold text-slate-900 dark:text-white">{cur.title}</h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300">{cur.desc}</p>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 text-xs space-y-1.5">
                    <p><strong>Prerequisite:</strong> {cur.prereq}</p>
                    <p><strong>Leads To:</strong> {cur.next}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setChapterInput(cur.title);
                      setSelectedSubject(cur.subject);
                      onSelectTool('chapter_summary');
                    }}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
                  >
                    Open Chapter Summary AI →
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* #6 PERSONALIZED LEARNING PATH */}
      {activeTool === 'learning_path' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              6. Personalized Learning Path — Class {student.classNum} ({student.board})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Daily study targets, ordered chapters, weak-area repair milestones, and spaced revision recommendations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 space-y-1">
              <p className="text-xs font-bold text-sky-700 dark:text-sky-300">Daily Study Target</p>
              <p className="text-lg font-extrabold text-slate-900 dark:text-white">1 Chapter + 10 MCQs</p>
              <p className="text-[11px] text-slate-600 dark:text-slate-400">Active Streak: {student.streakDays} day(s)</p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-1">
              <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Chapters Completed</p>
              <p className="text-lg font-extrabold text-slate-900 dark:text-white">{completedChapterIds.length} / {notes.length}</p>
              <p className="text-[11px] text-slate-600 dark:text-slate-400">Keep unlocking completion badges</p>
            </div>
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-1">
              <p className="text-xs font-bold text-amber-700 dark:text-amber-300">Priority Focus</p>
              <p className="text-lg font-extrabold text-slate-900 dark:text-white">
                {telemetry?.weakTopics[0]?.chapter || `${subjects[0]} Core`}
              </p>
              <p className="text-[11px] text-slate-600 dark:text-slate-400">Recommended first step today</p>
            </div>
          </div>
          <div className="space-y-2.5">
            {notes.slice(0, 6).map((note, idx) => {
              const done = completedChapterIds.includes(note.id);
              return (
                <div key={note.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold ${
                      done ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}>
                      {done ? '✓' : idx + 1}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{note.title}</p>
                      <p className="text-xs text-slate-500">{note.subject} · Est. {note.readMinutes} min · Milestone {idx + 1}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setChapterInput(note.title);
                      setSelectedSubject(note.subject);
                      onSelectTool('chapter_summary');
                    }}
                    className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    {done ? 'Revise Summary' : 'Start Milestone →'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* #7 AI VOICE TUTOR */}
      {activeTool === 'voice_tutor' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              7. AI Voice Tutor (Hindi & English · Pause / Resume / Replay)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Speak or type any Class {student.classNum} question and listen to a clear, age-appropriate spoken explanation.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={startVoiceRecognition}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer ${
                listening ? 'bg-rose-600 text-white' : 'border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
              }`}
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{listening ? 'Listening...' : 'Speak Question'}</span>
            </button>
            <input
              type="text"
              value={voiceInput}
              onChange={(e) => setVoiceInput(e.target.value)}
              placeholder={isHi ? 'अपना सवाल बोलें या लिखें...' : 'Speak or type your question for the AI Voice Tutor...'}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <button
              type="button"
              disabled={loadingAi}
              onClick={async () => {
                const res = await callStructuredAi<typeof voiceResponse>('voice_tutor', {
                  questionText: voiceInput || chapterInput,
                });
                if (res) {
                  setVoiceResponse(res);
                  speakText(res.spokenAnswer);
                }
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              {loadingAi ? 'Thinking...' : 'Ask & Speak'}
            </button>
          </div>

          {voiceResponse && (
            <div className="p-5 rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/20 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (speakingState === 'playing') {
                      window.speechSynthesis.pause();
                      setSpeakingState('paused');
                    } else if (speakingState === 'paused') {
                      window.speechSynthesis.resume();
                      setSpeakingState('playing');
                    } else {
                      speakText(voiceResponse.spokenAnswer);
                    }
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {speakingState === 'playing' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{speakingState === 'playing' ? 'Pause' : speakingState === 'paused' ? 'Resume' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakText(voiceResponse.spokenAnswer)}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay</span>
                </button>
              </div>
              <p className="text-sm text-slate-900 dark:text-slate-100 leading-relaxed">{voiceResponse.spokenAnswer}</p>
              <ul className="list-disc pl-5 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                {voiceResponse.keyTakeaways?.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
              <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">{voiceResponse.followUpQuestion}</p>
            </div>
          )}
        </div>
      )}

      {/* #8 SMART STUDY RECOMMENDATIONS */}
      {activeTool === 'recommendations' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              8. Smart Study Recommendations (With Personalized Reasons)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Next best chapter, revision, or adaptive quiz chosen from your accuracy and due revision schedule.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: telemetry?.weakTopics[0]
                  ? `Repair Weak Topic: ${telemetry.weakTopics[0].chapter}`
                  : `Start Adaptive Quiz in ${subjects[0]}`,
                reason: telemetry?.weakTopics[0]
                  ? `Why recommended: Your accuracy in ${telemetry.weakTopics[0].chapter} is ${telemetry.weakTopics[0].accuracy}%, which needs targeted practice before exams.`
                  : `Why recommended: You haven't logged quiz telemetry in ${subjects[0]} yet — 5 adaptive questions establish your baseline.`,
                actionLabel: 'Open Adaptive Practice',
                target: 'adaptive_learning' as AdvancedFeatureId,
              },
              {
                title: telemetry?.revisions.find((r) => r.status === 'due')
                  ? `Due Revision: ${telemetry.revisions.find((r) => r.status === 'due')?.chapter}`
                  : 'Schedule Spaced Repetition Revision',
                reason: 'Why recommended: Reviewing concepts on Day 1, Day 3, and Day 7 prevents forgetting up to 70% of formulas.',
                actionLabel: 'Open Revision Scheduler',
                target: 'revision_scheduler' as AdvancedFeatureId,
              },
              {
                title: `Generate ${student.board} Class ${student.classNum} Practice Paper`,
                reason: `Why recommended: Full-format practice prepares you for exact ${student.board} time limits and marking schemes.`,
                actionLabel: 'Open Paper Generator',
                target: 'question_paper' as AdvancedFeatureId,
              },
              {
                title: 'Revise Quick Chapter Flashcards',
                reason: 'Why recommended: Active-recall flip cards improve definition & formula retention in 5 minutes.',
                actionLabel: 'Open AI Flashcards',
                target: 'ai_flashcards' as AdvancedFeatureId,
              },
            ].map((rec, i) => (
              <div key={i} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">{rec.title}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{rec.reason}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectTool(rec.target)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  <span>{rec.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* #9 AI FLASHCARD GENERATOR */}
      {activeTool === 'ai_flashcards' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              9. AI Flashcard Generator (Q&A · Definitions · Formulas · Facts)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Paste your own notes or pick a chapter to generate interactive flip flashcards and track mastered cards.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">
              {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <input type="text" value={chapterInput} onChange={(e) => setChapterInput(e.target.value)} placeholder="Chapter / Topic" className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <button
              type="button"
              disabled={loadingAi}
              onClick={async () => {
                const res = await callStructuredAi<{ cards: typeof generatedCards }>('flashcards', { sourceText: flashNotesInput });
                if (res?.cards) {
                  setGeneratedCards(res.cards);
                  setFlippedCardIds({});
                }
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              {loadingAi ? 'Creating Cards...' : 'Generate Flashcards'}
            </button>
          </div>
          <textarea
            rows={2}
            value={flashNotesInput}
            onChange={(e) => setFlashNotesInput(e.target.value)}
            placeholder="Optional: Paste notes or textbook paragraphs here to convert them into flashcards..."
            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
          />

          {generatedCards.length > 0 && (
            <div className="space-y-3">
              <p className="text-xs font-bold text-emerald-600">
                Mastered Progress: {Object.values(masteredCardIds).filter(Boolean).length} / {generatedCards.length} cards
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {generatedCards.map((card) => {
                  const flipped = Boolean(flippedCardIds[card.id]);
                  const mastered = Boolean(masteredCardIds[card.id]);
                  return (
                    <div key={card.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 space-y-3">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">{card.cardType}</span>
                        <button
                          type="button"
                          onClick={() => setMasteredCardIds((m) => ({ ...m, [card.id]: !m[card.id] }))}
                          className={`cursor-pointer ${mastered ? 'text-emerald-600' : 'text-slate-400'}`}
                        >
                          {mastered ? '✓ Mastered' : 'Mark Mastered'}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFlippedCardIds((f) => ({ ...f, [card.id]: !f[card.id] }))}
                        className="w-full min-h-[100px] p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left cursor-pointer"
                      >
                        <p className="text-[11px] font-bold uppercase text-slate-400 mb-1">
                          {flipped ? 'Answer / Back (Click to Flip)' : 'Question / Front (Click to Reveal)'}
                        </p>
                        <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {flipped ? card.back : card.front}
                        </p>
                        {flipped && card.memoryTip && (
                          <p className="mt-2 text-[11px] text-amber-700 dark:text-amber-300">Tip: {card.memoryTip}</p>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* #10 AI CHAPTER SUMMARY GENERATOR */}
      {activeTool === 'chapter_summary' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              10. AI Chapter Summary Generator
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Generates Short Summary, Detailed Summary, Definitions, Key Points, Important Formulas, and Revision Notes.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5 text-xs">
            <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">
              {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <input type="text" value={chapterInput} onChange={(e) => setChapterInput(e.target.value)} placeholder="Enter Chapter Name..." className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <button
              type="button"
              disabled={loadingAi}
              onClick={async () => {
                const res = await callStructuredAi<typeof summaryData>('chapter_summary', {});
                if (res) setSummaryData(res);
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              {loadingAi ? 'Summarizing...' : 'Generate Chapter Summary'}
            </button>
          </div>

          {summaryData && (
            <div className="space-y-4 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 text-xs">
              <div>
                <p className="font-extrabold text-indigo-600 dark:text-indigo-400 uppercase">Short Summary</p>
                <p className="mt-1 text-sm text-slate-900 dark:text-slate-100">{summaryData.shortSummary}</p>
              </div>
              <div>
                <p className="font-extrabold text-indigo-600 dark:text-indigo-400 uppercase">Detailed Summary</p>
                <p className="mt-1 text-slate-700 dark:text-slate-300 leading-relaxed">{summaryData.detailedSummary}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <p className="font-extrabold text-slate-900 dark:text-white">Important Definitions</p>
                  {summaryData.definitions?.map((d, i) => (
                    <p key={i}><strong>{d.term}:</strong> {d.meaning}</p>
                  ))}
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <p className="font-extrabold text-slate-900 dark:text-white">Important Formulas</p>
                  {summaryData.importantFormulas?.map((f, i) => (
                    <p key={i} className="font-mono bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">{f}</p>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-extrabold text-slate-900 dark:text-white">Key Points & Quick Revision Notes</p>
                <ul className="list-disc pl-5 mt-1 space-y-1 text-slate-700 dark:text-slate-300">
                  {summaryData.keyPoints?.map((kp, i) => <li key={i}>{kp}</li>)}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
