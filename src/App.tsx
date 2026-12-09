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
  Search,
  Sparkles,
  Sun,
  UserCheck,
  Wifi,
  X,
} from 'lucide-react';
import {
  BOARDS,
  CLASS_THEMES,
  INITIAL_MCQS,
  INITIAL_NOTES,
  INITIAL_PYQS,
  INITIAL_QAS,
  STREAMS,
  UI_COPY,
} from './data/curriculum.ts';
import { getScreenTheme, SCREEN_THEMES } from './data/screenThemes.ts';
import {
  auth,
  fetchAdSenseConfigFromFirestore,
  recordStudentLoginSession,
  recordStudentLogoutSession,
  signOutStudent,
  syncGoogleStudentProfile,
  updateFirestoreStudentPrefs,
} from './firebase.ts';
import { apiUrl } from './lib/api.ts';
import {
  getPublicPageSeo,
  isPublicBrowseRoute,
  normalizePublicPathname,
  type PublicPagePath,
} from './lib/publicPagesSeo.ts';
import { PublicRouteRenderer } from './public/PublicRouteRenderer.tsx';
import { AuthGateway } from './components/AuthGateway.tsx';
import { HomeHub, type HubCategoryFilter, type LastLearningActivity } from './components/HomeHub.tsx';
import { SupportModal } from './components/SupportModal.tsx';
import { SocialLinksBar } from './components/SocialLinksBar.tsx';
import { PublicLegalFooterLinks } from './components/PublicLegalFooterLinks.tsx';
import { AdSenseManager } from './components/AdSenseManager.tsx';
import { AdSenseSlot } from './components/AdSenseSlot.tsx';
import { DEFAULT_ADSENSE_CONFIG } from './components/AdminAdSensePanel.tsx';
import type {
  AcademicStream,
  AdSenseConfig,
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

const DoubtSaathiView = React.lazy(() =>
  import('./components/DoubtSaathiView.tsx').then((m) => ({ default: m.DoubtSaathiView }))
);
const LibraryView = React.lazy(() =>
  import('./components/LibraryView.tsx').then((m) => ({ default: m.LibraryView }))
);
const PracticeToolsView = React.lazy(() =>
  import('./components/PracticeToolsView.tsx').then((m) => ({ default: m.PracticeToolsView }))
);
const AllFeaturesDirectoryView = React.lazy(() =>
  import('./components/AllFeaturesDirectoryView.tsx').then((m) => ({ default: m.AllFeaturesDirectoryView }))
);
const DirectUpiPremiumView = React.lazy(() =>
  import('./components/DirectUpiPremiumView.tsx').then((m) => ({ default: m.DirectUpiPremiumView }))
);
const AdminDashboardView = React.lazy(() =>
  import('./components/AdminDashboardView.tsx').then((m) => ({ default: m.AdminDashboardView }))
);
const AdvancedLearningHub = React.lazy(() =>
  import('./components/AdvancedLearningHub.tsx').then((m) => ({ default: m.AdvancedLearningHub }))
);

const BOOTSTRAP_CACHE_KEY = 'saathi_bootstrap_cache_v1';
const LAST_ACTIVITY_KEY = 'saathi_last_activity_v1';
const LOW_DATA_KEY = 'saathi_low_data_mode';
const PERSONALIZED_KEY = 'saathi_personalized_onboarded_v1';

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
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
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

  const [activeTab, setActiveTab] = useState<NavTab>(() => {
    if (typeof window !== 'undefined') {
      const p = normalizePublicPathname(window.location.pathname);
      if (p === '/admin') return 'admin';
      if (p === '/payments') return 'premium';
    }
    return 'home';
  });
  const [tabHistory, setTabHistory] = useState<NavTab[]>([]);
  const [language, setLanguage] = useState<LanguageMode>('en');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [fontScale, setFontScale] = useState<'normal' | 'large'>('normal');
  const [lowDataMode, setLowDataMode] = useState<boolean>(false);
  const [screenThemeId, setScreenThemeId] = useState<string>('ocean');
  const [showThemePicker, setShowThemePicker] = useState(false);
  const screenTheme = getScreenTheme(screenThemeId);

  // Sync saved preferences post-mount so initial client render matches SSR 100%
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('saathi_language');
      if (savedLang === 'en' || savedLang === 'hi' || savedLang === 'hinglish') {
        setLanguage(savedLang);
      }
      const savedTheme = localStorage.getItem('saathi_screen_theme');
      if (savedTheme) setScreenThemeId(savedTheme);
      const storedLowData = localStorage.getItem(LOW_DATA_KEY);
      if (storedLowData === '1') {
        setLowDataMode(true);
      } else if (storedLowData !== '0') {
        const nav = navigator as unknown as {
          connection?: { saveData?: boolean; effectiveType?: string };
        };
        if (nav.connection?.saveData || /2g/i.test(nav.connection?.effectiveType || '')) {
          setLowDataMode(true);
        }
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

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
  const [adsenseConfig, setAdsenseConfig] = useState<AdSenseConfig>(() => {
    if (typeof window !== 'undefined') {
      const preloaded = (window as unknown as { __INITIAL_ADSENSE_CONFIG__?: AdSenseConfig | null })
        .__INITIAL_ADSENSE_CONFIG__;
      if (preloaded && typeof preloaded === 'object' && typeof preloaded.publisherId === 'string') {
        return preloaded;
      }
    }
    return DEFAULT_ADSENSE_CONFIG;
  });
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
  const [appPin, setAppPin] = useState<string | null>(() => {
    try {
      return typeof window !== 'undefined' ? localStorage.getItem('saathi_pin') : null;
    } catch {
      return null;
    }
  });
  const [pinLocked, setPinLocked] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && Boolean(localStorage.getItem('saathi_pin'));
    } catch {
      return false;
    }
  });
  const [pinEntry, setPinEntry] = useState('');
  const [pinError, setPinError] = useState(false);

  // Post-Google-Login Student Name Entry / Profile Confirmation
  const [showNameOnboarding, setShowNameOnboarding] = useState(false);
  const [showPersonalizeModal, setShowPersonalizeModal] = useState<boolean>(() => {
    try {
      return localStorage.getItem(PERSONALIZED_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [studentNameDraft, setStudentNameDraft] = useState('');
  const [studentClassDraft, setStudentClassDraft] = useState(10);
  const [studentBoardDraft, setStudentBoardDraft] = useState<BoardName>('CBSE');
  const [studentStreamDraft, setStudentStreamDraft] = useState<AcademicStream>('Science');
  const [nameError, setNameError] = useState<string | null>(null);
  const [savingStudentName, setSavingStudentName] = useState(false);
  const [searchFocusNonce, setSearchFocusNonce] = useState(0);
  const [hubCategoryFilter, setHubCategoryFilter] = useState<HubCategoryFilter>('all');
  const [lastActivity, setLastActivity] = useState<LastLearningActivity | null>(() => {
    try {
      const saved = localStorage.getItem(LAST_ACTIVITY_KEY);
      return saved ? (JSON.parse(saved) as LastLearningActivity) : null;
    } catch {
      return null;
    }
  });

  const recordLearningActivity = useCallback((act: Omit<LastLearningActivity, 'updatedAt'>) => {
    const next: LastLearningActivity = { ...act, updatedAt: new Date().toISOString() };
    setLastActivity(next);
    try {
      localStorage.setItem(LAST_ACTIVITY_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('saathi_language', language);
    } catch {
      // ignore
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(LOW_DATA_KEY, lowDataMode ? '1' : '0');
    } catch {
      // ignore
    }
  }, [lowDataMode]);

  // Global Cmd+K / Ctrl+K Smart Search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setActiveTab('home');
        setSearchFocusNonce((n) => n + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync dark mode class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Listen for browser back/forward navigation across / and /about-founder
  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keep SEO title, meta description, robots (index vs noindex), canonical & OG/Twitter tags synced across routes
  useEffect(() => {
    const norm = normalizePublicPathname(pathname);
    const showingPublicPage =
      isPublicBrowseRoute(norm) &&
      (norm !== '/' || (!studentSession && !adminSession));
    const seo = getPublicPageSeo(showingPublicPage ? norm : (norm === '/' ? '/dashboard' : norm));
    document.title = seo.title;
    const setAttr = (selector: string, attr: string, val: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, val);
    };
    setAttr('meta[name="description"]', 'content', seo.description);
    setAttr('meta[name="robots"]', 'content', showingPublicPage ? seo.robots : 'noindex, nofollow');
    setAttr('link[rel="canonical"]', 'href', seo.canonical);
    setAttr('meta[property="og:type"]', 'content', seo.ogType);
    setAttr('meta[property="og:url"]', 'content', seo.canonical);
    setAttr('meta[property="og:title"]', 'content', seo.title);
    setAttr('meta[property="og:description"]', 'content', seo.description);
    setAttr('meta[name="twitter:title"]', 'content', seo.title);
    setAttr('meta[name="twitter:description"]', 'content', seo.description);
  }, [pathname, studentSession, adminSession]);

  const navigateToPath = useCallback((targetPath: PublicPagePath) => {
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
      setPathname(targetPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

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

  const applyBootstrapPayload = useCallback(
    (boot: {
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
      adsenseConfig?: AdSenseConfig;
    }) => {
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
      if (boot.adsenseConfig) {
        setAdsenseConfig(boot.adsenseConfig);
      }
    },
    []
  );

  // Instant stale-while-revalidate hydration for slow village connections
  useEffect(() => {
    try {
      const cached = localStorage.getItem(BOOTSTRAP_CACHE_KEY);
      if (cached) {
        applyBootstrapPayload(JSON.parse(cached));
      }
    } catch {
      // ignore corrupted cache
    }
  }, [applyBootstrapPayload]);

  const fetchBootstrapAndStudent = useCallback(async () => {
    try {
      const bootHeaders: Record<string, string> = {};
      if (studentSession?.uid) {
        bootHeaders['X-Student-Uid'] = studentSession.uid;
      }
      if (adminSession?.token) {
        bootHeaders.Authorization = `Bearer ${adminSession.token}`;
      }
      const bootPromise = fetch(apiUrl('/api/bootstrap'), { headers: bootHeaders });
      const stuPromise = studentSession?.uid
        ? fetch(apiUrl(`/api/student/${encodeURIComponent(studentSession.uid)}`), {
            headers: { 'X-Student-Uid': studentSession.uid },
          })
        : Promise.resolve(null);

      const [bootResp, stuResp] = await Promise.all([bootPromise, stuPromise]);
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
          adsenseConfig?: AdSenseConfig;
        };
        applyBootstrapPayload(boot);
        try {
          localStorage.setItem(BOOTSTRAP_CACHE_KEY, JSON.stringify(boot));
        } catch {
          // ignore quota limit
        }
      } else {
        // Fallback read from Firestore public site_settings/adsense if backend unavailable
        try {
          const fsAdSense = await fetchAdSenseConfigFromFirestore();
          if (fsAdSense) setAdsenseConfig(fsAdSense);
        } catch {
          // non-fatal
        }
      }
      if (stuResp && stuResp.ok) {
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
  }, [studentSession?.uid, adminSession?.token, applyBootstrapPayload]);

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
      try {
        localStorage.setItem(PERSONALIZED_KEY, '1');
      } catch {
        // ignore
      }
      setShowPersonalizeModal(false);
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
    setPayments([]);
    setTabHistory([]);
    setActiveTab('home');
    navigateToPath('/');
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
  const allQas = [...customQas, ...INITIAL_QAS];
  const copy = UI_COPY[language];

  const normalizedPath = normalizePublicPathname(pathname);
  const isAuthenticatedUser = Boolean(studentSession || adminSession);

  // Public routes render immediately (SSR-matched, zero auth wall, zero loading blocker):
  // - /classes, /class-1..12, /samples, /articles, /about, /contact, /privacy-policy, /terms-and-conditions, /disclaimer, /about-founder
  // - / renders the rich Public Educational Homepage for anonymous visitors & search crawlers, and opens the Student/Admin Dashboard once signed in!
  if (
    isPublicBrowseRoute(normalizedPath) &&
    (normalizedPath !== '/' || !isAuthenticatedUser)
  ) {
    return (
      <>
        <AdSenseManager config={adsenseConfig} />
        <PublicRouteRenderer
          pathname={normalizedPath}
          screenThemeId={screenThemeId}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((d) => !d)}
          onNavigatePath={navigateToPath}
          isAuthenticated={isAuthenticatedUser}
          onOpenDashboard={() => {
            setActiveTab(adminSession ? 'admin' : 'home');
            navigateToPath('/');
          }}
          adsenseConfig={adsenseConfig}
        />
      </>
    );
  }

  if (!authReady && !adminSession) {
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

  if (normalizedPath === '/login' || (!studentSession && !adminSession)) {
    return (
      <AuthGateway
        language={language}
        onChangeLanguage={setLanguage}
        screenThemeId={screenThemeId}
        onChangeScreenTheme={setScreenThemeId}
        onGoogleLoginComplete={() => {
          setShowNameOnboarding(true);
          setActiveTab('home');
          navigateToPath('/');
        }}
        onAdminLoginSuccess={(session) => {
          setAdminSession(session);
          setActiveTab('admin');
          navigateToPath('/');
        }}
        onNavigatePath={navigateToPath}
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
                DEVELOPED BY: ABHISHEK YADAV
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

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Preferred Study Language
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'en', label: 'English' },
                  { id: 'hi', label: 'हिन्दी' },
                  { id: 'hinglish', label: 'Hinglish' },
                ].map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLanguage(l.id as LanguageMode)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                      language === l.id
                        ? `bg-gradient-to-r ${screenTheme.accentGradient} text-white border-transparent`
                        : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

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
        fontScale === 'large' ? 'text-lg' : 'text-base'
      }`}
    >
      <AdSenseManager config={adsenseConfig} />
      {/* Top Bar Contract: Strictly 3 zones separated by gap-8 */}
      <header className={`sticky top-0 z-40 border-b ${screenTheme.headerBg} backdrop-blur-md no-print`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 min-h-16 py-1.5 sm:py-0 flex items-center justify-between gap-2 sm:gap-8">
          {/* Zone 1: Brand Wordmark + Unboxed Developer Attribution Directly Underneath */}
          <button
            type="button"
            onClick={() => navigateToTab('home')}
            className="text-left min-w-0 sm:whitespace-nowrap sm:shrink-0 cursor-pointer"
          >
            <span className="block text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-none truncate">
              Educations Saathi
            </span>
            <span className="block text-[9.5px] sm:text-[10.5px] font-extrabold rainbow-text tracking-wide leading-tight mt-0.5">
              DEVELOPED BY: ABHISHEK YADAV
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
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0 max-w-full">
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
              className="max-w-full min-w-0 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer"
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

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 max-w-full">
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
                className="px-3 py-1.5 rounded-lg border border-yellow-400/70 bg-slate-900 dark:bg-slate-950 text-xs font-extrabold text-yellow-300 hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer max-w-[175px] sm:max-w-[230px] shadow-sm"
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
              onClick={() => {
                setActiveTab('home');
                setSearchFocusNonce((n) => n + 1);
              }}
              title="Smart Search (Ctrl+K / Cmd+K)"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer inline-flex items-center gap-1"
              aria-label="Smart Search"
            >
              <Search className="w-4 h-4" />
              <span className="hidden lg:inline text-[11px] font-bold">Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={() => setLowDataMode((m) => !m)}
              title="Low-Data Fast Mode for slow rural internet"
              className={`p-2 rounded-lg border text-xs font-bold cursor-pointer inline-flex items-center gap-1 ${
                lowDataMode
                  ? 'border-emerald-500 bg-emerald-600 text-white'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              aria-label="Toggle Low-Data Mode"
            >
              <Wifi className="w-4 h-4" />
              <span className="hidden xl:inline">{lowDataMode ? 'Lite' : 'Data'}</span>
            </button>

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
      <main
        className={`${
          ['ai', 'library', 'practice', 'advanced', 'features'].includes(activeTab)
            ? 'w-full max-w-[1600px]'
            : 'max-w-7xl'
        } mx-auto px-3 sm:px-6 py-6 sm:py-8`}
      >
        {activeTab !== 'admin' && (
          <AdSenseSlot placement="header" adsenseConfig={adsenseConfig} className="mb-6 mt-0" />
        )}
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
            onNavigate={(tab) => {
              recordLearningActivity({
                title: tab === 'ai' ? 'Doubt Saathi AI Solver' : tab === 'library' ? 'Chapter Notes Vault' : 'Interactive Study Workspace',
                subtitle: `${classTheme.label} · ${currentStudent.board}`,
                targetTab: tab,
              });
              navigateToTab(tab);
            }}
            onOpenNote={(note) => {
              setSelectedNote(note);
              recordLearningActivity({
                title: language === 'hi' ? note.titleHi : note.title,
                subtitle: `${note.subject} · Ch. ${note.chapterNumber} · ${note.readMinutes} min`,
                targetTab: 'library',
                noteId: note.id,
              });
              navigateToTab('library');
            }}
            onOpenTool={(tool, dl) => {
              setPracticeTool(tool);
              if (dl) {
                setFeatureDeepLink({ ...dl, nonce: Date.now() });
              }
              recordLearningActivity({
                title: `Practice Tool: ${tool.replace(/_/g, ' ').toUpperCase()}`,
                subtitle: `${classTheme.label} · ${currentStudent.board}`,
                targetTab: 'practice',
                toolId: tool,
              });
            }}
            onOpenSupport={() => setShowSupportModal(true)}
            onAskDoubt={(q) => {
              setDoubtAutoQuery({ ...q, nonce: Date.now() });
              recordLearningActivity({
                title: `Doubt AI: ${q.prompt.slice(0, 40)}`,
                subtitle: `${classTheme.label} · ${currentStudent.board}`,
                targetTab: 'ai',
              });
              navigateToTab('ai');
            }}
            onEarnCoins={handleEarnCoins}
            lastActivity={lastActivity}
            onOpenPersonalize={() => setShowPersonalizeModal(true)}
            lowDataMode={lowDataMode}
            onToggleLowData={() => setLowDataMode((m) => !m)}
            searchFocusNonce={searchFocusNonce}
            categoryFilter={hubCategoryFilter}
            onChangeCategoryFilter={setHubCategoryFilter}
            featureControls={featureControls}
            adsenseConfig={adsenseConfig}
          />
        )}

        {activeTab === 'ai' && (
          <Suspense
            fallback={
              <div className="p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center text-xs font-semibold text-slate-500">
                Loading Doubt Saathi AI...
              </div>
            }
          >
            <DoubtSaathiView
              language={language}
              onChangeLanguage={setLanguage}
              classTheme={classTheme}
              board={currentStudent.board}
              stream={currentStudent.stream || 'Science'}
              lowDataMode={lowDataMode}
              onSaveBookmark={handleSaveBookmark}
              onEarnCoins={handleEarnCoins}
              featureControls={featureControls}
              isPremium={currentStudent.isPremium}
              onGoPremium={() => navigateToTab('premium')}
              onBack={handleGoBack}
              autoQuery={doubtAutoQuery}
            />
          </Suspense>
        )}

        {activeTab === 'library' && (
          <Suspense
            fallback={
              <div className="p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center text-xs font-semibold text-slate-500">
                Loading Study Library...
              </div>
            }
          >
            <LibraryView
              language={language}
              onChangeLanguage={setLanguage}
              classTheme={classTheme}
              board={currentStudent.board}
              student={currentStudent}
              notes={allNotes}
              pyqs={allPyqs}
              qaItems={allQas}
              featureControls={featureControls}
              selectedNote={selectedNote}
              onSelectNote={(n) => {
                setSelectedNote(n);
                if (n) {
                  recordLearningActivity({
                    title: language === 'hi' ? n.titleHi : n.title,
                    subtitle: `${n.subject} · Ch. ${n.chapterNumber}`,
                    targetTab: 'library',
                    noteId: n.id,
                  });
                }
              }}
              completedChapterIds={completedChapterIds}
              onToggleChapterComplete={handleToggleChapterComplete}
              offlineNoteIds={offlineNoteIds}
              onToggleOfflineNote={handleToggleOfflineNote}
              bookmarks={bookmarks}
              onSaveBookmark={handleSaveBookmark}
              onGoPremium={() => navigateToTab('premium')}
              onBack={handleGoBack}
              deepLink={featureDeepLink}
              adsenseConfig={adsenseConfig}
            />
          </Suspense>
        )}

        {activeTab === 'practice' && (
          <Suspense
            fallback={
              <div className="p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center text-xs font-semibold text-slate-500">
                Loading Practice &amp; Interactive Labs...
              </div>
            }
          >
            <PracticeToolsView
              language={language}
              onChangeLanguage={setLanguage}
              classTheme={classTheme}
              student={currentStudent}
              mcqs={allMcqs}
              activeTool={practiceTool}
              onChangeTool={(tool) => {
                setPracticeTool(tool);
                recordLearningActivity({
                  title: `Practice Tool: ${tool.replace(/_/g, ' ').toUpperCase()}`,
                  subtitle: `${classTheme.label} · ${currentStudent.board}`,
                  targetTab: 'practice',
                  toolId: tool,
                });
              }}
              onNavigateTab={navigateToTab}
              onEarnCoins={handleEarnCoins}
              featureControls={featureControls}
              onGoPremium={() => navigateToTab('premium')}
              onBack={handleGoBack}
              deepLink={featureDeepLink}
              adsenseConfig={adsenseConfig}
            />
          </Suspense>
        )}

        {activeTab === 'advanced' && (
          <Suspense
            fallback={
              <div className="p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center text-xs font-semibold text-slate-500">
                Loading 30 Advanced AI &amp; Exam Suite...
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
          <Suspense
            fallback={
              <div className="p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center text-xs font-semibold text-slate-500">
                Loading 1,200+ Features Directory...
              </div>
            }
          >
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
          </Suspense>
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
            <Suspense
              fallback={
                <div className="p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center text-xs font-semibold text-slate-500">
                  Loading Direct UPI Pro &amp; Topper Batches...
                </div>
              }
            >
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
            </Suspense>
          )
        )}

        {activeTab === 'admin' && (
          <Suspense
            fallback={
              <div className="p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center text-xs font-semibold text-slate-500">
                Loading Admin Console...
              </div>
            }
          >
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
          </Suspense>
        )}
      </main>

      {activeTab !== 'admin' && (
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <AdSenseSlot placement="footer" adsenseConfig={adsenseConfig} />
        </div>
      )}

      {/* Clean Editorial Footer */}
      <footer className="max-w-7xl mx-auto px-3 sm:px-6 py-8 border-t border-slate-200 dark:border-slate-800 space-y-4 text-xs text-slate-500 dark:text-slate-400 no-print">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="text-center lg:text-left">© {new Date().getFullYear()} Educations Saathi · Class 1–12 Bilingual Study Platform (Science · Commerce · Arts)</p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {featureControls.modules.whatsappSupport !== 'disabled' && (
              <button type="button" onClick={() => setShowSupportModal(true)} className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer">
                WhatsApp Support
              </button>
            )}
            <PublicLegalFooterLinks currentPath={pathname} onNavigatePath={navigateToPath} />
            <button type="button" onClick={() => setInfoModal('feedback')} className="hover:underline cursor-pointer">
              Help &amp; Feedback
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
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {infoModal === 'about' && 'About Educations Saathi / EduPlay Premium'}
                {infoModal === 'privacy' && 'Privacy Policy & Terms'}
                {infoModal === 'feedback' && '24/7 Student Help & Feedback'}
              </h3>
              <div className="flex items-center gap-2 shrink-0">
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
              <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>
                  <strong>EDUCATIONSSAATHI / EDUPLAY PREMIUM</strong> empowers students across Class 1 to 12 in English, Hindi, and Hinglish across CBSE, Bihar Board, Jharkhand Board (JAC), ICSE, UP, MP, Rajasthan &amp; Maharashtra Boards with Doubt Saathi AI, 30 Advanced Learning Features, Class 1–12 A–Z Formula Vault, Notes, 10-Year PYQs &amp; direct UPI access.
                </p>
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

      {/* First-Visit 3-Step Personalized Onboarding Popup (Class · Board · Language) */}
      {showPersonalizeModal && !showNameOnboarding && !adminSession && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4 no-print">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
            <div className={`p-5 bg-gradient-to-r ${classTheme.heroGradient} text-white flex items-center justify-between`}>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-white/90">
                  Personalized Study Setup (3 Steps)
                </p>
                <h2 className="text-lg font-extrabold">
                  अपनी कक्षा, बोर्ड और भाषा चुनें
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.setItem(PERSONALIZED_KEY, '1');
                  } catch {
                    // ignore
                  }
                  setShowPersonalizeModal(false);
                }}
                aria-label="Close personalization"
                className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  1. Select Your Class (1–12)
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {CLASS_THEMES.map((ct) => (
                    <button
                      key={ct.classNum}
                      type="button"
                      onClick={() => updateCurrentStudent({ classNum: ct.classNum })}
                      className={`py-2 rounded-xl text-xs font-bold cursor-pointer border transition-colors ${
                        currentStudent.classNum === ct.classNum
                          ? `${ct.accentBg} text-white border-transparent shadow-sm`
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      Class {ct.classNum}
                    </button>
                  ))}
                </div>
              </div>

              {currentStudent.classNum >= 11 && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Stream (Class 11–12)
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Science', 'Commerce', 'Arts'] as AcademicStream[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => updateCurrentStudent({ stream: st })}
                        className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                          (currentStudent.stream || 'Science') === st
                            ? `${classTheme.accentBg} text-white border-transparent`
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  2. Select Education Board
                </label>
                <select
                  value={currentStudent.board}
                  onChange={(e) => updateCurrentStudent({ board: e.target.value as BoardName })}
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-slate-100"
                >
                  {BOARDS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  3. Study Medium / Language
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'en', label: 'English' },
                    { id: 'hi', label: 'हिन्दी' },
                    { id: 'hinglish', label: 'Hinglish' },
                  ].map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLanguage(l.id as LanguageMode)}
                      className={`min-h-[40px] py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                        language === l.id
                          ? `${classTheme.accentBg} text-white border-transparent shadow-sm`
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.setItem(PERSONALIZED_KEY, '1');
                  } catch {
                    // ignore
                  }
                  setShowPersonalizeModal(false);
                }}
                className={`w-full min-h-[46px] px-5 py-3 rounded-2xl text-sm font-bold text-white ${classTheme.accentBg} shadow-md inline-flex items-center justify-center gap-2 cursor-pointer`}
              >
                <span>Start {classTheme.label} ({currentStudent.board}) Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Tab Bar: Home, Doubt AI, Library, Practice, All Features (1,168+), Pro */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 flex items-center justify-around no-print">
        {[
          {
            id: 'home',
            label: 'Home',
            icon: Home,
            active: activeTab === 'home',
            hidden: false,
            onClick: () => navigateToTab('home'),
          },
          {
            id: 'ai',
            label: 'Doubt AI',
            icon: Sparkles,
            active: activeTab === 'ai' || activeTab === 'advanced',
            hidden: featureControls.modules.doubtAi === 'disabled',
            onClick: () => navigateToTab('ai'),
          },
          {
            id: 'library',
            label: 'Library',
            icon: BookOpen,
            active: activeTab === 'library',
            hidden:
              featureControls.modules.notesLibrary === 'disabled' &&
              featureControls.modules.pyqPapers === 'disabled' &&
              featureControls.modules.qaBank === 'disabled',
            onClick: () => navigateToTab('library'),
          },
          {
            id: 'practice',
            label: 'Practice',
            icon: ClipboardCheck,
            active: activeTab === 'practice',
            hidden: false,
            onClick: () => navigateToTab('practice'),
          },
          {
            id: 'features',
            label: 'Features',
            icon: Layers,
            active: activeTab === 'features',
            hidden: false,
            onClick: () => navigateToTab('features'),
          },
          {
            id: 'premium',
            label: 'Pro',
            icon: Crown,
            active: activeTab === 'premium',
            hidden: featureControls.modules.directUpiPremium === 'disabled',
            onClick: () => navigateToTab('premium'),
          },
        ]
          .filter((tab) => !tab.hidden)
          .map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={tab.onClick}
                className={`min-h-[44px] flex-1 min-w-0 px-0.5 flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                  tab.active ? classTheme.accentText : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span className="text-[9.5px] font-bold tracking-tight truncate max-w-full">
                  {tab.label}
                </span>
              </button>
            );
          })}
      </nav>
    </div>
  );
}
