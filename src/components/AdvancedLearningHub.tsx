import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Brain, FlaskConical, Gauge, Sparkles } from 'lucide-react';
import { apiUrl } from '../lib/api.ts';
import { syncStudentProgressToFirestore } from '../firebase.ts';
import { AiLearningPart1, type StudentTelemetryPayload } from './advanced/AiLearningPart1.tsx';
import { ExamMasteryPart2 } from './advanced/ExamMasteryPart2.tsx';
import { LabsAndCommunityPart34 } from './advanced/LabsAndCommunityPart34.tsx';
import type {
  AdvancedFeatureId,
  ChapterNote,
  ClassTheme,
  FeatureControlConfig,
  FeatureDeepLink,
  LanguageMode,
  McqQuestion,
  StudentAccount,
} from '../types.ts';

interface AdvancedLearningHubProps {
  language: LanguageMode;
  onChangeLanguage: (lang: LanguageMode) => void;
  classTheme: ClassTheme;
  student: StudentAccount;
  notes: ChapterNote[];
  mcqs: McqQuestion[];
  completedChapterIds: string[];
  offlineNoteIds: string[];
  onToggleOfflineNote: (id: string) => void;
  featureControls: FeatureControlConfig;
  onEarnCoins: (coins: number) => void;
  onOpenFormulaBox: () => void;
  onBack?: () => void;
  deepLink?: FeatureDeepLink | null;
  pendingOfflineSyncCount: number;
  onFlushOfflineSync: () => Promise<void>;
  onQueueOrSyncQuizAttempt: (item: {
    subject: string;
    chapter: string;
    topic: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    correct: boolean;
    timeSpentSec: number;
  }) => Promise<void>;
}

const PART1_IDS: AdvancedFeatureId[] = [
  'weakness_detector',
  'adaptive_learning',
  'revision_scheduler',
  'question_paper',
  'concept_map',
  'learning_path',
  'voice_tutor',
  'recommendations',
  'ai_flashcards',
  'chapter_summary',
];

const PART2_IDS: AdvancedFeatureId[] = [
  'concept_simplifier',
  'diagram_explainer',
  'formula_assistant',
  'vocab_builder',
  'examples_lab',
  'certificates',
  'time_trainer',
  'answer_writing',
  'difficulty_selector',
  'readiness_score',
];

export const AdvancedLearningHub: React.FC<AdvancedLearningHubProps> = ({
  language,
  onChangeLanguage,
  classTheme,
  student,
  notes,
  mcqs,
  completedChapterIds,
  offlineNoteIds,
  onToggleOfflineNote,
  featureControls,
  onEarnCoins,
  onOpenFormulaBox,
  onBack,
  deepLink,
  pendingOfflineSyncCount,
  onFlushOfflineSync,
  onQueueOrSyncQuizAttempt,
}) => {
  const [partTab, setPartTab] = useState<'part1' | 'part2' | 'part34'>('part1');
  const [activeTool, setActiveTool] = useState<AdvancedFeatureId>('weakness_detector');
  const [telemetry, setTelemetry] = useState<StudentTelemetryPayload | null>(null);

  const refreshTelemetry = useCallback(async () => {
    try {
      const resp = await fetch(apiUrl(`/api/student/${encodeURIComponent(student.id)}/telemetry`), {
        headers: { 'X-Student-Uid': student.id },
      });
      if (resp.ok) {
        const data = (await resp.json()) as StudentTelemetryPayload;
        setTelemetry(data);
        void syncStudentProgressToFirestore({
          studentId: student.id,
          completedChapters: completedChapterIds,
          weakTopics: data.weakTopics.map((w) => `${w.subject}: ${w.chapter} (${w.accuracy}%)`),
          badges: data.badges,
          readinessScore: data.readinessScore,
        }).catch(() => {});
      }
    } catch {
      // Offline graceful
    }
  }, [student.id, completedChapterIds]);

  useEffect(() => {
    void refreshTelemetry();
  }, [refreshTelemetry]);

  useEffect(() => {
    if (deepLink?.advancedTool) {
      const t = deepLink.advancedTool;
      setActiveTool(t);
      if (PART1_IDS.includes(t)) setPartTab('part1');
      else if (PART2_IDS.includes(t)) setPartTab('part2');
      else setPartTab('part34');
    }
  }, [deepLink]);

  const handleLogQuizAttempt = async (item: {
    subject: string;
    chapter: string;
    topic: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    correct: boolean;
    timeSpentSec: number;
  }) => {
    await onQueueOrSyncQuizAttempt(item);
    await refreshTelemetry();
  };

  if (featureControls.modules.advancedAiSuite === 'disabled') {
    return (
      <div className="max-w-xl mx-auto p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-3">
        <h2 className="text-lg font-bold">30 Advanced Features Lab Paused</h2>
        <p className="text-xs text-slate-500">The Admin has currently paused this module from Feature Controls.</p>
        {onBack && (
          <button type="button" onClick={onBack} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer">
            Back
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            )}
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[11px] font-extrabold">
              30 Advanced Education Features · Class {student.classNum} ({student.board})
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <span>EducationSaathi Smart Learning & Exam Suite (1–30)</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            AI Weakness Detector, Adaptive Quizzes, Question Paper Generator, Voice Tutor, Labs, Certificates, Peer Groups & Offline Mode.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'part1', label: '1–10: AI Learning Lab', defaultTool: 'weakness_detector' as AdvancedFeatureId, icon: Brain },
            { id: 'part2', label: '11–20: Study & Exam Mastery', defaultTool: 'concept_simplifier' as AdvancedFeatureId, icon: Gauge },
            { id: 'part34', label: '21–30: Labs, Maps & Community', defaultTool: 'science_experiments' as AdvancedFeatureId, icon: FlaskConical },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = partTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setPartTab(tab.id as typeof partTab);
                  setActiveTool(tab.defaultTool);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  active
                    ? `${classTheme.accentBg} text-white shadow-sm`
                    : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {partTab === 'part1' && (
        <AiLearningPart1
          activeTool={activeTool}
          onSelectTool={setActiveTool}
          language={language}
          classTheme={classTheme}
          student={student}
          notes={notes}
          mcqs={mcqs}
          completedChapterIds={completedChapterIds}
          telemetry={telemetry}
          onLogQuizAttempt={handleLogQuizAttempt}
          onRefreshTelemetry={refreshTelemetry}
          featureControls={featureControls}
          onEarnCoins={onEarnCoins}
        />
      )}

      {partTab === 'part2' && (
        <ExamMasteryPart2
          activeTool={activeTool}
          onSelectTool={setActiveTool}
          language={language}
          classTheme={classTheme}
          student={student}
          notes={notes}
          mcqs={mcqs}
          completedChapterIds={completedChapterIds}
          telemetry={telemetry}
          onLogQuizAttempt={handleLogQuizAttempt}
          onRefreshTelemetry={refreshTelemetry}
          featureControls={featureControls}
          onEarnCoins={onEarnCoins}
          onOpenFormulaBox={onOpenFormulaBox}
        />
      )}

      {partTab === 'part34' && (
        <LabsAndCommunityPart34
          activeTool={activeTool}
          onSelectTool={setActiveTool}
          language={language}
          onChangeLanguage={onChangeLanguage}
          classTheme={classTheme}
          student={student}
          notes={notes}
          offlineNoteIds={offlineNoteIds}
          onToggleOfflineNote={onToggleOfflineNote}
          telemetry={telemetry}
          featureControls={featureControls}
          onEarnCoins={onEarnCoins}
          pendingOfflineSyncCount={pendingOfflineSyncCount}
          onFlushOfflineSync={onFlushOfflineSync}
        />
      )}
    </div>
  );
};
