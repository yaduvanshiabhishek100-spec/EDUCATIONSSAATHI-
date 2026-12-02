import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  HelpCircle,
  Languages,
  Layers,
  Lock,
  PlayCircle,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import type {
  AcademicStream,
  BatchMaterialItem,
  BatchMaterialKind,
  ClassTheme,
  McqQuestion,
  PaidBatch,
  PaymentRecord,
  StudentAccount,
} from '../types.ts';
import {
  getPyqsForBatch,
  getStudyPacksForBatch,
  STUDY_PACK_BY_ID,
  type CompiledChapterPack,
} from '../data/class9to12StudyPack.ts';

interface StudentPaidBatchesSectionProps {
  classTheme: ClassTheme;
  batches: PaidBatch[];
  student: StudentAccount;
  payments: PaymentRecord[];
  selectedBatchId: string | null;
  onSelectBatchForCheckout: (batch: PaidBatch) => void;
}

const KIND_LABELS: Record<BatchMaterialKind, string> = {
  live_class: 'Live / Recorded Class',
  notes_pdf: 'PDF / Long Notes',
  dpp: 'Daily Practice (DPP)',
  mock_test: 'Mock Test / MCQs',
  pyq: 'Board PYQ Vault',
  mentor_perk: 'Mentor Strategy / Perk',
};

type VaultTab = 'notes' | 'mcq' | 'quiz' | 'qa' | 'pyq';

interface InteractivePracticePanelProps {
  questions: McqQuestion[];
  medium: 'en' | 'hi';
  accentBg: string;
  label: string;
  maxPreview?: number;
  onUnlockClick?: () => void;
  unlockPriceInr?: number;
}

const InteractivePracticePanel: React.FC<InteractivePracticePanelProps> = ({
  questions,
  medium,
  accentBg,
  label,
  maxPreview,
  onUnlockClick,
  unlockPriceInr,
}) => {
  const displayQuestions = maxPreview ? questions.slice(0, maxPreview) : questions;
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [questions]);

  const answeredCount = displayQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = displayQuestions.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs">
        <div className="flex flex-wrap items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
          <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
          <span>
            {label}: {displayQuestions.length} Questions
            {maxPreview && questions.length > maxPreview ? ` (Preview ${maxPreview}/${questions.length})` : ''}
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            · Answered {answeredCount}/{displayQuestions.length}
          </span>
          {submitted && (
            <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white font-bold">
              Score: {correctCount}/{displayQuestions.length} (
              {Math.round((correctCount / Math.max(1, displayQuestions.length)) * 100)}%)
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
            }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          {!submitted && (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold text-white cursor-pointer ${accentBg}`}
            >
              Check Answers
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {displayQuestions.map((q, idx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const showResult = submitted || isAnswered;
          const isCorrect = picked === q.correctIndex;
          const qText = medium === 'hi' && q.questionHi ? q.questionHi : q.question;
          const opts = medium === 'hi' && q.optionsHi && q.optionsHi.length === 4 ? q.optionsHi : q.options;
          const expText = medium === 'hi' && q.explanationHi ? q.explanationHi : q.explanation;

          return (
            <div
              key={q.id}
              className="p-3.5 sm:p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="font-bold text-indigo-600 dark:text-indigo-400">
                  Q{idx + 1}. {q.topic || q.subject}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md font-semibold ${
                    q.difficulty === 'Hard'
                      ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
                      : q.difficulty === 'Medium'
                        ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                        : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                  }`}
                >
                  {q.difficulty}
                </span>
              </div>

              <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                {qText}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {opts.map((opt, optIdx) => {
                  const isPicked = picked === optIdx;
                  const isRightOpt = optIdx === q.correctIndex;
                  let style =
                    'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-indigo-400';
                  if (showResult) {
                    if (isRightOpt) {
                      style =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                    } else if (isPicked && !isRightOpt) {
                      style =
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                    }
                  } else if (isPicked) {
                    style = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 font-semibold';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`p-2.5 rounded-xl border text-left text-xs transition-colors cursor-pointer flex items-start gap-2 ${style}`}
                    >
                      <span className="font-bold shrink-0">{String.fromCharCode(65 + optIdx)}.</span>
                      <span className="min-w-0 break-words">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {showResult && (
                <div
                  className={`p-2.5 rounded-xl text-xs leading-relaxed ${
                    isAnswered && !isCorrect
                      ? 'bg-rose-50/70 dark:bg-rose-950/20 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-900'
                      : 'bg-emerald-50/70 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-900'
                  }`}
                >
                  <span className="font-bold">
                    {medium === 'hi' ? 'स्पष्टीकरण:' : 'Explanation:'}
                  </span>{' '}
                  {expText}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {maxPreview && questions.length > maxPreview && onUnlockClick && (
        <div className="p-3.5 rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
            <Lock className="w-4 h-4 shrink-0" />
            <span>
              +{questions.length - maxPreview} more {label} unlock in full Classroom!
            </span>
          </span>
          <button
            type="button"
            onClick={onUnlockClick}
            className={`px-3.5 py-2 rounded-xl font-bold text-white cursor-pointer ${accentBg}`}
          >
            Join Full Batch · ₹{unlockPriceInr}
          </button>
        </div>
      )}
    </div>
  );
};

export const StudentPaidBatchesSection: React.FC<StudentPaidBatchesSectionProps> = ({
  classTheme,
  batches,
  student,
  payments,
  selectedBatchId,
  onSelectBatchForCheckout,
}) => {
  const [classFilter, setClassFilter] = useState<'my_class' | 'all'>('my_class');
  const [boardFilter, setBoardFilter] = useState<'all' | 'my_board' | 'Jharkhand Board'>('all');
  const [classroomBatch, setClassroomBatch] = useState<PaidBatch | null>(null);
  const [classroomView, setClassroomView] = useState<'vault' | 'modules'>('vault');
  const [classroomKindFilter, setClassroomKindFilter] = useState<'all' | BatchMaterialKind>('all');
  const [demoBatch, setDemoBatch] = useState<PaidBatch | null>(null);
  const [activeMaterial, setActiveMaterial] = useState<BatchMaterialItem | null>(null);

  // Interactive Chapter Study Vault state
  const [vaultClass, setVaultClass] = useState<'all' | 9 | 10 | 11 | 12>('all');
  const [vaultStream, setVaultStream] = useState<'all' | AcademicStream>('all');
  const [vaultMedium, setVaultMedium] = useState<'en' | 'hi'>('en');
  const [vaultPackId, setVaultPackId] = useState<string>('');
  const [vaultTab, setVaultTab] = useState<VaultTab>('notes');
  const [notePageIdx, setNotePageIdx] = useState(0);
  const [showAllNotePages, setShowAllNotePages] = useState(false);
  const [pyqBoardFilter, setPyqBoardFilter] = useState<string>('all');

  // Demo interactive preview tab
  const [demoVaultTab, setDemoVaultTab] = useState<'modules' | 'notes' | 'mcq' | 'quiz' | 'qa'>('modules');
  const [demoNotePage, setDemoNotePage] = useState(0);

  const activeModalBatch = classroomBatch || demoBatch;

  const batchPacks = useMemo<CompiledChapterPack[]>(() => {
    if (!activeModalBatch) return [];
    return getStudyPacksForBatch(
      activeModalBatch.targetClasses,
      activeModalBatch.board,
      activeModalBatch.subjects
    );
  }, [activeModalBatch]);

  const batchAvailableClasses = useMemo(() => {
    const set = new Set<9 | 10 | 11 | 12>();
    batchPacks.forEach((p) => set.add(p.classNum));
    return Array.from(set).sort((a, b) => a - b);
  }, [batchPacks]);

  const batchAvailableStreams = useMemo(() => {
    const set = new Set<AcademicStream>();
    batchPacks.forEach((p) => {
      if (vaultClass === 'all' || p.classNum === vaultClass) {
        set.add(p.stream);
      }
    });
    return Array.from(set);
  }, [batchPacks, vaultClass]);

  const filteredVaultPacks = useMemo(() => {
    return batchPacks.filter((p) => {
      if (vaultClass !== 'all' && p.classNum !== vaultClass) return false;
      if (vaultStream !== 'all' && p.stream !== vaultStream) return false;
      return true;
    });
  }, [batchPacks, vaultClass, vaultStream]);

  const selectedPack = useMemo<CompiledChapterPack | null>(() => {
    if (filteredVaultPacks.length === 0) return null;
    const found = filteredVaultPacks.find((p) => p.id === vaultPackId);
    return found || filteredVaultPacks[0];
  }, [filteredVaultPacks, vaultPackId]);

  const batchPyqs = useMemo(() => {
    if (!activeModalBatch) return [];
    const list = getPyqsForBatch(activeModalBatch.targetClasses, activeModalBatch.board);
    if (pyqBoardFilter === 'all') return list;
    return list.filter(
      (p) => p.board === pyqBoardFilter || p.questions.some((q) => q.q.includes(pyqBoardFilter))
    );
  }, [activeModalBatch, pyqBoardFilter]);

  useEffect(() => {
    setNotePageIdx(0);
    setShowAllNotePages(false);
    setDemoNotePage(0);
  }, [selectedPack?.id]);

  if (!batches || batches.length === 0) return null;

  const visibleBatches = batches.filter((b) => {
    const classOk = classFilter === 'all' || b.targetClasses.includes(student.classNum);
    if (!classOk) return false;
    if (boardFilter === 'Jharkhand Board') {
      return b.board === 'Jharkhand Board';
    }
    if (boardFilter === 'my_board') {
      return b.board === 'All Boards' || b.board === student.board;
    }
    return true;
  });

  const unlockedIds = student.unlockedBatchIds || [];
  const jacCount = batches.filter((b) => b.board === 'Jharkhand Board').length;

  const initVaultForBatch = (batch: PaidBatch) => {
    const packs = getStudyPacksForBatch(batch.targetClasses, batch.board, batch.subjects);
    const defaultClass =
      student.classNum >= 9 && batch.targetClasses.includes(student.classNum)
        ? (student.classNum as 9 | 10 | 11 | 12)
        : 'all';
    setVaultClass(defaultClass);
    const defaultStream =
      student.stream &&
      student.stream !== 'General' &&
      packs.some((p) => p.stream === student.stream)
        ? student.stream
        : 'all';
    setVaultStream(defaultStream);
    const firstMatch =
      packs.find(
        (p) =>
          (defaultClass === 'all' || p.classNum === defaultClass) &&
          (defaultStream === 'all' || p.stream === defaultStream)
      ) || packs[0];
    setVaultPackId(firstMatch?.id || '');
    setVaultTab('notes');
    setNotePageIdx(0);
    setShowAllNotePages(false);
    setPyqBoardFilter('all');
  };

  const handleDownloadMaterial = (batchTitle: string, m: BatchMaterialItem) => {
    const text = `${batchTitle}\n${m.title} (${KIND_LABELS[m.kind]})\nSubject: ${m.subject}\nSchedule/Meta: ${m.scheduleOrMeta}\n\n${m.content}\n`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${m.title.replace(/[^a-zA-Z0-9-_ ]/g, '').slice(0, 48) || 'Batch-Notes'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPackNotes = (pack: CompiledChapterPack) => {
    const pages = vaultMedium === 'hi' ? pack.pagesHi : pack.pagesEn;
    const header =
      vaultMedium === 'hi'
        ? `Educations Saathi | कक्षा ${pack.classNum} (${pack.stream}) | ${pack.subject}\nअध्याय ${pack.chapterNumber}: ${pack.titleHi} (${pack.title})\n`
        : `Educations Saathi | Class ${pack.classNum} (${pack.stream}) | ${pack.subject}\nChapter ${pack.chapterNumber}: ${pack.title} (${pack.titleHi})\n`;
    const body = pages
      .map((pg, idx) => `\n--- Page ${idx + 1} of ${pages.length} ---\n${pg}`)
      .join('\n');
    const blob = new Blob([`${header}${body}\n`], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Class${pack.classNum}-${pack.subject}-Ch${pack.chapterNumber}-${vaultMedium.toUpperCase()}-10Pages.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPackQas = (pack: CompiledChapterPack) => {
    const lines = pack.importantQas.map(
      (qa, idx) =>
        `Q${idx + 1} [${qa.marks} Mark${qa.marks > 1 ? 's' : ''}]: ${
          vaultMedium === 'hi' ? qa.questionHi : qa.question
        }\nAns: ${vaultMedium === 'hi' ? qa.answerHi : qa.answer}\n`
    );
    const blob = new Blob(
      [
        `Class ${pack.classNum} ${pack.subject} - Ch ${pack.chapterNumber}: ${pack.title} (${pack.importantQas.length} Important Q&As)\n\n${lines.join('\n')}`,
      ],
      { type: 'text/plain;charset=utf-8' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Class${pack.classNum}-${pack.subject}-Ch${pack.chapterNumber}-20ImpQA.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <GraduationCap className={`w-5 h-5 shrink-0 ${classTheme.accentText}`} />
            <span>Topper Paid Batches (Class 1–12 · All Streams · Hindi & English)</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Class 9–12 All Boards (Hindi & English Medium) + Class 11–12 All Streams (Science · Commerce · Arts) — 10-Page Notes, 20 MCQ, 20 Quiz & 20 Important Q&A per chapter + PYQs!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setBoardFilter('all')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                boardFilter === 'all'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              All Boards
            </button>
            <button
              type="button"
              onClick={() => {
                setBoardFilter('Jharkhand Board');
                if (student.classNum < 9) {
                  setClassFilter('all');
                }
              }}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                boardFilter === 'Jharkhand Board'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-emerald-700 dark:text-emerald-300'
              }`}
            >
              Jharkhand Board ({jacCount}) · &lt;₹99
            </button>
          </div>

          <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setClassFilter('my_class')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                classFilter === 'my_class'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Class {student.classNum} Batches
            </button>
            <button
              type="button"
              onClick={() => setClassFilter('all')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                classFilter === 'all'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              All Classes ({batches.length})
            </button>
          </div>
        </div>
      </div>

      {visibleBatches.length === 0 ? (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-2">
          <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
            No Paid Batch matches the current Class {student.classNum} / Board filter right now.
          </p>
          <button
            type="button"
            onClick={() => {
              setClassFilter('all');
              setBoardFilter('all');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
          >
            Show All Classes 1–12 & All-Stream Batches
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {visibleBatches.map((batch) => {
            const isUnlocked = unlockedIds.includes(batch.id);
            const isSelected = selectedBatchId === batch.id;
            const pendingPayment = payments.find(
              (p) => p.batchId === batch.id && p.status === 'pending'
            );
            const demoMaterials = batch.materials.filter((m) => m.isFreeDemo);
            const matchingPackCount = getStudyPacksForBatch(
              batch.targetClasses,
              batch.board,
              batch.subjects
            ).length;
            const discountPct =
              batch.originalPriceInr > batch.priceInr
                ? Math.round(((batch.originalPriceInr - batch.priceInr) / batch.originalPriceInr) * 100)
                : 0;

            return (
              <div
                key={batch.id}
                className={`rounded-3xl border overflow-hidden bg-white dark:bg-slate-900 flex flex-col justify-between transition-all min-w-0 ${
                  isSelected
                    ? `${classTheme.accentBorder} ring-2 ring-indigo-500/25`
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div>
                  <div className={`p-5 bg-gradient-to-r ${batch.accentGradient} text-white space-y-2`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-white/90">
                      <span>{batch.badgeText || 'Topper Batch'}</span>
                      <span>
                        {batch.targetClasses.length === 12
                          ? 'All Classes (1–12)'
                          : `Class ${batch.targetClasses.join(', ')}`}{' '}
                        · {batch.board}
                      </span>
                    </div>
                    <h4 className="text-lg font-extrabold leading-snug">{batch.title}</h4>
                    <p className="text-xs text-white/90 leading-relaxed">{batch.tagline}</p>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-extrabold tabular-nums text-slate-900 dark:text-slate-100">
                            ₹{batch.priceInr}
                          </span>
                          {batch.originalPriceInr > batch.priceInr && (
                            <span className="text-xs line-through tabular-nums text-slate-400">
                              ₹{batch.originalPriceInr}
                            </span>
                          )}
                          {discountPct > 0 && (
                            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                              {discountPct}% OFF
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          Mentor: <span className="font-semibold text-slate-800 dark:text-slate-200">{batch.facultyName}</span> · {batch.validityDays} Days Access
                        </p>
                      </div>

                      <div className="text-right text-[11px] text-slate-500 dark:text-slate-400">
                        <p className="font-semibold text-slate-700 dark:text-slate-300">
                          {batch.materials.length} Modules
                          {matchingPackCount > 0 ? ` · ${matchingPackCount} Chapters (10p/20Q)` : ''}
                        </p>
                        <p>{batch.startDate} → {batch.endDate}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">Subjects:</span>{' '}
                      {batch.subjects.slice(0, 10).join(' · ')}
                      {batch.subjects.length > 10 ? ` · +${batch.subjects.length - 10} more` : ''}
                    </p>

                    <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {batch.includesLiveClasses && (
                        <span className="inline-flex items-center gap-1">
                          <PlayCircle className="w-3.5 h-3.5 text-indigo-600" />
                          Live + Recorded
                        </span>
                      )}
                      {batch.includesDoubtSupport && (
                        <span className="inline-flex items-center gap-1">
                          <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
                          24/7 Doubt Support
                        </span>
                      )}
                      {batch.includesCertificate && (
                        <span className="inline-flex items-center gap-1">
                          <Award className="w-3.5 h-3.5 text-amber-600" />
                          Merit Certificate
                        </span>
                      )}
                    </div>

                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                      {batch.perks.slice(0, 5).map((perk, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setDemoBatch(batch);
                      setDemoVaultTab('modules');
                      initVaultForBatch(batch);
                      setActiveMaterial(demoMaterials[0] || batch.materials[0] || null);
                    }}
                    className="px-3.5 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Free Demo ({demoMaterials.length})</span>
                  </button>

                  {isUnlocked ? (
                    <button
                      type="button"
                      onClick={() => {
                        setClassroomBatch(batch);
                        initVaultForBatch(batch);
                        const hasPacks =
                          getStudyPacksForBatch(batch.targetClasses, batch.board, batch.subjects).length > 0;
                        setClassroomView(hasPacks ? 'vault' : 'modules');
                        setClassroomKindFilter('all');
                        setActiveMaterial(batch.materials[0] || null);
                      }}
                      className="px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Open Batch Classroom</span>
                    </button>
                  ) : pendingPayment ? (
                    <span className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>UTR {pendingPayment.utr} · Pending Verification</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectBatchForCheckout(batch)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer ${
                        isSelected ? 'bg-slate-900 dark:bg-indigo-600' : classTheme.accentBg
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>
                        {isSelected ? 'Selected for UPI Checkout ↓' : `Join Batch · ₹${batch.priceInr}`}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Enrolled Batch Classroom Modal */}
      {classroomBatch && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
          <div className="w-full max-w-5xl max-h-[92vh] rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col overflow-hidden">
            <div className={`p-4 sm:p-5 bg-gradient-to-r ${classroomBatch.accentGradient} text-white flex items-center justify-between gap-3`}>
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setClassroomBatch(null)}
                  className="px-2.5 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-white/85 truncate">
                    Enrolled Batch Classroom · {classroomBatch.facultyName}
                  </p>
                  <h4 className="text-sm sm:text-lg font-extrabold truncate">{classroomBatch.title}</h4>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setClassroomBatch(null)}
                className="p-2 rounded-xl bg-white/15 hover:bg-white/25 shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Classroom Mode Bar */}
            <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {batchPacks.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setClassroomView('vault')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                      classroomView === 'vault'
                        ? `${classTheme.accentBg} text-white`
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Chapter Study Vault ({batchPacks.length} Chapters)</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setClassroomView('modules')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                    classroomView === 'modules'
                      ? `${classTheme.accentBg} text-white`
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>All Batch Modules ({classroomBatch.materials.length})</span>
                </button>
              </div>

              {classroomView === 'vault' && (
                <div className="flex items-center p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setVaultMedium('en')}
                    className={`px-2.5 py-1 rounded-md cursor-pointer flex items-center gap-1 ${
                      vaultMedium === 'en'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Languages className="w-3 h-3" />
                    <span>English</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setVaultMedium('hi')}
                    className={`px-2.5 py-1 rounded-md cursor-pointer ${
                      vaultMedium === 'hi'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    हिन्दी माध्यम
                  </button>
                </div>
              )}
            </div>

            {classroomView === 'vault' && batchPacks.length > 0 ? (
              <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
                {/* Class, Stream & Chapter Filters */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/70">
                  <div className="md:col-span-3 space-y-1">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Class</label>
                    <div className="flex flex-wrap gap-1">
                      <button
                        type="button"
                        onClick={() => setVaultClass('all')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                          vaultClass === 'all'
                            ? `${classTheme.accentBg} text-white`
                            : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        All
                      </button>
                      {batchAvailableClasses.map((cls) => (
                        <button
                          key={cls}
                          type="button"
                          onClick={() => setVaultClass(cls)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                            vaultClass === cls
                              ? `${classTheme.accentBg} text-white`
                              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {cls}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-4 space-y-1">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">
                      Stream (All Streams)
                    </label>
                    <div className="flex flex-wrap gap-1">
                      <button
                        type="button"
                        onClick={() => setVaultStream('all')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                          vaultStream === 'all'
                            ? `${classTheme.accentBg} text-white`
                            : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        All
                      </button>
                      {batchAvailableStreams.map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setVaultStream(st)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                            vaultStream === st
                              ? `${classTheme.accentBg} text-white`
                              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-5 space-y-1 min-w-0">
                    <label
                      htmlFor="classroom-chapter-select"
                      className="text-[11px] font-bold text-slate-500 uppercase"
                    >
                      Subject & Chapter ({filteredVaultPacks.length} Available)
                    </label>
                    <select
                      id="classroom-chapter-select"
                      value={selectedPack?.id || ''}
                      onChange={(e) => setVaultPackId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100"
                    >
                      {filteredVaultPacks.map((p) => (
                        <option key={p.id} value={p.id}>
                          Class {p.classNum} · {p.subject} ({p.stream}) — {vaultMedium === 'hi' ? p.titleHi : p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Sub-tabs */}
                {selectedPack && (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                      <div className="flex flex-wrap gap-1.5">
                        {(
                          [
                            ['notes', `10-Page Notes (${vaultMedium === 'hi' ? 'हिन्दी' : 'EN'})`],
                            ['mcq', `20 Chapter MCQs`],
                            ['quiz', `20 Chapter Quiz`],
                            ['qa', `20 Important Q&A`],
                            ['pyq', `All-Board PYQs (${batchPyqs.length})`],
                          ] as const
                        ).map(([tId, tLabel]) => (
                          <button
                            key={tId}
                            type="button"
                            onClick={() => setVaultTab(tId)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                              vaultTab === tId
                                ? `${classTheme.accentBg} text-white`
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {tLabel}
                          </button>
                        ))}
                      </div>
                      <span className="text-[11px] font-semibold text-slate-500">
                        Class {selectedPack.classNum} · {selectedPack.stream} · {selectedPack.subject}
                      </span>
                    </div>

                    {vaultTab === 'notes' && (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h5 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                              Ch {selectedPack.chapterNumber}:{' '}
                              {vaultMedium === 'hi' ? selectedPack.titleHi : selectedPack.title}
                            </h5>
                            <p className="text-xs text-slate-500">
                              Strict 10-Page Bilingual Study Notes · {selectedPack.board} Syllabus
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setShowAllNotePages((prev) => !prev)}
                              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                            >
                              {showAllNotePages ? 'Paginated View (1 Page)' : 'View All 10 Pages'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDownloadPackNotes(selectedPack)}
                              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Save 10-Page Notes</span>
                            </button>
                          </div>
                        </div>

                        {showAllNotePages ? (
                          <div className="space-y-4">
                            {(vaultMedium === 'hi' ? selectedPack.pagesHi : selectedPack.pagesEn).map(
                              (pg, i) => (
                                <div
                                  key={i}
                                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2"
                                >
                                  <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                                    Page {i + 1} of 10
                                  </p>
                                  <div className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                                    {pg}
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                              <div className="flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400">
                                <span>
                                  Page {notePageIdx + 1} of{' '}
                                  {(vaultMedium === 'hi' ? selectedPack.pagesHi : selectedPack.pagesEn).length}
                                </span>
                                <span>{vaultMedium === 'hi' ? 'हिन्दी माध्यम' : 'English Medium'}</span>
                              </div>
                              <div className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                                {(vaultMedium === 'hi' ? selectedPack.pagesHi : selectedPack.pagesEn)[
                                  notePageIdx
                                ] || ''}
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <button
                                type="button"
                                disabled={notePageIdx === 0}
                                onClick={() => setNotePageIdx((p) => Math.max(0, p - 1))}
                                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                              >
                                <ChevronLeft className="w-3.5 h-3.5" />
                                <span>Prev Page</span>
                              </button>

                              <div className="flex flex-wrap items-center gap-1">
                                {Array.from({ length: 10 }, (_, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() => setNotePageIdx(idx)}
                                    className={`w-7 h-7 rounded-lg text-xs font-bold cursor-pointer ${
                                      notePageIdx === idx
                                        ? `${classTheme.accentBg} text-white`
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                                    }`}
                                  >
                                    {idx + 1}
                                  </button>
                                ))}
                              </div>

                              <button
                                type="button"
                                disabled={notePageIdx >= 9}
                                onClick={() => setNotePageIdx((p) => Math.min(9, p + 1))}
                                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                              >
                                <span>Next Page</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {vaultTab === 'mcq' && (
                      <InteractivePracticePanel
                        questions={selectedPack.mcqs}
                        medium={vaultMedium}
                        accentBg={classTheme.accentBg}
                        label={`Ch ${selectedPack.chapterNumber} Chapter MCQs`}
                      />
                    )}

                    {vaultTab === 'quiz' && (
                      <InteractivePracticePanel
                        questions={selectedPack.quizQuestions}
                        medium={vaultMedium}
                        accentBg={classTheme.accentBg}
                        label={`Ch ${selectedPack.chapterNumber} Chapter Quiz`}
                      />
                    )}

                    {vaultTab === 'qa' && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h5 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                            {selectedPack.importantQas.length} Important Questions & Answers ({vaultMedium === 'hi' ? 'हिन्दी' : 'English'})
                          </h5>
                          <button
                            type="button"
                            onClick={() => handleDownloadPackQas(selectedPack)}
                            className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download 20 Imp Q&A</span>
                          </button>
                        </div>

                        <div className="space-y-2.5">
                          {selectedPack.importantQas.map((qa, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-1.5"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                                <span className="font-bold text-indigo-600 dark:text-indigo-400">
                                  Important Q{idx + 1}
                                </span>
                                <span className="px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-bold">
                                  {qa.marks} Mark{qa.marks > 1 ? 's' : ''}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                                {vaultMedium === 'hi' ? qa.questionHi : qa.question}
                              </p>
                              <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                                  {vaultMedium === 'hi' ? 'उत्तर:' : 'Ans:'}{' '}
                                </span>
                                {vaultMedium === 'hi' ? qa.answerHi : qa.answer}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {vaultTab === 'pyq' && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h5 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                            All-Board Solved Previous Year Questions (PYQs)
                          </h5>
                          <select
                            value={pyqBoardFilter}
                            onChange={(e) => setPyqBoardFilter(e.target.value)}
                            className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold"
                          >
                            <option value="all">All Boards (CBSE, ICSE, Bihar, JAC, UP...)</option>
                            <option value="CBSE">CBSE</option>
                            <option value="ICSE">ICSE</option>
                            <option value="Bihar Board">Bihar Board</option>
                            <option value="Jharkhand Board">Jharkhand Board</option>
                            <option value="UP Board">UP Board</option>
                            <option value="MP Board">MP Board</option>
                            <option value="Rajasthan Board">Rajasthan Board</option>
                            <option value="Maharashtra Board">Maharashtra Board</option>
                          </select>
                        </div>

                        <div className="space-y-3">
                          {batchPyqs.map((pyq) => (
                            <div
                              key={pyq.id}
                              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-2.5"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span className="font-extrabold text-slate-900 dark:text-slate-100">
                                  {pyq.subject} · Class {pyq.classNum} ({pyq.board})
                                </span>
                                <span className="text-slate-500">
                                  {pyq.year} · {pyq.marks} Marks
                                </span>
                              </div>
                              <div className="space-y-2">
                                {pyq.questions.slice(0, 6).map((q, qi) => (
                                  <div
                                    key={qi}
                                    className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-1 text-xs"
                                  >
                                    <p className="font-bold text-slate-900 dark:text-slate-100">
                                      {qi + 1}. {vaultMedium === 'hi' && q.qHi ? q.qHi : q.q} ({q.marks}M)
                                    </p>
                                    <p className="text-slate-600 dark:text-slate-300 whitespace-pre-wrap">
                                      {vaultMedium === 'hi' && q.solutionHi ? q.solutionHi : q.solution}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : (
              <>
                <div className="px-4 sm:px-5 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5 bg-slate-50 dark:bg-slate-950">
                  {(['all', 'live_class', 'notes_pdf', 'dpp', 'mock_test', 'pyq', 'mentor_perk'] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setClassroomKindFilter(k)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        classroomKindFilter === k
                          ? `${classTheme.accentBg} text-white`
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {k === 'all' ? `All (${classroomBatch.materials.length})` : KIND_LABELS[k]}
                    </button>
                  ))}
                </div>

                <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-5 border-r border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
                    {classroomBatch.materials
                      .filter((m) => classroomKindFilter === 'all' || m.kind === classroomKindFilter)
                      .map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setActiveMaterial(m)}
                          className={`w-full p-4 text-left space-y-1 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 ${
                            activeMaterial?.id === m.id ? 'bg-indigo-50/70 dark:bg-indigo-950/30' : ''
                          }`}
                        >
                          <p className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                            {KIND_LABELS[m.kind]} · {m.subject}
                          </p>
                          <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{m.title}</p>
                          <p className="text-[11px] text-slate-500">{m.scheduleOrMeta}</p>
                        </button>
                      ))}
                    {classroomBatch.materials.filter((m) => classroomKindFilter === 'all' || m.kind === classroomKindFilter).length === 0 && (
                      <p className="p-5 text-xs text-slate-500">No items under this category yet.</p>
                    )}
                  </div>

                  <div className="md:col-span-7 p-4 sm:p-6 space-y-4">
                    {activeMaterial ? (
                      <>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                              {KIND_LABELS[activeMaterial.kind]} · {activeMaterial.subject}
                            </p>
                            <h5 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                              {activeMaterial.title}
                            </h5>
                            <p className="text-xs text-slate-500">{activeMaterial.scheduleOrMeta}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDownloadMaterial(classroomBatch.title, activeMaterial)}
                            className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Save Notes</span>
                          </button>
                        </div>

                        {activeMaterial.chapterPackId && STUDY_PACK_BY_ID.has(activeMaterial.chapterPackId) && (
                          <button
                            type="button"
                            onClick={() => {
                              const linkedPack = STUDY_PACK_BY_ID.get(activeMaterial.chapterPackId!);
                              if (linkedPack) {
                                setVaultClass(linkedPack.classNum);
                                setVaultStream(linkedPack.stream);
                                setVaultPackId(linkedPack.id);
                                setVaultTab('notes');
                                setClassroomView('vault');
                              }
                            }}
                            className={`px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer ${classTheme.accentBg}`}
                          >
                            <BookOpen className="w-4 h-4" />
                            <span>Open Full 10-Page EN/HI Notes, 20 MCQ, 20 Quiz & 20 Q&A</span>
                          </button>
                        )}

                        {activeMaterial.resourceUrl && (
                          <a
                            href={activeMaterial.resourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                          >
                            <PlayCircle className="w-4 h-4" />
                            <span>Open Lecture / Resource Link</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}

                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 whitespace-pre-wrap text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                          {activeMaterial.content}
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-12 space-y-2">
                        <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
                        <p className="text-xs text-slate-500">Select any lecture, PDF note, DPP, mock test or PYQ on the left to study.</p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Free Demo Preview Modal */}
      {demoBatch && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
          <div className="w-full max-w-3xl max-h-[90vh] rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col overflow-hidden">
            <div className={`p-4 sm:p-5 bg-gradient-to-r ${demoBatch.accentGradient} text-white flex items-center justify-between gap-3`}>
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setDemoBatch(null)}
                  className="px-2.5 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-white/85">Free Demo Preview</p>
                  <h4 className="text-sm sm:text-base font-extrabold truncate">{demoBatch.title}</h4>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDemoBatch(null)}
                className="p-2 rounded-xl bg-white/15 hover:bg-white/25 shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Demo Preview Navigation */}
            <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setDemoVaultTab('modules')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    demoVaultTab === 'modules'
                      ? `${classTheme.accentBg} text-white`
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  Demo Modules
                </button>
                {selectedPack && (
                  <>
                    <button
                      type="button"
                      onClick={() => setDemoVaultTab('notes')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        demoVaultTab === 'notes'
                          ? `${classTheme.accentBg} text-white`
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      Sample Notes (Pages 1–2/10)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDemoVaultTab('mcq')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        demoVaultTab === 'mcq'
                          ? `${classTheme.accentBg} text-white`
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      Try 3/20 MCQs
                    </button>
                    <button
                      type="button"
                      onClick={() => setDemoVaultTab('quiz')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        demoVaultTab === 'quiz'
                          ? `${classTheme.accentBg} text-white`
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      Try 3/20 Quiz
                    </button>
                    <button
                      type="button"
                      onClick={() => setDemoVaultTab('qa')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        demoVaultTab === 'qa'
                          ? `${classTheme.accentBg} text-white`
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      3/20 Imp Q&A
                    </button>
                  </>
                )}
              </div>

              {selectedPack && (
                <div className="flex items-center p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setVaultMedium('en')}
                    className={`px-2 py-1 rounded-md cursor-pointer ${
                      vaultMedium === 'en'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setVaultMedium('hi')}
                    className={`px-2 py-1 rounded-md cursor-pointer ${
                      vaultMedium === 'hi'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    हिन्दी
                  </button>
                </div>
              )}
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
              {selectedPack && demoVaultTab !== 'modules' && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80">
                  <span className="font-bold text-slate-900 dark:text-slate-100">
                    Sample Chapter: Class {selectedPack.classNum} · {selectedPack.subject} ({selectedPack.stream})
                  </span>
                  <select
                    value={selectedPack.id}
                    onChange={(e) => setVaultPackId(e.target.value)}
                    className="max-w-full px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold"
                  >
                    {batchPacks.map((p) => (
                      <option key={p.id} value={p.id}>
                        Class {p.classNum} · {p.subject} ({p.stream}) — {p.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {demoVaultTab === 'modules' && (
                <>
                  {demoBatch.materials.filter((m) => m.isFreeDemo).length === 0 ? (
                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-2">
                      <p className="font-bold text-slate-900 dark:text-slate-100">Batch Curriculum Preview</p>
                      <p>
                        Includes {demoBatch.materials.length} full study modules across {demoBatch.subjects.join(', ')}. Join via Direct UPI to unlock the complete Batch Classroom!
                      </p>
                    </div>
                  ) : (
                    demoBatch.materials
                      .filter((m) => m.isFreeDemo)
                      .map((m) => (
                        <div
                          key={m.id}
                          className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-emerald-600 dark:text-emerald-400">
                              FREE DEMO · {KIND_LABELS[m.kind]}
                            </span>
                            <span className="text-slate-500">{m.scheduleOrMeta}</span>
                          </div>
                          <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                            <FileText className="w-4 h-4 text-indigo-500 shrink-0" />
                            <span>{m.title}</span>
                          </h5>
                          <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                            {m.content}
                          </p>
                        </div>
                      ))
                  )}
                </>
              )}

              {selectedPack && demoVaultTab === 'notes' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    <span>
                      Free Preview Page {demoNotePage + 1} of 2 (Full Batch has 10 Pages)
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setDemoNotePage(0)}
                        className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                          demoNotePage === 0 ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'
                        }`}
                      >
                        Page 1
                      </button>
                      <button
                        type="button"
                        onClick={() => setDemoNotePage(1)}
                        className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                          demoNotePage === 1 ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'
                        }`}
                      >
                        Page 2
                      </button>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 whitespace-pre-wrap text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    {(vaultMedium === 'hi' ? selectedPack.pagesHi : selectedPack.pagesEn)[demoNotePage] || ''}
                  </div>
                </div>
              )}

              {selectedPack && demoVaultTab === 'mcq' && (
                <InteractivePracticePanel
                  questions={selectedPack.mcqs}
                  medium={vaultMedium}
                  accentBg={classTheme.accentBg}
                  label="Chapter MCQs"
                  maxPreview={3}
                  onUnlockClick={() => {
                    onSelectBatchForCheckout(demoBatch);
                    setDemoBatch(null);
                  }}
                  unlockPriceInr={demoBatch.priceInr}
                />
              )}

              {selectedPack && demoVaultTab === 'quiz' && (
                <InteractivePracticePanel
                  questions={selectedPack.quizQuestions}
                  medium={vaultMedium}
                  accentBg={classTheme.accentBg}
                  label="Chapter Quiz"
                  maxPreview={3}
                  onUnlockClick={() => {
                    onSelectBatchForCheckout(demoBatch);
                    setDemoBatch(null);
                  }}
                  unlockPriceInr={demoBatch.priceInr}
                />
              )}

              {selectedPack && demoVaultTab === 'qa' && (
                <div className="space-y-2.5">
                  {selectedPack.importantQas.slice(0, 3).map((qa, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-indigo-600 dark:text-indigo-400">
                          Sample Important Q{idx + 1}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-bold">
                          {qa.marks} Mark{qa.marks > 1 ? 's' : ''}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                        {vaultMedium === 'hi' ? qa.questionHi : qa.question}
                      </p>
                      <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                        {vaultMedium === 'hi' ? qa.answerHi : qa.answer}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {demoBatch.materials.some((m) => !m.isFreeDemo) && (
                <div className="p-4 rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/20 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>
                      Unlock all {batchPacks.length} chapters (10-Page EN/HI Notes, 20 MCQ, 20 Quiz, 20 Imp Q&A & PYQs) + {demoBatch.materials.length} Batch Modules!
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectBatchForCheckout(demoBatch);
                      setDemoBatch(null);
                    }}
                    className={`px-4 py-2 rounded-xl font-bold text-white cursor-pointer ${classTheme.accentBg}`}
                  >
                    Join Full Batch · ₹{demoBatch.priceInr}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
