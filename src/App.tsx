import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  ClipboardCheck,
  Crown,
  GraduationCap,
  Home,
  Layers,
  Lock,
  LogOut,
  MessageCircle,
  Moon,
  Palette,
  Pencil,
  Sparkles,
  Sun,
  UserCheck,
  X,
} from 'lucide-react';
import {
  BOARDS,
  CLASS_THEMES,
  INITIAL_MCQS,
  INITIAL_NOTES,
  INITIAL_PYQS,
  STREAMS,
  UI_COPY,
} from './data/curriculum.ts';
import { getScreenTheme, SCREEN_THEMES } from './data/screenThemes.ts';
import {
  auth,
  recordStudentLoginSession,
  recordStudentLogoutSession,
  signOutStudent,
  syncGoogleStudentProfile,
  updateFirestoreStudentPrefs,
} from './firebase.ts';
import { apiUrl } from './lib/api.ts';
import { AuthGateway } from './components/AuthGateway.tsx';
import { HomeHub } from './components/HomeHub.tsx';
import { DoubtSaathiView } from './components/DoubtSaathiView.tsx';
import { LibraryView } from './components/LibraryView.tsx';
import { PracticeToolsView } from './components/PracticeToolsView.tsx';
import { AllFeaturesDirectoryView } from './components/AllFeaturesDirectoryView.tsx';
import { DirectUpiPremiumView } from './components/DirectUpiPremiumView.tsx';
import { AdminDashboardView } from './components/AdminDashboardView.tsx';
import { SupportModal } from './components/SupportModal.tsx';
import { SocialLinksBar } from './components/SocialLinksBar.tsx';
import type {
  AcademicStream,
  BannerItem,
  BoardName,
  ChapterNote,
  DoubtAutoQuery,
  FeatureControlConfig,
  FeatureDeepLink,
  LanguageMode,
  McqQuestion,
  NavTab,
  NotificationItem,
  PaidBatch,
  PaymentRecord,
  PracticeToolId,
  PyqPaper,
  QaItem,
  StudentAccount,
  SubscriptionPlan,
  UpiConfig,
} from './types.ts';

const AdvancedLearningHub = React.lazy(() =>
  import('./components/AdvancedLearningHub.tsx').then((m) => ({ default: m.AdvancedLearningHub }))
);

interface OfflineQuizQueueItem {
  studentId: string;
  subject: string;
  chapter: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  correct: boolean;
  timeSpentSec: number;
  createdAt: string;
}

const OFFLINE_QUIZ_QUEUE_KEY = 'saathi_offline_quiz_queue';

const DEFAULT_FEATURE_CONTROLS: FeatureControlConfig = {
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
    paidBatches: 'enabled',
    directUpiPremium: 'enabled',
    whatsappSupport: 'enabled',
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

const DEFAULT_PROFILES: StudentAccount[] = [
  {
    id: 'stu-aarav',
    name: 'Aarav Sharma',
    classNum: 10,
    board: 'CBSE',
    stream: 'Science',
    isPremium: false,
    premiumPlanName: null,
    premiumExpiresAt: null,
    blocked: false,
    coins: 420,
    streakDays: 7,
    referralCode: 'SAATHI-AARAV10',
    unlockedBatchIds: [],
  },
];

function getOrCreateBrowserSessionId(uid: string): { sessionId: string; isNewSession: boolean } {
  const cleanUid = uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) || 'student';
  const key = `saathi_active_session_${uid}`;
  try {
    const existing = sessionStorage.getItem(key);
    if (existing && /^[a-zA-Z0-9_-]{4,120}$/.test(existing)) {
      return { sessionId: existing, isNewSession: false };
    }
    const created = `sess_${cleanUid}_${Date.now()}`;
    sessionStorage.setItem(key, created);
    return { sessionId: created, isNewSession: true };
  } catch {
    return { sessionId: `sess_${cleanUid}_${Date.now()}`, isNewSession: true };
  }
}

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [studentSession, setStudentSession] = useState<{
    uid: string;
    email: string;
    displayName: string;
    photoURL?: string;
  } | null>(null);
  const [adminSession, setAdminSession] = useState<{
    token: string;
    role: string;
    userId: string;
  } | null>(null);

  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [tabHistory, setTabHistory] = useState<NavTab[]>([]);
  const [language, setLanguage] = useState<LanguageMode>('en');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [fontScale, setFontScale] = useState<'normal' | 'large'>('normal');
  const [screenThemeId, setScreenThemeId] = useState<string>(() => {
    try {
      return localStorage.getItem('saathi_screen_theme') || 'ocean';
    } catch {
      return 'ocean';
    }
  });
  const [showThemePicker, setShowThemePicker] = useState(false);
  const screenTheme = getScreenTheme(screenThemeId);

  // Student profiles & selection
  const [profiles, setProfiles] = useState<StudentAccount[]>(() => {
    try {
      const saved = localStorage.getItem('saathi_profiles');
      return saved ? (JSON.parse(saved) as StudentAccount[]) : DEFAULT_PROFILES;
    } catch {
      return DEFAULT_PROFILES;
    }
  });
  const [activeProfileId, setActiveProfileId] = useState<string>(profiles[0]?.id || 'stu-aarav');
  const currentStudent =
    profiles.find((p) => p.id === activeProfileId) || profiles[0] || DEFAULT_PROFILES[0];
  const classTheme = CLASS_THEMES.find((c) => c.classNum === currentStudent.classNum) || CLASS_THEMES[9];

  // App state synced with backend
  const [upiConfig, setUpiConfig] = useState<UpiConfig>({
    upiId: 'educationssaathi@upi',
    merchantName: 'Educations Saathi Learning',
    qrImageDataUrl: null,
  });
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [batches, setBatches] = useState<PaidBatch[]>([]);
  const [banners, setBanners] = useState<BannerItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [featuredCoupons, setFeaturedCoupons] = useState<Array<{ code: string; label: string; discountPercent: number }>>([]);
  const [customNotes, setCustomNotes] = useState<ChapterNote[]>([]);
  const [customPyqs, setCustomPyqs] = useState<PyqPaper[]>([]);
  const [customMcqs, setCustomMcqs] = useState<McqQuestion[]>([]);
  const [customQas, setCustomQas] = useState<QaItem[]>([]);
  const [featureControls, setFeatureControls] = useState<FeatureControlConfig>(DEFAULT_FEATURE_CONTROLS);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);

  // Learning & offline state
  const [selectedNote, setSelectedNote] = useState<ChapterNote | null>(null);
  const [practiceTool, setPracticeTool] = useState<PracticeToolId>('mock');
  const [featureDeepLink, setFeatureDeepLink] = useState<FeatureDeepLink | null>(null);
  const [doubtAutoQuery, setDoubtAutoQuery] = useState<DoubtAutoQuery | null>(null);
  const [completedChapterIds, setCompletedChapterIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('saathi_completed');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [offlineNoteIds, setOfflineNoteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('saathi_offline');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [bookmarks, setBookmarks] = useState<Array<{ id: string; title: string; content: string; createdAt: string }>>(() => {
    try {
      const saved = localStorage.getItem('saathi_bookmarks');
      return saved ? (JSON.parse(saved) as Array<{ id: string; title: string; content: string; createdAt: string }>) : [];
    } catch {
      return [];
    }
  });
  const [offlineQuizQueue, setOfflineQuizQueue] = useState<OfflineQuizQueueItem[]>(() => {
    try {
      const saved = localStorage.getItem(OFFLINE_QUIZ_QUEUE_KEY);
      return saved ? (JSON.parse(saved) as OfflineQuizQueueItem[]) : [];
    } catch {
      return [];
    }
  });

  // Modals / Drawers
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [infoModal, setInfoModal] = useState<'about' | 'privacy' | 'feedback' | null>(null);
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');

  // Optional App PIN lock
  const [appPin, setAppPin] = useState<string | null>(() => localStorage.getItem('saathi_pin'));
  const [pinLocked, setPinLocked] = useState<boolean>(Boolean(localStorage.getItem('saathi_pin')));
  const [pinEntry, setPinEntry] = useState('');
  const [pinError, setPinError] = useState(false);

  // Post-Google-Login Student Name Entry / Profile Confirmation
  const [showNameOnboarding, setShowNameOnboarding] = useState(false);
  const [studentNameDraft, setStudentNameDraft] = useState('');
  const [studentClassDraft, setStudentClassDraft] = useState(10);
  const [studentBoardDraft, setStudentBoardDraft] = useState<BoardName>('CBSE');
  const [studentStreamDraft, setStudentStreamDraft] = useState<AcademicStream>('Science');
  const [nameError, setNameError] = useState<string | null>(null);
  const [savingStudentName, setSavingStudentName] = useState(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('saathi_screen_theme', screenThemeId);
    } catch {
      // Ignore storage quota restrictions
    }
  }, [screenThemeId]);

  // Persist client study preferences
  useEffect(() => {
    try {
      localStorage.setItem('saathi_profiles', JSON.stringify(profiles));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [profiles]);

  useEffect(() => {
    try {
      localStorage.setItem('saathi_completed', JSON.stringify(completedChapterIds));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [completedChapterIds]);

  useEffect(() => {
    try {
      localStorage.setItem('saathi_offline', JSON.stringify(offlineNoteIds));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [offlineNoteIds]);

  useEffect(() => {
    try {
      localStorage.setItem('saathi_bookmarks', JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(OFFLINE_QUIZ_QUEUE_KEY, JSON.stringify(offlineQuizQueue));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [offlineQuizQueue]);

  const handleFlushOfflineSync = useCallback(async () => {
    let queue: OfflineQuizQueueItem[] = [];
    try {
      const raw = localStorage.getItem(OFFLINE_QUIZ_QUEUE_KEY);
      queue = raw ? (JSON.parse(raw) as OfflineQuizQueueItem[]) : [];
    } catch {
      queue = [];
    }
    if (queue.length === 0) return;
    const remaining: OfflineQuizQueueItem[] = [];
    for (const item of queue) {
      try {
        const resp = await fetch(apiUrl(`/api/student/${encodeURIComponent(item.studentId)}/quiz-attempt`), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item),
        });
        if (!resp.ok) {
          remaining.push(item);
        }
      } catch {
        remaining.push(item);
      }
    }
    setOfflineQuizQueue(remaining);
  }, []);

  useEffect(() => {
    const onOnline = () => {
      void handleFlushOfflineSync();
    };
    window.addEventListener('online', onOnline);
    if (typeof navigator !== 'undefined' && navigator.onLine) {
      void handleFlushOfflineSync();
    }
    return () => window.removeEventListener('online', onOnline);
  }, [handleFlushOfflineSync]);

  const handleQueueOrSyncQuizAttempt = useCallback(
    async (item: {
      subject: string;
      chapter: string;
      topic: string;
      difficulty: 'Easy' | 'Medium' | 'Hard';
      correct: boolean;
      timeSpentSec: number;
    }) => {
      const payload: OfflineQuizQueueItem = {
        studentId: currentStudent.id,
        ...item,
        createdAt: new Date().toISOString(),
      };
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setOfflineQuizQueue((prev) => [...prev.slice(-99), payload]);
        return;
      }
      try {
        const resp = await fetch(apiUrl(`/api/student/${encodeURIComponent(currentStudent.id)}/quiz-attempt`), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item),
        });
        if (!resp.ok) {
          setOfflineQuizQueue((prev) => [...prev.slice(-99), payload]);
        }
      } catch {
        setOfflineQuizQueue((prev) => [...prev.slice(-99), payload]);
      }
    },
    [currentStudent.id]
  );

  const fetchBootstrapAndStudent = useCallback(async () => {
    try {
      const [bootResp, stuResp] = await Promise.all([
        fetch(apiUrl('/api/bootstrap')),
        fetch(apiUrl(`/api/student/${encodeURIComponent(currentStudent.id)}`)),
      ]);
      if (bootResp.ok) {
        const boot = (await bootResp.json()) as {
          upiConfig: UpiConfig;
          plans: SubscriptionPlan[];
          banners: BannerItem[];
          notifications: NotificationItem[];
          featuredCoupons: Array<{ code: string; label: string; discountPercent: number }>;
          customNotes: ChapterNote[];
          customPyqs: PyqPaper[];
          customMcqs: McqQuestion[];
          customQas?: QaItem[];
          batches?: PaidBatch[];
          featureControls?: FeatureControlConfig;
        };
        setUpiConfig(boot.upiConfig);
        setPlans(boot.plans);
        setBatches(boot.batches || []);
        setBanners(boot.banners);
        setNotifications(boot.notifications);
        setFeaturedCoupons(boot.featuredCoupons);
        setCustomNotes(boot.customNotes || []);
        setCustomPyqs(boot.customPyqs || []);
        setCustomMcqs(boot.customMcqs || []);
        setCustomQas(boot.customQas || []);
        if (boot.featureControls) {
          setFeatureControls(boot.featureControls);
        }
      }
      if (stuResp.ok) {
        const stuData = (await stuResp.json()) as {
          student: StudentAccount | null;
          payments: PaymentRecord[];
        };
        const fetchedPayments = stuData.payments || [];
        setPayments(fetchedPayments);
        const approvedBatchIds = fetchedPayments
          .filter((pay) => pay.status === 'approved' && pay.batchId)
          .map((pay) => pay.batchId as string);
        const latestApprovedPlanPay = fetchedPayments.find(
          (pay) => pay.status === 'approved' && !pay.batchId
        );
        if (stuData.student) {
          setProfiles((prev) =>
            prev.map((p) => {
              if (p.id !== stuData.student!.id) return p;
              const mergedBatches = Array.from(
                new Set([
                  ...(stuData.student!.unlockedBatchIds || []),
                  ...(p.unlockedBatchIds || []),
                  ...approvedBatchIds,
                ])
              );
              const keepPremium =
                stuData.student!.isPremium || Boolean(latestApprovedPlanPay);
              return {
                ...p,
                isPremium: keepPremium,
                premiumPlanName:
                  stuData.student!.premiumPlanName ||
                  latestApprovedPlanPay?.planName ||
                  p.premiumPlanName,
                premiumExpiresAt:
                  stuData.student!.premiumExpiresAt || p.premiumExpiresAt,
                blocked: stuData.student!.blocked,
                unlockedBatchIds: mergedBatches,
              };
            })
          );
        }
      }
    } catch {
      // Offline mode continues cleanly with cached curriculum
    }
  }, [currentStudent.id]);

  useEffect(() => {
    void fetchBootstrapAndStudent();
  }, [fetchBootstrapAndStudent]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setStudentSession(null);
        setAuthReady(true);
        return;
      }

      const fallbackName = user.displayName || user.email?.split('@')[0] || 'Student';
      setStudentSession({
        uid: user.uid,
        email: user.email || '',
        displayName: fallbackName,
        photoURL: user.photoURL || undefined,
      });

      let syncedRecord: {
        uid: string;
        displayName: string;
        classNum: number;
        board: string;
        stream: AcademicStream;
        coins: number;
        streakDays: number;
      } = {
        uid: user.uid,
        displayName: fallbackName,
        classNum: 10,
        board: 'CBSE',
        stream: 'Science',
        coins: 150,
        streakDays: 1,
      };
      try {
        syncedRecord = await syncGoogleStudentProfile(user, { classNum: 10, board: 'CBSE', stream: 'Science' });
      } catch {
        // Continue with Google auth identity if Firestore is temporarily unreachable
      }

      const { sessionId, isNewSession } = getOrCreateBrowserSessionId(user.uid);
      const loginNowIso = new Date().toISOString();
      const deviceInfo =
        typeof navigator !== 'undefined'
          ? `${navigator.platform || 'Web'} Browser`.slice(0, 100)
          : 'Web Browser';

      const nextAccount: StudentAccount = {
        id: syncedRecord.uid,
        name: syncedRecord.displayName,
        email: user.email || '',
        photoURL: user.photoURL || undefined,
        classNum: syncedRecord.classNum,
        board: syncedRecord.board as BoardName,
        stream: syncedRecord.stream || 'Science',
        isPremium: false,
        premiumPlanName: null,
        premiumExpiresAt: null,
        blocked: false,
        coins: syncedRecord.coins,
        streakDays: syncedRecord.streakDays,
        referralCode: `SAATHI-${syncedRecord.uid.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 6)}`,
        lastLoginAt: loginNowIso,
        lastLogoutAt: null,
      };

      setProfiles((prev) => {
        const exists = prev.some((p) => p.id === nextAccount.id);
        return exists
          ? prev.map((p) =>
              p.id === nextAccount.id
                ? {
                    ...p,
                    name: nextAccount.name,
                    email: nextAccount.email,
                    photoURL: nextAccount.photoURL,
                    classNum: nextAccount.classNum,
                    board: nextAccount.board,
                    stream: nextAccount.stream,
                    coins: nextAccount.coins,
                    streakDays: nextAccount.streakDays,
                    lastLoginAt: nextAccount.lastLoginAt,
                    lastLogoutAt: null,
                  }
                : p
            )
          : [nextAccount, ...prev];
      });
      setActiveProfileId(nextAccount.id);
      setStudentNameDraft(nextAccount.name);
      setStudentClassDraft(nextAccount.classNum);
      setStudentBoardDraft(nextAccount.board);
      setStudentStreamDraft(nextAccount.stream || 'Science');

      let confirmedAlready = false;
      try {
        confirmedAlready = localStorage.getItem(`saathi_name_confirmed_${user.uid}`) === '1';
      } catch {
        confirmedAlready = false;
      }
      if (!confirmedAlready) {
        setShowNameOnboarding(true);
      }

      if (isNewSession) {
        void recordStudentLoginSession({
          sessionId,
          studentId: nextAccount.id,
          name: nextAccount.name,
          email: nextAccount.email || '',
          classNum: nextAccount.classNum,
          board: nextAccount.board,
          stream: nextAccount.stream || 'Science',
          loginAt: loginNowIso,
          deviceInfo,
        }).catch(() => {});
      }

      void fetch(apiUrl('/api/student/sync'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...nextAccount,
          sessionId,
          deviceInfo,
          isLoginEvent: isNewSession,
        }),
      }).catch(() => {});

      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  const syncStudentToServer = async (stu: StudentAccount) => {
    try {
      let sessionId: string | undefined;
      if (studentSession?.uid === stu.id) {
        try {
          sessionId = sessionStorage.getItem(`saathi_active_session_${studentSession.uid}`) || undefined;
        } catch {
          sessionId = undefined;
        }
      }
      await fetch(apiUrl('/api/student/sync'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...stu, sessionId }),
      });
    } catch {
      // Offline graceful
    }
  };

  const updateCurrentStudent = (patch: Partial<StudentAccount>) => {
    setProfiles((prev) =>
      prev.map((p) => {
        if (p.id !== currentStudent.id) return p;
        const next = { ...p, ...patch };
        void syncStudentToServer(next);
        if (studentSession && studentSession.uid === next.id) {
          void updateFirestoreStudentPrefs(studentSession.uid, {
            displayName: next.name,
            classNum: next.classNum,
            board: next.board,
            stream: next.stream,
            coins: next.coins,
            streakDays: next.streakDays,
          }).catch(() => {});
        }
        return next;
      })
    );
  };

  const handleSaveStudentNameOnboarding = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = studentNameDraft.trim().slice(0, 80);
    if (cleaned.length < 2) {
      setNameError('Please enter your full student name (minimum 2 characters).');
      return;
    }
    setNameError(null);
    setSavingStudentName(true);
    try {
      const targetId = studentSession?.uid || currentStudent.id;
      const updatedAccount: StudentAccount = {
        ...currentStudent,
        id: targetId,
        name: cleaned,
        email: studentSession?.email || currentStudent.email,
        photoURL: studentSession?.photoURL || currentStudent.photoURL,
        classNum: studentClassDraft,
        board: studentBoardDraft,
        stream: studentStreamDraft,
      };
      setProfiles((prev) => {
        const exists = prev.some((p) => p.id === targetId);
        return exists
          ? prev.map((p) => (p.id === targetId ? { ...p, ...updatedAccount } : p))
          : [updatedAccount, ...prev];
      });
      let activeSessId: string | undefined;
      if (studentSession) {
        setStudentSession((prev) => (prev ? { ...prev, displayName: cleaned } : prev));
        try {
          localStorage.setItem(`saathi_name_confirmed_${studentSession.uid}`, '1');
        } catch {
          // Ignore storage error
        }
        activeSessId = getOrCreateBrowserSessionId(studentSession.uid).sessionId;
        await updateFirestoreStudentPrefs(studentSession.uid, {
          displayName: cleaned,
          classNum: studentClassDraft,
          board: studentBoardDraft,
          stream: studentStreamDraft,
        }).catch(() => {});
        await recordStudentLoginSession({
          sessionId: activeSessId,
          studentId: studentSession.uid,
          name: cleaned,
          email: studentSession.email || '',
          classNum: studentClassDraft,
          board: studentBoardDraft,
          stream: studentStreamDraft,
          loginAt: updatedAccount.lastLoginAt || new Date().toISOString(),
        }).catch(() => {});
      }
      await fetch(apiUrl('/api/student/sync'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...updatedAccount,
          sessionId: activeSessId,
          isLoginEvent: false,
        }),
      }).catch(() => {});
      setShowNameOnboarding(false);
    } finally {
      setSavingStudentName(false);
    }
  };

  const handleEarnCoins = useCallback(
    (amount: number) => {
      if (!featureControls.platformControls.enableCoinsAndRewards || amount <= 0) return;
      setProfiles((prev) =>
        prev.map((p) => {
          if (p.id !== currentStudent.id) return p;
          const nextCoins = p.coins + amount;
          if (studentSession && studentSession.uid === p.id) {
            void updateFirestoreStudentPrefs(studentSession.uid, { coins: nextCoins }).catch(() => {});
          }
          return { ...p, coins: nextCoins };
        })
      );
    },
    [currentStudent.id, studentSession, featureControls.platformControls.enableCoinsAndRewards]
  );

  const navigateToTab = useCallback(
    (nextTab: NavTab) => {
      if (nextTab !== activeTab) {
        setTabHistory((prev) => [...prev.slice(-19), activeTab]);
        setActiveTab(nextTab);
      }
    },
    [activeTab]
  );

  const handleGoBack = useCallback(() => {
    if (activeTab === 'library' && selectedNote) {
      setSelectedNote(null);
      return;
    }
    if (tabHistory.length > 0) {
      const prevTab = tabHistory[tabHistory.length - 1];
      setTabHistory((prev) => prev.slice(0, -1));
      setActiveTab(prevTab);
      return;
    }
    if (activeTab !== 'home') {
      setActiveTab('home');
    }
  }, [activeTab, selectedNote, tabHistory]);

  const handleSignOutAll = async () => {
    if (studentSession) {
      const logoutAt = new Date().toISOString();
      let activeSessionId = `sess_${studentSession.uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32)}_${Date.now()}`;
      try {
        const stored = sessionStorage.getItem(`saathi_active_session_${studentSession.uid}`);
        if (stored) activeSessionId = stored;
        sessionStorage.removeItem(`saathi_active_session_${studentSession.uid}`);
      } catch {
        // Ignore storage errors
      }
      await Promise.all([
        recordStudentLogoutSession({
          sessionId: activeSessionId,
          studentId: studentSession.uid,
          logoutAt,
        }).catch(() => {}),
        fetch(apiUrl('/api/student/logout'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentId: studentSession.uid,
            sessionId: activeSessionId,
            logoutAt,
          }),
        }).catch(() => {}),
      ]);
      await signOutStudent().catch(() => {});
    }
    setStudentSession(null);
    setAdminSession(null);
    setTabHistory([]);
    setActiveTab('home');
  };

  const handleToggleChapterComplete = (id: string) => {
    setCompletedChapterIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      handleEarnCoins(featureControls.platformControls.chapterCoinReward);
      return [...prev, id];
    });
  };

  const handleToggleOfflineNote = (id: string) => {
    setOfflineNoteIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSaveBookmark = (title: string, content: string) => {
    setBookmarks((prev) => [
      {
        id: `bm-${Date.now()}`,
        title,
        content,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const handleAddProfile = (name: string, classNum: number, board: BoardName) => {
    const newId = `stu-${Date.now()}`;
    const created: StudentAccount = {
      id: newId,
      name,
      classNum,
      board,
      stream: 'Science',
      isPremium: false,
      premiumPlanName: null,
      premiumExpiresAt: null,
      blocked: false,
      coins: 150,
      streakDays: 1,
      referralCode: `SAATHI-${name.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 6)}`,
    };
    setProfiles((prev) => [...prev, created]);
    setActiveProfileId(newId);
    void syncStudentToServer(created);
  };

  const handleSetAppPin = (pin: string | null) => {
    setAppPin(pin);
    if (pin) {
      localStorage.setItem('saathi_pin', pin);
    } else {
      localStorage.removeItem('saathi_pin');
      setPinLocked(false);
    }
  };

  const allNotes = [...customNotes, ...INITIAL_NOTES];
  const allPyqs = [...customPyqs, ...INITIAL_PYQS];
  const allMcqs = [...customMcqs, ...INITIAL_MCQS];
  const copy = UI_COPY[language];

  if (!authReady) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-sky-50 to-amber-50 dark:from-slate-950 dark:via-indigo-950/60 dark:to-slate-950 flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white flex items-center justify-center mx-auto shadow-lg">
            <GraduationCap className="w-6 h-6" />
          </div>
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
            Loading Educations Saathi...
          </p>
        </div>
      </div>
    );
  }

  if (!studentSession && !adminSession) {
    return (
      <AuthGateway
        language={language}
        onChangeLanguage={setLanguage}
        screenThemeId={screenThemeId}
        onChangeScreenTheme={setScreenThemeId}
        onGoogleLoginComplete={() => {
          setShowNameOnboarding(true);
          setActiveTab('home');
        }}
        onAdminLoginSuccess={(session) => {
          setAdminSession(session);
          setActiveTab('admin');
        }}
      />
    );
  }

  if (showNameOnboarding && studentSession && !adminSession) {
    return (
      <div className={`min-h-screen ${screenTheme.authBg} text-slate-900 dark:text-slate-100 flex items-center justify-center p-4 sm:p-8`}>
        <div className="w-full max-w-lg rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
          <div className={`p-6 bg-gradient-to-r ${screenTheme.accentGradient} text-white space-y-1.5`}>
            <div className="flex items-center justify-between gap-2 pb-1">
              <button
                type="button"
                onClick={() => {
                  let alreadyConfirmed = false;
                  try {
                    alreadyConfirmed = Boolean(
                      studentSession && localStorage.getItem(`saathi_name_confirmed_${studentSession.uid}`) === '1'
                    );
                  } catch {
                    alreadyConfirmed = false;
                  }
                  if (alreadyConfirmed) {
                    setShowNameOnboarding(false);
                  } else {
                    void handleSignOutAll();
                    setShowNameOnboarding(false);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-bold text-white cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
                <UserCheck className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">Educations Saathi</h1>
              <p className="rainbow-text text-xs font-extrabold tracking-wide">
                Developed by :- ABHISHEK KUMAR
              </p>
            </div>
            <p className="text-xs text-white/90 pt-1">
              Google Verified: <span className="font-semibold">{studentSession.email}</span>
            </p>
          </div>

          <form onSubmit={handleSaveStudentNameOnboarding} className="p-6 sm:p-7 space-y-5">
            <div className="space-y-1">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                Enter Your Student Name
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                अपना पूरा नाम लिखें — यह आपके Dashboard, Certificates और Admin Panel में दिखेगा।
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="onboarding-student-name"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                Student Full Name
              </label>
              <input
                id="onboarding-student-name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                autoFocus
                value={studentNameDraft}
                onChange={(e) => setStudentNameDraft(e.target.value)}
                placeholder="Type your full name (e.g., Rahul Kumar)"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Class (1–12)
                </label>
                <select
                  value={studentClassDraft}
                  onChange={(e) => setStudentClassDraft(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                >
                  {CLASS_THEMES.map((ct) => (
                    <option key={ct.classNum} value={ct.classNum}>
                      {ct.label} ({ct.stage})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Education Board
                </label>
                <select
                  value={studentBoardDraft}
                  onChange={(e) => setStudentBoardDraft(e.target.value as BoardName)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                >
                  {BOARDS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {studentClassDraft >= 11 && (
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Academic Stream (Science · Commerce · Arts)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {STREAMS.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStudentStreamDraft(st)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                        studentStreamDraft === st
                          ? `bg-gradient-to-r ${screenTheme.accentGradient} text-white border-transparent`
                          : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {nameError && (
              <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 px-3 py-2 rounded-xl">
                {nameError}
              </p>
            )}

            <button
              type="submit"
              disabled={savingStudentName}
              className={`w-full min-h-[48px] px-5 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r ${screenTheme.accentGradient} flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-60`}
            >
              <span>{savingStudentName ? 'Saving Profile...' : 'Save Student Name & Start Learning'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (pinLocked && appPin && studentSession && !adminSession) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pinEntry === appPin) {
              setPinLocked(false);
              setPinError(false);
              setPinEntry('');
            } else {
              setPinError(true);
            }
          }}
          className="w-full max-w-sm p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 text-center"
        >
          <Lock className="w-8 h-8 mx-auto text-sky-600" />
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Educations Saathi Locked
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Enter your 4-digit PIN to open your study workspace.
          </p>
          <input
            type="password"
            maxLength={4}
            value={pinEntry}
            onChange={(e) => setPinEntry(e.target.value.replace(/\D/g, ''))}
            placeholder="••••"
            className="w-full text-center tracking-[0.5em] px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-lg"
          />
          {pinError && <p className="text-xs text-rose-600">Incorrect PIN. Please try again.</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 cursor-pointer"
          >
            Unlock App
          </button>
          <button
            type="button"
            onClick={() => void handleSignOutAll()}
            className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Login Screen</span>
          </button>
        </form>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen ${screenTheme.appBg} text-slate-900 dark:text-slate-100 transition-colors pb-20 md:pb-10 ${
        fontScale === 'large' ? 'text-[17px]' : 'text-[15px]'
      }`}
    >
      {/* Top Bar Contract: Strictly 3 zones separated by gap-8 */}
      <header className={`sticky top-0 z-40 border-b ${screenTheme.headerBg} backdrop-blur-md no-print`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark + Unboxed Developer Attribution Directly Underneath */}
          <button
            type="button"
            onClick={() => navigateToTab('home')}
            className="text-left whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="block text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-none">
              Educations Saathi
            </span>
            <span className="block text-[10px] font-extrabold rainbow-text tracking-wide leading-tight mt-0.5">
              Developed by :- ABHISHEK KUMAR
            </span>
          </button>

          {/* Concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-300">
            {[
              { id: 'home', label: copy.navHome, hidden: false },
              { id: 'ai', label: copy.navAi, hidden: featureControls.modules.doubtAi === 'disabled' },
              {
                id: 'library',
                label: copy.navLibrary,
                hidden:
                  featureControls.modules.notesLibrary === 'disabled' &&
                  featureControls.modules.pyqPapers === 'disabled' &&
                  featureControls.modules.qaBank === 'disabled',
              },
              { id: 'practice', label: copy.navPractice, hidden: false },
              {
                id: 'advanced',
                label: '30 AI Lab',
                hidden: featureControls.modules.advancedAiSuite === 'disabled',
              },
              { id: 'features', label: copy.navFeatures, hidden: false },
              { id: 'admin', label: copy.navAdmin, hidden: false },
            ]
              .filter((link) => !link.hidden)
              .map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigateToTab(link.id as NavTab)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    activeTab === link.id
                      ? `${classTheme.accentBorder} text-slate-900 dark:text-white font-semibold`
                      : 'border-transparent hover:text-slate-900 dark:hover:text-white hover:border-slate-300'
                  }`}
                >
                  {link.label}
                </button>
              ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            {featureControls.modules.directUpiPremium !== 'disabled' && (
              <button
                type="button"
                onClick={() => navigateToTab('premium')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${classTheme.accentBg}`}
              >
                {currentStudent.isPremium ? 'Saathi Pro' : copy.navPremium}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Workspace Control Toolbar (Back, Class 1-12, Board, Language, Accessibility, Theme, Notifications) */}
      <div className={`border-b ${screenTheme.toolbarBg} no-print`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(activeTab !== 'home' || tabHistory.length > 0 || selectedNote !== null) && (
              <button
                type="button"
                onClick={handleGoBack}
                title="Go Back to Previous Screen"
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1 shadow-sm cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            )}

            <select
              aria-label="Select Class"
              value={currentStudent.classNum}
              onChange={(e) => updateCurrentStudent({ classNum: Number(e.target.value) })}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer"
            >
              {CLASS_THEMES.filter(
                (ct) =>
                  ct.classNum >= featureControls.platformControls.minClass &&
                  ct.classNum <= featureControls.platformControls.maxClass
              ).map((ct) => (
                <option key={ct.classNum} value={ct.classNum}>
                  {ct.label} ({ct.stage})
                </option>
              ))}
            </select>

            <select
              aria-label="Select Education Board"
              value={currentStudent.board}
              onChange={(e) => updateCurrentStudent({ board: e.target.value as BoardName })}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer"
            >
              {(featureControls.platformControls.allowedBoards.length > 0
                ? featureControls.platformControls.allowedBoards
                : BOARDS
              ).map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            {currentStudent.classNum >= 11 && (
              <select
                aria-label="Select Stream"
                value={currentStudent.stream || 'Science'}
                onChange={(e) => updateCurrentStudent({ stream: e.target.value as AcademicStream })}
                className="px-3 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-700 bg-indigo-50/70 dark:bg-indigo-950/60 text-xs font-bold text-indigo-800 dark:text-indigo-200 cursor-pointer"
              >
                {STREAMS.map((st) => (
                  <option key={st} value={st}>
                    {st} Stream
                  </option>
                ))}
              </select>
            )}

            <div className="flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800">
              {[
                { id: 'en', label: 'EN' },
                { id: 'hi', label: 'हिन्दी' },
                { id: 'hinglish', label: 'Hinglish' },
              ].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLanguage(l.id as LanguageMode)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    language === l.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {studentSession && (
              <button
                type="button"
                onClick={() => {
                  setStudentNameDraft(currentStudent.name);
                  setStudentClassDraft(currentStudent.classNum);
                  setStudentBoardDraft(currentStudent.board);
                  setStudentStreamDraft(currentStudent.stream || 'Science');
                  setNameError(null);
                  setShowNameOnboarding(true);
                }}
                title="Edit your Student Name"
                className="px-3 py-1.5 rounded-lg border border-yellow-400/70 bg-slate-900 dark:bg-slate-950 text-xs font-extrabold text-yellow-300 hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer max-w-[230px] shadow-sm"
              >
                <Pencil className="w-3 h-3 shrink-0 text-yellow-300" />
                <span className="truncate uppercase tracking-wide">
                  WELCOME {currentStudent.name.toUpperCase()}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setFontScale((f) => (f === 'normal' ? 'large' : 'normal'))}
              title="Toggle accessible font size"
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {fontScale === 'normal' ? 'A+' : 'A-'}
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowThemePicker((s) => !s)}
                title="Change Website Screen Color Theme (10 Themes)"
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-1.5 cursor-pointer"
              >
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: screenTheme.swatchHex }}
                />
                <Palette className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{screenTheme.name}</span>
              </button>

              {showThemePicker && (
                <div className="absolute right-0 mt-2 w-60 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl z-50 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      10 Website Screen Themes
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowThemePicker(false)}
                      className="text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SCREEN_THEMES.map((theme) => {
                      const active = theme.id === screenTheme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => {
                            setScreenThemeId(theme.id);
                            setShowThemePicker(false);
                          }}
                          className={`px-2 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-2 text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                              : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full shrink-0"
                            style={{ backgroundColor: theme.swatchHex }}
                          />
                          <span className="truncate">{theme.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              title="Toggle Dark / Light Mode"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setShowNotifPanel((s) => !s)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
            >
              <Bell className="w-3.5 h-3.5" />
              <span className="tabular-nums">{notifications.length}</span>
            </button>

            {featureControls.modules.whatsappSupport !== 'disabled' && (
              <button
                type="button"
                onClick={() => setShowSupportModal(true)}
                className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-xs font-bold text-white flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Support</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => void handleSignOutAll()}
              title={studentSession ? `Signed in as ${studentSession.displayName}` : `Signed in as ${adminSession?.role || 'Admin'}`}
              className="px-3 py-1.5 rounded-lg border border-rose-200 dark:border-rose-800/70 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Notifications Drawer */}
      {showNotifPanel && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 no-print">
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Alerts & Announcements
              </h3>
              <button
                type="button"
                onClick={() => setShowNotifPanel(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {notifications.map((n) => (
                <div key={n.id} className="py-2.5">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{n.title}</p>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">{n.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'home' && (
          <HomeHub
            language={language}
            classTheme={classTheme}
            board={currentStudent.board}
            student={currentStudent}
            notes={allNotes}
            completedChapterIds={completedChapterIds}
            onToggleChapterComplete={handleToggleChapterComplete}
            onSelectClass={(num) => updateCurrentStudent({ classNum: num })}
            onSelectStream={(st) =>
              updateCurrentStudent({
                stream: st,
                classNum: currentStudent.classNum >= 11 ? currentStudent.classNum : 12,
              })
            }
            banners={banners}
            onNavigate={navigateToTab}
            onOpenNote={(note) => {
              setSelectedNote(note);
              navigateToTab('library');
            }}
            onOpenTool={(tool) => setPracticeTool(tool)}
            onOpenSupport={() => setShowSupportModal(true)}
            featureControls={featureControls}
          />
        )}

        {activeTab === 'ai' && (
          <DoubtSaathiView
            language={language}
            onChangeLanguage={setLanguage}
            classTheme={classTheme}
            board={currentStudent.board}
            stream={currentStudent.stream || 'Science'}
            onSaveBookmark={handleSaveBookmark}
            onEarnCoins={handleEarnCoins}
            featureControls={featureControls}
            isPremium={currentStudent.isPremium}
            onGoPremium={() => navigateToTab('premium')}
            onBack={handleGoBack}
            autoQuery={doubtAutoQuery}
          />
        )}

        {activeTab === 'library' && (
          <LibraryView
            language={language}
            onChangeLanguage={setLanguage}
            classTheme={classTheme}
            board={currentStudent.board}
            student={currentStudent}
            notes={allNotes}
            pyqs={allPyqs}
            qaItems={customQas}
            featureControls={featureControls}
            selectedNote={selectedNote}
            onSelectNote={setSelectedNote}
            completedChapterIds={completedChapterIds}
            onToggleChapterComplete={handleToggleChapterComplete}
            offlineNoteIds={offlineNoteIds}
            onToggleOfflineNote={handleToggleOfflineNote}
            bookmarks={bookmarks}
            onSaveBookmark={handleSaveBookmark}
            onGoPremium={() => navigateToTab('premium')}
            onBack={handleGoBack}
            deepLink={featureDeepLink}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeToolsView
            language={language}
            onChangeLanguage={setLanguage}
            classTheme={classTheme}
            student={currentStudent}
            mcqs={allMcqs}
            activeTool={practiceTool}
            onChangeTool={setPracticeTool}
            onNavigateTab={navigateToTab}
            onEarnCoins={handleEarnCoins}
            featureControls={featureControls}
            onGoPremium={() => navigateToTab('premium')}
            onBack={handleGoBack}
            deepLink={featureDeepLink}
          />
        )}

        {activeTab === 'advanced' && (
          <Suspense
            fallback={
              <div className="p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center text-xs font-semibold text-slate-500">
                Loading 30 Advanced AI & Exam Suite...
              </div>
            }
          >
            <AdvancedLearningHub
              language={language}
              onChangeLanguage={setLanguage}
              classTheme={classTheme}
              student={currentStudent}
              notes={allNotes}
              mcqs={allMcqs}
              completedChapterIds={completedChapterIds}
              offlineNoteIds={offlineNoteIds}
              onToggleOfflineNote={handleToggleOfflineNote}
              featureControls={featureControls}
              onEarnCoins={handleEarnCoins}
              onOpenFormulaBox={() => {
                setPracticeTool('formulas');
                navigateToTab('practice');
              }}
              onBack={handleGoBack}
              deepLink={featureDeepLink}
              pendingOfflineSyncCount={offlineQuizQueue.length}
              onFlushOfflineSync={handleFlushOfflineSync}
              onQueueOrSyncQuizAttempt={handleQueueOrSyncQuizAttempt}
            />
          </Suspense>
        )}

        {activeTab === 'features' && (
          <AllFeaturesDirectoryView
            language={language}
            classTheme={classTheme}
            student={currentStudent}
            customNotes={customNotes}
            customPyqs={customPyqs}
            customQas={customQas}
            allNotes={allNotes}
            batches={batches}
            onBack={handleGoBack}
            onNavigateTab={navigateToTab}
            onOpenTool={(tool, dl) => {
              setPracticeTool(tool);
              if (dl) {
                setFeatureDeepLink({ ...dl, nonce: Date.now() });
              }
              navigateToTab('practice');
            }}
            onOpenNote={(note) => {
              setSelectedNote(note);
              navigateToTab('library');
            }}
            onOpenLibrary={(libTab) => {
              setSelectedNote(null);
              setFeatureDeepLink({ libraryTab: libTab, nonce: Date.now() });
              navigateToTab('library');
            }}
            onAskDoubt={(q) => {
              setDoubtAutoQuery({ ...q, nonce: Date.now() });
              navigateToTab('ai');
            }}
            onSwitchTheme={(themeId) => setScreenThemeId(themeId)}
            onToggleDark={() => setDarkMode((d) => !d)}
            onSelectClass={(cls) => updateCurrentStudent({ classNum: cls })}
            onSelectBoard={(brd) => updateCurrentStudent({ board: brd })}
            onChangeLanguage={(lng) => setLanguage(lng)}
            onOpenSupport={() => setShowSupportModal(true)}
          />
        )}

        {activeTab === 'premium' && (
          featureControls.modules.directUpiPremium === 'disabled' ? (
            <div className="max-w-xl mx-auto p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Direct UPI Pro Store Paused
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                The Admin has temporarily paused subscription checkout from the Feature Control Center.
              </p>
              <button
                type="button"
                onClick={handleGoBack}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            </div>
          ) : (
            <DirectUpiPremiumView
              language={language}
              classTheme={classTheme}
              upiConfig={upiConfig}
              plans={plans}
              batches={batches}
              showPaidBatches={featureControls.modules.paidBatches !== 'disabled'}
              featuredCoupons={featuredCoupons}
              student={currentStudent}
              profiles={profiles}
              onSwitchProfile={(id) => setActiveProfileId(id)}
              onAddProfile={handleAddProfile}
              payments={payments}
              onPaymentSubmitted={() => void fetchBootstrapAndStudent()}
              appPin={appPin}
              onSetAppPin={handleSetAppPin}
              onOpenSupport={() => setShowSupportModal(true)}
              onBack={handleGoBack}
            />
          )
        )}

        {activeTab === 'admin' && (
          <AdminDashboardView
            classTheme={classTheme}
            onDataUpdated={() => void fetchBootstrapAndStudent()}
            externalSession={adminSession}
            onSessionChange={(next) => {
              setAdminSession(next);
              if (!next && !studentSession) {
                setActiveTab('home');
              }
            }}
            onBack={handleGoBack}
          />
        )}
      </main>

      {/* Clean Editorial Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 py-8 border-t border-slate-200 dark:border-slate-800 space-y-4 text-xs text-slate-500 dark:text-slate-400 no-print">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Educations Saathi · Class 1–12 Bilingual Study Platform (Science · Commerce · Arts)</p>
          <div className="flex flex-wrap items-center gap-5">
            {featureControls.modules.whatsappSupport !== 'disabled' && (
              <button type="button" onClick={() => setShowSupportModal(true)} className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer">
                WhatsApp Support
              </button>
            )}
            <button type="button" onClick={() => setInfoModal('about')} className="hover:underline cursor-pointer">
              About Us
            </button>
            <button type="button" onClick={() => setInfoModal('privacy')} className="hover:underline cursor-pointer">
              Privacy & Terms
            </button>
            <button type="button" onClick={() => setInfoModal('feedback')} className="hover:underline cursor-pointer">
              Help & Feedback
            </button>
            <button type="button" onClick={() => navigateToTab('admin')} className="hover:underline cursor-pointer">
              Admin Console
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800/70">
          <span className="font-semibold text-slate-600 dark:text-slate-300">Official Channels:</span>
          <SocialLinksBar variant="compact" />
        </div>
        <details className="pt-2 border-t border-slate-100 dark:border-slate-800/70">
          <summary className="cursor-pointer font-semibold text-slate-600 dark:text-slate-300 hover:underline">
            Founder / Developer Profile & Official Contact (Abhishek Yadav)
          </summary>
          <div className="mt-2 space-y-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
            <p><strong>Founder Name:</strong> ABHISHEK YADAV · <strong>Project:</strong> EDUCATIONSSAATHI / EDUPLAY PREMIUM</p>
            <p><strong>Educational Qualification:</strong> Class 10 (CBSE Board) – 465/500 (93%) Marks. Currently pursuing the 3rd year of a Polytechnic Diploma.</p>
            <p><strong>Founder's Vision:</strong> To make quality education accessible to every student, regardless of their location or financial background.</p>
            <p><strong>Contact Information:</strong> Deoghar, Jharkhand, India · Official Email: education@gmail.com · Websites: https://educationssaathi.ai.studio/ &amp; https://educationssaathi.vercel.app/</p>
          </div>
        </details>
      </footer>

      <SupportModal
        open={showSupportModal}
        onClose={() => setShowSupportModal(false)}
        student={currentStudent}
        classTheme={classTheme}
        board={currentStudent.board}
      />

      {/* Info / Feedback Modal */}
      {infoModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 no-print">
          <div className="w-full max-w-md p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {infoModal === 'about' && 'About Educations Saathi / EduPlay Premium'}
                {infoModal === 'privacy' && 'Privacy Policy & Terms'}
                {infoModal === 'feedback' && '24/7 Student Help & Feedback'}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => { setInfoModal(null); setFeedbackSent(false); }}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Back</span>
                </button>
                <button type="button" onClick={() => { setInfoModal(null); setFeedbackSent(false); }} className="cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            {infoModal === 'about' && (
              <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>
                  <strong>EduPlay Premium / Educations Saathi</strong> empowers students across Class 1 to 12 in English, Hindi, and Hinglish across CBSE, Bihar Board, Jharkhand Board (JAC), ICSE, UP, MP, Rajasthan & Maharashtra Boards with Doubt Saathi AI, 30 Advanced Learning Features, Class 1–12 A–Z Formula Vault, Notes, 10-Year PYQs & direct UPI access.
                </p>
                <p><strong>Founder / Developer:</strong> ABHISHEK YADAV</p>
                <p><strong>Educational Qualification:</strong> Class 10 (CBSE Board) – 465/500 (93%) Marks. Currently pursuing the 3rd year of a Polytechnic Diploma.</p>
                <p><strong>Vision:</strong> To make quality education accessible to every student, regardless of their location or financial background.</p>
                <p><strong>Contact:</strong> Deoghar, Jharkhand, India · Official Email: education@gmail.com</p>
                <p><strong>Websites:</strong> https://educationssaathi.ai.studio/ &amp; https://educationssaathi.vercel.app/</p>
              </div>
            )}
            {infoModal === 'privacy' && (
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Study progress, offline chapters, and bookmarks remain under your profile control. Direct UPI payments go straight to the verified merchant UPI ID without third-party payment gateway tracking.
              </p>
            )}
            {infoModal === 'feedback' && (
              feedbackSent ? (
                <p className="text-xs font-semibold text-emerald-600">
                  Thank you! Your suggestion has been logged for the Educations Saathi academic team.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!feedbackText.trim()) return;
                    setFeedbackSent(true);
                    setFeedbackText('');
                  }}
                  className="space-y-3"
                >
                  <textarea
                    rows={3}
                    required
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="Share a syllabus request, bug report, or feedback..."
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <button
                    type="submit"
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer ${classTheme.accentBg}`}
                  >
                    Submit Feedback
                  </button>
                </form>
              )
            )}
          </div>
        </div>
      )}

      {/* Mobile Bottom Tab Bar (Thumb-Zone Ergonomics, <= 15% Sticky Height) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 flex items-center justify-around no-print">
        {[
          { id: 'home', label: 'Home', icon: Home, hidden: false },
          { id: 'ai', label: 'Doubt AI', icon: Sparkles, hidden: featureControls.modules.doubtAi === 'disabled' },
          {
            id: 'library',
            label: 'Library',
            icon: BookOpen,
            hidden:
              featureControls.modules.notesLibrary === 'disabled' &&
              featureControls.modules.pyqPapers === 'disabled' &&
              featureControls.modules.qaBank === 'disabled',
          },
          { id: 'practice', label: 'Quiz', icon: ClipboardCheck, hidden: false },
          {
            id: 'advanced',
            label: '30 AI',
            icon: GraduationCap,
            hidden: featureControls.modules.advancedAiSuite === 'disabled',
          },
          { id: 'features', label: 'Features', icon: Layers, hidden: false },
          { id: 'premium', label: 'UPI Pro', icon: Crown, hidden: featureControls.modules.directUpiPremium === 'disabled' },
        ]
          .filter((tab) => !tab.hidden)
          .map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigateToTab(tab.id as NavTab)}
                className={`min-h-[44px] flex-1 flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                  active ? classTheme.accentText : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-semibold tracking-tight">{tab.label}</span>
              </button>
            );
          })}
      </nav>
    </div>
  );
}
