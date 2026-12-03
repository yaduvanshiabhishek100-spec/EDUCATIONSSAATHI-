import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Code2,
  Copy,
  Download,
  FilePlus2,
  FileText,
  GraduationCap,
  HelpCircle,
  IndianRupee,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageCircle,
  QrCode,
  RotateCcw,
  Shield,
  Sliders,
  Sparkles,
  Tag,
  Trash2,
  Upload,
  Users,
  XCircle,
} from 'lucide-react';
import { BOARDS } from '../data/curriculum.ts';
import { fetchAdminCloudHistory } from '../firebase.ts';
import { apiUrl, safeJsonResponse } from '../lib/api.ts';
import { AdminPaidBatchesPanel } from './AdminPaidBatchesPanel.tsx';
import { AdminAdSensePanel } from './AdminAdSensePanel.tsx';
import type {
  AdSenseConfig,
  AiContentReviewRecord,
  AuditLogEntry,
  BannerItem,
  BoardName,
  ChapterNote,
  ClassTheme,
  CouponCode,
  FeatureControlConfig,
  FeatureControlMode,
  ForumPostRecord,
  IssuedCertificateRecord,
  McqQuestion,
  NotificationItem,
  PaidBatch,
  PaymentRecord,
  PyqPaper,
  QaItem,
  StudentAccount,
  StudentLoginHistoryEntry,
  StudyGroupRecord,
  SubscriptionPlan,
  SupportTicket,
  UpiConfig,
} from '../types.ts';

interface AdminDashboardViewProps {
  classTheme: ClassTheme;
  onDataUpdated: () => void;
  externalSession?: { token: string; role: string; userId: string } | null;
  onSessionChange?: (session: { token: string; role: string; userId: string } | null) => void;
  onBack?: () => void;
}

interface AdminDashboardSnapshot {
  stats: {
    totalStudents: number;
    onlineStudentsCount?: number;
    activeSubscriptions: number;
    verifiedRevenueInr: number;
    pendingPaymentsCount: number;
    totalPaymentsCount: number;
  };
  whatsappConfigured: boolean;
  supportTickets: SupportTicket[];
  upiConfig: UpiConfig;
  plans: SubscriptionPlan[];
  batches: PaidBatch[];
  coupons: CouponCode[];
  payments: PaymentRecord[];
  students: StudentAccount[];
  loginHistory?: StudentLoginHistoryEntry[];
  banners: BannerItem[];
  notifications: NotificationItem[];
  customNotes: ChapterNote[];
  customPyqs: PyqPaper[];
  customMcqs: McqQuestion[];
  customQas: QaItem[];
  forumPosts?: ForumPostRecord[];
  studyGroups?: StudyGroupRecord[];
  issuedCertificates?: IssuedCertificateRecord[];
  aiContentReviews?: AiContentReviewRecord[];
  quizAttemptsCount?: number;
  featureControls: FeatureControlConfig;
  adsenseConfig?: AdSenseConfig;
  adsTxtContent?: string;
  auditLogs: AuditLogEntry[];
}

const DEFAULT_ADMIN_FEATURE_CONTROLS: FeatureControlConfig = {
  modules: {
    doubtAi: 'enabled',
    notesLibrary: 'enabled',
    pyqPapers: 'enabled',
    qaBank: 'enabled',
    mcqQuiz: 'enabled',
    scienceLabs: 'enabled',
    mathsTools: 'enabled',
    vocabAndLanguages: 'enabled',
    studyPlanner: 'enabled',
    codingAndGk: 'enabled',
    examStudio: 'enabled',
    featureAtlas: 'enabled',
    directUpiPremium: 'enabled',
    whatsappSupport: 'enabled',
    paidBatches: 'enabled',
    advancedAiSuite: 'enabled',
    forumAndGroups: 'enabled',
    offlineDownloads: 'enabled',
    certificates: 'enabled',
  },
  aiControls: {
    allowImageUpload: true,
    allowVoiceInput: true,
    allowLongNotes: true,
    maxMcqQuestions: 15,
  },
  platformControls: {
    maintenanceBanner: '',
    enableCoinsAndRewards: true,
    chapterCoinReward: 25,
    allowedBoards: [...BOARDS],
    minClass: 1,
    maxClass: 12,
    certificateMinAccuracy: 60,
    requireChapterCompleteForCert: true,
    offlinePackLimit: 25,
  },
};

const MODULE_META: Array<{
  key: keyof FeatureControlConfig['modules'];
  label: string;
  desc: string;
}> = [
  { key: 'doubtAi', label: 'Doubt Saathi AI Tutor', desc: 'Step-by-step solver, AI notes & AI MCQ generator' },
  { key: 'advancedAiSuite', label: '30 Advanced AI & Exam Suite', desc: 'Weakness Detector, Adaptive Quiz, Question Paper Maker, Voice Tutor & Labs' },
  { key: 'notesLibrary', label: 'Chapter Notes Library', desc: 'Curriculum notes & 50+ page uploaded chapters' },
  { key: 'pyqPapers', label: '10-Year PYQ Vault', desc: 'Previous year question papers & marking schemes' },
  { key: 'qaBank', label: 'Question & Answer Bank', desc: 'Important Q&A sets & long-answer solutions' },
  { key: 'mcqQuiz', label: 'Timed MCQ Mock Tests', desc: 'Board exam quiz simulator & pasted 40+ MCQ sets' },
  { key: 'scienceLabs', label: 'Interactive Science Labs', desc: 'Ohm’s Law, Optics Bench, pH Lab & Periodic Table' },
  { key: 'mathsTools', label: 'Maths & Geometry Suite', desc: 'Class 1–12 A–Z Formula Vault, Tables, Sci-Calc & 3D Geometry Lab' },
  { key: 'vocabAndLanguages', label: 'Vocab, Grammar & Flashcards', desc: 'Hindi Vyakaran, Idioms, Tenses & Revision Cards' },
  { key: 'studyPlanner', label: 'Pomodoro & Study Planner', desc: 'Focus timer, daily timetable & hydration tracker' },
  { key: 'codingAndGk', label: 'Coding, Logic & India GK', desc: 'Binary/Logic gates, Python practicals & India Atlas' },
  { key: 'examStudio', label: 'Board Marks & Writing Studio', desc: 'CGPA predictor, 95% tracker & letter/notice formats' },
  { key: 'forumAndGroups', label: 'Doubt Forum & Study Groups', desc: 'Moderated peer discussions, PII shield & study circles' },
  { key: 'certificates', label: 'Verified Merit Certificates', desc: 'Strict eligibility-gated chapter & course certificates' },
  { key: 'offlineDownloads', label: 'Offline Packs & Sync', desc: 'Save notes offline & auto-sync quiz attempts online' },
  { key: 'featureAtlas', label: '1,116+ Feature Atlas & Edu Labs', desc: 'Master feature directory, Top 10 & 52+ Interactive Edu Tools' },
  { key: 'directUpiPremium', label: 'Direct UPI Pro Checkout', desc: 'QR/GPay/PhonePe upgrade plans & UTR submission' },
  { key: 'paidBatches', label: 'All-Class Paid Batches', desc: 'Class 1–12 Paid Batches, Demo Previews & Batch Classroom' },
  { key: 'whatsappSupport', label: 'WhatsApp Student Support', desc: 'Helpdesk ticket logging & private WhatsApp routing' },
];

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  classTheme,
  onDataUpdated,
  externalSession = null,
  onSessionChange,
  onBack,
}) => {
  const [authStatus, setAuthStatus] = useState<{ needsClaim: boolean; envPasscodeActive: boolean } | null>(null);
  const [token, setToken] = useState<string | null>(externalSession?.token || null);
  const [adminRole, setAdminRole] = useState<string>(externalSession?.role || 'Admin');
  const [signedInUserId, setSignedInUserId] = useState<string>(externalSession?.userId || '');
  const [userIdInput, setUserIdInput] = useState('');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  const [section, setSection] = useState<'overview' | 'batches' | 'controls' | 'adsense' | 'payments' | 'cms' | 'moderation' | 'marketing' | 'users' | 'blueprint'>('overview');
  const [dashboard, setDashboard] = useState<AdminDashboardSnapshot | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // Feature Controls state
  const [featureControls, setFeatureControls] = useState<FeatureControlConfig>(DEFAULT_ADMIN_FEATURE_CONTROLS);
  const [savingControls, setSavingControls] = useState(false);

  // Plan price edit state
  const [planEdits, setPlanEdits] = useState<Record<string, { name: string; priceInr: number; originalPriceInr: number }>>({});

  // UPI Form state
  const [upiId, setUpiId] = useState('');
  const [merchantName, setMerchantName] = useState('');
  const [qrPreview, setQrPreview] = useState<string | null>(null);

  // CMS Copy-Paste Uploaders state
  const [cmsSubTab, setCmsSubTab] = useState<'notes' | 'mcq' | 'pyq' | 'qa'>('notes');
  const [manageListTab, setManageListTab] = useState<'notes' | 'pyq' | 'qa' | 'mcq'>('notes');

  // Paste Note (50+ Pages)
  const [noteTitle, setNoteTitle] = useState('');
  const [noteSubject, setNoteSubject] = useState('Science');
  const [noteClass, setNoteClass] = useState(10);
  const [noteBoard, setNoteBoard] = useState<string>('All Boards');
  const [noteChapterNum, setNoteChapterNum] = useState(1);
  const [noteIsPremium, setNoteIsPremium] = useState(false);
  const [noteRawText, setNoteRawText] = useState('');

  // Paste 40+ MCQs
  const [mcqSubject, setMcqSubject] = useState('Science');
  const [mcqClass, setMcqClass] = useState(10);
  const [mcqTopic, setMcqTopic] = useState('Board Master Practice Set');
  const [mcqDifficulty, setMcqDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [mcqRawText, setMcqRawText] = useState('');

  // Paste PYQ
  const [pyqTitle, setPyqTitle] = useState('');
  const [pyqYear, setPyqYear] = useState(2025);
  const [pyqBoard, setPyqBoard] = useState<BoardName>('CBSE');
  const [pyqClass, setPyqClass] = useState(10);
  const [pyqSubject, setPyqSubject] = useState('Science');
  const [pyqMarks, setPyqMarks] = useState(80);
  const [pyqDuration, setPyqDuration] = useState(180);
  const [pyqIsPremium, setPyqIsPremium] = useState(false);
  const [pyqRawText, setPyqRawText] = useState('');

  // Paste Q&A Bank
  const [qaTitle, setQaTitle] = useState('');
  const [qaTopic, setQaTopic] = useState('Important Board Q&As');
  const [qaSubject, setQaSubject] = useState('Science');
  const [qaClass, setQaClass] = useState(10);
  const [qaBoard, setQaBoard] = useState<string>('All Boards');
  const [qaIsPremium, setQaIsPremium] = useState(false);
  const [qaRawText, setQaRawText] = useState('');
  const [cmsUploading, setCmsUploading] = useState(false);

  // Marketing forms
  const [couponCode, setCouponCode] = useState('');
  const [couponPct, setCouponPct] = useState(25);
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerSubtitle, setBannerSubtitle] = useState('');
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMessage, setNotifMessage] = useState('');
  const [notifTarget, setNotifTarget] = useState<string>('all');
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);
  const [newWaNumber, setNewWaNumber] = useState('');
  const [newAdminPass, setNewAdminPass] = useState('');
  const [studentSearch, setStudentSearch] = useState('');
  const [historySearch, setHistorySearch] = useState('');
  const [historyStatusFilter, setHistoryStatusFilter] = useState<'all' | 'online' | 'logged_out'>('all');

  useEffect(() => {
    fetch(apiUrl('/api/admin/status'))
      .then((r) => safeJsonResponse<{ needsClaim: boolean; envPasscodeActive: boolean }>(r))
      .then((res) => {
        if (res.ok && res.data) {
          setAuthStatus(res.data);
        } else {
          setAuthStatus({ needsClaim: false, envPasscodeActive: false });
        }
      })
      .catch(() => setAuthStatus({ needsClaim: false, envPasscodeActive: false }));
  }, []);

  useEffect(() => {
    if (externalSession?.token) {
      setToken(externalSession.token);
      setAdminRole(externalSession.role);
      setSignedInUserId(externalSession.userId);
    }
  }, [externalSession]);

  const loadDashboard = useCallback(async (authToken: string) => {
    const resp = await fetch(apiUrl('/api/admin/dashboard'), {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (resp.status === 401) {
      setToken(null);
      onSessionChange?.(null);
      return;
    }
    if (resp.ok) {
      const data = (await resp.json()) as AdminDashboardSnapshot;
      const cloudHistory = await fetchAdminCloudHistory().catch(() => null);

      let mergedStudents = [...(data.students || [])];
      let mergedHistory = [...(data.loginHistory || [])];

      if (cloudHistory) {
        const studentMap = new Map<string, StudentAccount>();
        for (const s of mergedStudents) {
          studentMap.set(s.id, s);
        }
        for (const cs of cloudHistory.students) {
          const prev = studentMap.get(cs.uid);
          if (prev) {
            studentMap.set(cs.uid, {
              ...prev,
              name: prev.name || cs.displayName,
              email: prev.email || cs.email,
              stream: prev.stream || cs.stream || 'Science',
              lastLoginAt: prev.lastLoginAt || cs.lastLoginAt,
              lastLogoutAt: prev.lastLogoutAt !== undefined ? prev.lastLogoutAt : cs.lastLogoutAt || null,
            });
          } else {
            studentMap.set(cs.uid, {
              id: cs.uid,
              name: cs.displayName,
              email: cs.email,
              classNum: cs.classNum,
              board: cs.board as BoardName,
              stream: cs.stream || 'Science',
              isPremium: false,
              premiumPlanName: null,
              premiumExpiresAt: null,
              blocked: false,
              coins: cs.coins,
              streakDays: cs.streakDays,
              referralCode: `SAATHI-${cs.uid.slice(0, 6).toUpperCase()}`,
              lastLoginAt: cs.lastLoginAt,
              lastLogoutAt: cs.lastLogoutAt || null,
            });
          }
        }
        mergedStudents = Array.from(studentMap.values());

        const histMap = new Map<string, StudentLoginHistoryEntry>();
        for (const item of mergedHistory) {
          histMap.set(item.id, item);
        }
        for (const cItem of cloudHistory.sessions) {
          const existingItem = histMap.get(cItem.id);
          if (!existingItem) {
            histMap.set(cItem.id, cItem);
          } else if (cItem.logoutAt && !existingItem.logoutAt) {
            histMap.set(cItem.id, { ...existingItem, logoutAt: cItem.logoutAt, status: 'logged_out' });
          }
        }
        mergedHistory = Array.from(histMap.values()).sort(
          (a, b) => new Date(b.loginAt).getTime() - new Date(a.loginAt).getTime()
        );
      }

      setDashboard({
        ...data,
        students: mergedStudents,
        loginHistory: mergedHistory,
        stats: {
          ...data.stats,
          totalStudents: Math.max(data.stats.totalStudents, mergedStudents.length),
          onlineStudentsCount: mergedHistory.filter((h) => h.status === 'online').length,
        },
      });
      setUpiId(data.upiConfig.upiId);
      setMerchantName(data.upiConfig.merchantName);
      setQrPreview(data.upiConfig.qrImageDataUrl);
      if (data.featureControls) {
        setFeatureControls(data.featureControls);
      }
      if (Array.isArray(data.plans)) {
        const nextEdits: Record<string, { name: string; priceInr: number; originalPriceInr: number }> = {};
        data.plans.forEach((pl) => {
          nextEdits[pl.id] = { name: pl.name, priceInr: pl.priceInr, originalPriceInr: pl.originalPriceInr };
        });
        setPlanEdits(nextEdits);
      }
    }
  }, [onSessionChange]);

  useEffect(() => {
    if (token) {
      void loadDashboard(token);
    }
  }, [token, loadDashboard]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const endpoint = apiUrl('/api/admin/login');
    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userIdInput.trim(),
          passcode: passcodeInput,
          role: 'Super Admin',
        }),
      });
      const parsed = await safeJsonResponse<{ token?: string; role?: string; userId?: string; error?: string }>(resp);
      const data = parsed.data;
      if (!parsed.ok || !data?.token) {
        setAuthError(data?.error || parsed.errorText || 'Authentication failed.');
        return;
      }
      const nextSession = {
        token: data.token,
        role: 'Admin',
        userId: data.userId || userIdInput.trim(),
      };
      setToken(nextSession.token);
      setAdminRole(nextSession.role);
      setSignedInUserId(nextSession.userId);
      setUserIdInput('');
      setPasscodeInput('');
      setAuthStatus({ needsClaim: false, envPasscodeActive: authStatus?.envPasscodeActive || false });
      onSessionChange?.(nextSession);
    } catch {
      setAuthError('Network error during admin sign-in. Please verify your internet connection or Vercel API deployment.');
    }
  };

  const notify = (msg: string) => {
    setStatusBanner(msg);
    setTimeout(() => setStatusBanner(null), 3500);
  };

  const handleQrFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2_000_000) {
      notify('QR image must be under 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setQrPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveUpi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    try {
      const resp = await fetch(apiUrl('/api/admin/upi'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ upiId, merchantName, qrImageDataUrl: qrPreview }),
      });
      if (resp.ok) {
        notify('UPI QR & Merchant configuration updated live!');
        await loadDashboard(token);
        onDataUpdated();
      } else {
        const err = (await resp.json().catch(() => ({}))) as { error?: string };
        notify(err.error || 'Failed to update UPI configuration.');
      }
    } catch {
      notify('Network error while saving UPI settings.');
    }
  };

  const handleVerifyPayment = async (id: string, status: 'approved' | 'rejected') => {
    if (!token) return;
    try {
      const resp = await fetch(apiUrl(`/api/admin/payments/${id}/verify`), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status,
          rejectionReason: status === 'rejected' ? 'UTR not matched in bank statement' : undefined,
        }),
      });
      if (resp.ok) {
        notify(status === 'approved' ? 'Payment approved — Student Premium unlocked!' : 'Payment marked rejected.');
        await loadDashboard(token);
        onDataUpdated();
      } else {
        const err = (await resp.json().catch(() => ({}))) as { error?: string };
        notify(err.error || 'Could not update payment status.');
      }
    } catch {
      notify('Network error while verifying payment.');
    }
  };

  const handleSaveFeatureControls = async (overrideControls?: FeatureControlConfig) => {
    if (!token) return;
    setSavingControls(true);
    try {
      const payload = overrideControls || featureControls;
      const resp = await fetch(apiUrl('/api/admin/feature-controls'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      const data = (await resp.json().catch(() => ({}))) as { featureControls?: FeatureControlConfig; error?: string };
      if (resp.ok && data.featureControls) {
        setFeatureControls(data.featureControls);
        notify('All app feature controls saved & synced live!');
        await loadDashboard(token);
        onDataUpdated();
      } else {
        notify(data.error || 'Could not save feature controls.');
      }
    } catch {
      notify('Network error while saving feature controls.');
    } finally {
      setSavingControls(false);
    }
  };

  const handleResetFeatureControls = async () => {
    if (!token) return;
    setSavingControls(true);
    try {
      const resp = await fetch(apiUrl('/api/admin/feature-controls'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ reset: true }),
      });
      const data = (await resp.json().catch(() => ({}))) as { featureControls?: FeatureControlConfig; error?: string };
      if (resp.ok && data.featureControls) {
        setFeatureControls(data.featureControls);
        notify('All feature controls reset to default Active state.');
        await loadDashboard(token);
        onDataUpdated();
      } else {
        notify(data.error || 'Failed to reset feature controls.');
      }
    } catch {
      notify('Network error while resetting feature controls.');
    } finally {
      setSavingControls(false);
    }
  };

  const handleSavePlanPrice = async (planId: string) => {
    if (!token) return;
    const edit = planEdits[planId];
    if (!edit) return;
    try {
      const resp = await fetch(apiUrl('/api/admin/plans'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          id: planId,
          name: edit.name,
          priceInr: Number(edit.priceInr),
          originalPriceInr: Number(edit.originalPriceInr),
        }),
      });
      if (resp.ok) {
        notify(`Updated ${edit.name} pricing to ₹${edit.priceInr}!`);
        await loadDashboard(token);
        onDataUpdated();
      } else {
        const err = (await resp.json().catch(() => ({}))) as { error?: string };
        notify(err.error || 'Could not update plan pricing.');
      }
    } catch {
      notify('Network error while saving plan price.');
    }
  };

  const handlePasteNoteUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !noteTitle.trim() || !noteRawText.trim()) return;
    setCmsUploading(true);
    try {
      const resp = await fetch(apiUrl('/api/admin/content'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          type: 'paste_note',
          item: {
            title: noteTitle.trim(),
            subject: noteSubject,
            classNum: noteClass,
            board: noteBoard,
            chapterNumber: noteChapterNum,
            isPremium: noteIsPremium,
            rawText: noteRawText,
          },
        }),
      });
      const data = (await resp.json().catch(() => ({}))) as {
        estimatedPages?: number;
        wordCount?: number;
        error?: string;
      };
      if (resp.ok) {
        setNoteTitle('');
        setNoteRawText('');
        notify(`Published ~${data.estimatedPages || 1}-page Notes (${data.wordCount || 0} words) to Student Library!`);
        await loadDashboard(token);
        onDataUpdated();
      } else {
        notify(data.error || 'Could not publish pasted notes.');
      }
    } catch {
      notify('Network error while uploading pasted notes.');
    } finally {
      setCmsUploading(false);
    }
  };

  const handlePasteMcqUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !mcqRawText.trim()) return;
    setCmsUploading(true);
    try {
      const trimmed = mcqRawText.trim();
      let resp: Response;
      if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
        const parsed = JSON.parse(trimmed);
        const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed.questions) ? parsed.questions : [];
        resp = await fetch(apiUrl('/api/admin/content'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ type: 'bulk_mcq', bulkMcqs: arr }),
        });
      } else {
        resp = await fetch(apiUrl('/api/admin/content'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({
            type: 'paste_mcq',
            item: {
              classNum: mcqClass,
              subject: mcqSubject,
              topic: mcqTopic,
              difficulty: mcqDifficulty,
              rawText: mcqRawText,
            },
          }),
        });
      }
      const data = (await resp.json().catch(() => ({}))) as { addedCount?: number; error?: string };
      if (resp.ok) {
        setMcqRawText('');
        notify(`Uploaded ${data.addedCount || 0} MCQs live to Mock Test Bank!`);
        await loadDashboard(token);
        onDataUpdated();
      } else {
        notify(data.error || 'Could not parse MCQs from text.');
      }
    } catch {
      notify('Invalid text or JSON format in MCQ uploader.');
    } finally {
      setCmsUploading(false);
    }
  };

  const handlePastePyqUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !pyqTitle.trim() || !pyqRawText.trim()) return;
    setCmsUploading(true);
    try {
      const resp = await fetch(apiUrl('/api/admin/content'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          type: 'paste_pyq',
          item: {
            title: pyqTitle.trim(),
            year: pyqYear,
            board: pyqBoard,
            classNum: pyqClass,
            subject: pyqSubject,
            marks: pyqMarks,
            durationMins: pyqDuration,
            isPremium: pyqIsPremium,
            rawText: pyqRawText,
          },
        }),
      });
      const data = (await resp.json().catch(() => ({}))) as { questionCount?: number; error?: string };
      if (resp.ok) {
        setPyqTitle('');
        setPyqRawText('');
        notify(`Published PYQ Paper (${data.questionCount || 1} Qs) to 10-Yr PYQ Vault!`);
        await loadDashboard(token);
        onDataUpdated();
      } else {
        notify(data.error || 'Could not upload PYQ paper.');
      }
    } catch {
      notify('Network error while uploading PYQ paper.');
    } finally {
      setCmsUploading(false);
    }
  };

  const handlePasteQaUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !qaTitle.trim() || !qaRawText.trim()) return;
    setCmsUploading(true);
    try {
      const resp = await fetch(apiUrl('/api/admin/content'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          type: 'paste_qa',
          item: {
            title: qaTitle.trim(),
            topic: qaTopic,
            subject: qaSubject,
            classNum: qaClass,
            board: qaBoard,
            isPremium: qaIsPremium,
            rawText: qaRawText,
          },
        }),
      });
      const data = (await resp.json().catch(() => ({}))) as { qaCount?: number; error?: string };
      if (resp.ok) {
        setQaTitle('');
        setQaRawText('');
        notify(`Published Q&A Bank (${data.qaCount || 1} Q&As) to Student Library!`);
        await loadDashboard(token);
        onDataUpdated();
      } else {
        notify(data.error || 'Could not upload Q&A Bank.');
      }
    } catch {
      notify('Network error while uploading Q&A Bank.');
    } finally {
      setCmsUploading(false);
    }
  };

  const handleDeleteContent = async (type: 'note' | 'mcq' | 'pyq' | 'qa', id: string) => {
    if (!token) return;
    try {
      const resp = await fetch(apiUrl(`/api/admin/content/${type}/${encodeURIComponent(id)}`), {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (resp.ok) {
        notify('Item removed from live library.');
        await loadDashboard(token);
        onDataUpdated();
      } else {
        notify('Could not delete content item.');
      }
    } catch {
      notify('Network error while deleting item.');
    }
  };

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !couponCode.trim()) return;
    try {
      const resp = await fetch(apiUrl('/api/admin/coupons'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ code: couponCode, discountPercent: couponPct, maxDiscountInr: 300 }),
      });
      if (resp.ok) {
        setCouponCode('');
        notify('Coupon saved.');
        await loadDashboard(token);
        onDataUpdated();
      } else {
        const err = (await resp.json().catch(() => ({}))) as { error?: string };
        notify(err.error || 'Could not save coupon.');
      }
    } catch {
      notify('Network error while creating coupon.');
    }
  };

  const handleCreateBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !bannerTitle.trim()) return;
    try {
      const resp = await fetch(apiUrl('/api/admin/banners'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title: bannerTitle, subtitle: bannerSubtitle, ctaLabel: 'Explore', targetTab: 'premium' }),
      });
      if (resp.ok) {
        setBannerTitle('');
        setBannerSubtitle('');
        notify('Home screen banner published.');
        await loadDashboard(token);
        onDataUpdated();
      } else {
        const err = (await resp.json().catch(() => ({}))) as { error?: string };
        notify(err.error || 'Could not publish banner.');
      }
    } catch {
      notify('Network error while publishing banner.');
    }
  };

  const handleSendNotif = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !notifTitle.trim() || !notifMessage.trim()) return;
    try {
      const resp = await fetch(apiUrl('/api/admin/notifications'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title: notifTitle, message: notifMessage, targetClass: notifTarget }),
      });
      if (resp.ok) {
        setNotifTitle('');
        setNotifMessage('');
        notify('Push alert broadcasted to students.');
        await loadDashboard(token);
        onDataUpdated();
      } else {
        const err = (await resp.json().catch(() => ({}))) as { error?: string };
        notify(err.error || 'Could not send alert.');
      }
    } catch {
      notify('Network error while sending alert.');
    }
  };

  const handleToggleUser = async (id: string, field: 'isPremium' | 'blocked') => {
    if (!token) return;
    try {
      const resp = await fetch(apiUrl(`/api/admin/users/${id}/toggle`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ field }),
      });
      if (resp.ok) {
        await loadDashboard(token);
        onDataUpdated();
      } else {
        const err = (await resp.json().catch(() => ({}))) as { error?: string };
        notify(err.error || 'Could not update user status.');
      }
    } catch {
      notify('Network error while updating user.');
    }
  };

  const handleSaveSupportConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    if (!newWaNumber.trim() && !newAdminPass.trim()) {
      notify('Enter a WhatsApp number or new passcode to update.');
      return;
    }
    const resp = await fetch(apiUrl('/api/admin/support-config'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        whatsappNumber: newWaNumber.trim() || undefined,
        newPasscode: newAdminPass.trim() || undefined,
      }),
    });
    const data = (await resp.json()) as { ok?: boolean; error?: string };
    if (resp.ok && data.ok) {
      setNewWaNumber('');
      setNewAdminPass('');
      notify('Hidden support channel / admin security updated cleanly!');
      await loadDashboard(token);
    } else {
      notify(data.error || 'Failed to update support config.');
    }
  };

  const handleModerateForum = async (id: string, action: 'hide' | 'unhide' | 'delete') => {
    if (!token) return;
    const resp = await fetch(apiUrl(`/api/admin/forum/${encodeURIComponent(id)}/moderate`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ action }),
    });
    if (resp.ok) {
      notify(`Forum post ${action}d.`);
      await loadDashboard(token);
    } else {
      notify('Failed to moderate forum post.');
    }
  };

  const handleModerateGroup = async (id: string, action: 'hide' | 'unhide' | 'delete') => {
    if (!token) return;
    const resp = await fetch(apiUrl(`/api/admin/study-groups/${encodeURIComponent(id)}/moderate`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ action }),
    });
    if (resp.ok) {
      notify(`Study group ${action}d.`);
      await loadDashboard(token);
    } else {
      notify('Failed to moderate study group.');
    }
  };

  const handleUpdateCertStatus = async (certId: string, status: 'valid' | 'revoked') => {
    if (!token) return;
    const resp = await fetch(apiUrl(`/api/admin/certificates/${encodeURIComponent(certId)}/status`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
    if (resp.ok) {
      notify(`Certificate ${certId} marked ${status}.`);
      await loadDashboard(token);
    } else {
      notify('Failed to update certificate status.');
    }
  };

  const handleReviewAiItem = async (id: string, status: 'approved' | 'flagged') => {
    if (!token) return;
    const resp = await fetch(apiUrl(`/api/admin/ai-reviews/${encodeURIComponent(id)}/status`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
    if (resp.ok) {
      notify(`AI output marked ${status}.`);
      await loadDashboard(token);
    } else {
      notify('Failed to update AI review item.');
    }
  };

  const downloadLoginHistoryCsv = (rows: StudentLoginHistoryEntry[]) => {
    const header = ['Name', 'Gmail', 'Class', 'Board', 'Stream', 'Status', 'Login Date & Time', 'Logout Date & Time', 'Device'];
    const escapeCsv = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const lines = [
      header.map(escapeCsv).join(','),
      ...rows.map((r) =>
        [
          r.name || 'Student',
          r.email || '',
          `Class ${r.classNum}`,
          r.board || '',
          r.stream || 'Science',
          r.status === 'online' ? 'Online' : 'Logged Out',
          r.loginAt ? new Date(r.loginAt).toLocaleString() : '',
          r.logoutAt ? new Date(r.logoutAt).toLocaleString() : 'Still Logged In',
          r.deviceInfo || 'Web Browser',
        ]
          .map((x) => escapeCsv(String(x)))
          .join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `student_login_logout_history_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const flutterStructureSnippet = `lib/
├── main.dart
├── core/
│   ├── theme/class_themes.dart      // Dynamic Class 1-12 color palettes
│   ├── localization/app_strings.dart // Hindi + English + Hinglish
│   └── config/env.dart               // String.fromEnvironment keys
├── services/
│   ├── deepseek_service.dart         // Doubt Saathi AI proxy client
│   ├── upi_launcher_service.dart     // One-click GPay/PhonePe/Paytm URIs
│   ├── whatsapp_support_service.dart // Server-routed /api/support/wa-connect (zero number in APK!)
│   └── offline_cache_service.dart    // Hive/SQLite chapter & PYQ cache
└── features/
    ├── home/home_screen.dart
    ├── ai_chat/doubt_saathi_screen.dart
    ├── library/notes_pyq_screen.dart
    ├── quiz/mock_test_screen.dart
    └── payments/upi_checkout_screen.dart`;

  const flutterUpiSnippet = `// Direct UPI Deep Link Handler + Hidden-Number Support Bridge (url_launcher)
Future<void> launchUpiApp({
  required String schemePrefix, // 'tez://upi/pay', 'phonepe://pay', 'paytmmp://pay', 'upi://pay'
  required String upiId,
  required String merchantName,
  required double amount,
  required String note,
}) async {
  final query = Uri(queryParameters: {
    'pa': upiId,
    'pn': merchantName,
    'am': amount.toStringAsFixed(2),
    'cu': 'INR',
    'tn': note,
  }).query;
  final uri = Uri.parse('\$schemePrefix?\$query');
  if (!await launchUrl(uri, mode: LaunchMode.externalApplication)) {
    await launchUrl(Uri.parse('upi://pay?\$query'), mode: LaunchMode.externalApplication);
  }
}

// Opens server-side 302 WhatsApp redirect without storing phone number inside APK
Future<void> launchPrivateWhatsappSupport(String baseUrl, String ticketId) async {
  final uri = Uri.parse('\$baseUrl/api/support/wa-connect?ticketId=\$ticketId');
  await launchUrl(uri, mode: LaunchMode.externalApplication);
}`;

  if (!token) {
    return (
      <div className="max-w-md mx-auto py-8 space-y-3">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>
        )}
        <form
          onSubmit={handleAuthSubmit}
          autoComplete="off"
          className="p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5"
        >
          <div className="space-y-1.5">
            <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3">
              <Lock className={`w-5 h-5 ${classTheme.accentText}`} />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {authStatus?.needsClaim ? 'Claim Web Admin Access' : 'Admin Dashboard Sign In'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {authStatus?.needsClaim
                ? 'First-run setup: enter your authorized Admin User ID and create a password (6+ characters) to secure UPI verification, CMS publishing, and user controls.'
                : 'Enter your authorized Admin User ID and Password to manage UPI QR settings, UTR verifications, notes, and students.'}
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              User ID
            </label>
            <input
              type="text"
              name="admin_inline_uid"
              required
              autoComplete="off"
              spellCheck={false}
              value={userIdInput}
              onChange={(e) => setUserIdInput(e.target.value)}
              placeholder=""
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {authStatus?.needsClaim ? 'Create Password' : 'Password'}
            </label>
            <input
              type="password"
              name="admin_inline_secret"
              required
              minLength={6}
              autoComplete="new-password"
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value)}
              placeholder=""
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          {authError && (
            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{authError}</p>
          )}

          <button
            type="submit"
            className={`w-full min-h-[44px] rounded-xl text-sm font-semibold text-white cursor-pointer ${classTheme.accentBg}`}
          >
            {authStatus?.needsClaim ? 'Initialize & Enter Admin Panel' : 'Unlock Admin Panel'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Admin Left Sidebar */}
      <aside className="lg:col-span-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
        <div className="px-2 pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{signedInUserId || 'Admin'}</p>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{adminRole === 'Super Admin' ? 'Admin' : adminRole}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setToken(null);
              setDashboard(null);
              onSessionChange?.(null);
            }}
            title="Sign out"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        <nav className="space-y-1">
          {[
            { id: 'overview', label: 'Overview & KPIs', icon: LayoutDashboard },
            { id: 'batches', label: 'Paid Batches (All Classes)', icon: GraduationCap },
            { id: 'controls', label: 'All Feature Controls', icon: Sliders },
            { id: 'adsense', label: 'Google AdSense & Ads', icon: Sparkles },
            { id: 'cms', label: 'Copy-Paste Notes, MCQ & PYQ', icon: FilePlus2 },
            { id: 'moderation', label: 'Moderation, Certs & AI', icon: Shield },
            { id: 'payments', label: 'UPI QR & Payments', icon: QrCode },
            { id: 'marketing', label: 'Plans, Coupons & Alerts', icon: Tag },
            { id: 'users', label: 'Users & Audit Log', icon: Users },
            { id: 'blueprint', label: 'Flutter & API Guide', icon: Code2 },
          ].map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id as typeof section)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                  active
                    ? `${classTheme.accentClass} text-white`
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Admin Workspace */}
      <div className="lg:col-span-9 space-y-6">
        {(section !== 'overview' || onBack) && (
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                if (section !== 'overview') {
                  setSection('overview');
                } else {
                  onBack?.();
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{section !== 'overview' ? 'Back to Admin Overview' : 'Back'}</span>
            </button>
          </div>
        )}

        {statusBanner && (
          <div className="px-4 py-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
            {statusBanner}
          </div>
        )}

        {dashboard && section === 'batches' && token && (
          <AdminPaidBatchesPanel
            token={token}
            classTheme={classTheme}
            batches={dashboard.batches || []}
            students={dashboard.students || []}
            onNotify={notify}
            onRefresh={async () => {
              await loadDashboard(token);
              onDataUpdated();
            }}
          />
        )}

        {dashboard && section === 'adsense' && token && (
          <AdminAdSensePanel
            token={token}
            classTheme={classTheme}
            initialConfig={dashboard.adsenseConfig}
            initialAdsTxt={dashboard.adsTxtContent}
            onNotify={notify}
            onRefresh={async () => {
              await loadDashboard(token);
              onDataUpdated();
            }}
          />
        )}

        {dashboard && section === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                <p className="text-xs text-blue-100">Total Students</p>
                <p className="text-2xl font-extrabold tabular-nums mt-1">
                  {dashboard.stats.totalStudents}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                <p className="text-xs text-emerald-50">Active Premium</p>
                <p className="text-2xl font-extrabold tabular-nums mt-1">
                  {dashboard.stats.activeSubscriptions}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 text-white">
                <p className="text-xs text-purple-100">Verified UPI Revenue</p>
                <p className="text-2xl font-extrabold tabular-nums mt-1">
                  ₹{dashboard.stats.verifiedRevenueInr}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white">
                <p className="text-xs text-amber-50">Pending UTR Verifications</p>
                <p className="text-2xl font-extrabold tabular-nums mt-1">
                  {dashboard.stats.pendingPaymentsCount}
                </p>
              </div>
            </div>

            {/* Logged-In Students Live Directory */}
            <div className="p-6 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-white dark:bg-slate-900 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-600" />
                  <span>
                    Logged-In Students ({dashboard.students.length}) · Online Now:{' '}
                    {dashboard.stats.onlineStudentsCount ??
                      (dashboard.loginHistory || []).filter((h) => h.status === 'online').length}
                  </span>
                </h3>
                <button
                  type="button"
                  onClick={() => setSection('users')}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Full Login/Logout History &amp; Students →
                </button>
              </div>
              {dashboard.students.length === 0 ? (
                <p className="text-xs text-slate-500">No students have signed in yet.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {dashboard.students.slice(0, 10).map((stu) => (
                    <div key={stu.id} className="py-2.5 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 dark:text-slate-100">
                          {stu.name}
                          <span className="font-normal text-slate-500 ml-2">
                            Class {stu.classNum} · {stu.board}
                            {stu.stream ? ` · ${stu.stream}` : ''}
                          </span>
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {stu.email ? `${stu.email} · ` : ''}
                          Coins: {stu.coins} · {stu.isPremium ? 'Saathi Pro' : 'Free Tier'}
                          {stu.unlockedBatchIds && stu.unlockedBatchIds.length > 0
                            ? ` · ${stu.unlockedBatchIds.length} Paid Batch(es)`
                            : ''}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono tabular-nums text-[11px] text-slate-500">
                          {stu.lastLoginAt
                            ? `Login: ${new Date(stu.lastLoginAt).toLocaleString()}`
                            : 'Active Profile'}
                        </p>
                        {stu.lastLogoutAt ? (
                          <p className="font-mono tabular-nums text-[11px] text-rose-500 dark:text-rose-400">
                            Logout: {new Date(stu.lastLogoutAt).toLocaleString()}
                          </p>
                        ) : stu.lastLoginAt ? (
                          <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                            Online / Active
                          </p>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Login & Logout History Card in Overview */}
            <div className="p-6 rounded-2xl border border-sky-200 dark:border-sky-800/70 bg-white dark:bg-slate-900 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sky-600" />
                  <span>
                    Recent Student Login &amp; Logout History ({(dashboard.loginHistory || []).length})
                  </span>
                </h3>
                <button
                  type="button"
                  onClick={() => setSection('users')}
                  className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                >
                  Open Complete History Log →
                </button>
              </div>
              {(!dashboard.loginHistory || dashboard.loginHistory.length === 0) ? (
                <p className="text-xs text-slate-500">No login/logout sessions recorded yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                        <th className="py-2 pr-3">Student Name</th>
                        <th className="py-2 pr-3">Gmail</th>
                        <th className="py-2 pr-3">Class &amp; Stream</th>
                        <th className="py-2 pr-3">Login Time</th>
                        <th className="py-2 pr-3">Logout Time</th>
                        <th className="py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {dashboard.loginHistory.slice(0, 8).map((entry) => (
                        <tr key={entry.id}>
                          <td className="py-2.5 pr-3 font-bold text-slate-900 dark:text-slate-100">
                            {entry.name}
                          </td>
                          <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">
                            {entry.email || '—'}
                          </td>
                          <td className="py-2.5 pr-3 text-slate-500">
                            Cl {entry.classNum} · {entry.board}
                            {entry.stream ? ` · ${entry.stream}` : ''}
                          </td>
                          <td className="py-2.5 pr-3 font-mono tabular-nums text-slate-600 dark:text-slate-300">
                            {new Date(entry.loginAt).toLocaleString()}
                          </td>
                          <td className="py-2.5 pr-3 font-mono tabular-nums text-slate-600 dark:text-slate-300">
                            {entry.logoutAt ? new Date(entry.logoutAt).toLocaleString() : 'Active Session'}
                          </td>
                          <td className="py-2.5">
                            <span
                              className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                                entry.status === 'online'
                                  ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              {entry.status === 'online' ? 'Online' : 'Logged Out'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Recent Admin Audit Activity
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {dashboard.auditLogs.slice(0, 6).map((log) => (
                  <div key={log.id} className="py-2.5 flex items-center justify-between gap-4">
                    <div>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">{log.action}</span>
                      <span className="text-slate-500 dark:text-slate-400 ml-2">{log.detail}</span>
                    </div>
                    <span className="font-mono tabular-nums text-slate-400 shrink-0">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {dashboard && section === 'payments' && (
          <div className="space-y-6">
            {/* UPI QR Settings */}
            <form
              onSubmit={handleSaveUpi}
              className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <IndianRupee className="w-5 h-5" />
                <span>Direct UPI QR Code & ID Settings</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Admin UPI ID
                  </label>
                  <input
                    type="text"
                    required
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Merchant Display Name
                  </label>
                  <input
                    type="text"
                    required
                    value={merchantName}
                    onChange={(e) => setMerchantName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <label className="px-4 py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  <span>Upload Custom UPI QR Image</span>
                  <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleQrFileUpload} className="hidden" />
                </label>
                {qrPreview && (
                  <button
                    type="button"
                    onClick={() => setQrPreview(null)}
                    className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                  >
                    Use Auto-Generated Dynamic Amount QR Instead
                  </button>
                )}
                <button
                  type="submit"
                  className={`px-5 py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer ${classTheme.accentBg}`}
                >
                  Save UPI Configuration
                </button>
              </div>
            </form>

            {/* Pending & All Payments Verification Queue */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                UTR Payment Verification Queue
              </h3>
              <div className="space-y-3">
                {dashboard.payments.map((pay) => (
                  <div
                    key={pay.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {pay.studentName} · ₹{pay.amountInr} · {pay.planName}
                      </p>
                      <p className="text-xs font-mono text-slate-600 dark:text-slate-400">
                        UTR: {pay.utr} · App: {pay.upiApp} · Status: {pay.status.toUpperCase()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {pay.status === 'pending' ? (
                        <>
                          <button
                            type="button"
                            onClick={() => void handleVerifyPayment(pay.id, 'approved')}
                            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1 cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Approve & Unlock</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleVerifyPayment(pay.id, 'rejected')}
                            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white flex items-center gap-1 cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        </>
                      ) : (
                        <span className="text-xs font-semibold text-slate-500">
                          Verified {pay.verifiedAt ? new Date(pay.verifiedAt).toLocaleDateString() : ''}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {dashboard && section === 'controls' && (
          <div className="space-y-6">
            {/* Master Module Controls */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Sliders className="w-5 h-5" />
                    <span>Master Feature Control Center</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Control every module in the student app live: Active (Free), Pro Only (UPI Locked), or Off (Hidden/Paused).
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const allEnabled = { ...featureControls.modules };
                      for (const m of MODULE_META) allEnabled[m.key] = 'enabled';
                      const next = { ...featureControls, modules: allEnabled };
                      setFeatureControls(next);
                      void handleSaveFeatureControls(next);
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 cursor-pointer"
                  >
                    Enable All Modules
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleResetFeatureControls()}
                    disabled={savingControls}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Defaults</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSaveFeatureControls()}
                    disabled={savingControls}
                    className={`px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
                  >
                    {savingControls ? 'Saving...' : 'Save All Controls'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {MODULE_META.map((mod) => {
                  const currentMode = featureControls.modules[mod.key];
                  return (
                    <div
                      key={mod.key}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{mod.label}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{mod.desc}</p>
                      </div>
                      <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800">
                        {(
                          [
                            { id: 'enabled', label: 'Active', activeClass: 'bg-emerald-600 text-white' },
                            { id: 'pro', label: 'Pro Only', activeClass: 'bg-amber-600 text-white' },
                            { id: 'disabled', label: 'Off', activeClass: 'bg-rose-600 text-white' },
                          ] as Array<{ id: FeatureControlMode; label: string; activeClass: string }>
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setFeatureControls((prev) => ({
                                ...prev,
                                modules: { ...prev.modules, [mod.key]: opt.id },
                              }))
                            }
                            className={`py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                              currentMode === opt.id
                                ? `${opt.activeClass} shadow-sm`
                                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* AI Tutor Controls + Platform Rules */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Doubt Saathi AI Controls</span>
                </h3>
                <div className="space-y-3 text-xs">
                  {(
                    [
                      { key: 'allowImageUpload', label: 'Allow Question Photo Upload (OCR)' },
                      { key: 'allowVoiceInput', label: 'Allow Voice Input Microphone' },
                      { key: 'allowLongNotes', label: 'Allow Master Mega Detail Long Answers' },
                    ] as const
                  ).map((item) => (
                    <label
                      key={item.key}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer"
                    >
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{item.label}</span>
                      <input
                        type="checkbox"
                        checked={featureControls.aiControls[item.key]}
                        onChange={(e) =>
                          setFeatureControls((prev) => ({
                            ...prev,
                            aiControls: { ...prev.aiControls, [item.key]: e.target.checked },
                          }))
                        }
                        className="w-4 h-4 accent-emerald-600"
                      />
                    </label>
                  ))}

                  <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      Max AI MCQs per Prompt (5–20)
                    </span>
                    <input
                      type="number"
                      min={5}
                      max={20}
                      value={featureControls.aiControls.maxMcqQuestions}
                      onChange={(e) =>
                        setFeatureControls((prev) => ({
                          ...prev,
                          aiControls: {
                            ...prev.aiControls,
                            maxMcqQuestions: Math.min(20, Math.max(5, Number(e.target.value) || 15)),
                          },
                        }))
                      }
                      className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-xs text-center"
                    />
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Platform Classes, Boards & Rewards
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 dark:text-slate-300">
                      Live Notice / Maintenance Banner (optional)
                    </label>
                    <input
                      type="text"
                      value={featureControls.platformControls.maintenanceBanner}
                      onChange={(e) =>
                        setFeatureControls((prev) => ({
                          ...prev,
                          platformControls: { ...prev.platformControls, maintenanceBanner: e.target.value },
                        }))
                      }
                      placeholder="e.g. Class 10 & 12 New 50-Page Notes & Mock Tests Uploaded!"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">Coins & Rewards</span>
                      <input
                        type="checkbox"
                        checked={featureControls.platformControls.enableCoinsAndRewards}
                        onChange={(e) =>
                          setFeatureControls((prev) => ({
                            ...prev,
                            platformControls: { ...prev.platformControls, enableCoinsAndRewards: e.target.checked },
                          }))
                        }
                        className="w-4 h-4 accent-emerald-600"
                      />
                    </label>
                    <div className="flex items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">Coins / Chapter</span>
                      <input
                        type="number"
                        min={0}
                        max={500}
                        value={featureControls.platformControls.chapterCoinReward}
                        onChange={(e) =>
                          setFeatureControls((prev) => ({
                            ...prev,
                            platformControls: {
                              ...prev.platformControls,
                              chapterCoinReward: Math.min(500, Math.max(0, Number(e.target.value) || 0)),
                            },
                          }))
                        }
                        className="w-16 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-center"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700 dark:text-slate-300">Min Class</label>
                      <select
                        value={featureControls.platformControls.minClass}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setFeatureControls((prev) => ({
                            ...prev,
                            platformControls: {
                              ...prev.platformControls,
                              minClass: v,
                              maxClass: Math.max(v, prev.platformControls.maxClass),
                            },
                          }));
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                      >
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((c) => (
                          <option key={c} value={c}>Class {c}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700 dark:text-slate-300">Max Class</label>
                      <select
                        value={featureControls.platformControls.maxClass}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setFeatureControls((prev) => ({
                            ...prev,
                            platformControls: {
                              ...prev.platformControls,
                              maxClass: Math.max(prev.platformControls.minClass, v),
                            },
                          }));
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                      >
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((c) => (
                          <option key={c} value={c}>Class {c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold text-slate-700 dark:text-slate-300">Active Education Boards</label>
                    <div className="flex flex-wrap gap-1.5">
                      {BOARDS.map((b) => {
                        const active = featureControls.platformControls.allowedBoards.includes(b);
                        return (
                          <button
                            key={b}
                            type="button"
                            onClick={() => {
                              setFeatureControls((prev) => {
                                const current = prev.platformControls.allowedBoards;
                                const next = active
                                  ? current.length > 1
                                    ? current.filter((item) => item !== b)
                                    : current
                                  : [...current, b];
                                return {
                                  ...prev,
                                  platformControls: { ...prev.platformControls, allowedBoards: next },
                                };
                              });
                            }}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                              active
                                ? 'bg-indigo-600 text-white border-transparent'
                                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {b}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700 dark:text-slate-300">Cert Min Accuracy %</label>
                      <input
                        type="number"
                        min={40}
                        max={100}
                        value={featureControls.platformControls.certificateMinAccuracy ?? 60}
                        onChange={(e) =>
                          setFeatureControls((prev) => ({
                            ...prev,
                            platformControls: {
                              ...prev.platformControls,
                              certificateMinAccuracy: Math.min(100, Math.max(40, Number(e.target.value) || 60)),
                            },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
                      />
                    </div>
                    <label className="flex items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">Require Chapter Done</span>
                      <input
                        type="checkbox"
                        checked={featureControls.platformControls.requireChapterCompleteForCert ?? true}
                        onChange={(e) =>
                          setFeatureControls((prev) => ({
                            ...prev,
                            platformControls: { ...prev.platformControls, requireChapterCompleteForCert: e.target.checked },
                          }))
                        }
                        className="w-4 h-4 accent-emerald-600"
                      />
                    </label>
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700 dark:text-slate-300">Offline Pack Limit</label>
                      <input
                        type="number"
                        min={1}
                        max={200}
                        value={featureControls.platformControls.offlinePackLimit ?? 25}
                        onChange={(e) =>
                          setFeatureControls((prev) => ({
                            ...prev,
                            platformControls: {
                              ...prev.platformControls,
                              offlinePackLimit: Math.min(200, Math.max(1, Number(e.target.value) || 25)),
                            },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => void handleSaveFeatureControls()}
                disabled={savingControls}
                className={`px-6 py-3 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
              >
                {savingControls ? 'Saving Feature Controls...' : 'Save & Apply All Controls to App'}
              </button>
            </div>
          </div>
        )}

        {dashboard && section === 'moderation' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <p className="text-slate-500">Quiz Attempts Logged</p>
                <p className="text-xl font-extrabold tabular-nums mt-1">{dashboard.quizAttemptsCount ?? 0}</p>
              </div>
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <p className="text-slate-500">Forum Discussions</p>
                <p className="text-xl font-extrabold tabular-nums mt-1">{(dashboard.forumPosts || []).length}</p>
              </div>
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <p className="text-slate-500">Study Groups</p>
                <p className="text-xl font-extrabold tabular-nums mt-1">{(dashboard.studyGroups || []).length}</p>
              </div>
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <p className="text-slate-500">Issued Certificates</p>
                <p className="text-xl font-extrabold tabular-nums mt-1">{(dashboard.issuedCertificates || []).length}</p>
              </div>
            </div>

            {/* Forum Moderation */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Doubt Forum Moderation Queue
              </h3>
              {(dashboard.forumPosts || []).length === 0 ? (
                <p className="text-xs text-slate-500">No forum posts yet.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {(dashboard.forumPosts || []).map((post) => (
                    <div key={post.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1 max-w-2xl">
                        <p className="font-bold text-slate-900 dark:text-slate-100">
                          {post.authorName} · Class {post.classNum} · {post.board} · {post.subject}
                          {post.reportedCount > 0 && (
                            <span className="ml-2 px-2 py-0.5 rounded bg-rose-100 text-rose-700 font-bold">
                              Reports: {post.reportedCount}
                            </span>
                          )}
                          {post.hiddenByAdmin && (
                            <span className="ml-2 px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-bold">
                              Hidden
                            </span>
                          )}
                        </p>
                        <p className="text-slate-600 dark:text-slate-300">{post.question}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => void handleModerateForum(post.id, post.hiddenByAdmin ? 'unhide' : 'hide')}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold cursor-pointer"
                        >
                          {post.hiddenByAdmin ? 'Unhide' : 'Hide'}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleModerateForum(post.id, 'delete')}
                          className="px-3 py-1.5 rounded-lg border border-rose-200 text-rose-600 font-semibold cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Study Groups Moderation */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Peer Study Groups Control
              </h3>
              {(dashboard.studyGroups || []).length === 0 ? (
                <p className="text-xs text-slate-500">No study groups active.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {(dashboard.studyGroups || []).map((grp) => (
                    <div key={grp.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-slate-900 dark:text-slate-100">
                          {grp.name} · Class {grp.classNum} · {grp.board} · {grp.memberIds.length} member(s)
                          {grp.hiddenByAdmin && (
                            <span className="ml-2 px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-bold">
                              Hidden
                            </span>
                          )}
                        </p>
                        <p className="text-slate-500">{grp.goal}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleModerateGroup(grp.id, grp.hiddenByAdmin ? 'unhide' : 'hide')}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold cursor-pointer"
                        >
                          {grp.hiddenByAdmin ? 'Unhide' : 'Hide'}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleModerateGroup(grp.id, 'delete')}
                          className="px-3 py-1.5 rounded-lg border border-rose-200 text-rose-600 font-semibold cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Certificates Verification & Revocation */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Issued Certificates Registry
              </h3>
              {(dashboard.issuedCertificates || []).length === 0 ? (
                <p className="text-xs text-slate-500">No chapter certificates issued yet.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {(dashboard.issuedCertificates || []).map((cert) => (
                    <div key={cert.certificateId} className="py-3 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-slate-900 dark:text-slate-100">
                          {cert.studentName} · {cert.chapterOrCourse} ({cert.subject})
                        </p>
                        <p className="font-mono text-[11px] text-slate-500">
                          ID: {cert.certificateId} · Class {cert.classNum} ({cert.board}) · Accuracy: {cert.accuracyPercent}% · Status: {cert.status.toUpperCase()}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          void handleUpdateCertStatus(cert.certificateId, cert.status === 'valid' ? 'revoked' : 'valid')
                        }
                        className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                          cert.status === 'valid'
                            ? 'border border-rose-200 text-rose-600'
                            : 'border border-emerald-200 text-emerald-700'
                        }`}
                      >
                        {cert.status === 'valid' ? 'Revoke' : 'Restore Valid'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* AI Content Review Queue */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                AI Generated Content Quality Audit ({(dashboard.aiContentReviews || []).length})
              </h3>
              {(dashboard.aiContentReviews || []).length === 0 ? (
                <p className="text-xs text-slate-500">No AI study generations logged yet.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs max-h-96 overflow-y-auto">
                  {(dashboard.aiContentReviews || []).slice(0, 30).map((rev) => (
                    <div key={rev.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5 max-w-2xl">
                        <p className="font-bold text-slate-900 dark:text-slate-100">
                          [{rev.featureType}] {rev.studentName} · Cl {rev.classNum} ({rev.board}) · {rev.subject} ·{' '}
                          <span
                            className={
                              rev.status === 'flagged'
                                ? 'text-rose-600'
                                : rev.status === 'approved'
                                ? 'text-emerald-600'
                                : 'text-amber-600'
                            }
                          >
                            {rev.status.toUpperCase()}
                          </span>
                        </p>
                        <p className="text-slate-500 truncate">{rev.promptPreview}</p>
                        <p className="text-slate-600 dark:text-slate-300 truncate">{rev.outputPreview}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => void handleReviewAiItem(rev.id, 'approved')}
                          className="px-2.5 py-1 rounded-lg border border-emerald-200 text-emerald-700 font-semibold cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleReviewAiItem(rev.id, 'flagged')}
                          className="px-2.5 py-1 rounded-lg border border-rose-200 text-rose-600 font-semibold cursor-pointer"
                        >
                          Flag
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {dashboard && section === 'cms' && (
          <div className="space-y-6">
            {/* Copy-Paste Uploader Type Switcher */}
            <div className="p-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap gap-2">
              {[
                { id: 'notes', label: 'Copy-Paste Notes (50+ Pages)', icon: BookOpen },
                { id: 'mcq', label: 'Copy-Paste 40+ MCQ Quiz', icon: ClipboardList },
                { id: 'pyq', label: 'Copy-Paste PYQ Paper', icon: FileText },
                { id: 'qa', label: 'Copy-Paste Q&A Bank', icon: HelpCircle },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = cmsSubTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCmsSubTab(tab.id as typeof cmsSubTab)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors ${
                      active
                        ? `${classTheme.accentClass} text-white`
                        : 'text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* 1. COPY-PASTE 50+ PAGE TEXT NOTES */}
            {cmsSubTab === 'notes' && (
              <form
                onSubmit={handlePasteNoteUpload}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      Paste 50+ Pages Full Chapter Notes (Up to 600,000 chars)
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Copy-paste complete textbook notes, derivations, formulas & Q&As in one go. Students get a paginated multi-page reader + full .txt download.
                    </p>
                  </div>
                  <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                    ~{Math.max(1, Math.ceil(noteRawText.trim().length / 2600))} Pages · {noteRawText.trim() ? noteRawText.trim().split(/\s+/).length : 0} Words
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <input
                    type="text"
                    required
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    placeholder="Chapter Title (e.g. Light Reflection Complete Notes)"
                    className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                  <input
                    type="text"
                    value={noteSubject}
                    onChange={(e) => setNoteSubject(e.target.value)}
                    placeholder="Subject"
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                  <select
                    value={noteClass}
                    onChange={(e) => setNoteClass(Number(e.target.value))}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((c) => (
                      <option key={c} value={c}>Class {c}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <select
                    value={noteBoard}
                    onChange={(e) => setNoteBoard(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  >
                    <option value="All Boards">All Boards</option>
                    {BOARDS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={1}
                    max={99}
                    value={noteChapterNum}
                    onChange={(e) => setNoteChapterNum(Number(e.target.value) || 1)}
                    placeholder="Chapter #"
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                  <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={noteIsPremium}
                      onChange={(e) => setNoteIsPremium(e.target.checked)}
                      className="w-4 h-4 accent-amber-600"
                    />
                    <span>Pro / Paid Notes Only</span>
                  </label>
                </div>

                <textarea
                  rows={14}
                  required
                  value={noteRawText}
                  onChange={(e) => setNoteRawText(e.target.value)}
                  placeholder="Paste 50+ pages of complete text notes here (headings, paragraphs, bullet points, formulas, solved examples)..."
                  className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs leading-relaxed"
                />

                <button
                  type="submit"
                  disabled={cmsUploading}
                  className={`px-6 py-3 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
                >
                  {cmsUploading ? 'Uploading Notes...' : 'Publish Copy-Pasted Notes Live'}
                </button>
              </form>
            )}

            {/* 2. COPY-PASTE 40+ MCQ QUIZ */}
            {cmsSubTab === 'mcq' && (
              <form
                onSubmit={handlePasteMcqUpload}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      Paste 40+ MCQ Quiz (Up to 250 MCQs at Once — Text or JSON)
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Paste plain numbered MCQs with A) B) C) D) options + Ans: A/B/C/D + optional Exp: explanation, or paste a JSON array.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setMcqRawText(
                        `1. What is the SI unit of electric current?\nA) Volt\nB) Ampere\nC) Ohm\nD) Watt\nAns: B\nExp: Electric current is measured in Ampere (A).\n\n2. Which mirror always forms a virtual, erect and diminished image?\nA) Concave mirror\nB) Plane mirror\nC) Convex mirror\nD) Parabolic mirror\nAns: C\nExp: Convex mirrors diverge rays and always form virtual, diminished images.\n\n3. What is the pH value of pure neutral water at 25°C?\nA) 0\nB) 5\nC) 7\nD) 14\nAns: C\nExp: Neutral solutions have pH = 7.\n\n4. Solve for x: 2x + 6 = 14\nA) 3\nB) 4\nC) 5\nD) 8\nAns: B\nExp: 2x = 8 => x = 4.\n\n5. Which gas is released during photosynthesis?\nA) Carbon dioxide\nB) Nitrogen\nC) Oxygen\nD) Methane\nAns: C\nExp: Plants release O2 during photolysis of water.`
                      )
                    }
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Load 5-MCQ Format Sample
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <select
                    value={mcqClass}
                    onChange={(e) => setMcqClass(Number(e.target.value))}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((c) => (
                      <option key={c} value={c}>Class {c}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={mcqSubject}
                    onChange={(e) => setMcqSubject(e.target.value)}
                    placeholder="Subject"
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                  <input
                    type="text"
                    value={mcqTopic}
                    onChange={(e) => setMcqTopic(e.target.value)}
                    placeholder="Chapter / Topic"
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                  <select
                    value={mcqDifficulty}
                    onChange={(e) => setMcqDifficulty(e.target.value as 'Easy' | 'Medium' | 'Hard')}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                <textarea
                  rows={14}
                  required
                  value={mcqRawText}
                  onChange={(e) => setMcqRawText(e.target.value)}
                  placeholder={`Paste 40+ to 250 MCQs here:\n\n1. Question text here?\nA) Option 1\nB) Option 2\nC) Option 3\nD) Option 4\nAns: B\nExp: Short explanation here.`}
                  className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-xs leading-relaxed"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Estimated Questions Detected:{' '}
                    <strong className="text-slate-900 dark:text-slate-100">
                      {(mcqRawText.match(/(?:^|\n)\s*(?:Q\.?\s*)?\d+[.)]/g) || []).length}
                    </strong>
                  </span>
                  <button
                    type="submit"
                    disabled={cmsUploading}
                    className={`px-6 py-3 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
                  >
                    {cmsUploading ? 'Parsing & Uploading...' : 'Upload All MCQs to Quiz Bank'}
                  </button>
                </div>
              </form>
            )}

            {/* 3. COPY-PASTE PYQ PAPER */}
            {cmsSubTab === 'pyq' && (
              <form
                onSubmit={handlePastePyqUpload}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    Paste Full Previous Year Question Paper (PYQ)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Paste full board question papers with Q1, Q2... and Solution / Ans sections. Automatically parsed into the 10-Yr PYQ Vault.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={pyqTitle}
                    onChange={(e) => setPyqTitle(e.target.value)}
                    placeholder="Paper Title (e.g. CBSE Class 10 Science Set-1)"
                    className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                  <input
                    type="number"
                    min={2005}
                    max={2030}
                    value={pyqYear}
                    onChange={(e) => setPyqYear(Number(e.target.value) || 2025)}
                    placeholder="Year"
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  <select
                    value={pyqBoard}
                    onChange={(e) => setPyqBoard(e.target.value as BoardName)}
                    className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  >
                    {BOARDS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                  <select
                    value={pyqClass}
                    onChange={(e) => setPyqClass(Number(e.target.value))}
                    className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((c) => (
                      <option key={c} value={c}>Class {c}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={pyqSubject}
                    onChange={(e) => setPyqSubject(e.target.value)}
                    placeholder="Subject"
                    className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <input
                    type="number"
                    min={10}
                    max={200}
                    value={pyqMarks}
                    onChange={(e) => setPyqMarks(Number(e.target.value) || 80)}
                    placeholder="Marks"
                    className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <label className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pyqIsPremium}
                      onChange={(e) => setPyqIsPremium(e.target.checked)}
                      className="w-4 h-4 accent-amber-600"
                    />
                    <span>Pro Only</span>
                  </label>
                </div>

                <textarea
                  rows={12}
                  required
                  value={pyqRawText}
                  onChange={(e) => setPyqRawText(e.target.value)}
                  placeholder={`Paste PYQ questions & solutions:\n\nQ1. State Ohm's Law and draw its V-I graph. [3 Marks]\nSolution: At constant temperature, V is directly proportional to I (V = IR).\n\nQ2. Balance the equation Fe + H2O -> Fe3O4 + H2. [2 Marks]\nSolution: 3Fe + 4H2O -> Fe3O4 + 4H2.`}
                  className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs leading-relaxed"
                />

                <button
                  type="submit"
                  disabled={cmsUploading}
                  className={`px-6 py-3 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
                >
                  {cmsUploading ? 'Uploading PYQ...' : 'Publish PYQ Paper Live'}
                </button>
              </form>
            )}

            {/* 4. COPY-PASTE QUESTION & ANSWER BANK */}
            {cmsSubTab === 'qa' && (
              <form
                onSubmit={handlePasteQaUpload}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    Paste Question & Answer Bank (Subjective / Long Q&A)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Paste important short & long Q&As using Q1./Question: and Ans:/Answer: format. Appears inside Library → Q&A Bank.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={qaTitle}
                    onChange={(e) => setQaTitle(e.target.value)}
                    placeholder="Q&A Bank Title (e.g. Ch 1 Chemical Reactions Q&A)"
                    className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                  <input
                    type="text"
                    value={qaTopic}
                    onChange={(e) => setQaTopic(e.target.value)}
                    placeholder="Topic"
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <select
                    value={qaClass}
                    onChange={(e) => setQaClass(Number(e.target.value))}
                    className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((c) => (
                      <option key={c} value={c}>Class {c}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={qaSubject}
                    onChange={(e) => setQaSubject(e.target.value)}
                    placeholder="Subject"
                    className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <select
                    value={qaBoard}
                    onChange={(e) => setQaBoard(e.target.value)}
                    className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  >
                    <option value="All Boards">All Boards</option>
                    {BOARDS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                  <label className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={qaIsPremium}
                      onChange={(e) => setQaIsPremium(e.target.checked)}
                      className="w-4 h-4 accent-amber-600"
                    />
                    <span>Pro Only</span>
                  </label>
                </div>

                <textarea
                  rows={12}
                  required
                  value={qaRawText}
                  onChange={(e) => setQaRawText(e.target.value)}
                  placeholder={`Paste Question & Answers here:\n\nQ1. Why should a magnesium ribbon be cleaned before burning in air?\nAns: Magnesium gets covered with a layer of basic magnesium carbonate, so cleaning removes the oxide layer for smooth burning.\n\nQ2. Define exothermic reaction with one example.\nAns: A reaction that releases heat energy, e.g., CaO + H2O -> Ca(OH)2 + Heat.`}
                  className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs leading-relaxed"
                />

                <button
                  type="submit"
                  disabled={cmsUploading}
                  className={`px-6 py-3 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
                >
                  {cmsUploading ? 'Uploading Q&A Bank...' : 'Publish Q&A Bank Live'}
                </button>
              </form>
            )}

            {/* Uploaded Content Manager */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Manage Uploaded CMS Library
                </h3>
                <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs">
                  {[
                    { id: 'notes', label: `Notes (${dashboard.customNotes.length})` },
                    { id: 'pyq', label: `PYQs (${(dashboard.customPyqs || []).length})` },
                    { id: 'qa', label: `Q&A (${(dashboard.customQas || []).length})` },
                    { id: 'mcq', label: `MCQs (${dashboard.customMcqs.length})` },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setManageListTab(t.id as typeof manageListTab)}
                      className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                        manageListTab === t.id
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {manageListTab === 'notes' && (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {dashboard.customNotes.length === 0 ? (
                    <p className="py-3 text-slate-500">No custom notes uploaded yet.</p>
                  ) : (
                    dashboard.customNotes.map((n) => (
                      <div key={n.id} className="py-3 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-slate-900 dark:text-slate-100">{n.title}</p>
                          <p className="text-slate-500">
                            {n.subject} · Class {n.classRange[0]} · ~{n.estimatedPages || 1} pages · {n.isPremium ? 'Pro' : 'Free'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDeleteContent('note', n.id)}
                          className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}

              {manageListTab === 'pyq' && (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {(dashboard.customPyqs || []).length === 0 ? (
                    <p className="py-3 text-slate-500">No custom PYQ papers uploaded yet.</p>
                  ) : (
                    (dashboard.customPyqs || []).map((p) => (
                      <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-slate-900 dark:text-slate-100">{p.title}</p>
                          <p className="text-slate-500">
                            {p.board} · {p.year} · Class {p.classNum} · {p.questions.length} Qs
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDeleteContent('pyq', p.id)}
                          className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}

              {manageListTab === 'qa' && (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {(dashboard.customQas || []).length === 0 ? (
                    <p className="py-3 text-slate-500">No custom Q&A banks uploaded yet.</p>
                  ) : (
                    (dashboard.customQas || []).map((q) => (
                      <div key={q.id} className="py-3 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-slate-900 dark:text-slate-100">{q.title}</p>
                          <p className="text-slate-500">
                            {q.subject} · Class {q.classNum} · {q.questions.length} Q&As
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDeleteContent('qa', q.id)}
                          className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}

              {manageListTab === 'mcq' && (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs max-h-72 overflow-y-auto">
                  {dashboard.customMcqs.length === 0 ? (
                    <p className="py-3 text-slate-500">No custom MCQs uploaded yet.</p>
                  ) : (
                    dashboard.customMcqs.slice(0, 60).map((m) => (
                      <div key={m.id} className="py-2.5 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">{m.question}</p>
                          <p className="text-slate-500">
                            Class {m.classNum} · {m.subject} · Ans: {String.fromCharCode(65 + m.correctIndex)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDeleteContent('mcq', m.id)}
                          className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {dashboard && section === 'marketing' && (
          <div className="space-y-6">
            {/* Live Plan Pricing Editor */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Live Subscription Plan Pricing Manager
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {dashboard.plans.map((pl) => {
                  const edit = planEdits[pl.id] || {
                    name: pl.name,
                    priceInr: pl.priceInr,
                    originalPriceInr: pl.originalPriceInr,
                  };
                  return (
                    <div key={pl.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5 text-xs">
                      <input
                        type="text"
                        value={edit.name}
                        onChange={(e) =>
                          setPlanEdits((prev) => ({
                            ...prev,
                            [pl.id]: { ...edit, name: e.target.value },
                          }))
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[11px] text-slate-500">Sale ₹</label>
                          <input
                            type="number"
                            min={0}
                            value={edit.priceInr}
                            onChange={(e) =>
                              setPlanEdits((prev) => ({
                                ...prev,
                                [pl.id]: { ...edit, priceInr: Number(e.target.value) || 0 },
                              }))
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-slate-500">MRP ₹</label>
                          <input
                            type="number"
                            min={0}
                            value={edit.originalPriceInr}
                            onChange={(e) =>
                              setPlanEdits((prev) => ({
                                ...prev,
                                [pl.id]: { ...edit, originalPriceInr: Number(e.target.value) || 0 },
                              }))
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleSavePlanPrice(pl.id)}
                        className={`w-full py-2 rounded-lg text-xs font-semibold text-white cursor-pointer ${classTheme.accentBg}`}
                      >
                        Save Price
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Discount Coupon Manager
                </h3>
                <form onSubmit={handleCreateCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="CODE (e.g. DIWALI40)"
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-xs"
                  />
                  <input
                    type="number"
                    min={5}
                    max={90}
                    value={couponPct}
                    onChange={(e) => setCouponPct(Number(e.target.value))}
                    className="w-20 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-xs"
                  />
                  <button type="submit" className={`px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer ${classTheme.accentBg}`}>
                    Add
                  </button>
                </form>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {dashboard.coupons.map((c) => (
                    <div key={c.code} className="py-2.5 flex items-center justify-between">
                      <span className="font-mono font-bold text-slate-900 dark:text-slate-100">{c.code} · {c.discountPercent}% off</span>
                      <button
                        type="button"
                        onClick={async () => {
                          if (!token) return;
                          await fetch(apiUrl(`/api/admin/coupons/${c.code}`), { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
                          await loadDashboard(token);
                          onDataUpdated();
                        }}
                        className="text-rose-500 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  <span>Send Push Notification</span>
                </h3>
                <form onSubmit={handleSendNotif} className="space-y-3">
                  <input
                    type="text"
                    value={notifTitle}
                    onChange={(e) => setNotifTitle(e.target.value)}
                    placeholder="Notification Title"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <input
                    type="text"
                    value={notifMessage}
                    onChange={(e) => setNotifMessage(e.target.value)}
                    placeholder="Message body..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <div className="flex gap-2">
                    <select
                      value={notifTarget}
                      onChange={(e) => setNotifTarget(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                    >
                      <option value="all">All Classes</option>
                      {Array.from({ length: 12 }, (_, i) => i + 1).map((c) => (
                        <option key={c} value={String(c)}>Class {c}</option>
                      ))}
                    </select>
                    <button type="submit" className={`flex-1 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer ${classTheme.accentBg}`}>
                      Broadcast Alert
                    </button>
                  </div>
                </form>

                <form onSubmit={handleCreateBanner} className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Home Screen Banner Manager</p>
                  <input
                    type="text"
                    value={bannerTitle}
                    onChange={(e) => setBannerTitle(e.target.value)}
                    placeholder="Banner headline"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <input
                    type="text"
                    value={bannerSubtitle}
                    onChange={(e) => setBannerSubtitle(e.target.value)}
                    placeholder="Banner subtitle"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <button type="submit" className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 cursor-pointer">
                    Add Home Banner
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {dashboard && section === 'users' && (
          <div className="space-y-6">
            {/* Hidden Support Routing & Security Controls */}
            <form
              onSubmit={handleSaveSupportConfig}
              className="p-6 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/40 dark:bg-slate-900 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-emerald-600" />
                  <span>Hidden WhatsApp Support & Admin Passcode</span>
                </h3>
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  {dashboard.whatsappConfigured ? 'WhatsApp Routing Active (Number Hidden)' : 'Not Configured'}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                For privacy, the support WhatsApp number is stored write-only on the server and never shown anywhere in the student UI, APK bundle, or dashboard responses.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="password"
                  autoComplete="off"
                  value={newWaNumber}
                  onChange={(e) => setNewWaNumber(e.target.value)}
                  placeholder="Update hidden WhatsApp number (10 digits)"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
                <input
                  type="password"
                  autoComplete="new-password"
                  value={newAdminPass}
                  onChange={(e) => setNewAdminPass(e.target.value)}
                  placeholder="Rotate admin passcode (6+ chars, optional)"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 cursor-pointer"
              >
                Save Private Support & Security
              </button>
            </form>

            {/* Student Support Tickets Inbox */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Recent Student Support Requests ({dashboard.supportTickets.length})
              </h3>
              {dashboard.supportTickets.length === 0 ? (
                <p className="text-xs text-slate-500">No student support tickets logged yet.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {dashboard.supportTickets.slice(0, 12).map((tk) => (
                    <div key={tk.id} className="py-3 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-900 dark:text-slate-100">
                          {tk.studentName} · Class {tk.classNum} ({tk.board}) · {tk.category}
                        </span>
                        <span className="font-mono text-slate-400">
                          {new Date(tk.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300">{tk.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Complete Persistent Student Login & Logout History Log */}
            <div className="p-6 rounded-2xl border border-sky-200 dark:border-sky-800/70 bg-white dark:bg-slate-900 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-sky-600" />
                    <span>
                      Student Login &amp; Logout History ({(dashboard.loginHistory || []).length})
                    </span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Permanent record of every student Sign-In and Sign-Out (Name, Gmail, Date &amp; Time, Stream &amp; Status).
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={historySearch}
                    onChange={(e) => setHistorySearch(e.target.value)}
                    placeholder="Search name, Gmail, class, stream..."
                    className="w-full sm:w-auto px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:min-w-[200px]"
                  />
                  <select
                    value={historyStatusFilter}
                    onChange={(e) => setHistoryStatusFilter(e.target.value as 'all' | 'online' | 'logged_out')}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                  >
                    <option value="all">All Status</option>
                    <option value="online">Online Now</option>
                    <option value="logged_out">Logged Out</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => downloadLoginHistoryCsv(dashboard.loginHistory || [])}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {(() => {
                const q = historySearch.trim().toLowerCase();
                const filteredHistory = (dashboard.loginHistory || []).filter((item) => {
                  const stOk = historyStatusFilter === 'all' || item.status === historyStatusFilter;
                  const qOk =
                    !q ||
                    item.name.toLowerCase().includes(q) ||
                    (item.email || '').toLowerCase().includes(q) ||
                    `class ${item.classNum}`.includes(q) ||
                    item.board.toLowerCase().includes(q) ||
                    (item.stream || '').toLowerCase().includes(q);
                  return stOk && qOk;
                });

                if (filteredHistory.length === 0) {
                  return (
                    <p className="text-xs text-slate-500 py-3">
                      No matching student login/logout records found.
                    </p>
                  );
                }

                return (
                  <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="sticky top-0 bg-white dark:bg-slate-900 z-10">
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                          <th className="py-2.5 pr-3">Name</th>
                          <th className="py-2.5 pr-3">Gmail</th>
                          <th className="py-2.5 pr-3">Class · Board · Stream</th>
                          <th className="py-2.5 pr-3">Login Date &amp; Time</th>
                          <th className="py-2.5 pr-3">Logout Date &amp; Time</th>
                          <th className="py-2.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {filteredHistory.map((item) => (
                          <tr key={item.id}>
                            <td className="py-2.5 pr-3 font-bold text-slate-900 dark:text-slate-100">
                              {item.name}
                            </td>
                            <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">
                              {item.email || '—'}
                            </td>
                            <td className="py-2.5 pr-3 text-slate-500 dark:text-slate-400">
                              Cl {item.classNum} · {item.board}
                              {item.stream ? ` · ${item.stream}` : ''}
                            </td>
                            <td className="py-2.5 pr-3 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                              {new Date(item.loginAt).toLocaleString()}
                            </td>
                            <td className="py-2.5 pr-3 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                              {item.logoutAt ? (
                                new Date(item.logoutAt).toLocaleString()
                              ) : (
                                <span className="text-emerald-600 dark:text-emerald-400 font-sans font-semibold">
                                  Active (Not Signed Out)
                                </span>
                              )}
                            </td>
                            <td className="py-2.5">
                              <span
                                className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                                  item.status === 'online'
                                    ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                                }`}
                              >
                                {item.status === 'online' ? 'Online' : 'Logged Out'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </div>

            {/* Student Accounts */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  <span>Logged-In Students &amp; Access Control ({dashboard.students.length})</span>
                </h3>
                <input
                  type="text"
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Search student name, email, class..."
                  className="w-full sm:w-auto px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:min-w-[230px]"
                />
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {dashboard.students
                  .filter((stu) => {
                    const q = studentSearch.trim().toLowerCase();
                    if (!q) return true;
                    return (
                      stu.name.toLowerCase().includes(q) ||
                      (stu.email || '').toLowerCase().includes(q) ||
                      `class ${stu.classNum}`.includes(q) ||
                      stu.board.toLowerCase().includes(q) ||
                      (stu.stream || '').toLowerCase().includes(q)
                    );
                  })
                  .map((stu) => (
                    <div key={stu.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="font-bold text-slate-900 dark:text-slate-100">
                          {stu.name} · Class {stu.classNum} · {stu.board}
                          {stu.stream ? ` · ${stu.stream} Stream` : ''}
                        </p>
                        <p className="text-slate-500">
                          {stu.email ? `${stu.email} · ` : ''}
                          Coins: {stu.coins} · Streak: {stu.streakDays}d · {stu.isPremium ? 'Premium Active' : 'Free Tier'}
                          {stu.unlockedBatchIds && stu.unlockedBatchIds.length > 0
                            ? ` · ${stu.unlockedBatchIds.length} Paid Batch(es)`
                            : ''}
                          {stu.blocked ? ' · BLOCKED' : ''}
                        </p>
                        {(stu.lastLoginAt || stu.lastLogoutAt) && (
                          <p className="text-[11px] font-mono text-slate-400">
                            {stu.lastLoginAt ? `Login: ${new Date(stu.lastLoginAt).toLocaleString()}` : ''}
                            {stu.lastLogoutAt
                              ? ` · Logout: ${new Date(stu.lastLogoutAt).toLocaleString()}`
                              : stu.lastLoginAt
                              ? ' · Currently Active'
                              : ''}
                            {typeof stu.loginCount === 'number' ? ` · Logins: ${stu.loginCount}` : ''}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleToggleUser(stu.id, 'isPremium')}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold cursor-pointer"
                        >
                          {stu.isPremium ? 'Revoke Pro' : 'Grant Pro'}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleToggleUser(stu.id, 'blocked')}
                          className="px-3 py-1.5 rounded-lg border border-rose-200 dark:border-rose-800 text-rose-600 font-semibold cursor-pointer"
                        >
                          {stu.blocked ? 'Unblock' : 'Block'}
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {section === 'blueprint' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Flutter Mobile Architecture (lib/)
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(flutterStructureSnippet);
                    setCopiedSnippet('struct');
                    setTimeout(() => setCopiedSnippet(null), 1500);
                  }}
                  className="text-xs font-semibold text-sky-600 dark:text-sky-400 flex items-center gap-1 cursor-pointer"
                >
                  {copiedSnippet === 'struct' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSnippet === 'struct' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto">
                {flutterStructureSnippet}
              </pre>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Flutter Direct UPI Deep Link Dart Snippet
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(flutterUpiSnippet);
                    setCopiedSnippet('upi');
                    setTimeout(() => setCopiedSnippet(null), 1500);
                  }}
                  className="text-xs font-semibold text-sky-600 dark:text-sky-400 flex items-center gap-1 cursor-pointer"
                >
                  {copiedSnippet === 'upi' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSnippet === 'upi' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto">
                {flutterUpiSnippet}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
