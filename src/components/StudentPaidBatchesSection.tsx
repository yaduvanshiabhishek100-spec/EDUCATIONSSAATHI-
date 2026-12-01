import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  HelpCircle,
  Lock,
  PlayCircle,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  BatchMaterialItem,
  BatchMaterialKind,
  ClassTheme,
  PaidBatch,
  PaymentRecord,
  StudentAccount,
} from '../types.ts';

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
  const [classroomKindFilter, setClassroomKindFilter] = useState<'all' | BatchMaterialKind>('all');
  const [demoBatch, setDemoBatch] = useState<PaidBatch | null>(null);
  const [activeMaterial, setActiveMaterial] = useState<BatchMaterialItem | null>(null);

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

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <GraduationCap className={`w-5 h-5 ${classTheme.accentText}`} />
            <span>Topper Paid Batches (Class 1–12 · CBSE, JAC Jharkhand & All Boards)</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Live & Recorded Classes, Topper Handwritten Notes, Daily DPPs, 10-Yr PYQs, Mock Tests & Jharkhand Board Class 9–12 Batches under ₹99!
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
            Show All Classes 1–12 & Jharkhand Board Batches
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
            const discountPct =
              batch.originalPriceInr > batch.priceInr
                ? Math.round(((batch.originalPriceInr - batch.priceInr) / batch.originalPriceInr) * 100)
                : 0;

            return (
              <div
                key={batch.id}
                className={`rounded-3xl border overflow-hidden bg-white dark:bg-slate-900 flex flex-col justify-between transition-all ${
                  isSelected
                    ? `${classTheme.accentBorder} ring-2 ring-indigo-500/25`
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div>
                  {/* Vibrant Header */}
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

                  {/* Body */}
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
                          {batch.materials.length} Study Modules
                        </p>
                        <p>{batch.startDate} → {batch.endDate}</p>
                      </div>
                    </div>

                    {/* Subjects Covered */}
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">Subjects:</span>{' '}
                      {batch.subjects.join(' · ')}
                    </p>

                    {/* Highlight Feature Row */}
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

                    {/* Attractive Student Perks */}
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

                {/* Action Footer */}
                <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setDemoBatch(batch);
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

      {/* Enrolled Batch Classroom Modal/Drawer */}
      {classroomBatch && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-4xl max-h-[90vh] rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col overflow-hidden">
            <div className={`p-5 bg-gradient-to-r ${classroomBatch.accentGradient} text-white flex items-center justify-between gap-4`}>
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setClassroomBatch(null)}
                  className="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white/85 truncate">Enrolled Batch Classroom · {classroomBatch.facultyName}</p>
                  <h4 className="text-lg font-extrabold truncate">{classroomBatch.title}</h4>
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

            <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5 bg-slate-50 dark:bg-slate-950">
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

              <div className="md:col-span-7 p-6 space-y-4">
                {activeMaterial ? (
                  <>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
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
          </div>
        </div>
      )}

      {/* Free Demo Preview Modal */}
      {demoBatch && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[85vh] rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col overflow-hidden">
            <div className={`p-5 bg-gradient-to-r ${demoBatch.accentGradient} text-white flex items-center justify-between gap-4`}>
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setDemoBatch(null)}
                  className="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white/85">Free Demo Preview</p>
                  <h4 className="text-base font-extrabold truncate">{demoBatch.title}</h4>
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

            <div className="p-5 overflow-y-auto space-y-4">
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
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">
                          FREE DEMO · {KIND_LABELS[m.kind]}
                        </span>
                        <span className="text-slate-500">{m.scheduleOrMeta}</span>
                      </div>
                      <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-indigo-500" />
                        <span>{m.title}</span>
                      </h5>
                      <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                        {m.content}
                      </p>
                    </div>
                  ))
              )}

              {demoBatch.materials.some((m) => !m.isFreeDemo) && (
                <div className="p-4 rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/20 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                    <Lock className="w-4 h-4" />
                    <span>
                      +{demoBatch.materials.filter((m) => !m.isFreeDemo).length} more full modules unlock immediately after joining!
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
