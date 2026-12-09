import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Flag,
  Lock,
  Maximize2,
  MessageSquare,
  PlayCircle,
  Search,
  ThumbsUp,
  WifiOff,
  X,
} from 'lucide-react';
import { apiUrl } from '../lib/api.ts';
import { getSubjectsForClass, STREAMS } from '../data/curriculum.ts';
import { PAGE_SPLIT_TOKEN } from '../data/packs/studyPackTypes.ts';
import { getSubjectPalette } from '../data/featureCatalog.ts';
import { AdSenseSlot } from './AdSenseSlot.tsx';
import type {
  AcademicStream,
  AdSenseConfig,
  BoardName,
  ChapterNote,
  ClassTheme,
  FeatureControlConfig,
  FeatureDeepLink,
  ForumPostRecord,
  LanguageMode,
  PyqPaper,
  QaItem,
  StudentAccount,
} from '../types.ts';

interface LibraryViewProps {
  language: LanguageMode;
  onChangeLanguage?: (lang: LanguageMode) => void;
  classTheme: ClassTheme;
  board: BoardName;
  student: StudentAccount;
  notes: ChapterNote[];
  pyqs: PyqPaper[];
  qaItems: QaItem[];
  featureControls?: FeatureControlConfig;
  adsenseConfig?: AdSenseConfig;
  selectedNote: ChapterNote | null;
  onSelectNote: (note: ChapterNote | null) => void;
  completedChapterIds: string[];
  onToggleChapterComplete: (id: string) => void;
  offlineNoteIds: string[];
  onToggleOfflineNote: (id: string) => void;
  bookmarks: Array<{ id: string; title: string; content: string; createdAt: string }>;
  onSaveBookmark: (title: string, content: string) => void;
  onGoPremium: () => void;
  onBack?: () => void;
  deepLink?: FeatureDeepLink | null;
}

function splitLongTextIntoPages(text: string, approxChars = 2800): string[] {
  const clean = text.replace(/\r\n/g, '\n').trim();
  if (!clean) return [];
  if (clean.includes(PAGE_SPLIT_TOKEN)) {
    return clean
      .split(PAGE_SPLIT_TOKEN)
      .map((page) => page.trim())
      .filter(Boolean);
  }
  const paragraphs = clean.split(/\n{2,}/);
  const pages: string[] = [];
  let current = '';

  for (const para of paragraphs) {
    if (para.length > approxChars * 1.4) {
      if (current.trim()) {
        pages.push(current.trim());
        current = '';
      }
      for (let i = 0; i < para.length; i += approxChars) {
        pages.push(para.slice(i, i + approxChars).trim());
      }
      continue;
    }
    if ((current + '\n\n' + para).length > approxChars && current.trim().length > 0) {
      pages.push(current.trim());
      current = para;
    } else {
      current = current ? `${current}\n\n${para}` : para;
    }
  }
  if (current.trim()) {
    pages.push(current.trim());
  }
  return pages;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  language,
  onChangeLanguage,
  classTheme,
  board,
  student,
  notes,
  pyqs,
  qaItems,
  featureControls,
  adsenseConfig,
  selectedNote,
  onSelectNote,
  completedChapterIds,
  onToggleChapterComplete,
  offlineNoteIds,
  onToggleOfflineNote,
  bookmarks,
  onSaveBookmark,
  onGoPremium,
  onBack,
  deepLink,
}) => {
  const [subTab, setSubTab] = useState<'notes' | 'pyq' | 'qa' | 'videos' | 'forum' | 'saved'>('notes');
  const isHi = language === 'hi';
  const [search, setSearch] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [selectedClassFilter, setSelectedClassFilter] = useState<'all' | number>('all');
  const [selectedStreamFilter, setSelectedStreamFilter] = useState<'All' | AcademicStream>('All');
  const [expandedPyq, setExpandedPyq] = useState<string | null>(null);
  const [showRawPyqIds, setShowRawPyqIds] = useState<Record<string, boolean>>({});
  const [expandedQa, setExpandedQa] = useState<string | null>(null);
  const [notePageIdx, setNotePageIdx] = useState(0);
  const [showAllNotePages, setShowAllNotePages] = useState(false);
  const [sciImgErr, setSciImgErr] = useState(false);
  const [mathImgErr, setMathImgErr] = useState(false);

  const activePyq = useMemo(
    () => pyqs.find((p) => p.id === expandedPyq) || null,
    [pyqs, expandedPyq]
  );

  const activeQa = useMemo(
    () => qaItems.find((q) => q.id === expandedQa) || null,
    [qaItems, expandedQa]
  );

  useEffect(() => {
    if (deepLink?.libraryTab) {
      setSubTab(deepLink.libraryTab);
    }
  }, [deepLink]);

  useEffect(() => {
    setNotePageIdx(0);
    setShowAllNotePages(false);
  }, [selectedNote?.id, language]);

  useEffect(() => {
    const isAnyFullScreen = Boolean(selectedNote || activePyq || activeQa);
    if (!isAnyFullScreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedNote) onSelectNote(null);
        else if (activePyq) setExpandedPyq(null);
        else if (activeQa) setExpandedQa(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedNote, activePyq, activeQa, onSelectNote]);

  const notesMode = featureControls?.modules.notesLibrary || 'enabled';
  const pyqMode = featureControls?.modules.pyqPapers || 'enabled';
  const qaMode = featureControls?.modules.qaBank || 'enabled';

  // Persistent Doubt Forum state (connected to /api/forum)
  const [forumPosts, setForumPosts] = useState<ForumPostRecord[]>([]);
  const [newForumQuestion, setNewForumQuestion] = useState('');
  const [newForumSubject, setNewForumSubject] = useState('Science');
  const [forumError, setForumError] = useState<string | null>(null);
  const [forumReplyDrafts, setForumReplyDrafts] = useState<Record<string, string>>({});

  const loadForumPosts = async () => {
    try {
      const resp = await fetch(apiUrl('/api/forum'));
      if (resp.ok) {
        const data = (await resp.json()) as { posts?: ForumPostRecord[] };
        setForumPosts(data.posts || []);
      }
    } catch {
      // Offline graceful
    }
  };

  useEffect(() => {
    if (subTab === 'forum') {
      void loadForumPosts();
    }
  }, [subTab]);

  const subjects = useMemo(() => {
    const activeCls = selectedClassFilter === 'all' ? classTheme.classNum : selectedClassFilter;
    const activeStream = selectedStreamFilter === 'All' ? student.stream : selectedStreamFilter;
    const base = getSubjectsForClass(activeCls, activeStream);
    const dynamic = [
      ...notes
        .filter((n) => selectedClassFilter === 'all' || (n.classRange[0] <= selectedClassFilter && n.classRange[1] >= selectedClassFilter))
        .map((n) => n.subject),
      ...qaItems
        .filter((q) => selectedClassFilter === 'all' || q.classNum === selectedClassFilter)
        .map((q) => q.subject),
    ];
    return ['All', ...Array.from(new Set([...base, ...dynamic]))];
  }, [classTheme.classNum, student.stream, selectedClassFilter, selectedStreamFilter, notes, qaItems]);

  useEffect(() => {
    if (selectedSubject !== 'All' && !subjects.includes(selectedSubject)) {
      setSelectedSubject('All');
    }
  }, [subjects, selectedSubject]);

  const matchesStream = (itemStream?: AcademicStream) => {
    if (selectedStreamFilter === 'All') return true;
    if (!itemStream || itemStream === 'General') return true;
    return itemStream === selectedStreamFilter;
  };

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return notes.filter((n) => {
      const clsOk =
        selectedClassFilter === 'all' ||
        (n.classRange[0] <= selectedClassFilter && n.classRange[1] >= selectedClassFilter);
      const stOk = matchesStream(n.stream);
      const subOk = selectedSubject === 'All' || n.subject === selectedSubject;
      const qOk =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.titleHi.toLowerCase().includes(q) ||
        n.subject.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        (n.summaryHi || '').toLowerCase().includes(q);
      return clsOk && stOk && subOk && qOk;
    });
  }, [notes, search, selectedSubject, selectedClassFilter, selectedStreamFilter]);

  const filteredPyqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return pyqs.filter((p) => {
      const clsOk = selectedClassFilter === 'all' || p.classNum === selectedClassFilter;
      const stOk = matchesStream(p.stream);
      const subOk = selectedSubject === 'All' || p.subject === selectedSubject;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.titleHi || '').toLowerCase().includes(q) ||
        p.board.toLowerCase().includes(q) ||
        p.subject.toLowerCase().includes(q) ||
        String(p.year).includes(q);
      return clsOk && stOk && subOk && qOk;
    });
  }, [pyqs, search, selectedSubject, selectedClassFilter, selectedStreamFilter]);

  const filteredQas = useMemo(() => {
    const q = search.trim().toLowerCase();
    return qaItems.filter((item) => {
      const clsOk = selectedClassFilter === 'all' || item.classNum === selectedClassFilter;
      const stOk = matchesStream(item.stream);
      const subOk = selectedSubject === 'All' || item.subject === selectedSubject;
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.titleHi || '').toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.questions.some(
          (entry) =>
            entry.question.toLowerCase().includes(q) ||
            (entry.questionHi || '').toLowerCase().includes(q)
        );
      return clsOk && stOk && subOk && qOk;
    });
  }, [qaItems, search, selectedSubject, selectedClassFilter, selectedStreamFilter]);

  const activeFullNoteContent = useMemo(() => {
    if (!selectedNote) return '';
    return isHi && selectedNote.fullContentHi ? selectedNote.fullContentHi : selectedNote.fullContent || '';
  }, [selectedNote, isHi]);

  const notePages = useMemo(() => {
    if (!activeFullNoteContent) return [];
    return splitLongTextIntoPages(activeFullNoteContent, 2800);
  }, [activeFullNoteContent]);

  const videoCatalog = [
    {
      id: 'vid-1',
      subject: 'Science',
      title: 'Light: Ray Diagrams & Sign Convention Complete Lecture',
      duration: '34 min',
      instructor: 'Prof. Arvind Mehta',
      live: false,
    },
    {
      id: 'vid-2',
      subject: 'Mathematics',
      title: 'Quadratic Equations — 10-Year Board Numericals Marathon',
      duration: '42 min',
      instructor: 'Anjali Mam',
      live: false,
    },
    {
      id: 'vid-3',
      subject: 'Physics',
      title: 'Live Doubt Clearing: Electrostatics & Gauss Law',
      duration: 'Today · 6:30 PM IST',
      instructor: 'Dr. R. K. Verma',
      live: true,
    },
  ];

  const handleDownloadTextNote = (note: ChapterNote) => {
    const useHiContent = isHi && note.fullContentHi;
    const rawBody = useHiContent ? note.fullContentHi! : note.fullContent || '';
    const cleanBody = rawBody.split(PAGE_SPLIT_TOKEN).join('\n\n----------------------------------------\n\n');
    const parts = [
      `EDUCATIONS SAATHI — CHAPTER NOTES`,
      `Title: ${note.title} (${note.titleHi})`,
      `Subject: ${note.subject} | Chapter ${note.chapterNumber} | ${note.board}`,
      '',
      `SUMMARY:`,
      isHi && note.summaryHi ? note.summaryHi : note.summary,
    ];

    if (cleanBody) {
      parts.push('', 'COMPLETE 10-PAGE STUDY MATERIAL:', cleanBody);
    } else {
      parts.push(
        '',
        `KEY POINTS:`,
        ...note.keyPoints.map((k, i) => `${i + 1}. ${k}`),
        '',
        `FORMULAS:`,
        ...note.formulas.map((f) => `- ${f}`),
        '',
        `IMPORTANT BOARD QUESTIONS:`,
        ...note.importantQuestions.map((q, i) => `${i + 1}. ${q}`)
      );
    }
    parts.push('', `TOPPER TIP: ${isHi && note.topperTipHi ? note.topperTipHi : note.topperTip}`);

    const blob = new Blob([parts.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${note.title.replace(/[^a-zA-Z0-9]+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePostForum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForumQuestion.trim()) return;
    setForumError(null);
    try {
      const resp = await fetch(apiUrl('/api/forum'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorId: student.id,
          authorName: student.name,
          classNum: classTheme.classNum,
          board,
          subject: newForumSubject,
          question: newForumQuestion.trim(),
        }),
      });
      const data = (await resp.json()) as { post?: ForumPostRecord; error?: string };
      if (!resp.ok) {
        setForumError(data.error || 'Could not post question.');
        return;
      }
      setNewForumQuestion('');
      await loadForumPosts();
    } catch {
      setForumError('Offline: reconnect to post to the student forum.');
    }
  };

  const handleLibraryBack = () => {
    if (selectedNote) {
      onSelectNote(null);
      return;
    }
    if (subTab !== 'notes') {
      setSubTab('notes');
      return;
    }
    onBack?.();
  };

  return (
    <div className="space-y-8">
      {/* Search + Sub-Navigation Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 flex-1 max-w-lg">
          {(onBack || selectedNote || subTab !== 'notes') && (
            <button
              type="button"
              onClick={handleLibraryBack}
              className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{selectedNote ? 'Back to List' : subTab !== 'notes' ? 'Notes' : 'Back'}</span>
            </button>
          )}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chapters, formulas, PYQ years, boards..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* English / हिन्दी Medium Selector inside Notes, PYQ & Q&A */}
          {onChangeLanguage && (
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              {([
                { id: 'en', label: 'English' },
                { id: 'hi', label: 'हिन्दी' },
              ] as const).map((lng) => (
                <button
                  key={lng.id}
                  type="button"
                  onClick={() => onChangeLanguage(lng.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    (lng.id === 'hi' ? isHi : !isHi)
                      ? `${classTheme.accentBg} text-white shadow-sm`
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {lng.label}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            {[
              { id: 'notes', label: isHi ? 'अध्याय नोट्स' : 'Chapter Notes', hidden: notesMode === 'disabled' },
              { id: 'pyq', label: isHi ? '10-साल PYQ' : '10-Yr PYQs', hidden: pyqMode === 'disabled' },
              { id: 'qa', label: isHi ? `प्रश्न-उत्तर (${qaItems.length})` : `Q&A Bank (${qaItems.length})`, hidden: qaMode === 'disabled' },
              { id: 'videos', label: isHi ? 'वीडियो एवं लाइव' : 'Videos & Live', hidden: false },
              { id: 'forum', label: isHi ? 'डाउट फोरम' : 'Doubt Forum', hidden: false },
              { id: 'saved', label: isHi ? `सहेजे गए (${bookmarks.length + offlineNoteIds.length})` : `Saved (${bookmarks.length + offlineNoteIds.length})`, hidden: false },
            ]
              .filter((t) => !t.hidden)
              .map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSubTab(t.id as typeof subTab)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    subTab === t.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Class 9–12 & Stream Quick Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {([
            { id: 'all', label: isHi ? 'सभी कक्षाएँ' : 'All Classes' },
            { id: 9, label: 'Class 9' },
            { id: 10, label: 'Class 10' },
            { id: 11, label: 'Class 11' },
            { id: 12, label: 'Class 12' },
          ] as const).map((cls) => (
            <button
              key={String(cls.id)}
              type="button"
              onClick={() => setSelectedClassFilter(cls.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                selectedClassFilter === cls.id
                  ? `${classTheme.accentBg} text-white border-transparent`
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              {cls.label}
            </button>
          ))}
        </div>

        {(selectedClassFilter === 'all' || selectedClassFilter >= 11) && (
          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', ...STREAMS] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setSelectedStreamFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                  selectedStreamFilter === st
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-transparent'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                }`}
              >
                {st === 'All' ? (isHi ? 'सभी संकाय' : 'All Streams') : st}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Colorful Subject Filter Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {subjects.map((sub) => {
          const pal = getSubjectPalette(sub);
          const active = selectedSubject === sub;
          return (
            <button
              key={sub}
              type="button"
              onClick={() => setSelectedSubject(sub)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? sub === 'All'
                    ? `bg-gradient-to-r ${classTheme.heroGradient} text-white border-transparent`
                    : `bg-gradient-to-r ${pal.gradient} text-white border-transparent`
                  : `${pal.surface} ${pal.border} ${pal.text} hover:opacity-90`
              }`}
            >
              {sub}
            </button>
          );
        })}
      </div>

      {/* Full-Screen Chapter Notes Reader */}
      {selectedNote && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={language === 'hi' ? selectedNote.titleHi : selectedNote.title}
          className="fixed inset-0 z-50 bg-white dark:bg-slate-950 overflow-y-auto"
        >
          <div className="sticky top-0 z-20 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md">
            <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => onSelectNote(null)}
                  className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{isHi ? 'वापस' : 'Back'}</span>
                </button>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 truncate">
                    {selectedNote.subject} · Chapter {selectedNote.chapterNumber} · {selectedNote.board} · {selectedNote.readMinutes} min read
                  </p>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-slate-50 truncate">
                    {language === 'hi' ? selectedNote.titleHi : selectedNote.title}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {onChangeLanguage && (
                  <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                    {([
                      { id: 'en', label: 'EN' },
                      { id: 'hi', label: 'हिन्दी' },
                    ] as const).map((lng) => (
                      <button
                        key={lng.id}
                        type="button"
                        onClick={() => onChangeLanguage(lng.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-extrabold cursor-pointer ${
                          (lng.id === 'hi' ? isHi : !isHi)
                            ? `${classTheme.accentBg} text-white`
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {lng.label}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => onSelectNote(null)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                  aria-label="Close full-screen chapter reader"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="w-full max-w-5xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
            {(selectedNote.isPremium || notesMode === 'pro') && !student.isPremium ? (
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-amber-500" />
                    <span>Premium Board Chapter Notes</span>
                  </p>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    Unlock full topper derivations, downloadable sheets, and 10-year solutions with Direct UPI starting at ₹49.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onGoPremium}
                  className={`px-5 py-3 rounded-xl text-sm font-bold text-white whitespace-nowrap shrink-0 cursor-pointer ${classTheme.accentBg}`}
                >
                  Unlock with UPI
                </button>
              </div>
            ) : (
              <>
                <p className="text-base sm:text-lg font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                  {isHi && selectedNote.summaryHi ? selectedNote.summaryHi : selectedNote.summary}
                </p>

                {/* Multi-Page Reader (10-Page Hindi & English Bilingual Support — Full Height Clean View) */}
                {activeFullNoteContent && notePages.length > 0 && (
                  <div className="p-5 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
                      <div>
                        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                          <BookOpen className="w-5 h-5" />
                          <span>
                            {isHi
                              ? `संपूर्ण अध्ययन नोट्स रीडर (${selectedNote.estimatedPages || notePages.length} पृष्ठ · हिंदी माध्यम)`
                              : `Complete Study Notes Reader (${selectedNote.estimatedPages || notePages.length} Pages)`}
                          </span>
                        </h3>
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {showAllNotePages
                            ? `Showing all ${notePages.length} pages continuously`
                            : `Page ${notePageIdx + 1} of ${notePages.length}`}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {notePages.length > 1 && !showAllNotePages && (
                          <select
                            value={notePageIdx}
                            onChange={(e) => setNotePageIdx(Number(e.target.value))}
                            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold"
                          >
                            {notePages.map((_, i) => (
                              <option key={i} value={i}>Page {i + 1}</option>
                            ))}
                          </select>
                        )}
                        <button
                          type="button"
                          onClick={() => setShowAllNotePages((v) => !v)}
                          className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold cursor-pointer"
                        >
                          {showAllNotePages ? 'Paginated View' : 'Show All Pages'}
                        </button>
                      </div>
                    </div>

                    <div className="text-base sm:text-[17px] font-medium text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-wrap">
                      {showAllNotePages
                        ? activeFullNoteContent.split(PAGE_SPLIT_TOKEN).join('\n\n────────────────────────\n\n')
                        : notePages[notePageIdx]}
                    </div>

                    {!showAllNotePages && notePages.length > 1 && (
                      <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                        <button
                          type="button"
                          disabled={notePageIdx === 0}
                          onClick={() => setNotePageIdx((p) => Math.max(0, p - 1))}
                          className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          <span>Previous Page</span>
                        </button>
                        <span className="font-mono text-sm font-bold text-slate-600 dark:text-slate-300">
                          {notePageIdx + 1} / {notePages.length}
                        </span>
                        <button
                          type="button"
                          disabled={notePageIdx >= notePages.length - 1}
                          onClick={() => setNotePageIdx((p) => Math.min(notePages.length - 1, p + 1))}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-1 disabled:opacity-40 cursor-pointer ${classTheme.accentBg}`}
                        >
                          <span>Next Page</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-3 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                      {isHi ? 'परीक्षा के मुख्य बिंदु (Key Exam Points)' : 'Key Exam Points'}
                    </h3>
                    <ul className="space-y-2.5 text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200 list-disc pl-5 leading-relaxed">
                      {(isHi && selectedNote.keyPointsHi ? selectedNote.keyPointsHi : selectedNote.keyPoints).map((kp, i) => (
                        <li key={i}>{kp}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                      {isHi ? 'आवश्यक सूत्र एवं समयरेखा (Formulas)' : 'Essential Formulas & Timeline'}
                    </h3>
                    <div className="space-y-2.5">
                      {selectedNote.formulas.map((f, i) => (
                        <div
                          key={i}
                          className="px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100"
                        >
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                    {isHi ? 'महत्वपूर्ण बोर्ड प्रश्न (Important Board Questions)' : 'Important Board Questions'}
                  </h3>
                  <ol className="space-y-2 text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200 list-decimal pl-5 leading-relaxed">
                    {(isHi && selectedNote.importantQuestionsHi ? selectedNote.importantQuestionsHi : selectedNote.importantQuestions).map((iq, i) => (
                      <li key={i}>{iq}</li>
                    ))}
                  </ol>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-sm font-semibold text-amber-950 dark:text-amber-200 leading-relaxed">
                  <span className="font-extrabold">{isHi ? 'टॉपर टिप:' : 'Topper Tip:'}</span>{' '}
                  {isHi && selectedNote.topperTipHi ? selectedNote.topperTipHi : selectedNote.topperTip}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onToggleChapterComplete(selectedNote.id)}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 className={`w-4 h-4 ${completedChapterIds.includes(selectedNote.id) ? 'text-emerald-500' : 'text-slate-400'}`} />
                    <span>{completedChapterIds.includes(selectedNote.id) ? 'Completed' : 'Mark Chapter Complete'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleOfflineNote(selectedNote.id)}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
                  >
                    <WifiOff className="w-4 h-4" />
                    <span>{offlineNoteIds.includes(selectedNote.id) ? 'Saved Offline' : 'Save Offline'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSaveBookmark(selectedNote.title, selectedNote.fullContent || selectedNote.summary)}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
                  >
                    <Bookmark className="w-4 h-4" />
                    <span>Bookmark</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadTextNote(selectedNote)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-2 cursor-pointer ${classTheme.accentBg}`}
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Sheet</span>
                  </button>
                </div>

                <AdSenseSlot placement="notes" adsenseConfig={adsenseConfig} />
              </>
            )}
          </div>
        </div>
      )}

      {/* Full-Screen 10-Year PYQ Viewer */}
      {activePyq && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isHi && activePyq.titleHi ? activePyq.titleHi : activePyq.title}
          className="fixed inset-0 z-50 bg-white dark:bg-slate-950 overflow-y-auto"
        >
          <div className="sticky top-0 z-20 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md">
            <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => setExpandedPyq(null)}
                  className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{isHi ? 'वापस' : 'Back'}</span>
                </button>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 truncate">
                    {activePyq.board} · {activePyq.year} · Class {activePyq.classNum} · {activePyq.subject} · {activePyq.marks} Marks
                  </p>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-slate-50 truncate">
                    {isHi && activePyq.titleHi ? activePyq.titleHi : activePyq.title}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {onChangeLanguage && (
                  <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                    {([
                      { id: 'en', label: 'EN' },
                      { id: 'hi', label: 'हिन्दी' },
                    ] as const).map((lng) => (
                      <button
                        key={lng.id}
                        type="button"
                        onClick={() => onChangeLanguage(lng.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-extrabold cursor-pointer ${
                          (lng.id === 'hi' ? isHi : !isHi)
                            ? `${classTheme.accentBg} text-white`
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {lng.label}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setExpandedPyq(null)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                  aria-label="Close full-screen PYQ paper"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="w-full max-w-5xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
            {(activePyq.isPremium || pyqMode === 'pro') && !student.isPremium ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <p className="text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200">
                  {isHi
                    ? 'कक्षा 12 एवं 10 वर्षों के संपूर्ण बोर्ड हल पेपर देखने के लिए Direct UPI Premium अनलॉक करें।'
                    : 'Unlock Class 12 & full 10-year board marking schemes with Direct UPI Premium.'}
                </p>
                <button
                  type="button"
                  onClick={onGoPremium}
                  className={`px-5 py-3 rounded-xl text-sm font-bold text-white whitespace-nowrap shrink-0 cursor-pointer ${classTheme.accentBg}`}
                >
                  {isHi ? 'PYQ अनलॉक करें' : 'Unlock PYQ Vault'}
                </button>
              </div>
            ) : (
              <>
                {activePyq.fullText && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        setShowRawPyqIds((prev) => ({ ...prev, [activePyq.id]: !prev[activePyq.id] }))
                      }
                      className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
                    >
                      {showRawPyqIds[activePyq.id] ? 'Structured Q&A View' : 'View Full Pasted Paper Text'}
                    </button>
                  </div>
                )}

                {showRawPyqIds[activePyq.id] && activePyq.fullText ? (
                  <pre className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-base font-medium text-slate-900 dark:text-slate-100 whitespace-pre-wrap font-sans leading-relaxed">
                    {activePyq.fullText}
                  </pre>
                ) : (
                  <div className="space-y-5">
                    {activePyq.questions.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-50 leading-snug">
                            Q{idx + 1}. {isHi && item.qHi ? item.qHi : item.q}
                          </p>
                          <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-mono tabular-nums font-bold text-slate-700 dark:text-slate-300 shrink-0">
                            {item.marks} Marks
                          </span>
                        </div>
                        <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950/70 p-4 rounded-xl leading-relaxed whitespace-pre-wrap">
                          <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
                            {isHi ? 'हल (Solution):' : 'Solution:'}
                          </span>{' '}
                          {isHi && item.solutionHi ? item.solutionHi : item.solution}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <AdSenseSlot placement="pyq" adsenseConfig={adsenseConfig} />
              </>
            )}
          </div>
        </div>
      )}

      {/* Full-Screen Q&A Bank Viewer */}
      {activeQa && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isHi && activeQa.titleHi ? activeQa.titleHi : activeQa.title}
          className="fixed inset-0 z-50 bg-white dark:bg-slate-950 overflow-y-auto"
        >
          <div className="sticky top-0 z-20 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md">
            <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => setExpandedQa(null)}
                  className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{isHi ? 'वापस' : 'Back'}</span>
                </button>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 truncate">
                    {activeQa.subject} · Class {activeQa.classNum}
                    {activeQa.stream && activeQa.stream !== 'General' ? ` (${activeQa.stream})` : ''} · {activeQa.board} · {activeQa.questions.length} Important Q&As
                  </p>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-slate-50 truncate">
                    {isHi && activeQa.titleHi ? activeQa.titleHi : activeQa.title}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {onChangeLanguage && (
                  <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                    {([
                      { id: 'en', label: 'EN' },
                      { id: 'hi', label: 'हिन्दी' },
                    ] as const).map((lng) => (
                      <button
                        key={lng.id}
                        type="button"
                        onClick={() => onChangeLanguage(lng.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-extrabold cursor-pointer ${
                          (lng.id === 'hi' ? isHi : !isHi)
                            ? `${classTheme.accentBg} text-white`
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {lng.label}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setExpandedQa(null)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                  aria-label="Close full-screen Q&A bank"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="w-full max-w-5xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-5">
            {(activeQa.isPremium || qaMode === 'pro') && !student.isPremium ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <p className="text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200">
                  This Question & Answer Bank requires Saathi Pro access.
                </p>
                <button
                  type="button"
                  onClick={onGoPremium}
                  className={`px-5 py-3 rounded-xl text-sm font-bold text-white whitespace-nowrap shrink-0 cursor-pointer ${classTheme.accentBg}`}
                >
                  Unlock with UPI
                </button>
              </div>
            ) : (
              activeQa.questions.map((entry, idx) => (
                <div
                  key={idx}
                  className="p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-50 leading-snug">
                      Q{idx + 1}. {isHi && entry.questionHi ? entry.questionHi : entry.question}
                    </p>
                    {entry.marks && (
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-mono tabular-nums font-bold text-slate-700 dark:text-slate-300 shrink-0">
                        {entry.marks}M
                      </span>
                    )}
                  </div>
                  <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950/70 p-4 rounded-xl leading-relaxed whitespace-pre-wrap">
                    <span className="font-extrabold text-indigo-700 dark:text-indigo-400">
                      {isHi ? 'उत्तर:' : 'Answer:'}
                    </span>{' '}
                    {isHi && entry.answerHi ? entry.answerHi : entry.answer}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB: CHAPTER NOTES */}
      {subTab === 'notes' && (
        notesMode === 'disabled' ? (
          <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-2">
            <p className="text-base font-bold text-slate-900 dark:text-slate-100">Chapter Notes Temporarily Paused</p>
            <p className="text-xs text-slate-500">The Admin has currently turned off Chapter Notes from Feature Controls.</p>
          </div>
        ) : (
        <div className="space-y-8">
          {/* Subject Visual Spotlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 min-h-[190px] bg-slate-900">
              {!sciImgErr ? (
                <img
                  src="/src/assets/images/subject_science_visual_1795928662432.jpg"
                  alt="Science concepts illustration"
                  referrerPolicy="no-referrer"
                  onError={() => setSciImgErr(true)}
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-gradient-to-br from-cyan-900 to-slate-950" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 flex flex-col justify-end">
                <p className="text-xs text-slate-300">Physics · Chemistry · Biology</p>
                <h3 className="text-lg font-bold text-white mt-0.5">Science Visual Notes & Diagrams</h3>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 min-h-[190px] bg-slate-900">
              {!mathImgErr ? (
                <img
                  src="/src/assets/images/subject_maths_visual_1795928662963.jpg"
                  alt="Mathematics geometry and trigonometry illustration"
                  referrerPolicy="no-referrer"
                  onError={() => setMathImgErr(true)}
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-gradient-to-br from-blue-900 to-slate-950" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 flex flex-col justify-end">
                <p className="text-xs text-slate-300">Algebra · Geometry · Calculus</p>
                <h3 className="text-lg font-bold text-white mt-0.5">Mathematics Theorems & Worked Proofs</h3>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredNotes.map((note) => {
              const isDone = completedChapterIds.includes(note.id);
              const isSavedOffline = offlineNoteIds.includes(note.id);
              const pal = getSubjectPalette(note.subject);
              return (
                <div
                  key={note.id}
                  className={`p-5 rounded-2xl border ${pal.border} ${pal.surface} flex flex-col justify-between gap-4`}
                >
                  <div className="space-y-2">
                    <p className={`text-xs font-bold ${pal.text}`}>
                      {note.subject} · Class {note.classRange[0]}–{note.classRange[1]} · {note.readMinutes} min
                      {note.estimatedPages && note.estimatedPages > 1 ? ` · ~${note.estimatedPages} Pages` : ''}
                      {note.isPremium || notesMode === 'pro' ? ' · Pro' : ''}
                    </p>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {isHi ? note.titleHi : note.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                      {isHi && note.summaryHi ? note.summaryHi : note.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-200/70 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      {isDone && <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{isHi ? 'पूर्ण' : 'Completed'}</span>}
                      {isSavedOffline && <span>{isHi ? 'ऑफ़लाइन सहेजा गया' : 'Offline Ready'}</span>}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectNote(note)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r ${pal.gradient} cursor-pointer`}
                    >
                      {isHi ? 'अध्याय खोलें' : 'Open Chapter'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <AdSenseSlot placement="notes" adsenseConfig={adsenseConfig} />
        </div>
        )
      )}

      {/* TAB: 10-YEAR PYQS */}
      {subTab === 'pyq' && (
        pyqMode === 'disabled' ? (
          <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-2">
            <p className="text-base font-bold text-slate-900 dark:text-slate-100">10-Year PYQ Vault Paused</p>
            <p className="text-xs text-slate-500">The Admin has paused the PYQ section from Feature Controls.</p>
          </div>
        ) : (
        <div className="space-y-4">
          {filteredPyqs.map((paper) => {
            const locked = (paper.isPremium || pyqMode === 'pro') && !student.isPremium;
            return (
              <div
                key={paper.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedPyq(paper.id)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {paper.board} · {paper.year} · Class {paper.classNum} · {paper.subject} · {paper.marks} Marks
                      {locked ? ' · Pro' : ''}
                    </p>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                      {isHi && paper.titleHi ? paper.titleHi : paper.title}
                    </h3>
                  </div>
                  <span className={`px-3.5 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shrink-0 ${classTheme.accentBg}`}>
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{isHi ? 'फुल स्क्रीन खोलें' : 'Open Full Screen'}</span>
                  </span>
                </button>
              </div>
            );
          })}
          <AdSenseSlot placement="pyq" adsenseConfig={adsenseConfig} />
        </div>
        )
      )}

      {/* TAB: QUESTION & ANSWER BANK */}
      {subTab === 'qa' && (
        qaMode === 'disabled' ? (
          <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-2">
            <p className="text-base font-bold text-slate-900 dark:text-slate-100">Q&A Bank Paused</p>
            <p className="text-xs text-slate-500">The Admin has paused the Q&A Bank from Feature Controls.</p>
          </div>
        ) : filteredQas.length === 0 ? (
          <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-2">
            <p className="text-base font-bold text-slate-900 dark:text-slate-100">No Question & Answer Banks Found</p>
            <p className="text-xs text-slate-500">
              Admins can paste unlimited Question & Answer sets directly from the Admin Panel → Copy-Paste Q&A Bank.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredQas.map((qa) => {
              const locked = (qa.isPremium || qaMode === 'pro') && !student.isPremium;
              return (
                <div
                  key={qa.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedQa(qa.id)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {qa.subject} · Class {qa.classNum}
                        {qa.stream && qa.stream !== 'General' ? ` (${qa.stream})` : ''} · {qa.board} · {qa.questions.length} Important Q&As
                        {locked ? ' · Pro' : ''}
                      </p>
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                        {isHi && qa.titleHi ? qa.titleHi : qa.title}
                      </h3>
                    </div>
                    <span className={`px-3.5 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shrink-0 ${classTheme.accentBg}`}>
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>{isHi ? 'फुल स्क्रीन खोलें' : 'Open Full Screen'}</span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        )
      )}

      {/* TAB: VIDEOS & LIVE CLASSES */}
      {subTab === 'videos' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {videoCatalog.map((v) => (
            <div
              key={v.id}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>{v.subject}</span>
                  <span>{v.live ? 'Scheduled Live' : v.duration}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {v.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  By {v.instructor} · {v.duration}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectNote(notes[0] || null)}
                className={`w-full py-2.5 rounded-xl text-xs font-semibold text-white flex items-center justify-center gap-2 cursor-pointer ${classTheme.accentBg}`}
              >
                {v.live ? <CalendarClock className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
                <span>{v.live ? 'Join Live Session Notes' : 'Watch & Read Summary'}</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TAB: DOUBT FORUM */}
      {subTab === 'forum' && (
        <div className="space-y-6">
          {forumError && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300">
              {forumError}
            </div>
          )}
          <form
            onSubmit={handlePostForum}
            className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row gap-3"
          >
            <select
              value={newForumSubject}
              onChange={(e) => setNewForumSubject(e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
            >
              {['Science', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Social Science', 'English', 'Hindi'].map((sub) => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
            <input
              type="text"
              value={newForumQuestion}
              onChange={(e) => setNewForumQuestion(e.target.value)}
              placeholder={`Ask a Class ${classTheme.classNum} (${board}) doubt (phone numbers/links blocked)...`}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
            />
            <button
              type="submit"
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold text-white whitespace-nowrap cursor-pointer ${classTheme.accentBg}`}
            >
              Post Doubt
            </button>
          </form>

          <div className="space-y-4">
            {forumPosts.map((post) => (
              <div
                key={post.id}
                className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{post.authorName} · Class {post.classNum} {post.board} · {post.subject}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(apiUrl(`/api/forum/${encodeURIComponent(post.id)}/helpful`), { method: 'POST' });
                        await loadForumPosts();
                      }}
                      className="inline-flex items-center gap-1 font-semibold hover:text-indigo-600 cursor-pointer"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{post.helpfulVotes}</span>
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(apiUrl(`/api/forum/${encodeURIComponent(post.id)}/report`), { method: 'POST' });
                        setForumError('Thread reported to Admin moderation queue.');
                      }}
                      className="inline-flex items-center gap-1 text-rose-600 font-semibold cursor-pointer"
                    >
                      <Flag className="w-3 h-3" />
                      <span>Report</span>
                    </button>
                  </div>
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {post.question}
                </p>
                <div className="space-y-2">
                  {post.replies.map((rep) => (
                    <p key={rep.id} className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl">
                      <strong className="text-indigo-600 dark:text-indigo-400">{rep.authorName}: </strong>
                      {rep.text}
                    </p>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={forumReplyDrafts[post.id] || ''}
                    onChange={(e) => setForumReplyDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))}
                    placeholder="Reply to help this student..."
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      setForumError(null);
                      const resp = await fetch(apiUrl(`/api/forum/${encodeURIComponent(post.id)}/reply`), {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          authorId: student.id,
                          authorName: student.name,
                          text: forumReplyDrafts[post.id] || '',
                        }),
                      });
                      const data = (await resp.json()) as { error?: string };
                      if (!resp.ok) {
                        setForumError(data.error || 'Could not post reply.');
                        return;
                      }
                      setForumReplyDrafts((prev) => ({ ...prev, [post.id]: '' }));
                      await loadForumPosts();
                    }}
                    className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Reply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: SAVED & OFFLINE */}
      {subTab === 'saved' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <WifiOff className="w-4 h-4" />
              <span>Offline Cached Chapters ({offlineNoteIds.length})</span>
            </h3>
            {offlineNoteIds.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No chapters cached for offline mode yet. Open any chapter note and click "Save Offline".
              </p>
            ) : (
              <div className="space-y-2">
                {notes
                  .filter((n) => offlineNoteIds.includes(n.id))
                  .map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => onSelectNote(n)}
                      className="w-full text-left p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer flex items-center justify-between"
                    >
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">{n.title}</span>
                      <FileText className="w-4 h-4 text-slate-400" />
                    </button>
                  ))}
              </div>
            )}
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Bookmark className="w-4 h-4" />
              <span>Bookmarked Answers & Notes ({bookmarks.length})</span>
            </h3>
            {bookmarks.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Save any Doubt Saathi solution or chapter summary to revisit it quickly before exams.
              </p>
            ) : (
              <div className="space-y-3">
                {bookmarks.map((bm) => (
                  <div key={bm.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{bm.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3">{bm.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
