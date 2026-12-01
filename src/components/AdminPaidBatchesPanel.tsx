import React, { useState } from 'react';
import {
  Award,
  Check,
  Edit3,
  FilePlus2,
  GraduationCap,
  HelpCircle,
  Layers,
  PlayCircle,
  Plus,
  Sparkles,
  Trash2,
  Users,
} from 'lucide-react';
import { BOARDS } from '../data/curriculum.ts';
import { apiUrl } from '../lib/api.ts';
import type {
  BatchMaterialKind,
  BoardName,
  ClassTheme,
  PaidBatch,
  StudentAccount,
} from '../types.ts';

interface AdminPaidBatchesPanelProps {
  token: string;
  classTheme: ClassTheme;
  batches: PaidBatch[];
  students: StudentAccount[];
  onNotify: (msg: string) => void;
  onRefresh: () => Promise<void>;
}

const GRADIENT_OPTIONS = [
  { id: 'from-indigo-600 via-purple-600 to-pink-600', label: 'Royal Indigo Pink' },
  { id: 'from-emerald-500 via-teal-600 to-cyan-600', label: 'Emerald Cyan' },
  { id: 'from-amber-500 via-orange-500 to-rose-600', label: 'Saffron Rose' },
  { id: 'from-blue-600 via-sky-500 to-cyan-500', label: 'Ocean Sky' },
  { id: 'from-fuchsia-600 via-violet-600 to-indigo-600', label: 'Violet Spark' },
  { id: 'from-rose-600 via-red-500 to-amber-500', label: 'Crimson Gold' },
];

const ALL_SUBJECT_SUGGESTIONS = [
  'Mathematics',
  'Science',
  'Physics',
  'Chemistry',
  'Biology',
  'Accountancy',
  'Business Studies',
  'Economics',
  'History',
  'Political Science',
  'Geography',
  'Sociology',
  'Psychology',
  'English',
  'Hindi',
  'Social Science',
  'Computer Science',
  'Sanskrit',
  'GK & Reasoning',
];

const MATERIAL_KIND_META: Record<BatchMaterialKind, { label: string; hint: string }> = {
  live_class: { label: 'Live / Recorded Class', hint: 'Lecture schedule, key topics & stream URL' },
  notes_pdf: { label: 'PDF / Long Notes', hint: 'Full chapter handwritten or typed notes' },
  dpp: { label: 'Daily Practice Paper (DPP)', hint: 'Daily practice sheet with questions' },
  mock_test: { label: 'Mock Test / MCQ Set', hint: 'Practice quiz or chapter test questions' },
  pyq: { label: 'Board PYQ Vault', hint: 'Previous year questions & solutions' },
  mentor_perk: { label: 'Topper Strategy / Perk', hint: 'Mentorship guide, timetable or bonus sheet' },
};

export const AdminPaidBatchesPanel: React.FC<AdminPaidBatchesPanelProps> = ({
  token,
  classTheme,
  batches,
  students,
  onNotify,
  onRefresh,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [targetClasses, setTargetClasses] = useState<number[]>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  const [board, setBoard] = useState<BoardName | 'All Boards'>('All Boards');
  const [subjects, setSubjects] = useState<string[]>(['Mathematics', 'Science', 'English', 'Hindi']);
  const [facultyName, setFacultyName] = useState('Abhishek Kumar & Senior Mentors');
  const [priceInr, setPriceInr] = useState(299);
  const [originalPriceInr, setOriginalPriceInr] = useState(999);
  const [validityDays, setValidityDays] = useState(365);
  const [startDate, setStartDate] = useState('2026-12-01');
  const [endDate, setEndDate] = useState('2027-11-30');
  const [badgeText, setBadgeText] = useState('All Classes 1–12');
  const [accentGradient, setAccentGradient] = useState(GRADIENT_OPTIONS[0].id);
  const [includesDoubtSupport, setIncludesDoubtSupport] = useState(true);
  const [includesCertificate, setIncludesCertificate] = useState(true);
  const [includesLiveClasses, setIncludesLiveClasses] = useState(true);
  const [perksText, setPerksText] = useState(
    'Live & Recorded Bilingual Classes (Hindi + English)\nFull Chapterwise Topper Handwritten PDF Notes\nDaily Practice Problems (DPP) & Solutions\nSunday Mock Tests with All-Board Rank Card\n24/7 Priority Doubt Solving & Exam Strategy'
  );
  const [savingBatch, setSavingBatch] = useState(false);

  // Inside-batch Material studio state
  const [activeStudioBatchId, setActiveStudioBatchId] = useState<string | null>(batches[0]?.id || null);
  const [matKind, setMatKind] = useState<BatchMaterialKind>('live_class');
  const [matTitle, setMatTitle] = useState('');
  const [matSubject, setMatSubject] = useState('Mathematics');
  const [matSchedule, setMatSchedule] = useState('Daily 5:00 PM · 45 Mins');
  const [matUrl, setMatUrl] = useState('');
  const [matContent, setMatContent] = useState('');
  const [matFreeDemo, setMatFreeDemo] = useState(true);
  const [savingMat, setSavingMat] = useState(false);

  // Student quick grant selector
  const [grantStudentId, setGrantStudentId] = useState<string>(students[0]?.id || '');

  const resetBatchForm = () => {
    setEditingId(null);
    setTitle('');
    setTagline('');
    setTargetClasses([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    setBoard('All Boards');
    setSubjects(['Mathematics', 'Science', 'English', 'Hindi']);
    setFacultyName('Abhishek Kumar & Senior Mentors');
    setPriceInr(299);
    setOriginalPriceInr(999);
    setValidityDays(365);
    setStartDate('2026-12-01');
    setEndDate('2027-11-30');
    setBadgeText('All Classes 1–12');
    setAccentGradient(GRADIENT_OPTIONS[0].id);
    setIncludesDoubtSupport(true);
    setIncludesCertificate(true);
    setIncludesLiveClasses(true);
    setPerksText(
      'Live & Recorded Bilingual Classes (Hindi + English)\nFull Chapterwise Topper Handwritten PDF Notes\nDaily Practice Problems (DPP) & Solutions\nSunday Mock Tests with All-Board Rank Card\n24/7 Priority Doubt Solving & Exam Strategy'
    );
  };

  const loadBatchIntoForm = (b: PaidBatch) => {
    setEditingId(b.id);
    setTitle(b.title);
    setTagline(b.tagline);
    setTargetClasses(b.targetClasses);
    setBoard(b.board);
    setSubjects(b.subjects);
    setFacultyName(b.facultyName);
    setPriceInr(b.priceInr);
    setOriginalPriceInr(b.originalPriceInr);
    setValidityDays(b.validityDays);
    setStartDate(b.startDate);
    setEndDate(b.endDate);
    setBadgeText(b.badgeText);
    setAccentGradient(b.accentGradient);
    setIncludesDoubtSupport(b.includesDoubtSupport);
    setIncludesCertificate(b.includesCertificate);
    setIncludesLiveClasses(b.includesLiveClasses);
    setPerksText(b.perks.join('\n'));
    setActiveStudioBatchId(b.id);
  };

  const toggleClass = (c: number) => {
    setTargetClasses((prev) => {
      if (prev.includes(c)) {
        return prev.length > 1 ? prev.filter((item) => item !== c) : prev;
      }
      return [...prev, c].sort((a, b) => a - b);
    });
  };

  const toggleSubject = (sub: string) => {
    setSubjects((prev) => {
      if (prev.includes(sub)) {
        return prev.length > 1 ? prev.filter((item) => item !== sub) : prev;
      }
      return [...prev, sub];
    });
  };

  const handleSaveBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSavingBatch(true);
    try {
      const perks = perksText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
      const payload = {
        title: title.trim(),
        tagline: tagline.trim(),
        targetClasses,
        board,
        subjects,
        facultyName: facultyName.trim(),
        priceInr: Number(priceInr),
        originalPriceInr: Number(originalPriceInr),
        validityDays: Number(validityDays),
        startDate,
        endDate,
        badgeText: badgeText.trim(),
        accentGradient,
        includesDoubtSupport,
        includesCertificate,
        includesLiveClasses,
        perks,
      };
      const url = editingId ? apiUrl(`/api/admin/batches/${encodeURIComponent(editingId)}`) : apiUrl('/api/admin/batches');
      const resp = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      const data = (await resp.json().catch(() => ({}))) as { batch?: PaidBatch; error?: string };
      if (!resp.ok) {
        onNotify(data.error || 'Could not save Paid Batch.');
        return;
      }
      onNotify(editingId ? `Updated Paid Batch "${payload.title}" live!` : `Created Paid Batch "${payload.title}" live for students!`);
      if (data.batch?.id) setActiveStudioBatchId(data.batch.id);
      resetBatchForm();
      await onRefresh();
    } catch {
      onNotify('Network error while saving Paid Batch.');
    } finally {
      setSavingBatch(false);
    }
  };

  const handleAddMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeStudioBatchId || !matTitle.trim() || !matContent.trim()) return;
    setSavingMat(true);
    try {
      const resp = await fetch(apiUrl(`/api/admin/batches/${encodeURIComponent(activeStudioBatchId)}/materials`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          kind: matKind,
          title: matTitle.trim(),
          subject: matSubject.trim() || 'All Subjects',
          scheduleOrMeta: matSchedule.trim() || 'Included Module',
          resourceUrl: matUrl.trim() || undefined,
          content: matContent.trim(),
          isFreeDemo: matFreeDemo,
        }),
      });
      const data = (await resp.json().catch(() => ({}))) as { error?: string };
      if (!resp.ok) {
        onNotify(data.error || 'Could not add material to batch.');
        return;
      }
      setMatTitle('');
      setMatContent('');
      setMatUrl('');
      onNotify('Added material inside Paid Batch! Students in this batch see it immediately.');
      await onRefresh();
    } catch {
      onNotify('Network error while adding batch content.');
    } finally {
      setSavingMat(false);
    }
  };

  const handleRemoveMaterial = async (batchId: string, matId: string) => {
    try {
      const resp = await fetch(
        apiUrl(`/api/admin/batches/${encodeURIComponent(batchId)}/materials/${encodeURIComponent(matId)}`),
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (resp.ok) {
        onNotify('Removed material from batch.');
        await onRefresh();
      }
    } catch {
      onNotify('Could not remove material.');
    }
  };

  const handleToggleBatchActive = async (batchId: string) => {
    try {
      const resp = await fetch(apiUrl(`/api/admin/batches/${encodeURIComponent(batchId)}/toggle`), {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (resp.ok) {
        onNotify('Paid Batch status toggled.');
        await onRefresh();
      }
    } catch {
      onNotify('Could not toggle Paid Batch.');
    }
  };

  const handleDeleteBatch = async (batchId: string) => {
    try {
      const resp = await fetch(apiUrl(`/api/admin/batches/${encodeURIComponent(batchId)}`), {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (resp.ok) {
        if (activeStudioBatchId === batchId) setActiveStudioBatchId(null);
        if (editingId === batchId) resetBatchForm();
        onNotify('Paid Batch deleted.');
        await onRefresh();
      }
    } catch {
      onNotify('Could not delete Paid Batch.');
    }
  };

  const handleGrantStudentAccess = async (batchId: string) => {
    if (!grantStudentId) return;
    try {
      const resp = await fetch(apiUrl(`/api/admin/batches/${encodeURIComponent(batchId)}/grant-student`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ studentId: grantStudentId }),
      });
      if (resp.ok) {
        onNotify('Student Paid Batch enrollment updated.');
        await onRefresh();
      }
    } catch {
      onNotify('Could not update student batch enrollment.');
    }
  };

  const totalMaterialsCount = batches.reduce((sum, b) => sum + b.materials.length, 0);
  const demoCount = batches.reduce((sum, b) => sum + b.materials.filter((m) => m.isFreeDemo).length, 0);
  const activeBatch = batches.find((b) => b.id === activeStudioBatchId) || batches[0] || null;

  return (
    <div className="space-y-6">
      {/* Top KPI Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
          <p className="text-xs text-indigo-100">Total Paid Batches</p>
          <p className="text-2xl font-extrabold tabular-nums mt-1">{batches.length}</p>
        </div>
        <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
          <p className="text-xs text-emerald-50">Active Batches</p>
          <p className="text-2xl font-extrabold tabular-nums mt-1">
            {batches.filter((b) => b.active).length}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white">
          <p className="text-xs text-amber-50">Inside Batch Modules</p>
          <p className="text-2xl font-extrabold tabular-nums mt-1">{totalMaterialsCount}</p>
        </div>
        <div className="p-4 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-600 text-white">
          <p className="text-xs text-sky-50">Free Demo Lessons</p>
          <p className="text-2xl font-extrabold tabular-nums mt-1">{demoCount}</p>
        </div>
      </div>

      {/* Create / Edit All-Class Paid Batch Builder */}
      <form
        onSubmit={handleSaveBatch}
        className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-600" />
              <span>
                {editingId
                  ? 'Edit Paid Batch (All Classes 1–12)'
                  : 'Create Paid Batch for Any Class / All Classes (1–12)'}
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Launch attractive Paid Batches with Live Classes, Handwritten Notes, DPPs, Mock Tests, PYQs, Merit Certificates & Direct UPI Enrollment.
            </p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetBatchForm}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Paid Batch Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Vijay 98% Board Topper Batch (All Classes)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Batch Faculty / Mentor Name
            </label>
            <input
              type="text"
              value={facultyName}
              onChange={(e) => setFacultyName(e.target.value)}
              placeholder="e.g. Abhishek Kumar & Top Educators"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Student-Attractive Tagline / Description
          </label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="e.g. Full NCERT + Live Doubt Solving + 10-Yr Solved PYQs + Weekly Leaderboard Tests"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          />
        </div>

        {/* Target Classes Multi-Select + Quick Presets */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Target Classes ({targetClasses.length === 12 ? 'All Classes 1–12 Selected' : `${targetClasses.length} Selected`})
            </label>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
              {[
                { label: 'All Classes (1–12)', list: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
                { label: 'Primary (1–5)', list: [1, 2, 3, 4, 5] },
                { label: 'Middle (6–8)', list: [6, 7, 8] },
                { label: 'Board (9–10)', list: [9, 10] },
                { label: 'Senior (11–12)', list: [11, 12] },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setTargetClasses(preset.list)}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-1.5">
            {Array.from({ length: 12 }, (_, idx) => idx + 1).map((c) => {
              const selected = targetClasses.includes(c);
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => toggleClass(c)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    selected
                      ? `${classTheme.accentBg} text-white border-transparent`
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800'
                  }`}
                >
                  Cl {c}
                </button>
              );
            })}
          </div>
        </div>

        {/* Board, Pricing, Dates & Highlight Label */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold text-slate-500">Board</label>
            <select
              value={board}
              onChange={(e) => setBoard(e.target.value as BoardName | 'All Boards')}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            >
              <option value="All Boards">All Boards</option>
              {BOARDS.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold text-slate-500">Offer Price (₹)</label>
            <input
              type="number"
              min={1}
              max={99999}
              required
              value={priceInr}
              onChange={(e) => setPriceInr(Number(e.target.value) || 1)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-xs"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold text-slate-500">Original MRP (₹)</label>
            <input
              type="number"
              min={1}
              max={199999}
              required
              value={originalPriceInr}
              onChange={(e) => setOriginalPriceInr(Number(e.target.value) || 1)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-xs"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold text-slate-500">Validity (Days)</label>
            <input
              type="number"
              min={7}
              max={1825}
              value={validityDays}
              onChange={(e) => setValidityDays(Number(e.target.value) || 365)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-xs"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold text-slate-500">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold text-slate-500">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
          </div>
        </div>

        {/* Subjects Multi-select */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Subjects Covered Inside Batch
          </label>
          <div className="flex flex-wrap gap-1.5">
            {ALL_SUBJECT_SUGGESTIONS.map((sub) => {
              const picked = subjects.includes(sub);
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => toggleSubject(sub)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    picked
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>

        {/* Badge Text, Theme Gradient & Student Attraction Flags */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Highlight Label & Banner Gradient
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
                placeholder="e.g. Board Guarantee"
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
              <select
                value={accentGradient}
                onChange={(e) => setAccentGradient(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              >
                {GRADIENT_OPTIONS.map((g) => (
                  <option key={g.id} value={g.id}>{g.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={includesLiveClasses}
                onChange={(e) => setIncludesLiveClasses(e.target.checked)}
                className="w-4 h-4 accent-indigo-600"
              />
              <span>Live + Recorded Classes</span>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={includesDoubtSupport}
                onChange={(e) => setIncludesDoubtSupport(e.target.checked)}
                className="w-4 h-4 accent-emerald-600"
              />
              <span>24/7 Doubt Support</span>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={includesCertificate}
                onChange={(e) => setIncludesCertificate(e.target.checked)}
                className="w-4 h-4 accent-amber-600"
              />
              <span>Merit Certificate</span>
            </label>
          </div>
        </div>

        {/* Attractive Perks List */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Top Student-Attractive Features & Perks (1 feature per line)
          </label>
          <textarea
            rows={4}
            value={perksText}
            onChange={(e) => setPerksText(e.target.value)}
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs leading-relaxed"
          />
        </div>

        <button
          type="submit"
          disabled={savingBatch}
          className={`px-6 py-3 rounded-xl text-xs font-bold text-white flex items-center gap-2 cursor-pointer ${classTheme.accentBg}`}
        >
          <Plus className="w-4 h-4" />
          <span>{savingBatch ? 'Saving Paid Batch...' : editingId ? 'Update Paid Batch Live' : 'Publish Paid Batch for Students'}</span>
        </button>
      </form>

      {/* Add Everything Inside Selected Batch (Classes, Notes, DPPs, Tests, PYQs, Perks) */}
      {batches.length > 0 && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <FilePlus2 className="w-5 h-5 text-emerald-600" />
                <span>Add Study Materials Inside Paid Batch</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Add Live/Recorded Classes, PDF Notes, DPPs, Mock Tests, PYQs & Topper Strategy Sheets inside any batch.
              </p>
            </div>
            <select
              value={activeBatch?.id || ''}
              onChange={(e) => setActiveStudioBatchId(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold max-w-xs"
            >
              {batches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title} ({b.materials.length} items)
                </option>
              ))}
            </select>
          </div>

          <form onSubmit={handleAddMaterial} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <select
                value={matKind}
                onChange={(e) => setMatKind(e.target.value as BatchMaterialKind)}
                className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
              >
                {Object.entries(MATERIAL_KIND_META).map(([k, m]) => (
                  <option key={k} value={k}>{m.label}</option>
                ))}
              </select>
              <input
                type="text"
                required
                value={matTitle}
                onChange={(e) => setMatTitle(e.target.value)}
                placeholder="Module / Chapter / Lecture Title *"
                className="lg:col-span-2 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
              <input
                type="text"
                value={matSubject}
                onChange={(e) => setMatSubject(e.target.value)}
                placeholder="Subject (e.g. Science)"
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={matSchedule}
                onChange={(e) => setMatSchedule(e.target.value)}
                placeholder="Schedule / Meta (e.g. Mon 6 PM · 40 Pages)"
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
              <input
                type="url"
                value={matUrl}
                onChange={(e) => setMatUrl(e.target.value)}
                placeholder="Optional HTTPS Video / Drive / PDF Link"
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
              <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={matFreeDemo}
                  onChange={(e) => setMatFreeDemo(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600"
                />
                <span>Free Demo Preview (Attracts Buyers)</span>
              </label>
            </div>

            <textarea
              rows={5}
              required
              value={matContent}
              onChange={(e) => setMatContent(e.target.value)}
              placeholder={`Paste ${MATERIAL_KIND_META[matKind].label} content, lecture notes, DPP questions, mock test MCQs, or PYQs here...`}
              className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs leading-relaxed"
            />

            <button
              type="submit"
              disabled={savingMat}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer"
            >
              {savingMat ? 'Adding Module...' : 'Add Module Inside Selected Batch'}
            </button>
          </form>

          {/* Existing Items Inside Active Batch */}
          {activeBatch && (
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Contents inside &ldquo;{activeBatch.title}&rdquo; ({activeBatch.materials.length})
              </p>
              {activeBatch.materials.length === 0 ? (
                <p className="text-xs text-slate-500">No modules added yet inside this batch.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {activeBatch.materials.map((m) => (
                    <div key={m.id} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 dark:text-slate-100 truncate">
                          {m.title}
                        </p>
                        <p className="text-slate-500 dark:text-slate-400">
                          {MATERIAL_KIND_META[m.kind].label} · {m.subject} · {m.scheduleOrMeta}
                          {m.isFreeDemo ? ' · Free Demo' : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleRemoveMaterial(activeBatch.id, m.id)}
                        className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg cursor-pointer shrink-0"
                        title="Remove material"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Existing All-Class Paid Batches Directory */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            All Published Paid Batches ({batches.length})
          </h3>
          {students.length > 0 && (
            <div className="flex items-center gap-2 text-xs">
              <Users className="w-4 h-4 text-slate-400" />
              <span className="text-slate-500">Quick-Grant Student:</span>
              <select
                value={grantStudentId}
                onChange={(e) => setGrantStudentId(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
              >
                {students.map((stu) => (
                  <option key={stu.id} value={stu.id}>
                    {stu.name} (Cl {stu.classNum})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {batches.map((b) => {
            const targetStu = students.find((s) => s.id === grantStudentId);
            const hasBatch = Boolean(targetStu?.unlockedBatchIds?.includes(b.id));
            return (
              <div
                key={b.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className={`p-4 bg-gradient-to-r ${b.accentGradient} text-white`}>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-white/90">
                      <span>{b.badgeText || 'Paid Batch'}</span>
                      <span>{b.active ? 'LIVE' : 'PAUSED'}</span>
                    </div>
                    <h4 className="text-base font-extrabold mt-1">{b.title}</h4>
                    <p className="text-xs text-white/90 mt-0.5 line-clamp-2">{b.tagline}</p>
                  </div>

                  <div className="p-4 space-y-2.5 text-xs">
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono font-extrabold text-lg text-slate-900 dark:text-slate-100 tabular-nums">
                        ₹{b.priceInr}{' '}
                        <span className="text-xs line-through font-normal text-slate-400">
                          ₹{b.originalPriceInr}
                        </span>
                      </span>
                      <span className="text-slate-500 font-semibold">
                        {b.targetClasses.length === 12
                          ? 'All Classes (1–12)'
                          : `Class ${b.targetClasses.join(', ')}`}{' '}
                        · {b.board}
                      </span>
                    </div>

                    <p className="text-slate-600 dark:text-slate-400">
                      Mentor: <span className="font-semibold text-slate-900 dark:text-slate-100">{b.facultyName}</span> · {b.materials.length} Modules · {b.perks.length} Perks
                    </p>

                    <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {b.includesLiveClasses && (
                        <span className="inline-flex items-center gap-1">
                          <PlayCircle className="w-3.5 h-3.5 text-indigo-500" />
                          Live Classes
                        </span>
                      )}
                      {b.includesDoubtSupport && (
                        <span className="inline-flex items-center gap-1">
                          <HelpCircle className="w-3.5 h-3.5 text-emerald-500" />
                          Doubt Support
                        </span>
                      )}
                      {b.includesCertificate && (
                        <span className="inline-flex items-center gap-1">
                          <Award className="w-3.5 h-3.5 text-amber-500" />
                          Certificate
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => loadBatchIntoForm(b)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStudioBatchId(b.id)}
                    className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>+ Content</span>
                  </button>
                  {grantStudentId && (
                    <button
                      type="button"
                      onClick={() => void handleGrantStudentAccess(b.id)}
                      className={`px-2.5 py-1.5 rounded-lg font-semibold flex items-center gap-1 cursor-pointer ${
                        hasBatch
                          ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200'
                          : 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                      }`}
                    >
                      {hasBatch ? <Check className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                      <span>{hasBatch ? 'Enrolled (Revoke)' : 'Grant Student'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void handleToggleBatchActive(b.id)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold cursor-pointer"
                  >
                    {b.active ? 'Pause' : 'Activate'}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteBatch(b.id)}
                    className="ml-auto p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                    title="Delete batch"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
