import React, { useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  Clock,
  Download,
  FileCheck2,
  Gauge,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  PenTool,
  ShieldCheck,
  Sliders,
  Volume2,
} from 'lucide-react';
import { FORMULAS, getSubjectsForClass } from '../../data/curriculum.ts';
import { apiUrl } from '../../lib/api.ts';
import { saveCertificateToFirestore } from '../../firebase.ts';
import type {
  AdvancedFeatureId,
  ChapterNote,
  ClassTheme,
  FeatureControlConfig,
  LanguageMode,
  McqQuestion,
  StudentAccount,
} from '../../types.ts';
import type { StudentTelemetryPayload } from './AiLearningPart1.tsx';

interface ExamMasteryPart2Props {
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
  onOpenFormulaBox: () => void;
}

const DIAGRAM_CATALOG = [
  {
    id: 'concave_mirror',
    title: 'Concave Mirror Ray Diagram (Class 10–12 Physics)',
    parts: [
      { id: 'P', label: 'Pole (P)', desc: 'Geometric centre of the reflecting spherical surface.' },
      { id: 'F', label: 'Principal Focus (F)', desc: 'Point where parallel rays converge after reflection (f = R/2).' },
      { id: 'C', label: 'Centre of Curvature (C)', desc: 'Centre of the sphere of which mirror is a part; rays through C reflect back.' },
    ],
  },
  {
    id: 'human_heart',
    title: 'Human Heart 4 Chambers & Double Circulation (Biology)',
    parts: [
      { id: 'RA', label: 'Right Atrium & Ventricle', desc: 'Receives deoxygenated blood via Vena Cava and pumps to lungs.' },
      { id: 'LA', label: 'Left Atrium & Ventricle', desc: 'Receives oxygenated blood from lungs and pumps via Aorta.' },
      { id: 'SEPTUM', label: 'Muscular Septum', desc: 'Separates left and right sides so oxygenated & deoxygenated blood never mix.' },
    ],
  },
  {
    id: 'ohm_circuit',
    title: 'Ohm’s Law Verification Circuit (Physics)',
    parts: [
      { id: 'A', label: 'Ammeter (Series)', desc: 'Measures electric current (I) in Amperes; always connected in series.' },
      { id: 'V', label: 'Voltmeter (Parallel)', desc: 'Measures potential difference (V) in Volts across resistor R.' },
      { id: 'RH', label: 'Rheostat (Variable R)', desc: 'Adjusts current step-by-step to verify V / I = Constant R.' },
    ],
  },
];

export const ExamMasteryPart2: React.FC<ExamMasteryPart2Props> = ({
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
  onOpenFormulaBox,
}) => {
  const isHi = language === 'hi';
  const subjects = useMemo(() => getSubjectsForClass(student.classNum, student.stream), [student.classNum, student.stream]);
  const [selectedSubject, setSelectedSubject] = useState(subjects[0] || 'Science');
  const [topicInput, setTopicInput] = useState('Newton Laws of Motion');
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  // #11 Concept Simplifier
  const [simpleData, setSimpleData] = useState<{ simpleSummary: string; everydayComparison: string; stepByStep: string[]; checkQuestion: string; checkAnswer: string } | null>(null);

  // #12 Diagram Explainer
  const [selectedDiagId, setSelectedDiagId] = useState(DIAGRAM_CATALOG[0].id);
  const [activeDiagPart, setActiveDiagPart] = useState<string>(DIAGRAM_CATALOG[0].parts[0].id);
  const [diagAiData, setDiagAiData] = useState<{ diagramTitle: string; parts: Array<{ label: string; role: string }>; stepByStepProcess: string[]; relatedConcepts: string[]; examTip: string } | null>(null);

  // #13 Formula Assistant
  const [formulaQuery, setFormulaQuery] = useState('');
  const matchedFormulas = useMemo(() => {
    const q = formulaQuery.trim().toLowerCase();
    return FORMULAS.filter((f) => {
      const clsMatch = !f.classNum || Math.abs(f.classNum - student.classNum) <= 2;
      const qMatch = !q || f.name.toLowerCase().includes(q) || (f.chapter || '').toLowerCase().includes(q) || f.expression.toLowerCase().includes(q);
      return q ? qMatch : clsMatch;
    }).slice(0, 8);
  }, [formulaQuery, student.classNum]);

  // #14 Vocabulary Builder
  const [vocabWord, setVocabWord] = useState('Perseverance');
  const [vocabData, setVocabData] = useState<{ word: string; pronunciation: string; meaningEn: string; meaningHi: string; exampleSentences: string[]; synonyms: string[]; antonyms: string[]; quizQuestion: string; quizOptions: string[]; correctIndex: number } | null>(null);
  const [vocabQuizPicked, setVocabQuizPicked] = useState<number | null>(null);

  // #15 Examples Lab
  const [examplesData, setExamplesData] = useState<{ simpleExamples: Array<{ title: string; explanation: string }>; realLifeApplications: string[]; solvedProblems: Array<{ problem: string; steps: string[]; answer: string }>; practiceQuestion: string; practiceAnswer: string; commonMistakes: string[] } | null>(null);

  // #16 Chapter Completion Certificate
  const [certChapterId, setCertChapterId] = useState(notes[0]?.id || '');
  const [issuedCert, setIssuedCert] = useState<{ certificateId: string; studentName: string; chapterOrCourse: string; accuracyPercent: number; issuedAt: string; board: string; classNum: number } | null>(null);
  const [verifyCodeInput, setVerifyCodeInput] = useState('');
  const [verifyResult, setVerifyResult] = useState<string | null>(null);

  // #17 Exam Time Management Trainer
  const [timeDiff, setTimeDiff] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [timeIdx, setTimeIdx] = useState(0);
  const [timeLog, setTimeLog] = useState<Array<{ topic: string; sec: number; correct: boolean }>>([]);
  const [qStartMs, setQStartMs] = useState<number>(Date.now());
  const timedPool = useMemo(() => {
    const byDiff = mcqs.filter((m) => m.difficulty === timeDiff);
    return byDiff.length > 0 ? byDiff : mcqs;
  }, [mcqs, timeDiff]);
  const curTimedQ = timedPool[timeIdx % Math.max(1, timedPool.length)];

  // #18 AI Answer Writing Practice
  const [answerType, setAnswerType] = useState<'Short Answer (2-3 Marks)' | 'Long Answer (5 Marks)' | 'Board Exam Model Response'>('Short Answer (2-3 Marks)');
  const [subjectiveQuestion, setSubjectiveQuestion] = useState('Explain Ohm’s Law and state two factors on which resistance of a conductor depends.');
  const [subjectiveAnswer, setSubjectiveAnswer] = useState('');
  const [evalResult, setEvalResult] = useState<{ estimatedScoreOutOf10: number; relevanceFeedback: string; keyPointsCovered: string[]; missingPoints: string[]; structureAndGrammarFeedback: string; modelAnswer: string; disclaimer: string } | null>(null);

  // #19 Question Difficulty Selector
  const [selectedDiffFilter, setSelectedDiffFilter] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const diffFilteredMcqs = useMemo(() => mcqs.filter((m) => m.difficulty === selectedDiffFilter).slice(0, 6), [mcqs, selectedDiffFilter]);

  const callStructured = async <T,>(featureType: string, extra: Record<string, unknown>): Promise<T | null> => {
    setLoading(true);
    setErrMsg(null);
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
          chapter: topicInput,
          language,
          ...extra,
        }),
      });
      const json = (await resp.json()) as { data?: T; error?: string };
      if (!resp.ok || !json.data) {
        setErrMsg(json.error || 'Could not load AI response.');
        return null;
      }
      return json.data;
    } catch {
      setErrMsg('Connection error while contacting server.');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const PART2_TOOLS: Array<{ id: AdvancedFeatureId; num: number; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'concept_simplifier', num: 11, label: 'Concept Simplifier', icon: Lightbulb },
    { id: 'diagram_explainer', num: 12, label: 'Diagram Explainer', icon: ImageIcon },
    { id: 'formula_assistant', num: 13, label: 'Formula Assistant', icon: Calculator },
    { id: 'vocab_builder', num: 14, label: 'Vocabulary Builder', icon: BookOpenCheck },
    { id: 'examples_lab', num: 15, label: 'Learning Examples', icon: Layers },
    { id: 'certificates', num: 16, label: 'Completion Certificate', icon: Award },
    { id: 'time_trainer', num: 17, label: 'Time Management', icon: Clock },
    { id: 'answer_writing', num: 18, label: 'Answer Writing AI', icon: PenTool },
    { id: 'difficulty_selector', num: 19, label: 'Difficulty Selector', icon: Sliders },
    { id: 'readiness_score', num: 20, label: 'Exam Readiness Score', icon: Gauge },
  ];

  const downloadCertSvg = (cert: NonNullable<typeof issuedCert>) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
      <rect width="900" height="560" fill="#f8fafc" stroke="#312e81" stroke-width="14"/>
      <rect x="24" y="24" width="852" height="512" fill="none" stroke="#c7d2fe" stroke-width="3"/>
      <text x="450" y="95" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#4f46e5">EDUCATIONSSAATHI · CERTIFICATE OF COMPLETION</text>
      <text x="450" y="150" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#475569">This certifies that</text>
      <text x="450" y="210" text-anchor="middle" font-family="serif" font-size="40" font-weight="bold" fill="#0f172a">${cert.studentName}</text>
      <text x="450" y="265" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#334155">Class ${cert.classNum} (${cert.board})</text>
      <text x="450" y="320" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#334155">has successfully completed &amp; demonstrated ${cert.accuracyPercent}% practice accuracy in</text>
      <text x="450" y="365" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="bold" fill="#1e293b">${cert.chapterOrCourse}</text>
      <text x="120" y="475" font-family="monospace" font-size="14" fill="#475569">Certificate ID: ${cert.certificateId}</text>
      <text x="780" y="475" text-anchor="end" font-family="sans-serif" font-size="14" fill="#475569">Issued: ${cert.issuedAt.slice(0, 10)} · Founder: Abhishek Yadav</text>
    </svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${cert.certificateId}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const certRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {PART2_TOOLS.map((t) => {
          const Icon = t.icon;
          const active = activeTool === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setErrMsg(null);
                onSelectTool(t.id);
              }}
              className={`p-2.5 rounded-xl border text-left text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? `${classTheme.accentBg} text-white border-transparent shadow-sm`
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">#{t.num} {t.label}</span>
            </button>
          );
        })}
      </div>

      {errMsg && (
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300">
          {errMsg}
        </div>
      )}

      {/* #11 AI CONCEPT SIMPLIFIER */}
      {activeTool === 'concept_simplifier' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h3 className="text-lg font-extrabold">11. AI Concept Simplifier (Class {student.classNum} Level)</h3>
          <div className="flex flex-col sm:flex-row gap-2.5 text-xs">
            <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">
              {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <input type="text" value={topicInput} onChange={(e) => setTopicInput(e.target.value)} placeholder="Type difficult concept..." className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <button
              type="button"
              disabled={loading}
              onClick={async () => {
                const res = await callStructured<typeof simpleData>('concept_simplifier', {});
                if (res) setSimpleData(res);
              }}
              className={`px-5 py-2.5 rounded-xl font-bold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              {loading ? 'Simplifying...' : 'Explain Simply'}
            </button>
          </div>
          {simpleData && (
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{simpleData.simpleSummary}</p>
              <p className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200">
                <strong>Real-Life Comparison:</strong> {simpleData.everydayComparison}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-300">
                {simpleData.stepByStep?.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
              <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                Quick Check: {simpleData.checkQuestion} — <em>{simpleData.checkAnswer}</em>
              </p>
            </div>
          )}
        </div>
      )}

      {/* #12 AI DIAGRAM EXPLAINER */}
      {activeTool === 'diagram_explainer' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold">12. AI Diagram Explainer (Interactive Labels & Parts)</h3>
              <p className="text-xs text-slate-500">Click labels on the interactive educational diagram or ask AI for any custom chapter diagram.</p>
            </div>
            <select
              value={selectedDiagId}
              onChange={(e) => {
                setSelectedDiagId(e.target.value);
                const found = DIAGRAM_CATALOG.find((d) => d.id === e.target.value);
                if (found) {
                  setActiveDiagPart(found.parts[0].id);
                  setTopicInput(found.title);
                }
              }}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
            >
              {DIAGRAM_CATALOG.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}
            </select>
          </div>

          {(() => {
            const diag = DIAGRAM_CATALOG.find((d) => d.id === selectedDiagId) || DIAGRAM_CATALOG[0];
            const selectedPart = diag.parts.find((p) => p.id === activeDiagPart) || diag.parts[0];
            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 flex flex-col items-center justify-center space-y-3">
                  <svg viewBox="0 0 360 180" className="w-full max-w-sm rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <line x1="20" y1="90" x2="340" y2="90" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.5" />
                    {selectedDiagId === 'concave_mirror' && (
                      <>
                        <path d="M 270 30 Q 305 90 270 150" fill="none" stroke="#4f46e5" strokeWidth="5" />
                        <line x1="40" y1="55" x2="283" y2="55" stroke="#ef4444" strokeWidth="2" />
                        <line x1="283" y1="55" x2="180" y2="90" stroke="#ef4444" strokeWidth="2" />
                        <circle cx="110" cy="90" r="6" fill="#0ea5e9" />
                        <circle cx="180" cy="90" r="6" fill="#10b981" />
                        <circle cx="288" cy="90" r="6" fill="#f59e0b" />
                        <text x="106" y="112" fontSize="12" fill="currentColor">C</text>
                        <text x="176" y="112" fontSize="12" fill="currentColor">F</text>
                        <text x="295" y="112" fontSize="12" fill="currentColor">P</text>
                      </>
                    )}
                    {selectedDiagId !== 'concave_mirror' && (
                      <>
                        <rect x="65" y="40" width="90" height="100" rx="12" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2" />
                        <rect x="205" y="40" width="90" height="100" rx="12" fill="#fce7f3" stroke="#db2777" strokeWidth="2" />
                        <line x1="155" y1="90" x2="205" y2="90" stroke="#0f172a" strokeWidth="3" />
                        <text x="110" y="95" textAnchor="middle" fontSize="12" fill="#312e81">{diag.parts[0].id}</text>
                        <text x="250" y="95" textAnchor="middle" fontSize="12" fill="#831843">{diag.parts[1].id}</text>
                      </>
                    )}
                  </svg>
                  <div className="flex flex-wrap gap-2">
                    {diag.parts.map((part) => (
                      <button
                        key={part.id}
                        type="button"
                        onClick={() => setActiveDiagPart(part.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                          activeDiagPart === part.id ? `${classTheme.accentBg} text-white` : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {part.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
                  <p className="font-extrabold text-sm text-slate-900 dark:text-white">{selectedPart.label}</p>
                  <p className="text-slate-700 dark:text-slate-300">{selectedPart.desc}</p>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={async () => {
                      const res = await callStructured<typeof diagAiData>('diagram_explainer', {});
                      if (res) setDiagAiData(res);
                    }}
                    className={`px-4 py-2 rounded-xl font-bold text-white cursor-pointer ${classTheme.accentBg}`}
                  >
                    {loading ? 'Explaining...' : 'Generate Full Step-by-Step AI Explanation'}
                  </button>
                  {diagAiData && (
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                      {diagAiData.stepByStepProcess?.map((st, idx) => <p key={idx}>• {st}</p>)}
                      <p className="text-amber-700 dark:text-amber-300 font-semibold">{diagAiData.examTip}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* #13 AI FORMULA ASSISTANT */}
      {activeTool === 'formula_assistant' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold">13. AI Formula Assistant (Class 1–12 A–Z Chapter Formula Bank)</h3>
              <p className="text-xs text-slate-500">Meaning, variables, SI units, derivation, solved examples, common mistakes & practice Q&A.</p>
            </div>
            <button type="button" onClick={onOpenFormulaBox} className={`px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}>
              Open Full Class 1–12 A–Z Formula Vault →
            </button>
          </div>
          <input
            type="text"
            value={formulaQuery}
            onChange={(e) => setFormulaQuery(e.target.value)}
            placeholder="Search any formula (e.g. Quadratic, Ohm, Force, Area, Molarity)..."
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {matchedFormulas.map((f) => (
              <div key={f.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 space-y-1.5 text-xs">
                <p className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                  Class {f.classNum || 'All'} · {f.subject} · {f.chapter || f.topic}
                </p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">{isHi && f.nameHi ? f.nameHi : f.name}</p>
                <p className="p-2 rounded-lg bg-white dark:bg-slate-900 font-mono text-sm font-bold text-slate-900 dark:text-slate-100">{f.expression}</p>
                <p className="text-slate-600 dark:text-slate-300"><strong>Variables:</strong> {f.variables}</p>
                {f.units && <p className="text-slate-600 dark:text-slate-300"><strong>Units:</strong> {f.units}</p>}
                {f.solvedExample && <p className="text-emerald-700 dark:text-emerald-300"><strong>Solved:</strong> {f.solvedExample}</p>}
                {f.commonMistake && <p className="text-rose-600 dark:text-rose-400"><strong>Avoid Mistake:</strong> {f.commonMistake}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* #14 AI VOCABULARY BUILDER */}
      {activeTool === 'vocab_builder' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h3 className="text-lg font-extrabold">14. AI Vocabulary Builder (Hindi & English · Audio Pronunciation & Quiz)</h3>
          <div className="flex flex-col sm:flex-row gap-2.5 text-xs">
            <input type="text" value={vocabWord} onChange={(e) => setVocabWord(e.target.value)} placeholder="Enter English or Hindi word..." className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <button
              type="button"
              disabled={loading}
              onClick={async () => {
                setVocabQuizPicked(null);
                const res = await callStructured<typeof vocabData>('vocab_builder', { word: vocabWord });
                if (res) setVocabData(res);
              }}
              className={`px-5 py-2.5 rounded-xl font-bold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              {loading ? 'Loading...' : 'Build Word Card'}
            </button>
          </div>
          {vocabData && (
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h4 className="text-lg font-extrabold text-slate-900 dark:text-white">{vocabData.word}</h4>
                  <p className="text-slate-500">{vocabData.pronunciation}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if ('speechSynthesis' in window) {
                      window.speechSynthesis.speak(new SpeechSynthesisUtterance(vocabData.word));
                    }
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Pronounce</span>
                </button>
              </div>
              <p><strong>English Meaning:</strong> {vocabData.meaningEn}</p>
              <p><strong>Hindi Meaning:</strong> {vocabData.meaningHi}</p>
              <p><strong>Synonyms:</strong> {vocabData.synonyms?.join(', ')} · <strong>Antonyms:</strong> {vocabData.antonyms?.join(', ')}</p>
              <div className="p-3 rounded-lg bg-white dark:bg-slate-900 space-y-2">
                <p className="font-bold">{vocabData.quizQuestion}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {vocabData.quizOptions?.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setVocabQuizPicked(idx)}
                      className={`p-2 rounded-lg border text-left cursor-pointer ${
                        vocabQuizPicked === idx
                          ? idx === vocabData.correctIndex ? 'bg-emerald-100 border-emerald-500 text-emerald-900' : 'bg-rose-100 border-rose-500 text-rose-900'
                          : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* #15 LEARNING THROUGH EXAMPLES */}
      {activeTool === 'examples_lab' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h3 className="text-lg font-extrabold">15. Learning Through Examples & Real-Life Applications</h3>
          <div className="flex flex-col sm:flex-row gap-2.5 text-xs">
            <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">
              {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <input type="text" value={topicInput} onChange={(e) => setTopicInput(e.target.value)} placeholder="Topic / Chapter..." className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <button
              type="button"
              disabled={loading}
              onClick={async () => {
                const res = await callStructured<typeof examplesData>('examples_lab', {});
                if (res) setExamplesData(res);
              }}
              className={`px-5 py-2.5 rounded-xl font-bold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              {loading ? 'Loading...' : 'Generate Solved Examples'}
            </button>
          </div>
          {examplesData && (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {examplesData.simpleExamples?.map((ex, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                    <p className="font-bold text-slate-900 dark:text-white">{ex.title}</p>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{ex.explanation}</p>
                  </div>
                ))}
              </div>
              {examplesData.solvedProblems?.map((sp, i) => (
                <div key={i} className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-1">
                  <p className="font-bold">{sp.problem}</p>
                  {sp.steps?.map((s, si) => <p key={si}>{s}</p>)}
                  <p className="font-bold text-emerald-700 dark:text-emerald-300">Answer: {sp.answer}</p>
                </div>
              ))}
              <p className="text-rose-600 dark:text-rose-400"><strong>Common Mistakes:</strong> {examplesData.commonMistakes?.join(' · ')}</p>
            </div>
          )}
        </div>
      )}

      {/* #16 CHAPTER COMPLETION CERTIFICATE */}
      {activeTool === 'certificates' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold">16. Chapter Completion Certificate (Criteria Verified)</h3>
            <p className="text-xs text-slate-500">
              Minimum accuracy required: <strong>{featureControls.platformControls.certificateMinAccuracy || 60}%</strong>. Chapter must be marked complete in Library.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <select value={certChapterId} onChange={(e) => setCertChapterId(e.target.value)} className="sm:col-span-2 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">
              {notes.slice(0, 20).map((n) => (
                <option key={n.id} value={n.id}>
                  {n.subject}: {n.title} {completedChapterIds.includes(n.id) ? '(✓ Completed)' : '(Incomplete)'}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={loading}
              onClick={async () => {
                setErrMsg(null);
                const targetNote = notes.find((n) => n.id === certChapterId) || notes[0];
                const chapterDone = targetNote ? completedChapterIds.includes(targetNote.id) : false;
                const acc = telemetry?.overallAccuracy || 0;
                const resp = await fetch(apiUrl(`/api/student/${encodeURIComponent(student.id)}/certificate`), {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    studentName: student.name,
                    classNum: student.classNum,
                    board: student.board,
                    subject: targetNote?.subject || selectedSubject,
                    chapterOrCourse: targetNote?.title || topicInput,
                    accuracyPercent: acc,
                    chapterCompleted: chapterDone,
                  }),
                });
                const json = (await resp.json()) as { certificate?: NonNullable<typeof issuedCert>; error?: string };
                if (!resp.ok || !json.certificate) {
                  setErrMsg(json.error || 'Certificate criteria not met.');
                  return;
                }
                setIssuedCert(json.certificate);
                void saveCertificateToFirestore({
                  certificateId: json.certificate.certificateId,
                  studentId: student.id,
                  studentName: json.certificate.studentName,
                  classNum: json.certificate.classNum,
                  board: json.certificate.board,
                  subject: targetNote?.subject || selectedSubject,
                  chapterOrCourse: json.certificate.chapterOrCourse,
                  accuracyPercent: json.certificate.accuracyPercent,
                  issuedAt: json.certificate.issuedAt,
                }).catch(() => {});
                await onRefreshTelemetry();
              }}
              className={`px-4 py-2.5 rounded-xl font-bold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              Claim Verified Certificate
            </button>
          </div>

          {issuedCert && (
            <div ref={certRef} className="p-6 rounded-2xl border-4 border-indigo-700 bg-gradient-to-br from-indigo-50 via-white to-amber-50 dark:from-slate-900 dark:via-slate-950 dark:to-indigo-950/30 text-center space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-600">EducationSaathi Official Certificate</p>
              <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white">{issuedCert.studentName}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Class {issuedCert.classNum} ({issuedCert.board}) · Completed <strong>{issuedCert.chapterOrCourse}</strong> with {issuedCert.accuracyPercent}% Accuracy
              </p>
              <p className="font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
                ID: {issuedCert.certificateId} · Date: {issuedCert.issuedAt.slice(0, 10)}
              </p>
              <button
                type="button"
                onClick={() => downloadCertSvg(issuedCert)}
                className="mt-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Certificate (.SVG)</span>
              </button>
            </div>
          )}

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex flex-col sm:flex-row gap-2.5 items-center text-xs">
            <FileCheck2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <input
              type="text"
              value={verifyCodeInput}
              onChange={(e) => setVerifyCodeInput(e.target.value)}
              placeholder="Verify Certificate ID (e.g. ES-CERT-2026-...)"
              className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
            />
            <button
              type="button"
              onClick={async () => {
                if (!verifyCodeInput.trim()) return;
                const r = await fetch(apiUrl(`/api/certificates/verify/${encodeURIComponent(verifyCodeInput.trim())}`));
                const d = (await r.json()) as { valid?: boolean; certificate?: { studentName: string; chapterOrCourse: string; status: string }; error?: string };
                setVerifyResult(
                  d.valid && d.certificate
                    ? `VALID Certificate: ${d.certificate.studentName} — ${d.certificate.chapterOrCourse}`
                    : d.error || 'Certificate Invalid / Revoked'
                );
              }}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 font-bold cursor-pointer"
            >
              Verify ID
            </button>
            {verifyResult && <span className="font-bold text-indigo-700 dark:text-indigo-300">{verifyResult}</span>}
          </div>
        </div>
      )}

      {/* #17 EXAM TIME MANAGEMENT TRAINER */}
      {activeTool === 'time_trainer' && curTimedQ && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold">17. Exam Time Management Trainer (Question-Wise Speed & Accuracy)</h3>
              <p className="text-xs text-slate-500">Target ideal pace: ≤ 30 seconds per MCQ. Every response measures exact seconds taken.</p>
            </div>
            <select value={timeDiff} onChange={(e) => setTimeDiff(e.target.value as 'Easy' | 'Medium' | 'Hard')} className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold">
              {['Easy', 'Medium', 'Hard'].map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 space-y-3">
            <p className="text-sm font-bold text-slate-900 dark:text-white">{curTimedQ.question}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {curTimedQ.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={async () => {
                    const sec = Math.max(1, Math.round((Date.now() - qStartMs) / 1000));
                    const ok = idx === curTimedQ.correctIndex;
                    setTimeLog((prev) => [{ topic: curTimedQ.topic, sec, correct: ok }, ...prev.slice(0, 9)]);
                    await onLogQuizAttempt({
                      subject: curTimedQ.subject,
                      chapter: curTimedQ.topic,
                      topic: curTimedQ.topic,
                      difficulty: curTimedQ.difficulty,
                      correct: ok,
                      timeSpentSec: sec,
                    });
                    setTimeIdx((i) => i + 1);
                    setQStartMs(Date.now());
                  }}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-500 text-left text-xs font-semibold cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          {timeLog.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {timeLog.map((entry, idx) => (
                <div key={idx} className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span className="truncate">{entry.topic}</span>
                  <span className={`font-mono font-bold ${entry.correct ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {entry.sec}s · {entry.correct ? 'Correct' : 'Wrong'} ({entry.sec > 30 ? 'Slow' : 'On Pace'})
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* #18 AI ANSWER WRITING PRACTICE */}
      {activeTool === 'answer_writing' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <div>
            <h3 className="text-lg font-extrabold">18. AI Answer Writing Practice (Short · Long · Board Style)</h3>
            <p className="text-xs text-slate-500">Evaluates relevance, key points, conceptual accuracy, structure, grammar & missing points.</p>
          </div>
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>
              <strong>Learning Aid Disclaimer:</strong> AI answer evaluation is a practice aid only. Please verify important board-exam answers with your school teacher.
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <select value={answerType} onChange={(e) => setAnswerType(e.target.value as typeof answerType)} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">
              <option value="Short Answer (2-3 Marks)">Short Answer (2–3 Marks)</option>
              <option value="Long Answer (5 Marks)">Long Answer (5 Marks)</option>
              <option value="Board Exam Model Response">Board Exam Model Response</option>
            </select>
            <input type="text" value={subjectiveQuestion} onChange={(e) => setSubjectiveQuestion(e.target.value)} placeholder="Board Question..." className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
          </div>
          <textarea
            rows={5}
            value={subjectiveAnswer}
            onChange={(e) => setSubjectiveAnswer(e.target.value)}
            placeholder="Write your full board-style answer here..."
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
          />
          <button
            type="button"
            disabled={loading || !subjectiveAnswer.trim()}
            onClick={async () => {
              const res = await callStructured<typeof evalResult>('answer_evaluation', {
                questionText: `[${answerType}] ${subjectiveQuestion}`,
                studentAnswer: subjectiveAnswer,
              });
              if (res) {
                setEvalResult(res);
                onEarnCoins(15);
              }
            }}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer disabled:opacity-50 ${classTheme.accentBg}`}
          >
            {loading ? 'Evaluating Answer...' : 'Evaluate My Written Answer'}
          </button>

          {evalResult && (
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 space-y-2.5 text-xs">
              <p className="text-base font-extrabold text-indigo-700 dark:text-indigo-300">
                Practice Estimate: {evalResult.estimatedScoreOutOf10} / 10
              </p>
              <p><strong>Relevance & Accuracy:</strong> {evalResult.relevanceFeedback}</p>
              <p><strong>Structure & Grammar:</strong> {evalResult.structureAndGrammarFeedback}</p>
              <p><strong>Missing Points to Add:</strong> {evalResult.missingPoints?.join(' · ')}</p>
              <p className="p-3 rounded-lg bg-white dark:bg-slate-900"><strong>Model Answer Outline:</strong> {evalResult.modelAnswer}</p>
              <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">{evalResult.disclaimer}</p>
            </div>
          )}
        </div>
      )}

      {/* #19 QUESTION DIFFICULTY SELECTOR */}
      {activeTool === 'difficulty_selector' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h3 className="text-lg font-extrabold">19. Question Difficulty Selector (Easy · Medium · Hard)</h3>
          <div className="flex gap-2">
            {(['Easy', 'Medium', 'Hard'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedDiffFilter(lvl)}
                className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  selectedDiffFilter === lvl ? `${classTheme.accentBg} text-white` : 'border border-slate-200 dark:border-slate-700'
                }`}
              >
                {lvl} Level
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {diffFilteredMcqs.map((q) => (
              <div key={q.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 space-y-1.5">
                <p className="font-bold text-indigo-600 dark:text-indigo-400">{q.subject} · {q.topic} ({q.difficulty})</p>
                <p className="font-semibold text-slate-900 dark:text-white">{q.question}</p>
                <p className="text-emerald-700 dark:text-emerald-300">Answer: {q.options[q.correctIndex]}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* #20 EXAM READINESS SCORE */}
      {activeTool === 'readiness_score' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold">20. Exam Readiness Score & Preparation Index</h3>
            <p className="text-xs text-slate-500">Calculated transparently from your real accuracy, attempt volume, and completed spaced revisions.</p>
          </div>
          <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase font-bold tracking-wider opacity-80">Estimated Readiness Score</p>
              <p className="text-4xl font-extrabold mt-1">{telemetry?.readinessScore ?? 0}%</p>
            </div>
            <div className="text-xs space-y-1">
              <p>Quiz Accuracy: <strong>{telemetry?.overallAccuracy ?? 0}%</strong></p>
              <p>Avg Solve Speed: <strong>{telemetry?.avgTimeSec ?? 0}s / Q</strong></p>
              <p>Chapters Completed: <strong>{completedChapterIds.length}</strong></p>
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              {telemetry?.readinessDisclaimer ||
                'Disclaimer: Exam Readiness Score is a learning estimate based on your practice accuracy and consistency. It is NOT a guaranteed exam mark.'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
