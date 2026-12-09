import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { CLASS_9_TO_12_PACKS } from './src/data/class9to12StudyPack.ts';
import {
  buildFallbackScratchDiagram,
  findInstantAiBrainPack,
  formatAiBrainPackToText,
  stripRawMarkdownSigns,
} from './src/data/aiBrainKnowledge.ts';
import {
  getAllSitemapUrls,
  isPrivateNoindexRoute,
  isPublicBrowseRoute,
  normalizePublicPathname,
} from './src/lib/publicPagesSeo.ts';

dotenv.config();

interface StoreData {
  adminUserId: string;
  adminPassHash: string | null;
  whatsappSupportNumber: string | null;
  upiConfig: {
    upiId: string;
    merchantName: string;
    qrImageDataUrl: string | null;
  };
  plans: Array<{
    id: string;
    name: string;
    audience: string;
    durationDays: number;
    priceInr: number;
    originalPriceInr: number;
    features: string[];
    badge?: string;
  }>;
  coupons: Array<{
    code: string;
    discountPercent: number;
    maxDiscountInr: number;
    active: boolean;
    label: string;
  }>;
  payments: Array<{
    id: string;
    studentId: string;
    studentName: string;
    planId: string;
    planName: string;
    batchId?: string | null;
    batchTitle?: string | null;
    amountInr: number;
    couponCode: string | null;
    utr: string;
    upiApp: string;
    screenshotDataUrl: string | null;
    status: 'pending' | 'approved' | 'rejected';
    rejectionReason?: string;
    createdAt: string;
    verifiedAt?: string;
  }>;
  students: Array<{
    id: string;
    name: string;
    email?: string;
    photoURL?: string;
    classNum: number;
    board: string;
    stream?: 'Science' | 'Commerce' | 'Arts' | 'General';
    isPremium: boolean;
    premiumPlanName: string | null;
    premiumExpiresAt: string | null;
    unlockedBatchIds?: string[];
    blocked: boolean;
    coins: number;
    streakDays: number;
    referralCode: string;
    lastLoginAt?: string;
    lastLogoutAt?: string | null;
    loginCount?: number;
  }>;
  loginHistory: Array<{
    id: string;
    studentId: string;
    name: string;
    email?: string;
    classNum: number;
    board: string;
    stream?: 'Science' | 'Commerce' | 'Arts' | 'General';
    loginAt: string;
    logoutAt: string | null;
    status: 'online' | 'logged_out';
    deviceInfo?: string;
  }>;
  batches: Array<{
    id: string;
    title: string;
    tagline: string;
    targetClasses: number[];
    board: string;
    subjects: string[];
    facultyName: string;
    priceInr: number;
    originalPriceInr: number;
    validityDays: number;
    startDate: string;
    endDate: string;
    badgeText: string;
    accentGradient: string;
    active: boolean;
    perks: string[];
    includesDoubtSupport: boolean;
    includesCertificate: boolean;
    includesLiveClasses: boolean;
    materials: Array<{
      id: string;
      kind: 'live_class' | 'notes_pdf' | 'dpp' | 'mock_test' | 'pyq' | 'mentor_perk';
      title: string;
      subject: string;
      scheduleOrMeta: string;
      content: string;
      resourceUrl?: string;
      isFreeDemo: boolean;
      classNum?: number;
      stream?: 'Science' | 'Commerce' | 'Arts' | 'General';
      chapterPackId?: string;
      createdAt: string;
    }>;
    createdAt: string;
  }>;
  banners: Array<{
    id: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    targetTab: string;
    active: boolean;
  }>;
  notifications: Array<{
    id: string;
    title: string;
    message: string;
    targetClass: number | 'all';
    createdAt: string;
  }>;
  customNotes: Array<Record<string, unknown>>;
  customPyqs: Array<Record<string, unknown>>;
  customMcqs: Array<Record<string, unknown>>;
  customQas: Array<Record<string, unknown>>;
  featureControls: {
    modules: Record<string, 'enabled' | 'pro' | 'disabled'>;
    aiControls: {
      allowImageUpload: boolean;
      allowVoiceInput: boolean;
      allowLongNotes: boolean;
      maxMcqQuestions: number;
    };
    platformControls: {
      maintenanceBanner: string;
      enableCoinsAndRewards: boolean;
      chapterCoinReward: number;
      allowedBoards: string[];
      minClass: number;
      maxClass: number;
      certificateMinAccuracy: number;
      requireChapterCompleteForCert: boolean;
      offlinePackLimit: number;
    };
  };
  quizAttempts: Array<{
    id: string;
    studentId: string;
    subject: string;
    chapter: string;
    topic: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    correct: boolean;
    timeSpentSec: number;
    createdAt: string;
  }>;
  revisionPlans: Array<{
    id: string;
    studentId: string;
    subject: string;
    chapter: string;
    nextDueDate: string;
    intervalDays: number;
    completedCount: number;
    lastReviewedAt?: string;
    status: 'due' | 'upcoming' | 'completed';
  }>;
  issuedCertificates: Array<{
    id: string;
    certificateId: string;
    studentId: string;
    studentName: string;
    classNum: number;
    board: string;
    subject: string;
    chapterOrCourse: string;
    accuracyPercent: number;
    issuedAt: string;
    status: 'valid' | 'revoked';
  }>;
  forumPosts: Array<{
    id: string;
    authorId: string;
    authorName: string;
    classNum: number;
    board: string;
    subject: string;
    chapter: string;
    question: string;
    imageDataUrl?: string | null;
    replies: Array<{
      id: string;
      authorId: string;
      authorName: string;
      authorRole: 'student' | 'teacher' | 'ai_mentor' | 'admin';
      text: string;
      helpfulCount: number;
      createdAt: string;
    }>;
    helpfulVotes: number;
    reportedCount: number;
    hiddenByAdmin?: boolean;
    createdAt: string;
  }>;
  studyGroups: Array<{
    id: string;
    name: string;
    subject: string;
    chapter: string;
    classNum: number;
    board: string;
    goal: string;
    memberIds: string[];
    posts: Array<{
      id: string;
      authorId: string;
      authorName: string;
      text: string;
      resourceTitle?: string;
      reported?: boolean;
      createdAt: string;
    }>;
    hiddenByAdmin?: boolean;
    createdAt: string;
  }>;
  aiContentReviews: Array<{
    id: string;
    studentId: string;
    studentName: string;
    featureType: string;
    classNum: number;
    board: string;
    subject: string;
    promptPreview: string;
    outputPreview: string;
    status: 'approved' | 'pending' | 'flagged';
    createdAt: string;
  }>;
  studentBadges: Record<string, string[]>;
  supportTickets: Array<{
    id: string;
    studentId: string;
    studentName: string;
    classNum: number;
    board: string;
    category: string;
    message: string;
    createdAt: string;
  }>;
  auditLogs: Array<{
    id: string;
    actor: string;
    action: string;
    detail: string;
    timestamp: string;
  }>;
  adsenseConfig: {
    enabled: boolean;
    approvalStatus: 'pending_approval' | 'ready_approved' | 'rejected';
    publisherId: string;
    autoAdsEnabled: boolean;
    autoAdsConfigNote: string;
    manualAdsEnabled: boolean;
    mobileAdsEnabled: boolean;
    desktopAdsEnabled: boolean;
    mobileAdFormat: 'auto' | 'fluid' | 'rectangle';
    desktopAdFormat: 'auto' | 'horizontal' | 'rectangle';
    slots: {
      headerSlotId: string;
      footerSlotId: string;
      homepageSlotId: string;
      notesSlotId: string;
      mcqSlotId: string;
      quizSlotId: string;
      pyqSlotId: string;
    };
    placements: {
      headerEnabled: boolean;
      footerEnabled: boolean;
      homepageEnabled: boolean;
      notesEnabled: boolean;
      mcqEnabled: boolean;
      quizEnabled: boolean;
      pyqEnabled: boolean;
    };
    extraAdsTxtLines: string[];
    updatedAt?: string;
  };
}

function readExistingAdsTxtInfo(): { publisherId: string; extraLines: string[] } {
  const candidates = [
    path.resolve(process.cwd(), 'public', 'ads.txt'),
    path.resolve(process.cwd(), 'dist', 'ads.txt'),
  ];
  let raw = '';
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        raw = fs.readFileSync(filePath, 'utf8');
        if (raw.trim()) break;
      }
    } catch {
      // ignore read errors
    }
  }
  let detectedPub = 'ca-pub-7095445108398286';
  const extraLines: string[] = [];
  if (raw.trim()) {
    const lines = raw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    for (const line of lines) {
      const m = line.match(/^google\.com\s*,\s*(pub-\d{10,20})\s*,\s*DIRECT\s*,\s*f08c47fec0942fa0/i);
      if (m) {
        detectedPub = `ca-${m[1].toLowerCase()}`;
      } else if (!extraLines.includes(line)) {
        extraLines.push(line);
      }
    }
  }
  return { publisherId: detectedPub, extraLines: extraLines.slice(0, 20) };
}

function createDefaultAdSenseConfig(): StoreData['adsenseConfig'] {
  const existing = readExistingAdsTxtInfo();
  return {
    enabled: false,
    approvalStatus: 'pending_approval',
    publisherId: existing.publisherId,
    autoAdsEnabled: true,
    autoAdsConfigNote: 'Google AdSense Auto Ads (responsive mobile, tablet & desktop)',
    manualAdsEnabled: true,
    mobileAdsEnabled: true,
    desktopAdsEnabled: true,
    mobileAdFormat: 'auto',
    desktopAdFormat: 'auto',
    slots: {
      headerSlotId: '',
      footerSlotId: '',
      homepageSlotId: '',
      notesSlotId: '',
      mcqSlotId: '',
      quizSlotId: '',
      pyqSlotId: '',
    },
    placements: {
      headerEnabled: false,
      footerEnabled: false,
      homepageEnabled: true,
      notesEnabled: true,
      mcqEnabled: true,
      quizEnabled: true,
      pyqEnabled: true,
    },
    extraAdsTxtLines: existing.extraLines,
    updatedAt: new Date().toISOString(),
  };
}

function formatGoogleAdsTxtLine(publisherId: string): string {
  const clean = publisherId.trim().toLowerCase();
  if (!/^ca-pub-\d{10,20}$/.test(clean)) return '';
  const pubToken = clean.replace(/^ca-/, '');
  return `google.com, ${pubToken}, DIRECT, f08c47fec0942fa0`;
}

function buildAdsTxtContent(config: StoreData['adsenseConfig']): string {
  const lines: string[] = [];
  const primaryLine = formatGoogleAdsTxtLine(config.publisherId || '');
  if (primaryLine) {
    lines.push(primaryLine);
  }
  const existingDisk = readExistingAdsTxtInfo();
  const mergedExtras = [...(config.extraAdsTxtLines || []), ...existingDisk.extraLines];
  for (const extra of mergedExtras) {
    const clean = String(extra || '').trim();
    if (!clean) continue;
    if (/^google\.com\s*,\s*pub-\d{10,20}\s*,\s*DIRECT\s*,\s*f08c47fec0942fa0/i.test(clean)) continue;
    if (!lines.includes(clean)) {
      lines.push(clean);
    }
  }
  return lines.length > 0 ? `${lines.join('\n')}\n` : '# Configure a valid Google AdSense Publisher ID in Admin Panel\n';
}

function createDefaultFeatureControls(): StoreData['featureControls'] {
  return {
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
      allowedBoards: [
        'CBSE',
        'ICSE',
        'UP Board',
        'Bihar Board',
        'Jharkhand Board',
        'MP Board',
        'Rajasthan Board',
        'Maharashtra Board',
      ],
      minClass: 1,
      maxClass: 12,
      certificateMinAccuracy: 60,
      requireChapterCompleteForCert: true,
      offlinePackLimit: 25,
    },
  };
}

const IS_VERCEL = process.env.VERCEL === '1' || Boolean(process.env.VERCEL_ENV);
const SEED_STORE_PATH = path.resolve(process.cwd(), 'data', 'store.json');
const DATA_DIR = IS_VERCEL ? '/tmp' : path.resolve(process.cwd(), 'data');
const STORE_PATH = IS_VERCEL
  ? path.resolve('/tmp', 'educations-saathi-store.json')
  : path.resolve(DATA_DIR, 'store.json');
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  (IS_VERCEL
    ? crypto
        .createHash('sha256')
        .update(
          `es-vercel-${process.env.ADMIN_PASSCODE || 'default'}-${process.env.VERCEL_PROJECT_ID || process.env.VERCEL_URL || 'educationssaathi'}`
        )
        .digest('hex')
    : crypto.randomBytes(32).toString('hex'));
const IMAGE_DATA_URL_REGEX = /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/;

function buildBatchPackMaterials(
  batchPrefix: string,
  targetClasses: number[],
  freeDemoStreamLimit = 1
): StoreData['batches'][number]['materials'] {
  const seenStreams = new Set<string>();
  const baseTs = Date.now() - 86400 * 1000;
  return CLASS_9_TO_12_PACKS.filter((p) => targetClasses.includes(p.classNum)).map((pack, idx) => {
    const streamKey = `${pack.classNum}-${pack.stream}`;
    let isDemo = false;
    if (!seenStreams.has(streamKey) && seenStreams.size < freeDemoStreamLimit * targetClasses.length) {
      seenStreams.add(streamKey);
      isDemo = true;
    }
    return {
      id: `mat-${batchPrefix}-${pack.id}`,
      kind: 'notes_pdf' as const,
      title: `Class ${pack.classNum} ${pack.subject} · Ch ${pack.chapterNumber}: ${pack.title} (${pack.titleHi})`,
      subject: pack.subject,
      scheduleOrMeta: `${pack.stream} Stream · 10-Page EN/HI Notes · 20 MCQ · 20 Quiz · 20 Imp Q&A`,
      content: `Complete Bilingual Chapter Study Pack (${pack.board}):\n• 10-Page Detailed Notes (English + हिन्दी Medium)\n• 20 Chapter MCQs with bilingual solutions\n• 20 Interactive Chapter Quiz Drills (Assertion-Reason, Formula & Concept)\n• 20 Important Board Questions & Answers (1M/2M/3M/5M)\n• Solved All-Board PYQs (CBSE, ICSE, Bihar, JAC, UP, MP, Rajasthan, Maharashtra)\n\nOpen the Chapter Study Vault inside this Classroom to read all 10 pages & attempt the live MCQ/Quiz tests.`,
      isFreeDemo: isDemo,
      classNum: pack.classNum,
      stream: pack.stream,
      chapterPackId: pack.id,
      createdAt: new Date(baseTs - idx * 60000).toISOString(),
    };
  });
}

function createDefaultStore(): StoreData {
  return {
    adminUserId: 'narendramodi91@gamil.com',
    adminPassHash: null,
    whatsappSupportNumber: null,
    upiConfig: {
      upiId: 'educationssaathi@upi',
      merchantName: 'Educations Saathi Learning',
      qrImageDataUrl: null,
    },
    plans: [
      {
        id: 'plan-free',
        name: 'Free Foundation',
        audience: 'For daily chapter exploration',
        durationDays: 0,
        priceInr: 0,
        originalPriceInr: 0,
        features: [
          'Core Class 1–12 NCERT chapter summaries',
          '5 Doubt Saathi AI questions per day',
          'Standard practice quizzes & Formula Book',
        ],
      },
      {
        id: 'plan-monthly',
        name: 'Monthly Saathi Pro',
        audience: 'For focused exam months',
        durationDays: 30,
        priceInr: 99,
        originalPriceInr: 199,
        features: [
          'Unlimited Doubt Saathi AI (Text, Photo & Voice)',
          'All Class 1–12 Notes + Topper Handwritten Sheets',
          '10-Year Solved PYQs & Offline PDF Mode',
        ],
        badge: 'Popular',
      },
      {
        id: 'plan-yearly',
        name: 'Yearly Board Topper',
        audience: 'For full-year mastery & mock tests',
        durationDays: 365,
        priceInr: 599,
        originalPriceInr: 1499,
        features: [
          'Everything in Monthly Pro for 12 months',
          'Unlimited Board Mock Tests with Rank Analysis',
          'Parent Progress Digest & Priority Doubt Support',
        ],
        badge: 'Best Value',
      },
      {
        id: 'plan-subject',
        name: 'Single Subject Pass',
        audience: 'For targeted subject boost',
        durationDays: 90,
        priceInr: 49,
        originalPriceInr: 99,
        features: [
          'Full access to 1 chosen subject for 90 days',
          'Chapter Notes, PYQs & Topic MCQ Bank',
          'Formula Sheets & Revision Flashcards',
        ],
      },
      {
        id: 'plan-combo',
        name: 'Sibling Class Combo',
        audience: 'For 2–3 classes on one device',
        durationDays: 180,
        priceInr: 299,
        originalPriceInr: 599,
        features: [
          'Multi-profile unlock for up to 3 classes',
          'All Boards: CBSE, ICSE & State Boards',
          'Full Offline Notes & Sample Paper Vault',
        ],
      },
    ],
    coupons: [
      { code: 'SAATHI20', discountPercent: 20, maxDiscountInr: 150, active: true, label: '20% Student Welcome' },
      { code: 'FESTIVE50', discountPercent: 50, maxDiscountInr: 250, active: true, label: '50% Festive Board Offer' },
    ],
    payments: [
      {
        id: 'pay-sample-1',
        studentId: 'stu-aarav',
        studentName: 'Aarav Sharma',
        planId: 'plan-yearly',
        planName: 'Yearly Board Topper',
        amountInr: 479,
        couponCode: 'SAATHI20',
        utr: '431982741055',
        upiApp: 'PhonePe',
        screenshotDataUrl: null,
        status: 'pending',
        createdAt: new Date(Date.now() - 3600 * 1000).toISOString(),
      },
    ],
    students: [
      {
        id: 'stu-aarav',
        name: 'Aarav Sharma',
        classNum: 10,
        board: 'CBSE',
        stream: 'Science',
        isPremium: false,
        premiumPlanName: null,
        premiumExpiresAt: null,
        unlockedBatchIds: [],
        blocked: false,
        coins: 420,
        streakDays: 7,
        referralCode: 'SAATHI-AARAV10',
      },
      {
        id: 'stu-ananya',
        name: 'Ananya Verma',
        classNum: 12,
        board: 'UP Board',
        stream: 'Science',
        isPremium: true,
        premiumPlanName: 'Yearly Board Topper',
        premiumExpiresAt: new Date(Date.now() + 240 * 86400 * 1000).toISOString(),
        unlockedBatchIds: ['batch-all-foundation'],
        blocked: false,
        coins: 960,
        streakDays: 14,
        referralCode: 'SAATHI-ANANYA12',
      },
    ],
    loginHistory: [],
    batches: [
      {
        id: 'batch-all-foundation',
        title: 'Sankalp All-Class Mastery Batch (Class 1–12)',
        tagline: 'Complete Live + Recorded Classes, Bilingual 10-Page Notes, 20 MCQ/Quiz/Imp Q&A per chapter & 10-Year PYQs for every class',
        targetClasses: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        board: 'All Boards',
        subjects: [
          'Mathematics',
          'Science',
          'Physics',
          'Chemistry',
          'Biology',
          'Computer Science',
          'Accountancy',
          'Business Studies',
          'Economics',
          'Applied Mathematics',
          'Entrepreneurship',
          'Social Science',
          'History',
          'Political Science',
          'Geography',
          'Sociology',
          'Psychology',
          'English',
          'Hindi',
          'Sanskrit',
        ],
        facultyName: 'Abhishek Kumar & Senior Mentors',
        priceInr: 299,
        originalPriceInr: 999,
        validityDays: 365,
        startDate: '2026-12-01',
        endDate: '2027-11-30',
        badgeText: 'All Classes 1–12',
        accentGradient: 'from-indigo-600 via-purple-600 to-pink-600',
        active: true,
        perks: [
          'Live & Recorded Bilingual Classes (Hindi + English)',
          'Full Chapterwise Topper Handwritten PDF Notes',
          'Daily Practice Problems (DPP) with Video/Text Solutions',
          'Sunday All-India Leaderboard Mock Tests & Merit Certificate',
          '24/7 Priority Doubt Solving & Exam Strategy Mentorship',
        ],
        includesDoubtSupport: true,
        includesCertificate: true,
        includesLiveClasses: true,
        materials: [
          {
            id: 'mat-all-demo-1',
            kind: 'live_class',
            title: 'Orientation: How to Score 95%+ in Any Class & Board',
            subject: 'Strategy',
            scheduleOrMeta: 'Mon–Sat · 5:00 PM Live + Recorded',
            content: 'Complete roadmap covering NCERT line-by-line mastery, Sunday test rhythm, active recall flashcards, and answer-sheet presentation.',
            isFreeDemo: true,
            createdAt: new Date(Date.now() - 86400 * 1000).toISOString(),
          },
          {
            id: 'mat-all-notes-1',
            kind: 'notes_pdf',
            title: 'Formula & Concept Revision Master Booklet (All Boards)',
            subject: 'Mathematics & Science',
            scheduleOrMeta: '45 Pages · Printable Study Sheet',
            content: 'Covers core algebraic identities, geometry theorems, Ohm’s law, mirror/lens sign conventions, chemical reactions table, and grammar rules.',
            isFreeDemo: true,
            createdAt: new Date(Date.now() - 72000 * 1000).toISOString(),
          },
          {
            id: 'mat-all-dpp-1',
            kind: 'dpp',
            title: 'Daily Practice Sheet #01 — High-Weightage Mixed Drills',
            subject: 'Mathematics',
            scheduleOrMeta: '20 Questions · Step-by-Step Solutions',
            content: 'Q1. Solve quadratic equations by factorization & discriminant.\nQ2. Verify HCF × LCM = Product of two numbers for (26, 91).\nQ3. Find distance between P(-5, 7) and Q(-1, 3).',
            isFreeDemo: false,
            createdAt: new Date(Date.now() - 36000 * 1000).toISOString(),
          },
          ...buildBatchPackMaterials('all', [9, 10, 11, 12], 1),
        ],
        createdAt: new Date(Date.now() - 86400 * 1000).toISOString(),
      },
      {
        id: 'batch-board-9-10',
        title: 'Udaan Class 9 & 10 Board 98% Topper Batch',
        tagline: 'Targeted Board Exam Sprint with Bilingual 10-Page Notes, 20 MCQ/Quiz/Imp Q&A per chapter & 10-Yr Solved PYQs',
        targetClasses: [9, 10],
        board: 'All Boards',
        subjects: ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'Computer Science', 'Sanskrit'],
        facultyName: 'Dr. R.K. Verma & Team Saathi',
        priceInr: 399,
        originalPriceInr: 1299,
        validityDays: 365,
        startDate: '2026-12-01',
        endDate: '2027-04-30',
        badgeText: 'Board Topper Choice',
        accentGradient: 'from-emerald-500 via-teal-600 to-cyan-600',
        active: true,
        perks: [
          'Complete Class 9 & 10 NCERT + Exemplar Solutions',
          '10-Year Board PYQs + Sample Paper Analysis',
          'Full Marking-Scheme Answer Writing Practice',
          'Weekly Chapterwise MCQ + Subjective Tests',
        ],
        includesDoubtSupport: true,
        includesCertificate: true,
        includesLiveClasses: true,
        materials: [
          {
            id: 'mat-10-demo-1',
            kind: 'pyq',
            title: 'Class 10 Science Solved Board PYQ Compendium (Demo)',
            subject: 'Science',
            scheduleOrMeta: '2018–2025 Solved Papers · 80 Marks',
            content: 'Q1. Write balanced chemical equation for thermal decomposition of Ferrous Sulphate.\nAns: 2FeSO₄(s) —Heat→ Fe₂O₃(s) + SO₂(g) + SO₃(g).',
            isFreeDemo: true,
            createdAt: new Date(Date.now() - 48000 * 1000).toISOString(),
          },
          {
            id: 'mat-10-mock-1',
            kind: 'mock_test',
            title: 'Trigonometry & Light Ray-Optics Grand Test',
            subject: 'Maths & Physics',
            scheduleOrMeta: '40 MCQs · 45 Mins',
            content: 'Includes sin²θ + cos²θ identities, height & distance problems, concave/convex mirror numericals, and Snell law refractive index drills.',
            isFreeDemo: false,
            createdAt: new Date(Date.now() - 24000 * 1000).toISOString(),
          },
          ...buildBatchPackMaterials('b910', [9, 10], 1),
        ],
        createdAt: new Date(Date.now() - 72000 * 1000).toISOString(),
      },
      {
        id: 'batch-jac-9-12-combo',
        title: 'Jharkhand Board (JAC) Class 9–12 Complete Topper Combo',
        tagline: 'JAC Board Class 9, 10, 11 & 12 All Streams (Science, Commerce, Arts) Bilingual Notes, 20 MCQ/Quiz/Imp Q&A & PYQs under ₹99',
        targetClasses: [9, 10, 11, 12],
        board: 'Jharkhand Board',
        subjects: [
          'Mathematics',
          'Science',
          'Physics',
          'Chemistry',
          'Biology',
          'Computer Science',
          'Accountancy',
          'Business Studies',
          'Economics',
          'Applied Mathematics',
          'Entrepreneurship',
          'Social Science',
          'History',
          'Political Science',
          'Geography',
          'Sociology',
          'Psychology',
          'Hindi',
          'English',
          'Sanskrit',
        ],
        facultyName: 'Abhishek Kumar & JAC Board Mentors',
        priceInr: 79,
        originalPriceInr: 799,
        validityDays: 365,
        startDate: '2026-12-01',
        endDate: '2027-11-30',
        badgeText: 'JAC 9–12 · ₹79 Only',
        accentGradient: 'from-emerald-600 via-teal-500 to-sky-600',
        active: true,
        perks: [
          'Complete JAC Ranchi Board Class 9, 10, 11 & 12 All-Subject Coverage',
          'JCERT & NCERT Line-by-Line Bilingual Long PDF Notes (Hindi + English)',
          'JAC Official Model Question Sets & 10-Year Solved PYQs',
          'Weekly Objective + Subjective OMR Pattern Mock Tests',
          '24/7 Priority Doubt Solving & Merit Certificate',
        ],
        includesDoubtSupport: true,
        includesCertificate: true,
        includesLiveClasses: true,
        materials: [
          {
            id: 'mat-jac-combo-demo-1',
            kind: 'live_class',
            title: 'JAC Board 2027 Blueprint & 95%+ Score Strategy (Free Demo)',
            subject: 'Strategy',
            scheduleOrMeta: 'Daily 6:00 PM · Hindi & Hinglish',
            content: 'Complete Jharkhand Academic Council (JAC) exam pattern: 30 Objective MCQs + Very Short + Short + Long Answer marking tips across Class 9, 10, 11 & 12.',
            isFreeDemo: true,
            createdAt: new Date(Date.now() - 36000 * 1000).toISOString(),
          },
          {
            id: 'mat-jac-combo-notes-1',
            kind: 'notes_pdf',
            title: 'JAC Class 9–12 Science & Maths Formula Revision Sheet',
            subject: 'Science & Mathematics',
            scheduleOrMeta: 'JCERT Complete Summary · Free Demo',
            content: 'Important physics laws, chemical reactions, trigonometric identities, coordinate geometry, and calculus rules curated strictly for JAC Board exams.',
            isFreeDemo: true,
            createdAt: new Date(Date.now() - 30000 * 1000).toISOString(),
          },
          {
            id: 'mat-jac-combo-pyq-1',
            kind: 'pyq',
            title: 'JAC Board Last 5 Years Solved Model & Question Bank',
            subject: 'All Subjects',
            scheduleOrMeta: 'Objective + Subjective Solutions',
            content: 'Chapter-wise repeated JAC Board questions with clean Hindi & English explanations and full marking steps.',
            isFreeDemo: false,
            createdAt: new Date(Date.now() - 24000 * 1000).toISOString(),
          },
          ...buildBatchPackMaterials('jac912', [9, 10, 11, 12], 1),
        ],
        createdAt: new Date(Date.now() - 40000 * 1000).toISOString(),
      },
      {
        id: 'batch-jac-9-10',
        title: 'JAC Jharkhand Board Class 9 & 10 Matric Sankalp Batch',
        tagline: 'Targeted Jharkhand Board Class 9 & 10 Matric Preparation with JCERT Bilingual 10-Page Notes, 20 MCQ/Quiz & PYQs at ₹49',
        targetClasses: [9, 10],
        board: 'Jharkhand Board',
        subjects: ['Mathematics', 'Science', 'Social Science', 'Hindi', 'English', 'Computer Science', 'Sanskrit'],
        facultyName: 'R.K. Mahto & Team Saathi',
        priceInr: 49,
        originalPriceInr: 499,
        validityDays: 365,
        startDate: '2026-12-01',
        endDate: '2027-04-30',
        badgeText: 'JAC Matric · ₹49',
        accentGradient: 'from-amber-500 via-orange-500 to-rose-600',
        active: true,
        perks: [
          'Full JAC Class 9 & 10 Science, Maths & SST JCERT Syllabus',
          '5 Full-Length JAC Matric Model Paper Mock Tests',
          'Chapter-wise 30+ MCQ Drills + Long Answer Diagrams',
          'Hindi & English Bilingual Handwritten Notes',
        ],
        includesDoubtSupport: true,
        includesCertificate: true,
        includesLiveClasses: true,
        materials: [
          {
            id: 'mat-jac-10-demo-1',
            kind: 'notes_pdf',
            title: 'JAC Class 10 Science: प्रकाश परावर्तन एवं अपवर्तन (Free Demo)',
            subject: 'Science',
            scheduleOrMeta: 'JCERT Hindi + English Notes',
            content: 'दर्पण सूत्र (1/f = 1/v + 1/u), लेंस क्षमता (P = 1/f मीटर में), तथा जैक बोर्ड में बार-बार पूछे जाने वाले किरण आरेख।',
            isFreeDemo: true,
            createdAt: new Date(Date.now() - 20000 * 1000).toISOString(),
          },
          {
            id: 'mat-jac-10-dpp-1',
            kind: 'dpp',
            title: 'JAC Matric Maths Trigonometry & Quadratic DPP',
            subject: 'Mathematics',
            scheduleOrMeta: '25 Important Questions',
            content: 'JAC Board Class 10 standard questions from Ex 8.1 to 8.4 and quadratic roots nature problems.',
            isFreeDemo: false,
            createdAt: new Date(Date.now() - 18000 * 1000).toISOString(),
          },
          ...buildBatchPackMaterials('jac910', [9, 10], 1),
        ],
        createdAt: new Date(Date.now() - 35000 * 1000).toISOString(),
      },
      {
        id: 'batch-jac-11-12',
        title: 'JAC Jharkhand Board Class 11 & 12 Inter Topper Batch (All Streams)',
        tagline: 'JAC Inter Class 11 & 12 Science, Commerce & Arts Bilingual 10-Page Notes, 20 MCQ, 20 Quiz & 20 Imp Q&A under ₹99',
        targetClasses: [11, 12],
        board: 'Jharkhand Board',
        subjects: [
          'Physics',
          'Chemistry',
          'Mathematics',
          'Biology',
          'Computer Science',
          'Accountancy',
          'Business Studies',
          'Economics',
          'Applied Mathematics',
          'Entrepreneurship',
          'History',
          'Political Science',
          'Geography',
          'Sociology',
          'Psychology',
          'English',
          'Hindi',
          'Sanskrit',
        ],
        facultyName: 'S.K. Sinha & Senior Faculty',
        priceInr: 89,
        originalPriceInr: 899,
        validityDays: 365,
        startDate: '2026-12-01',
        endDate: '2027-04-30',
        badgeText: 'JAC Inter · ₹89',
        accentGradient: 'from-violet-600 via-purple-600 to-fuchsia-600',
        active: true,
        perks: [
          'Class 11 & 12 JAC Inter Science/Arts/Commerce Key Subjects',
          '5-Mark Physics Derivations & Organic Chemistry Name Reactions',
          'Calculus Matrices DPP + JAC Inter PYQ Solutions',
          'Weekly Board Pattern Tests & Doubt Clearing',
        ],
        includesDoubtSupport: true,
        includesCertificate: true,
        includesLiveClasses: true,
        materials: [
          {
            id: 'mat-jac-12-demo-1',
            kind: 'pyq',
            title: 'JAC Class 12 Physics Top 5-Mark Derivations (Free Demo)',
            subject: 'Physics',
            scheduleOrMeta: 'Electrostatics, Magnetism & Optics',
            content: 'Gauss theorem applications, Wheatstone bridge balance condition, Lens Maker formula, and Young Double Slit fringe width derivation.',
            isFreeDemo: true,
            createdAt: new Date(Date.now() - 16000 * 1000).toISOString(),
          },
          {
            id: 'mat-jac-12-mock-1',
            kind: 'mock_test',
            title: 'JAC Inter Chemistry & Maths Full Mock Test #1',
            subject: 'Chemistry & Mathematics',
            scheduleOrMeta: '40 Objective + 10 Subjective',
            content: 'Covers Solutions, Electrochemistry, Aldehydes/Ketones, Continuity & Integrals tailored for JAC Inter Board.',
            isFreeDemo: false,
            createdAt: new Date(Date.now() - 12000 * 1000).toISOString(),
          },
          ...buildBatchPackMaterials('jac1112', [11, 12], 1),
        ],
        createdAt: new Date(Date.now() - 30000 * 1000).toISOString(),
      },
      {
        id: 'batch-11-12-all-streams',
        title: 'Shikhar Class 11 & 12 All Streams Board Mastery Batch (Science · Commerce · Arts)',
        tagline: 'Complete Bilingual (Hindi + English) Class 11 & 12 Science, Commerce, Arts & Languages — 10-Page Notes, 20 MCQ, 20 Quiz & 20 Imp Q&A + All-Board PYQs',
        targetClasses: [11, 12],
        board: 'All Boards',
        subjects: [
          'Physics',
          'Chemistry',
          'Mathematics',
          'Biology',
          'Computer Science',
          'Accountancy',
          'Business Studies',
          'Economics',
          'Applied Mathematics',
          'Entrepreneurship',
          'History',
          'Political Science',
          'Geography',
          'Sociology',
          'Psychology',
          'English',
          'Hindi',
          'Sanskrit',
        ],
        facultyName: 'Abhishek Kumar & All-Stream Senior Mentors',
        priceInr: 349,
        originalPriceInr: 1499,
        validityDays: 365,
        startDate: '2026-12-01',
        endDate: '2027-05-31',
        badgeText: '11–12 All Streams',
        accentGradient: 'from-rose-600 via-fuchsia-600 to-indigo-600',
        active: true,
        perks: [
          'Science (Phy, Chem, Maths, Bio, CS), Commerce (Acct, BST, Eco, Applied Maths, Ent) & Arts (Hist, Pol Sci, Geo, Soc, Psych)',
          'Strict 10-Page Bilingual Notes (Hindi + English) per Chapter across All Boards',
          '20 Chapter MCQs + 20 Chapter Quiz Drills + 20 Important Board Q&As per Chapter',
          'All-Board Solved PYQs (CBSE, ICSE, Bihar, JAC, UP, MP, Rajasthan, Maharashtra)',
          '24/7 Stream Mentor Doubt Clearing & Merit Certificate',
        ],
        includesDoubtSupport: true,
        includesCertificate: true,
        includesLiveClasses: true,
        materials: [
          {
            id: 'mat-streams-overview-1',
            kind: 'live_class',
            title: 'Class 11–12 Science, Commerce & Arts 98% Board Strategy (Free Demo)',
            subject: 'All Streams Orientation',
            scheduleOrMeta: 'Hindi + English Medium · All Boards',
            content: 'Covers NCERT + State Board exam weightage across Physics, Chemistry, Accountancy, Economics, History, Political Science & Languages.',
            isFreeDemo: true,
            createdAt: new Date(Date.now() - 28000 * 1000).toISOString(),
          },
          {
            id: 'mat-streams-pyq-1',
            kind: 'pyq',
            title: 'Class 11 & 12 All-Stream Solved PYQ & 5-Mark Answer Writing Guide',
            subject: 'Science · Commerce · Arts',
            scheduleOrMeta: 'CBSE · Bihar · JAC · UP · ICSE',
            content: 'Step-by-step derivations, ledger formats, economics diagrams, and case-study frameworks across every stream.',
            isFreeDemo: false,
            createdAt: new Date(Date.now() - 20000 * 1000).toISOString(),
          },
          ...buildBatchPackMaterials('all1112', [11, 12], 1),
        ],
        createdAt: new Date(Date.now() - 25000 * 1000).toISOString(),
      },
    ],
    banners: [
      {
        id: 'ban-1',
        title: 'Board Exam Sprint 2027 — 10-Year Solved PYQs Live',
        subtitle: 'Use code FESTIVE50 for 50% off Direct UPI Plans — zero gateway charges.',
        ctaLabel: 'Explore Plans',
        targetTab: 'premium',
        active: true,
      },
    ],
    notifications: [
      {
        id: 'notif-1',
        title: 'New Class 10 Science Sample Paper Added',
        message: 'Competency-based 2026–27 pattern questions with marking scheme are now available in Library.',
        targetClass: 'all',
        createdAt: new Date(Date.now() - 7200 * 1000).toISOString(),
      },
    ],
    customNotes: [],
    customPyqs: [],
    customMcqs: [],
    customQas: [],
    featureControls: createDefaultFeatureControls(),
    quizAttempts: [],
    revisionPlans: [],
    issuedCertificates: [],
    forumPosts: [
      {
        id: 'fp-seed-1',
        authorId: 'stu-seed-1',
        authorName: 'Riya Verma',
        classNum: 10,
        board: 'CBSE',
        subject: 'Science',
        chapter: 'Light - Reflection and Refraction',
        question: 'In mirror formula 1/v + 1/u = 1/f, why is focal length of a concave mirror taken as negative?',
        imageDataUrl: null,
        replies: [
          {
            id: 'rep-seed-1',
            authorId: 'mentor-1',
            authorName: 'Educations Saathi Mentor',
            authorRole: 'ai_mentor',
            text: 'By New Cartesian Sign Convention, distances measured opposite to the direction of incident light (in front of a concave mirror) are taken as negative.',
            helpfulCount: 14,
            createdAt: new Date(Date.now() - 86400 * 1000).toISOString(),
          },
        ],
        helpfulVotes: 18,
        reportedCount: 0,
        hiddenByAdmin: false,
        createdAt: new Date(Date.now() - 172800 * 1000).toISOString(),
      },
      {
        id: 'fp-seed-2',
        authorId: 'stu-seed-2',
        authorName: 'Aman Kumar',
        classNum: 10,
        board: 'Jharkhand Board',
        subject: 'Mathematics',
        chapter: 'Quadratic Equations',
        question: 'JAC & Bihar Board mein Discriminant D = b² - 4ac se roots ka nature kaise likhein?',
        imageDataUrl: null,
        replies: [
          {
            id: 'rep-seed-2',
            authorId: 'mentor-1',
            authorName: 'Educations Saathi Mentor',
            authorRole: 'ai_mentor',
            text: 'Agar D > 0 toh do alag real roots; D = 0 toh do equal real roots; aur D < 0 toh koi real root nahi (imaginary roots).',
            helpfulCount: 11,
            createdAt: new Date(Date.now() - 43200 * 1000).toISOString(),
          },
        ],
        helpfulVotes: 15,
        reportedCount: 0,
        hiddenByAdmin: false,
        createdAt: new Date(Date.now() - 96000 * 1000).toISOString(),
      },
    ],
    studyGroups: [
      {
        id: 'sg-cbse-10',
        name: 'CBSE Class 10 Mission 95%',
        subject: 'Mathematics & Science',
        chapter: 'Board Full Syllabus Revision',
        classNum: 10,
        board: 'CBSE',
        goal: 'Daily 20 MCQs + 1 Subjective Answer Practice',
        memberIds: ['stu-aarav'],
        posts: [
          {
            id: 'sgp-1',
            authorId: 'stu-aarav',
            authorName: 'Aarav Sharma',
            text: 'Tip: NCERT exemplar Trigonometry & Electricity numericals zaroor revise karein.',
            resourceTitle: 'Class 10 Formula Sheet',
            createdAt: new Date(Date.now() - 36000 * 1000).toISOString(),
          },
        ],
        hiddenByAdmin: false,
        createdAt: new Date(Date.now() - 259200 * 1000).toISOString(),
      },
      {
        id: 'sg-jac-bseb-10',
        name: 'Bihar & Jharkhand Board Topper Group',
        subject: 'Science & Social Science',
        chapter: 'Objective + Subjective Sprint',
        classNum: 10,
        board: 'Jharkhand Board',
        goal: '50% Objective OMR Practice + Hindi/English Notes',
        memberIds: ['stu-aarav'],
        posts: [
          {
            id: 'sgp-2',
            authorId: 'mentor-1',
            authorName: 'Saathi Academic Team',
            text: 'Weekly Bihar & JAC Model Paper practice starts every Sunday at 10 AM inside Exam Studio!',
            createdAt: new Date(Date.now() - 18000 * 1000).toISOString(),
          },
        ],
        hiddenByAdmin: false,
        createdAt: new Date(Date.now() - 172800 * 1000).toISOString(),
      },
    ],
    aiContentReviews: [],
    studentBadges: {},
    supportTickets: [],
    auditLogs: [
      {
        id: 'audit-init',
        actor: 'System',
        action: 'STORE_INITIALIZED',
        detail: 'Educations Saathi platform initialized with default CBSE/State Board catalog and UPI configuration.',
        timestamp: new Date().toISOString(),
      },
    ],
    adsenseConfig: createDefaultAdSenseConfig(),
  };
}

function loadStore(): StoreData {
  const def = createDefaultStore();
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      if (IS_VERCEL && fs.existsSync(SEED_STORE_PATH)) {
        fs.copyFileSync(SEED_STORE_PATH, STORE_PATH);
      } else {
        fs.writeFileSync(STORE_PATH, JSON.stringify(def, null, 2), 'utf8');
        return def;
      }
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    const defControls = createDefaultFeatureControls();
    const existingBatches = Array.isArray(parsed.batches) ? [...parsed.batches] : [...def.batches];
    for (const defBatch of def.batches) {
      const existingIdx = existingBatches.findIndex((b) => b.id === defBatch.id);
      if (existingIdx === -1) {
        existingBatches.push(defBatch);
      } else {
        const curBatch = existingBatches[existingIdx];
        const curSubjects = Array.isArray(curBatch.subjects) ? [...curBatch.subjects] : [];
        for (const sub of defBatch.subjects) {
          if (!curSubjects.includes(sub)) {
            curSubjects.push(sub);
          }
        }
        const curMaterials = Array.isArray(curBatch.materials) ? [...curBatch.materials] : [];
        const existingMatIds = new Set(curMaterials.map((m) => m.id));
        for (const defMat of defBatch.materials) {
          if (!existingMatIds.has(defMat.id)) {
            curMaterials.push(defMat);
          }
        }
        existingBatches[existingIdx] = {
          ...curBatch,
          subjects: curSubjects,
          materials: curMaterials,
        };
      }
    }
    const mergedAllowedBoards = Array.isArray(parsed.featureControls?.platformControls?.allowedBoards)
      ? [...parsed.featureControls.platformControls.allowedBoards]
      : [...defControls.platformControls.allowedBoards];
    if (!mergedAllowedBoards.includes('Jharkhand Board')) {
      mergedAllowedBoards.push('Jharkhand Board');
    }

    const studentsList = Array.isArray(parsed.students) ? [...parsed.students] : [...def.students];
    const loginHistoryList: StoreData['loginHistory'] = Array.isArray(parsed.loginHistory)
      ? [...parsed.loginHistory]
      : [];

    // Backfill historical students who signed in previously so Admin history preserves everyone
    for (const stu of studentsList) {
      const hasHistory = loginHistoryList.some((h) => h.studentId === stu.id);
      if (!hasHistory && (stu.email || stu.lastLoginAt || (stu.loginCount && stu.loginCount > 0))) {
        loginHistoryList.push({
          id: `hist-seed-${stu.id}`,
          studentId: stu.id,
          name: stu.name,
          email: stu.email,
          classNum: stu.classNum || 10,
          board: stu.board || 'CBSE',
          stream: stu.stream || 'Science',
          loginAt: stu.lastLoginAt || new Date().toISOString(),
          logoutAt: stu.lastLogoutAt || null,
          status: stu.lastLogoutAt ? 'logged_out' : 'logged_out',
          deviceInfo: 'Historical Session',
        });
      }
    }

    loginHistoryList.sort((a, b) => (b.loginAt || '').localeCompare(a.loginAt || ''));

    return {
      ...def,
      ...parsed,
      adminUserId: parsed.adminUserId || 'narendramodi91@gamil.com',
      whatsappSupportNumber: parsed.whatsappSupportNumber || null,
      students: studentsList,
      loginHistory: loginHistoryList,
      batches: existingBatches,
      customQas: Array.isArray(parsed.customQas) ? parsed.customQas : [],
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      revisionPlans: Array.isArray(parsed.revisionPlans) ? parsed.revisionPlans : [],
      issuedCertificates: Array.isArray(parsed.issuedCertificates) ? parsed.issuedCertificates : [],
      forumPosts: Array.isArray(parsed.forumPosts) && parsed.forumPosts.length > 0 ? parsed.forumPosts : def.forumPosts,
      studyGroups: Array.isArray(parsed.studyGroups) && parsed.studyGroups.length > 0 ? parsed.studyGroups : def.studyGroups,
      aiContentReviews: Array.isArray(parsed.aiContentReviews) ? parsed.aiContentReviews : [],
      studentBadges: parsed.studentBadges && typeof parsed.studentBadges === 'object' ? parsed.studentBadges : {},
      supportTickets: Array.isArray(parsed.supportTickets) ? parsed.supportTickets : [],
      featureControls: {
        modules: {
          ...defControls.modules,
          ...(parsed.featureControls?.modules || {}),
        },
        aiControls: {
          ...defControls.aiControls,
          ...(parsed.featureControls?.aiControls || {}),
        },
        platformControls: {
          ...defControls.platformControls,
          ...(parsed.featureControls?.platformControls || {}),
          allowedBoards: mergedAllowedBoards,
        },
      },
      adsenseConfig: (() => {
        const defAd = createDefaultAdSenseConfig();
        const savedAd = parsed.adsenseConfig;
        if (!savedAd || typeof savedAd !== 'object') return defAd;
        return {
          ...defAd,
          ...savedAd,
          slots: {
            ...defAd.slots,
            ...(savedAd.slots || {}),
          },
          placements: {
            ...defAd.placements,
            ...(savedAd.placements || {}),
          },
          extraAdsTxtLines: Array.isArray(savedAd.extraAdsTxtLines)
            ? savedAd.extraAdsTxtLines.map((l) => String(l).trim()).filter(Boolean).slice(0, 20)
            : defAd.extraAdsTxtLines,
        };
      })(),
    };
  } catch {
    return def;
  }
}

let store: StoreData = loadStore();

function saveStore() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.warn('saveStore warning:', err instanceof Error ? err.message : String(err));
  }
}

function addAudit(actor: string, action: string, detail: string) {
  store.auditLogs.unshift({
    id: `audit-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
    actor,
    action,
    detail,
    timestamp: new Date().toISOString(),
  });
  if (store.auditLogs.length > 100) {
    store.auditLogs = store.auditLogs.slice(0, 100);
  }
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPasswordHash(password: string, stored: string): boolean {
  const [salt, keyHex] = stored.split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function signToken(payload: { role: string; exp: number }): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): { role: string; exp: number } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as { role: string; exp: number };
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return;
  }
  const token = auth.slice(7).trim();
  const payload = verifyToken(token);
  if (!payload || !payload.role) {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }
  (req as Request & { adminRole?: string }).adminRole = payload.role;
  next();
}

function getAuthenticatedAdminRole(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const payload = verifyToken(authHeader.slice(7).trim());
  return payload?.role || null;
}

function getRequestStudentUid(req: Request): string | null {
  const raw = req.headers['x-student-uid'];
  const val = Array.isArray(raw) ? raw[0] : raw;
  if (typeof val !== 'string') return null;
  const clean = val.trim().slice(0, 64);
  return clean.length >= 3 ? clean : null;
}

function hasStudentOrAdminAccess(req: Request, targetStudentId: string): boolean {
  if (getAuthenticatedAdminRole(req)) return true;
  const reqUid = getRequestStudentUid(req);
  return Boolean(reqUid && reqUid === targetStudentId);
}

function validateImageDataUrl(val: unknown): string | null {
  if (val === null || val === undefined || val === '') return null;
  if (typeof val !== 'string') return null;
  if (val.length > 2_500_000) return null;
  if (!IMAGE_DATA_URL_REGEX.test(val)) return null;
  return val;
}

function detectEffectiveMode(requestedMode: string, prompt: string): string {
  if (requestedMode !== 'doubt') return requestedMode;
  const lower = prompt.toLowerCase();
  if (/(^|\s)(notes|note|long notes|summary|revision|key points|important questions|notes bana|नोट्स|सारांश|विस्तृत|लॉन्ग नोट्स)(\s|$|[.,!?])/i.test(lower)) {
    return 'notes';
  }
  if (/(^|\s)(mcq|mcqs|quiz|objective|objective questions|बहुविकल्पीय|क्विज़)(\s|$|[.,!?])/i.test(lower)) {
    return 'mcq';
  }
  if (/(study plan|timetable|time table|schedule|पढ़ाई की योजना)/i.test(lower)) {
    return 'study_plan';
  }
  return 'doubt';
}

function cleanAiFormatting(text: string): string {
  return stripRawMarkdownSigns(text);
}

function withAiTimeout<T>(promise: Promise<T>, ms: number, label = 'AI request timed out'): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(label)), ms);
    promise.then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

interface CurriculumTopicKnowledge {
  keywords: string[];
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  pointsEn: string[];
  pointsHi: string[];
  formulas: string[];
  questionsEn: string[];
  questionsHi: string[];
}

const TOPIC_KNOWLEDGE_BASE: CurriculumTopicKnowledge[] = [
  {
    keywords: ['real number', 'real numbers', 'rational', 'irrational', 'euclid', 'hcf', 'lcm', 'fundamental theorem', 'वास्तविक संख्या', 'परिमेय', 'अपरिमेय'],
    titleEn: 'Real Numbers (Class 10 Maths Ch. 1)',
    titleHi: 'वास्तविक संख्याएँ (कक्षा 10 गणित)',
    summaryEn: 'Real numbers (R) include all Rational numbers (Q, expressible as p/q where q ≠ 0) and Irrational numbers (Q\', non-terminating non-repeating decimals like √2, √3, π). Every point on the number line represents a unique real number.',
    summaryHi: 'वास्तविक संख्याएँ (R) वे सभी संख्याएँ हैं जिनमें परिमेय संख्याएँ (p/q रूप, q ≠ 0) और अपरिमेय संख्याएँ (जैसे √2, √3, π) दोनों शामिल होती हैं। इन्हें संख्या रेखा पर दर्शाया जा सकता है।',
    pointsEn: [
      'Natural Numbers (1, 2, 3...) ⊂ Whole Numbers (0, 1, 2...) ⊂ Integers (..., -2, -1, 0, 1, 2...) ⊂ Rational Numbers (Q) ⊂ Real Numbers (R).',
      'Rational vs Irrational: 3/4, -5, 0.25, 0.333... are Rational; √2, √3, √5, π, 0.1010010001... are Irrational.',
      'Fundamental Theorem of Arithmetic: Every composite number can be expressed uniquely as a product of prime numbers (ignoring order).',
      'Key Relation for two positive integers a and b: HCF(a, b) × LCM(a, b) = a × b.',
    ],
    pointsHi: [
      'प्राकृत संख्याएँ ⊂ पूर्ण संख्याएँ ⊂ पूर्णांक ⊂ परिमेय संख्याएँ (Q) ⊂ वास्तविक संख्याएँ (R)।',
      'परिमेय संख्याएँ: 3/4, -5, 0.25, 0.333...; अपरिमेय संख्याएँ: √2, √3, √5, π।',
      'अंकगणित की आधारभूत प्रमेय: प्रत्येक भाज्य संख्या को अभाज्य संख्याओं के गुणनफल के रूप में अद्वितीय रूप से लिखा जा सकता है।',
      'दो धनात्मक पूर्णांकों a और b के लिए: HCF(a, b) × LCM(a, b) = a × b।',
    ],
    formulas: ['R = Rational (Q) ∪ Irrational (Q\')', 'HCF(a, b) × LCM(a, b) = a × b', 'If prime p divides a², then p divides a'],
    questionsEn: [
      'Prove that √5 is an irrational number.',
      'Given HCF(306, 657) = 9, find LCM(306, 657).',
    ],
    questionsHi: [
      'सिद्ध कीजिए कि √5 एक अपरिमेय संख्या है।',
      'यदि HCF(306, 657) = 9 दिया है, तो LCM(306, 657) ज्ञात कीजिए।',
    ],
  },
  {
    keywords: ['polynomial', 'polynomials', 'zeroes', 'zeros', 'cubic', 'बहुपद', 'शून्यक'],
    titleEn: 'Polynomials',
    titleHi: 'बहुपद (Polynomials)',
    summaryEn: 'An algebraic expression p(x) = aₙxⁿ + ... + a₁x + a₀ where exponents of x are non-negative integers.',
    summaryHi: 'ऐसा बीजीय व्यंजक जिसमें चर (x) की घात सदैव पूर्ण संख्या (0, 1, 2...) होती है, बहुपद कहलाता है।',
    pointsEn: [
      'Degree 1 → Linear (ax + b), Degree 2 → Quadratic (ax² + bx + c), Degree 3 → Cubic.',
      'Geometrically, the zeroes of p(x) are the x-coordinates where the graph y = p(x) intersects the x-axis.',
      'For quadratic ax² + bx + c: Sum of zeroes (α + β) = -b/a and Product (αβ) = c/a.',
    ],
    pointsHi: [
      'घात 1 → रैखिक बहुपद, घात 2 → द्विघात बहुपद, घात 3 → त्रिघात बहुपद।',
      'ग्राफ y = p(x) जितने बिंदुओं पर x-अक्ष को काटता है, उतने ही वास्तविक शून्यक होते हैं।',
      'शून्यकों का योग (α + β) = -b/a तथा गुणनफल (αβ) = c/a होता है।',
    ],
    formulas: ['p(x) = x² - (α + β)x + αβ', 'α + β = -b/a', 'αβ = c/a'],
    questionsEn: [
      'Find a quadratic polynomial whose sum and product of zeroes are 1/4 and -1 respectively.',
    ],
    questionsHi: [
      'एक द्विघात बहुपद ज्ञात कीजिए जिसके शून्यकों का योग 1/4 तथा गुणनफल -1 है।',
    ],
  },
  {
    keywords: ['arithmetic progression', 'ap ', 'nth term', 'common difference', 'समांतर श्रेणी'],
    titleEn: 'Arithmetic Progressions (AP)',
    titleHi: 'समांतर श्रेणी (AP)',
    summaryEn: 'A sequence of numbers where each term after the first is obtained by adding a fixed common difference d.',
    summaryHi: 'संख्याओं की वह श्रेणी जिसमें प्रत्येक पद अपने पिछले पद में एक निश्चित संख्या (सार्व अंतर d) जोड़ने पर प्राप्त होता है।',
    pointsEn: [
      'General AP form: a, a + d, a + 2d, a + 3d, ... where d = a₂ - a₁.',
      'If a, b, c are in AP, then 2b = a + c.',
    ],
    pointsHi: [
      'मानक रूप: a, a + d, a + 2d, ... जहाँ सार्व अंतर d = a₂ - a₁।',
      'यदि a, b, c समांतर श्रेणी में हैं, तो 2b = a + c।',
    ],
    formulas: ['aₙ = a + (n - 1)d', 'Sₙ = (n/2)[2a + (n - 1)d]', 'Sₙ = (n/2)(a + l)'],
    questionsEn: [
      'Which term of the AP 3, 8, 13, 18, ... is 78?',
    ],
    questionsHi: [
      'समांतर श्रेणी 3, 8, 13, 18, ... का कौन-सा पद 78 है?',
    ],
  },
  {
    keywords: ['triangle', 'thales', 'bpt', 'pythagoras', 'similarity', 'congruent', 'त्रिभुज', 'थेल्स', 'पाइथागोरस'],
    titleEn: 'Triangles, Thales (BPT) & Similarity',
    titleHi: 'त्रिभुज, थेल्स प्रमेय (BPT) एवं समरूपता',
    summaryEn: 'Two triangles are similar if their corresponding angles are equal and their corresponding sides are in the same ratio.',
    summaryHi: 'दो त्रिभुज समरूप होते हैं यदि उनके संगत कोण बराबर हों और संगत भुजाएँ एक ही अनुपात में हों।',
    pointsEn: [
      'Basic Proportionality Theorem (Thales): A line drawn parallel to one side of a triangle divides the other two sides in the same ratio.',
      'Similarity Criteria: AAA (AA), SAS, and SSS.',
      'Pythagoras Theorem: In a right triangle, Hypotenuse² = Base² + Perpendicular².',
    ],
    pointsHi: [
      'थेल्स प्रमेय (BPT): किसी त्रिभुज की एक भुजा के समांतर खींची गई रेखा अन्य दो भुजाओं को समान अनुपात में विभाजित करती है।',
      'समरूपता की कसौटियाँ: AAA (AA), SAS, तथा SSS।',
      'पाइथागोरस प्रमेय: समकोण त्रिभुज में कर्ण² = आधार² + लंब²।',
    ],
    formulas: ['AD/DB = AE/EC (BPT)', 'c² = a² + b² (Right Triangle)'],
    questionsEn: [
      'State and prove the Basic Proportionality Theorem (Thales Theorem).',
    ],
    questionsHi: [
      'आधारभूत समानुपातिकता प्रमेय (थेल्स प्रमेय) का कथन लिखकर सिद्ध कीजिए।',
    ],
  },
  {
    keywords: ['coordinate', 'distance formula', 'section formula', 'midpoint', 'निर्देशांक'],
    titleEn: 'Coordinate Geometry',
    titleHi: 'निर्देशांक ज्यामिति',
    summaryEn: 'Coordinate geometry locates points (x, y) on a Cartesian plane and computes distances, midpoints, and ratios algebraically.',
    summaryHi: 'कार्तीय तल पर बिंदुओं (x, y) की स्थिति, उनके बीच की दूरी और विभाजन बिंदु ज्ञात करने की ज्यामिति।',
    pointsEn: [
      'x-coordinate is Abscissa; y-coordinate is Ordinate. Origin is (0, 0).',
      'Any point on x-axis is (x, 0); any point on y-axis is (0, y).',
    ],
    pointsHi: [
      'x-निर्देशांक को भुज (Abscissa) और y-निर्देशांक को कोटि (Ordinate) कहते हैं। मूल बिंदु (0, 0) है।',
    ],
    formulas: ['d = √((x₂ - x₁)² + (y₂ - y₁)²)', 'Section (m₁:m₂): ((m₁x₂+m₂x₁)/(m₁+m₂), (m₁y₂+m₂y₁)/(m₁+m₂))', 'Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2)'],
    questionsEn: [
      'Find the distance between points (2, 3) and (4, 1).',
    ],
    questionsHi: [
      'बिंदुओं (2, 3) और (4, 1) के बीच की दूरी ज्ञात कीजिए।',
    ],
  },
  {
    keywords: ['probability', 'statistics', 'mean', 'median', 'mode', 'dice', 'coin', 'प्रायिकता', 'सांख्यिकी', 'माध्य'],
    titleEn: 'Statistics & Probability',
    titleHi: 'सांख्यिकी एवं प्रायिकता',
    summaryEn: 'Statistics summarizes data via Mean, Median, and Mode, while Probability measures the likelihood of an event between 0 and 1.',
    summaryHi: 'सांख्यिकी में माध्य, माध्यक व बहुलक निकाले जाते हैं, और प्रायिकता किसी घटना के घटित होने की संभावना (0 से 1 के बीच) बताती है।',
    pointsEn: [
      'For any event E: 0 ≤ P(E) ≤ 1, and P(E) + P(not E) = 1.',
      'Empirical Relationship: 3 Median = Mode + 2 Mean.',
    ],
    pointsHi: [
      'किसी घटना E की प्रायिकता: 0 ≤ P(E) ≤ 1 तथा P(E) + P(E नहीं) = 1।',
      'आनुभविक संबंध: 3 माध्यक = बहुलक + 2 माध्य।',
    ],
    formulas: ['P(E) = Favourable Outcomes / Total Outcomes', '3 Median = Mode + 2 Mean'],
    questionsEn: [
      'A die is thrown once. Find the probability of getting a prime number.',
    ],
    questionsHi: [
      'एक पासे को एक बार फेंका जाता है। एक अभाज्य संख्या आने की प्रायिकता ज्ञात कीजिए।',
    ],
  },
  {
    keywords: ['chemical reaction', 'chemical equation', 'oxidation', 'reduction', 'redox', 'corrosion', 'rancidity', 'रासायनिक अभिक्रिया', 'ऑक्सीकरण'],
    titleEn: 'Chemical Reactions & Equations',
    titleHi: 'रासायनिक अभिक्रियाएँ एवं समीकरण',
    summaryEn: 'Chemical reactions rearrange atoms into new substances and must be balanced to obey the Law of Conservation of Mass.',
    summaryHi: 'रासायनिक अभिक्रिया में नए गुणधर्मों वाले पदार्थ बनते हैं तथा द्रव्यमान संरक्षण के नियम से समीकरण को संतुलित किया जाता है।',
    pointsEn: [
      'Types: Combination (A+B→AB), Decomposition (AB→A+B), Displacement, Double Displacement, and Redox.',
      'Oxidation: Gain of Oxygen or loss of Hydrogen/electrons; Reduction: Loss of Oxygen or gain of Hydrogen/electrons.',
      'Preventing rancidity: Flushing chip bags with Nitrogen gas, storing in airtight containers.',
    ],
    pointsHi: [
      'प्रकार: संयोजन, वियोजन, विस्थापन, द्वि-विस्थापन तथा रेडॉक्स अभिक्रिया।',
      'उपचयन (Oxidation): ऑक्सीजन का जुड़ना या हाइड्रोजन का निकलना; अपचयन (Reduction): इसका विपरीत।',
    ],
    formulas: ['2Mg + O₂ → 2MgO', 'Zn + CuSO₄ → ZnSO₄ + Cu'],
    questionsEn: [
      'Why is respiration considered an exothermic reaction?',
    ],
    questionsHi: [
      'श्वसन को ऊष्माक्षेपी अभिक्रिया क्यों कहते हैं?',
    ],
  },
  {
    keywords: ['carbon', 'hydrocarbon', 'covalent', 'alkane', 'alkene', 'ethanoic', 'ethanol', 'soap', 'कार्बन', 'संतृप्त'],
    titleEn: 'Carbon and Its Compounds',
    titleHi: 'कार्बन एवं उसके यौगिक',
    summaryEn: 'Carbon forms covalent bonds due to tetravalency (valency 4) and shows catenation (self-linking into chains and rings).',
    summaryHi: 'कार्बन की संयोजकता 4 होती है और यह सहसंयोजी आबंध व श्रृंखलन (Catenation) गुण द्वारा लाखों यौगिक बनाता है।',
    pointsEn: [
      'Saturated hydrocarbons (Alkanes, CₙH₂ₙ₊₂) have single bonds; Unsaturated (Alkenes CₙH₂ₙ, Alkynes CₙH₂ₙ₋₂) have double/triple bonds.',
      'Soap molecules form micelles with a hydrophobic tail (oil-loving) and hydrophilic ionic head (water-loving).',
    ],
    pointsHi: [
      'संतृप्त हाइड्रोकार्बन (एल्केन CₙH₂ₙ₊₂) में एकल बंध होता है; असंतृप्त (एल्कीन, एल्काइन) में द्वि/त्रि-बंध होता है।',
      'साबुन के अणु मिसेल (Micelle) बनाकर मैल साफ करते हैं।',
    ],
    formulas: ['Alkane: CₙH₂ₙ₊₂', 'Alkene: CₙH₂ₙ', 'Alkyne: CₙH₂ₙ₋₂', 'CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O (Esterification)'],
    questionsEn: [
      'Why does carbon form compounds mainly by covalent bonding?',
    ],
    questionsHi: [
      'कार्बन मुख्यतः सहसंयोजी आबंध द्वारा यौगिक क्यों बनाता है?',
    ],
  },
  {
    keywords: ['newton', 'force', 'motion', 'momentum', 'inertia', 'acceleration', 'velocity', 'बल', 'गति', 'न्यूटन', 'संवेग'],
    titleEn: 'Force & Newton’s Laws of Motion',
    titleHi: 'बल तथा गति के नियम (न्यूटन)',
    summaryEn: 'Force is a push or pull that changes an object’s state of rest, motion, or shape, measured in Newton (N).',
    summaryHi: 'बल वह बाह्य कारक है जो किसी वस्तु की विराम या गति की अवस्था को बदलता है। इसका SI मात्रक न्यूटन (N) है।',
    pointsEn: [
      'First Law (Inertia): An object stays at rest or uniform motion unless acted upon by an unbalanced external force.',
      'Second Law: Rate of change of momentum is proportional to applied force (F = m × a).',
      'Third Law: Every action has an equal and opposite reaction acting on two different bodies.',
    ],
    pointsHi: [
      'प्रथम नियम (जड़त्व): प्रत्येक वस्तु अपनी अवस्था में बनी रहना चाहती है जब तक बाह्य बल न लगे।',
      'द्वितीय नियम: संवेग परिवर्तन की दर आरोपित बल के समानुपाती होती है (F = m × a)।',
      'तृतीय नियम: प्रत्येक क्रिया के बराबर और विपरीत प्रतिक्रिया होती है।',
    ],
    formulas: ['v = u + at', 's = ut + ½at²', 'v² - u² = 2as', 'F = m × a', 'p = m × v'],
    questionsEn: [
      'Why does a cricketer pull their hands backwards while catching a fast-moving ball?',
    ],
    questionsHi: [
      'क्रिकेट का खिलाड़ी तेज गेंद लपकते समय अपने हाथ पीछे क्यों खींचता है?',
    ],
  },
  {
    keywords: ['gravitation', 'gravity', 'kepler', 'archimedes', 'buoyancy', 'गुरुत्वाकर्षण', 'उत्प्लावन'],
    titleEn: 'Gravitation & Buoyancy',
    titleHi: 'गुरुत्वाकर्षण एवं उत्प्लावन',
    summaryEn: 'Every object in the universe attracts every other object with a force proportional to the product of their masses and inversely proportional to the square of distance.',
    summaryHi: 'ब्रह्मांड में प्रत्येक पिंड दूसरे पिंड को एक आकर्षण बल से आकर्षित करता है जिसे गुरुत्वाकर्षण कहते हैं।',
    pointsEn: [
      'Universal gravitational constant G = 6.674 × 10⁻¹¹ N·m²/kg² (same everywhere); acceleration due to gravity g ≈ 9.8 m/s² on Earth.',
      'Mass (kg) stays constant everywhere; Weight W = m × g (Newton) changes with gravity.',
    ],
    pointsHi: [
      'सार्वत्रिक गुरुत्वाकर्षण स्थिरांक G = 6.67 × 10⁻¹¹ N·m²/kg² तथा पृथ्वी पर g = 9.8 m/s² होता है।',
      'द्रव्यमान हर स्थान पर स्थिर रहता है, जबकि भार W = m × g स्थान के अनुसार बदलता है।',
    ],
    formulas: ['F = G·M·m / r²', 'g = G·M / R²', 'W = m × g'],
    questionsEn: [
      'Distinguish between Mass and Weight of an object.',
    ],
    questionsHi: [
      'किसी वस्तु के द्रव्यमान तथा भार में अंतर स्पष्ट कीजिए।',
    ],
  },
  {
    keywords: ['light', 'reflection', 'refraction', 'mirror', 'lens', 'snell', 'प्रकाश', 'परावर्तन', 'अपवर्तन', 'दर्पण', 'लेंस'],
    titleEn: 'Light: Reflection & Refraction',
    titleHi: 'प्रकाश: परावर्तन एवं अपवर्तन',
    summaryEn: 'Light travels in straight lines and exhibits reflection on mirrors and refraction across transparent media.',
    summaryHi: 'प्रकाश सरल रेखा में गमन करता है तथा दर्पणों से परावर्तन और पारदर्शी माध्यमों में अपवर्तन दर्शाता है।',
    pointsEn: [
      'Laws of Reflection: Angle of incidence equals angle of reflection (∠i = ∠r), and incident ray, normal, and reflected ray lie in the same plane.',
      'Concave mirror forms real & inverted images (except when object is between P and F); convex mirror always forms virtual, erect, and diminished images.',
      'Snell’s Law of Refraction: sin(i) / sin(r) = n₂₁ (constant refractive index).',
      'Power of a lens P = 1 / f (in metres), SI unit is Dioptre (D).',
    ],
    pointsHi: [
      'परावर्तन के नियम: आपतन कोण (∠i) सदैव परावर्तन कोण (∠r) के बराबर होता है।',
      'अवतल दर्पण वास्तविक व उल्टा प्रतिबिंब बनाता है; उत्तल दर्पण सदैव आभासी, सीधा व छोटा प्रतिबिंब बनाता है।',
      'स्नेल का नियम: sin(i) / sin(r) = n (अपवर्तनांक)।',
      'लेंस की क्षमता P = 1 / f (मीटर में), इसका SI मात्रक डायोप्टर (D) है।',
    ],
    formulas: ['1/v + 1/u = 1/f (Mirror)', '1/v - 1/u = 1/f (Lens)', 'm = -v/u (Mirror)', 'n = c / v', 'P = 1 / f(m)'],
    questionsEn: [
      'Why are convex mirrors preferred as rear-view mirrors in vehicles?',
      'Find the focal length of a lens of power -2.0 D. What type of lens is this?',
    ],
    questionsHi: [
      'वाहनों में पश्च-दृश्य (rear-view) दर्पण के रूप में उत्तल दर्पण का उपयोग क्यों किया जाता है?',
      '-2.0 D क्षमता वाले लेंस की फोकस दूरी ज्ञात कीजिए। यह किस प्रकार का लेंस है?',
    ],
  },
  {
    keywords: ['quadratic', 'discriminant', 'roots', 'dvighat', 'द्विघात', 'समीकरण', 'विविक्तकर'],
    titleEn: 'Quadratic Equations',
    titleHi: 'द्विघात समीकरण',
    summaryEn: 'A polynomial equation of degree 2 in standard form ax² + bx + c = 0 where a ≠ 0.',
    summaryHi: 'घात 2 वाला बहुपद समीकरण जिसका मानक रूप ax² + bx + c = 0 (जहाँ a ≠ 0) होता है।',
    pointsEn: [
      'Discriminant D = b² - 4ac determines the nature of roots.',
      'If D > 0: two distinct real roots; D = 0: two equal real roots; D < 0: no real roots.',
      'Can be solved by Factorization (splitting middle term) or Quadratic Formula.',
    ],
    pointsHi: [
      'विविक्तकर D = b² - 4ac से मूलों की प्रकृति ज्ञात होती है।',
      'यदि D > 0: दो भिन्न वास्तविक मूल; D = 0: दो बराबर वास्तविक मूल; D < 0: कोई वास्तविक मूल नहीं।',
      'इसे गुणनखंड विधि या श्रीधराचार्य (द्विघात) सूत्र से हल किया जाता है।',
    ],
    formulas: ['x = (-b ± √(b² - 4ac)) / 2a', 'D = b² - 4ac', 'α + β = -b/a', 'α × β = c/a'],
    questionsEn: [
      'Find the roots of 2x² - 7x + 3 = 0 using the quadratic formula.',
      'Find k if 2x² + kx + 3 = 0 has two equal real roots.',
    ],
    questionsHi: [
      'द्विघात सूत्र से 2x² - 7x + 3 = 0 के मूल ज्ञात कीजिए।',
      'k का मान ज्ञात कीजिए यदि 2x² + kx + 3 = 0 के दो बराबर मूल हों।',
    ],
  },
  {
    keywords: ['electric', 'ohm', 'current', 'resistance', 'circuit', 'gauss', 'charge', 'विद्युत', 'ओम', 'प्रतिरोध', 'आवेश'],
    titleEn: 'Electricity & Ohm’s Law',
    titleHi: 'विद्युत धारा एवं ओम का नियम',
    summaryEn: 'Electric current is the rate of flow of charge (I = Q/t), governed by Ohm’s Law at constant temperature.',
    summaryHi: 'किसी चालक में आवेश प्रवाह की दर को विद्युत धारा (I = Q/t) कहते हैं, जो स्थिर ताप पर ओम के नियम का पालन करती है।',
    pointsEn: [
      'Ohm’s Law: Potential difference V across a conductor is directly proportional to current I (V = I × R) at constant temperature.',
      'Series Resistance: R_total = R₁ + R₂ + R₃ (current stays same across all resistors).',
      'Parallel Resistance: 1/R_total = 1/R₁ + 1/R₂ (voltage stays same across branches).',
      'SI Units: Charge in Coulomb (C), Current in Ampere (A), Resistance in Ohm (Ω), Power in Watt (W).',
    ],
    pointsHi: [
      'ओम का नियम: स्थिर ताप पर चालक के सिरों का विभवांतर (V) धारा (I) के समानुपाती होता है (V = I × R)।',
      'श्रेणीक्रम संयोजन: R = R₁ + R₂ + R₃ (प्रत्येक प्रतिरोध में धारा समान रहती है)।',
      'पार्श्वक्रम संयोजन: 1/R = 1/R₁ + 1/R₂ (प्रत्येक शाखा में विभवांतर समान रहता है)।',
    ],
    formulas: ['V = I × R', 'P = V × I = I²R = V²/R', 'H = I²Rt (Joule Heating)', 'R = ρ × (L / A)'],
    questionsEn: [
      'State Ohm’s Law and list factors on which resistance of a conductor depends.',
      'Why are household electrical appliances connected in parallel instead of series?',
    ],
    questionsHi: [
      'ओम का नियम लिखिए तथा बताइए कि चालक का प्रतिरोध किन कारकों पर निर्भर करता है?',
      'घरेलू विद्युत उपकरणों को श्रेणीक्रम के बजाय समानांतर क्रम में क्यों जोड़ा जाता है?',
    ],
  },
  {
    keywords: ['photosynthesis', 'respiration', 'life process', 'digestion', 'heart', 'प्रकाश संश्लेषण', 'श्वसन', 'जैव प्रक्रम'],
    titleEn: 'Life Processes: Nutrition & Respiration',
    titleHi: 'जैव प्रक्रम: पोषण एवं श्वसन',
    summaryEn: 'Living organisms perform nutrition, respiration, transportation, and excretion to sustain life.',
    summaryHi: 'जीवों के शरीर में जीवन बनाए रखने के लिए पोषण, श्वसन, वहन तथा उत्सर्जन जैसी जैव क्रियाएँ होती हैं।',
    pointsEn: [
      'Photosynthesis converts CO₂ and H₂O into glucose and O₂ in chloroplasts using sunlight and chlorophyll.',
      'Aerobic respiration breaks down pyruvate in mitochondria producing 36–38 ATP, CO₂, and H₂O.',
      'Anaerobic respiration in yeast yields ethanol + CO₂ + 2 ATP; in muscle cells during cramps it forms lactic acid.',
    ],
    pointsHi: [
      'प्रकाश संश्लेषण में पौधे क्लोरोफिल व सूर्य के प्रकाश की उपस्थिति में CO₂ और जल से ग्लूकोज व ऑक्सीजन बनाते हैं।',
      'वायवीय श्वसन माइटोकॉन्ड्रिया में होता है जिससे 38 ATP ऊर्जा प्राप्त होती है।',
      'अवायवीय श्वसन में यीस्ट इथेनॉल बनाता है और मांसपेशियों में लैक्टिक अम्ल बनता है।',
    ],
    formulas: ['6CO₂ + 12H₂O —(Light/Chlorophyll)→ C₆H₁₂O₆ + 6O₂ + 6H₂O'],
    questionsEn: [
      'Write three differences between aerobic and anaerobic respiration.',
      'Explain the role of stomata and guard cells in photosynthesis.',
    ],
    questionsHi: [
      'वायवीय तथा अवायवीय श्वसन में तीन अंतर लिखिए।',
      'रंध्र (Stomata) और द्वार कोशिकाओं की भूमिका स्पष्ट कीजिए।',
    ],
  },
  {
    keywords: ['acid', 'base', 'salt', 'ph', 'plaster', 'अम्ल', 'क्षार', 'लवण'],
    titleEn: 'Acids, Bases, Salts & pH Scale',
    titleHi: 'अम्ल, क्षारक, लवण एवं pH स्केल',
    summaryEn: 'Acids release H⁺ ions in water (pH < 7), bases release OH⁻ ions (pH > 7), and neutralization yields salt + water.',
    summaryHi: 'अम्ल जल में H⁺ आयन (pH < 7) और क्षार OH⁻ आयन (pH > 7) देते हैं; उदासीनीकरण से लवण व जल बनता है।',
    pointsEn: [
      'pH = 7 is neutral (pure water); pH < 7 is acidic; pH > 7 is basic.',
      'Tooth decay begins when mouth pH falls below 5.5.',
      'Baking Soda (NaHCO₃), Washing Soda (Na₂CO₃·10H₂O), Plaster of Paris (CaSO₄·½H₂O).',
    ],
    pointsHi: [
      'pH = 7 उदासीन, pH < 7 अम्लीय तथा pH > 7 क्षारीय होता है।',
      'मुँह का pH 5.5 से कम होने पर दाँतों का क्षय प्रारंभ हो जाता है।',
      'प्लास्टर ऑफ पेरिस (CaSO₄·½H₂O) जिप्सम को 373 K पर गर्म करके बनाया जाता है।',
    ],
    formulas: ['Acid + Base → Salt + H₂O', 'CaSO₄·2H₂O —(373 K)→ CaSO₄·½H₂O + 1½H₂O'],
    questionsEn: [
      'Why should Plaster of Paris be stored in a moisture-proof container?',
      'Write the chemical name and two uses of Washing Soda.',
    ],
    questionsHi: [
      'प्लास्टर ऑफ पेरिस को आर्द्र-रोधी बर्तन में क्यों रखा जाना चाहिए?',
      'धावन सोडा का रासायनिक नाम और दो उपयोग लिखिए।',
    ],
  },
  {
    keywords: ['trigonometry', 'sin', 'cos', 'tan', 'त्रिकोणमिति'],
    titleEn: 'Introduction to Trigonometry',
    titleHi: 'त्रिकोणमिति का परिचय',
    summaryEn: 'Trigonometric ratios relate the angles and side lengths of a right-angled triangle.',
    summaryHi: 'त्रिकोणमितीय अनुपात समकोण त्रिभुज के कोणों और भुजाओं के बीच संबंध बताते हैं।',
    pointsEn: [
      'sin θ = Perpendicular / Hypotenuse, cos θ = Base / Hypotenuse, tan θ = Perpendicular / Base.',
      'Standard Values: sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2, tan 45° = 1.',
      'Three fundamental identities hold for all acute angles θ.',
    ],
    pointsHi: [
      'sin θ = लंब / कर्ण, cos θ = आधार / कर्ण, tan θ = लंब / आधार।',
      'मानक मान: sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2, tan 45° = 1।',
    ],
    formulas: ['sin²θ + cos²θ = 1', '1 + tan²θ = sec²θ', '1 + cot²θ = cosec²θ', 'tan θ = sin θ / cos θ'],
    questionsEn: [
      'If sin A = 3/4, calculate cos A and tan A.',
      'Evaluate: 2 tan²45° + cos²30° - sin²60°.',
    ],
    questionsHi: [
      'यदि sin A = 3/4 हो, तो cos A और tan A का मान ज्ञात कीजिए।',
      'मान ज्ञात कीजिए: 2 tan²45° + cos²30° - sin²60°।',
    ],
  },
  {
    keywords: ['nationalism', 'gandhi', 'satyagraha', 'dandi', 'राष्ट्रवाद', 'गांधी', 'सत्याग्रह'],
    titleEn: 'Nationalism in India (1915–1934)',
    titleHi: 'भारत में राष्ट्रवाद (1915–1934)',
    summaryEn: 'Mass movements led by Mahatma Gandhi united diverse Indian communities against colonial rule.',
    summaryHi: 'महात्मा गांधी के नेतृत्व में जन आंदोलनों ने भारतीय समाज के विभिन्न वर्गों को स्वतंत्रता संघर्ष में एकजुट किया।',
    pointsEn: [
      '1917 Champaran (indigo), 1917 Kheda (crop failure), 1918 Ahmedabad Mill Strike.',
      'Non-Cooperation-Khilafat Movement launched Jan 1921; called off after Chauri Chaura (Feb 1922).',
      'Dandi Salt March (12 March 1930) initiated the Civil Disobedience Movement.',
    ],
    pointsHi: [
      '1917 चंपारण, 1917 खेड़ा तथा 1918 अहमदाबाद मिल हड़ताल प्रमुख सत्याग्रह थे।',
      'असहयोग आंदोलन जनवरी 1921 में शुरू हुआ और चौरी-चौरा घटना (फरवरी 1922) के बाद स्थगित हुआ।',
      '12 मार्च 1930 को दांडी नमक यात्रा से सविनय अवज्ञा आंदोलन आरंभ हुआ।',
    ],
    formulas: ['1919 Rowlatt Act → 1921 Non-Cooperation → 1928 Simon Commission → 1930 Salt March'],
    questionsEn: [
      'Why did Gandhiji choose salt as a symbol to unite the nation?',
      'Explain the impact of the First World War on India’s national movement.',
    ],
    questionsHi: [
      'गांधीजी ने राष्ट्र को एकजुट करने के लिए नमक को प्रतीक क्यों चुना?',
      'प्रथम विश्व युद्ध ने भारत के राष्ट्रीय आंदोलन को किस प्रकार प्रभावित किया?',
    ],
  },
  {
    keywords: ['atom', 'molecule', 'mole', 'avogadro', 'bohr', 'electron', 'proton', 'परमाणु', 'अणु', 'मोल'],
    titleEn: 'Atoms, Molecules & Mole Concept',
    titleHi: 'परमाणु, अणु एवं मोल संकल्पना',
    summaryEn: 'Atoms are the fundamental building blocks of matter; 1 mole equals 6.022 × 10²³ particles (Avogadro constant).',
    summaryHi: 'परमाणु पदार्थ की सबसे छोटी इकाई है और 1 मोल में 6.022 × 10²³ कण (अवोगाद्रो संख्या) होते हैं।',
    pointsEn: [
      'Law of Conservation of Mass: Mass can neither be created nor destroyed in a chemical reaction.',
      'Atomic Mass Unit (u): 1/12th the mass of one Carbon-12 atom.',
      'Protons (+) and Neutrons (0) reside in the nucleus; Electrons (-) revolve in shells K, L, M, N (2n² rule).',
    ],
    pointsHi: [
      'द्रव्यमान संरक्षण का नियम: रासायनिक अभिक्रिया में द्रव्यमान न तो उत्पन्न होता है न ही नष्ट।',
      'नाभिक में प्रोटॉन (+) व न्यूट्रॉन (0) होते हैं तथा इलेक्ट्रॉन (-) K, L, M, N कक्षाओं (2n² नियम) में घूमते हैं।',
    ],
    formulas: ['n = Given Mass / Molar Mass', 'N = n × 6.022 × 10²³', 'Max electrons in shell = 2n²'],
    questionsEn: [
      'Calculate the number of moles in 52 g of Helium (He atomic mass = 4 u).',
    ],
    questionsHi: [
      '52 ग्राम हीलियम में मोलों की संख्या ज्ञात कीजिए (He = 4 u)।',
    ],
  },
  {
    keywords: ['samas', 'sandhi', 'alankar', 'tense', 'grammar', 'समास', 'संधि', 'अलंकार'],
    titleEn: 'Hindi & English Grammar Essentials',
    titleHi: 'हिंदी एवं अंग्रेज़ी व्याकरण (समास, संधि, Tense)',
    summaryEn: 'Quick grammar rules covering Hindi Samas/Sandhi/Alankar and English Tenses & Active-Passive Voice.',
    summaryHi: 'बोर्ड परीक्षा के लिए हिंदी समास, संधि, अलंकार तथा अंग्रेज़ी Tense व Voice के मुख्य नियम।',
    pointsEn: [
      'Hindi Samas: अव्ययीभाव (पहला पद अव्यय), तत्पुरुष (कारक चिन्ह लोप), कर्मधारय (विशेषण-विशेष्य), द्विगु (प्रथम पद संख्यावाची), द्वंद्व (दोनों पद प्रधान), बहुव्रीहि (तीसरा अर्थ)।',
      'English Active to Passive: Object becomes Subject + helping verb (be) + V3 (past participle) + by + Agent.',
    ],
    pointsHi: [
      'समास के 6 भेद: अव्ययीभाव, तत्पुरुष, कर्मधारय, द्विगु (जैसे चौराहा), द्वंद्व (जैसे माता-पिता), बहुव्रीहि (जैसे दशानन)।',
      'संधि के 3 भेद: स्वर संधि, व्यंजन संधि, विसर्ग संधि।',
    ],
    formulas: ['Simple Present Passive: is/am/are + V3', 'Simple Past Passive: was/were + V3'],
    questionsEn: [
      'Change to Passive Voice: "The students solved the sum."',
    ],
    questionsHi: [
      '"नीलकमल" और "दशानन" में कौन-सा समास है? विग्रह सहित लिखिए।',
    ],
  },
];

function findMatchingTopic(prompt: string): CurriculumTopicKnowledge | null {
  const lower = prompt.toLowerCase();
  for (const item of TOPIC_KNOWLEDGE_BASE) {
    if (item.keywords.some((kw) => lower.includes(kw))) {
      return item;
    }
  }
  return null;
}

type PreferredAiProvider = 'auto' | 'gemini' | 'openrouter';

function normalizeAiProvider(val: unknown): PreferredAiProvider {
  if (val === 'gemini' || val === 'openrouter') return val;
  return 'auto';
}

function cleanSecretValue(val: string | undefined): string | undefined {
  if (!val) return undefined;
  const trimmed = val.trim().replace(/^["']|["']$/g, '').trim();
  if (
    !trimmed ||
    trimmed === 'MY_GEMINI_API_KEY' ||
    trimmed === 'undefined' ||
    trimmed === 'null'
  ) {
    return undefined;
  }
  return trimmed;
}

function findEnvSecret(exactNames: string[], keyPattern: RegExp, tokenPrefix?: string): string | undefined {
  for (const name of exactNames) {
    const val = cleanSecretValue(process.env[name]);
    if (val) return val;
  }
  for (const [k, rawVal] of Object.entries(process.env)) {
    if (keyPattern.test(k)) {
      const val = cleanSecretValue(rawVal);
      if (val) return val;
    }
  }
  if (tokenPrefix) {
    for (const rawVal of Object.values(process.env)) {
      const val = cleanSecretValue(rawVal);
      if (val && val.startsWith(tokenPrefix)) return val;
    }
  }
  return undefined;
}

function getServerAiSecrets(): { geminiKey?: string; openRouterKey?: string } {
  const geminiKey = findEnvSecret(
    ['GEMINI_API_KEY', 'GOOGLE_GEMINI_API_KEY', 'GOOGLE_API_KEY'],
    /^(?:VITE_)?(?:GOOGLE_)?GEMINI(?:_API)?_KEY$/i
  );
  const openRouterKey = findEnvSecret(
    ['OPENROUTER_API_KEY', 'OPEN_ROUTER_API_KEY', 'OPENROUTER_KEY', 'OPENROUTER_API', 'OPENROUTER', 'VITE_OPENROUTER_API_KEY'],
    /open.?router/i,
    'sk-or-v1-'
  );
  return { geminiKey, openRouterKey };
}

async function callOpenRouterApi(params: {
  openRouterKey: string;
  messages: Array<{ role: 'system' | 'user'; content: unknown }>;
  hasImage?: boolean;
  jsonMode?: boolean;
  maxTokens?: number;
  timeoutMs?: number;
}): Promise<{ content?: string; modelUsed?: string; error?: { message: string; statusCode: number } }> {
  const { openRouterKey, messages, hasImage = false, jsonMode = false, maxTokens = 2048, timeoutMs = 12000 } = params;
  const candidateModels = hasImage
    ? ['google/gemini-2.5-flash', 'google/gemini-2.0-flash-001', 'openrouter/auto']
    : ['deepseek/deepseek-chat', 'google/gemini-2.5-flash', 'openrouter/auto'];

  let lastErr: { message: string; statusCode: number } | undefined;

  for (let i = 0; i < candidateModels.length; i++) {
    const model = candidateModels[i];
    try {
      const resp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        signal: AbortSignal.timeout(timeoutMs),
        headers: {
          Authorization: `Bearer ${openRouterKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.APP_URL || 'https://educationssaathi.vercel.app',
          'X-Title': 'Educations Saathi',
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.3,
          max_tokens: maxTokens,
          ...(jsonMode ? { response_format: { type: 'json_object' } } : {}),
        }),
      });

      if (resp.ok) {
        const data = (await resp.json()) as {
          model?: string;
          choices?: Array<{ message?: { content?: string } }>;
        };
        const content = data.choices?.[0]?.message?.content;
        if (content && content.trim()) {
          return { content, modelUsed: data.model || model };
        }
        lastErr = { message: 'OpenRouter returned an empty response.', statusCode: 502 };
      } else {
        const errBody = await resp.text().catch(() => '');
        lastErr = {
          message: `OpenRouter API error (${resp.status}). Check OPENROUTER_API_KEY in Settings → Secrets. ${errBody.slice(0, 140)}`.trim(),
          statusCode: resp.status >= 400 && resp.status < 600 ? resp.status : 502,
        };
        // Retry next fallback model on rate-limit, unavailable model, or credit-restricted paid model
        const canRetryModel = resp.status === 402 || resp.status === 404 || resp.status === 429 || resp.status >= 500;
        if (canRetryModel && i < candidateModels.length - 1) {
          continue;
        }
        return { error: lastErr };
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      lastErr = {
        message: `OpenRouter network error: ${msg.slice(0, 180)}`,
        statusCode: 502,
      };
      if (i < candidateModels.length - 1) continue;
    }
  }

  return { error: lastErr || { message: 'OpenRouter request failed.', statusCode: 502 } };
}

const aiResponseCache = new Map<string, { reply: string; provider: string; resolvedMode: string; ts: number }>();

function getAiCacheKey(params: {
  mode: string;
  detailLevel: string;
  language: string;
  classNum: number;
  board: string;
  subject: string;
  prompt: string;
  questionCount: number;
  aiProvider?: string;
}): string {
  return [
    params.aiProvider || 'auto',
    params.mode,
    params.detailLevel,
    params.language,
    params.classNum,
    params.board.trim().toLowerCase(),
    params.subject.trim().toLowerCase(),
    params.questionCount,
    params.prompt.trim().toLowerCase().replace(/\s+/g, ' '),
  ].join('|');
}

function setAiCache(key: string, val: { reply: string; provider: string; resolvedMode: string }) {
  if (aiResponseCache.size >= 400) {
    const oldestKey = aiResponseCache.keys().next().value;
    if (oldestKey) aiResponseCache.delete(oldestKey);
  }
  aiResponseCache.set(key, { ...val, ts: Date.now() });
}

function safeEvalArithmeticExpr(expr: string): number | null {
  const cleaned = expr
    .replace(/π/g, String(Math.PI))
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/\s+/g, '');
  if (!/^[0-9+\-*/^().]+$/.test(cleaned)) return null;
  let pos = 0;
  function parseExpr(): number {
    let val = parseTerm();
    while (pos < cleaned.length && (cleaned[pos] === '+' || cleaned[pos] === '-')) {
      const op = cleaned[pos++];
      const rhs = parseTerm();
      val = op === '+' ? val + rhs : val - rhs;
    }
    return val;
  }
  function parseTerm(): number {
    let val = parsePow();
    while (pos < cleaned.length && (cleaned[pos] === '*' || cleaned[pos] === '/')) {
      const op = cleaned[pos++];
      const rhs = parsePow();
      if (op === '*') val *= rhs;
      else {
        if (rhs === 0) throw new Error('div0');
        val /= rhs;
      }
    }
    return val;
  }
  function parsePow(): number {
    let base = parseUnary();
    if (pos < cleaned.length && cleaned[pos] === '^') {
      pos++;
      base = Math.pow(base, parsePow());
    }
    return base;
  }
  function parseUnary(): number {
    if (cleaned[pos] === '-') { pos++; return -parseUnary(); }
    if (cleaned[pos] === '+') { pos++; return parseUnary(); }
    return parsePrimary();
  }
  function parsePrimary(): number {
    if (cleaned[pos] === '(') {
      pos++;
      const inner = parseExpr();
      if (cleaned[pos] === ')') pos++;
      return inner;
    }
    const m = /^[0-9]+(?:\.[0-9]+)?/.exec(cleaned.slice(pos));
    if (!m) throw new Error('tok');
    pos += m[0].length;
    return Number(m[0]);
  }
  try {
    const res = parseExpr();
    if (pos !== cleaned.length || !Number.isFinite(res)) return null;
    return res;
  } catch {
    return null;
  }
}

function solveQuadraticOrArithmetic(prompt: string): string | null {
  const clean = prompt.trim();

  // Percentage: e.g., "15% of 240"
  const pctMatch = clean.match(/(\d+(?:\.\d+)?)\s*%\s*(?:of|ka)\s*(\d+(?:\.\d+)?)/i);
  if (pctMatch) {
    const pct = Number(pctMatch[1]);
    const total = Number(pctMatch[2]);
    const ans = ((pct / 100) * total).toFixed(4).replace(/\.?0+$/, '');
    return `**Direct Answer:** **${ans}**\n\n**Step-by-Step:**\n1. Formula: (${pct} ÷ 100) × ${total}\n2. Result: ${(pct / 100).toFixed(4).replace(/\.?0+$/, '')} × ${total} = **${ans}**`;
  }

  // Square root: sqrt(144) or √144
  const sqrtMatch = clean.match(/^(?:sqrt|√)\s*\(?\s*(\d+(?:\.\d+)?)\s*\)?$/i);
  if (sqrtMatch) {
    const num = Number(sqrtMatch[1]);
    const ans = Math.sqrt(num).toFixed(4).replace(/\.?0+$/, '');
    return `**Direct Answer:** **√${num} = ${ans}**`;
  }

  // Simple Trig: sin 30, cos(60), tan 45
  const trigMatch = clean.match(/^(sin|cos|tan)\s*\(?\s*(-?\d+(?:\.\d+)?)\s*(?:deg|°)?\s*\)?$/i);
  if (trigMatch) {
    const fn = trigMatch[1].toLowerCase();
    const deg = Number(trigMatch[2]);
    const rad = (deg * Math.PI) / 180;
    const raw = fn === 'sin' ? Math.sin(rad) : fn === 'cos' ? Math.cos(rad) : Math.tan(rad);
    const val = Math.abs(raw) > 1e8 ? 'Undefined (∞)' : raw.toFixed(4).replace(/\.?0+$/, '');
    return `**Direct Answer:** **${fn}(${deg}°) = ${val}**\n\nUse standard NCERT trigonometric ratios table to verify.`;
  }

  // Linear equation: ax + b = c
  const linMatch = clean.replace(/\s+/g, '').match(/^([+-]?\d*)x([+-]\d+)=([+-]?\d+)$/i);
  if (linMatch) {
    const aStr = linMatch[1];
    const a = aStr === '' || aStr === '+' ? 1 : aStr === '-' ? -1 : Number(aStr);
    const b = Number(linMatch[2]);
    const c = Number(linMatch[3]);
    if (a !== 0 && !Number.isNaN(a) && !Number.isNaN(b) && !Number.isNaN(c)) {
      const xVal = ((c - b) / a).toFixed(4).replace(/\.?0+$/, '');
      return `**Direct Answer:** **x = ${xVal}**\n\n**Steps:**\n1. ${a}x = ${c} - (${b}) = ${c - b}\n2. x = ${c - b} / ${a} = **${xVal}**`;
    }
  }

  // Multi-term arithmetic expression
  if (/^[0-9+\-*/^().\s×÷π]+$/.test(clean) && /[+\-*/^×÷]/.test(clean)) {
    const evaluated = safeEvalArithmeticExpr(clean);
    if (evaluated !== null) {
      const formatted = Number.isInteger(evaluated) ? String(evaluated) : evaluated.toFixed(4).replace(/\.?0+$/, '');
      return `**Direct Answer:** **${clean} = ${formatted}**`;
    }
  }

  // Match simple quadratic ax^2 + bx + c = 0
  const quadMatch = clean.replace(/\s+/g, '').match(/^([+-]?\d*)x\^?2([+-]\d+)x([+-]\d+)=0$/i);
  if (quadMatch) {
    const aStr = quadMatch[1];
    const a = aStr === '' || aStr === '+' ? 1 : aStr === '-' ? -1 : Number(aStr);
    const b = Number(quadMatch[2]);
    const c = Number(quadMatch[3]);
    if (a !== 0 && !Number.isNaN(a) && !Number.isNaN(b) && !Number.isNaN(c)) {
      const D = b * b - 4 * a * c;
      if (D < 0) {
        return `**Direct Answer:** No real roots (D = ${D} < 0)\n\n**Steps:**\n1. a = ${a}, b = ${b}, c = ${c}\n2. D = b² - 4ac = (${b})² - 4(${a})(${c}) = ${D} < 0`;
      }
      const sqrtD = Math.sqrt(D);
      const r1 = ((-b + sqrtD) / (2 * a)).toFixed(3).replace(/\.?0+$/, '');
      const r2 = ((-b - sqrtD) / (2 * a)).toFixed(3).replace(/\.?0+$/, '');
      return `**Direct Answer:** **x = ${r1}, ${r2}**\n\n**Step-by-Step Quadratic Solution:**\n1. a = ${a}, b = ${b}, c = ${c}\n2. Discriminant D = b² - 4ac = ${D}\n3. x = (-b ± √D) / 2a = (${-b} ± ${sqrtD.toFixed(3).replace(/\.?0+$/, '')}) / ${2 * a}\n4. Roots: **x = ${r1}** and **x = ${r2}**`;
    }
  }
  return null;
}

function generateLocalCurriculumReply(params: {
  mode: string;
  language: string;
  classNum: number;
  board: string;
  subject: string;
  prompt: string;
  detailLevel: 'fast' | 'long' | 'ultra';
  questionCount: number;
}): string {
  const { mode, language, classNum, board, subject, prompt, detailLevel, questionCount } = params;
  const cleanPrompt = prompt.trim();
  const topicMatch = findMatchingTopic(cleanPrompt);

  if (mode === 'mcq') {
    const topicTitle = topicMatch ? (language === 'hi' ? topicMatch.titleHi : topicMatch.titleEn) : cleanPrompt || `${subject} Core Concepts`;
    const baseQuestions = topicMatch
      ? [
          {
            question: `In ${topicMatch.titleEn}, which core formula / law is fundamental for Class ${classNum} ${board} board exams?`,
            options: [
              topicMatch.formulas[0] || topicMatch.pointsEn[0],
              'Conservation principles do not hold in standard closed systems',
              'SI units can be skipped in 3-mark and 5-mark numericals',
              'None of the listed relationships apply',
            ],
            correctIndex: 0,
            explanation: `${topicMatch.pointsEn[0]} Mastering ${topicMatch.formulas[0] || 'this principle'} helps solve both direct and application-based questions.`,
          },
          {
            question: `Which key concept accurately describes ${topicMatch.titleEn}?`,
            options: [
              'Standard conditions and sign conventions have no effect on final answers',
              topicMatch.pointsEn[1] || topicMatch.pointsEn[0],
              'Diagrams do not require labels in board evaluations',
              'Only rough estimates are needed instead of exact substitutions',
            ],
            correctIndex: 1,
            explanation: `${topicMatch.summaryEn} Always state the principle clearly before substituting values.`,
          },
          {
            question: `How can a student secure full step-marking on a ${topicMatch.titleEn} numerical in ${board} Class ${classNum}?`,
            options: [
              'Write only the numerical answer without formulas',
              'State Given Data + Formula + Clean Substitution + Final Answer with SI Unit',
              'Skip unit conversions between CGS and SI units',
              'Omit definitions in 5-mark questions',
            ],
            correctIndex: 1,
            explanation: `${board} evaluation rubrics split marks across Formula (½–1 mark), Substitution & Working (1–2 marks), and Result with SI Unit (½–1 mark).`,
          },
          ...(topicMatch.pointsEn.slice(0, 4).map((pt, idx) => ({
            question: `Concept Check #${idx + 4} (${topicMatch.titleEn}): Which statement is scientifically valid?`,
            options: [
              pt,
              `The opposite of "${pt.slice(0, 45)}..." always occurs`,
              'This law applies only at zero Kelvin regardless of parameters',
              'All variables in this relation remain dimensionless constants',
            ],
            correctIndex: 0,
            explanation: `Verified NCERT Class ${classNum} Concept: ${pt}`,
          }))),
          ...(topicMatch.formulas.slice(0, 3).map((fm, idx) => ({
            question: `Formula Identification #${idx + 8} (${topicMatch.titleEn}): Which expression is standard?`,
            options: [
              fm,
              'Total Output = 0 under all operating loads',
              'Ratio depends solely on color of apparatus',
              'Inverse square laws require negative mass constants',
            ],
            correctIndex: 0,
            explanation: `Standard board equation: ${fm}. Memorize its physical quantities and SI units.`,
          }))),
        ]
      : [
          {
            question: `[Class ${classNum} · ${subject}] Which approach aligns best with ${board} marking rules for ${topicTitle}?`,
            options: [
              'Write definition, formula, step-by-step working, examples, and SI unit',
              'Write only the final answer without steps',
              'Skip labeled diagrams in 5-mark answers',
              'Ignore boundary conditions and assumptions',
            ],
            correctIndex: 0,
            explanation: `Standard ${board} evaluation awards dedicated step marks for definition, formula, derivation/working, and SI units.`,
          },
          {
            question: `In ${subject} (${topicTitle}), what prevents calculation errors in board numericals?`,
            options: [
              'Mixing CGS and SI units inside the same equation',
              'Converting all quantities to consistent SI units before substituting',
              'Rounding intermediate decimals aggressively',
              'Omitting sign conventions',
            ],
            correctIndex: 1,
            explanation: 'Converting all given values to consistent SI units upfront eliminates factor-of-10 and unit-mismatch errors.',
          },
          {
            question: `Which revision workflow gives the highest accuracy before ${board} Class ${classNum} exams?`,
            options: [
              'Reading summaries once without practice problems',
              'Long chapter notes + worked examples + 10-year PYQs + timed mocks',
              'Memorizing numbers instead of derivations',
              'Skipping weak topics',
            ],
            correctIndex: 1,
            explanation: 'Combining deep notes, solved examples, and previous year questions locks in both conceptual clarity and speed.',
          },
        ];

    const finalQuestions = baseQuestions.slice(0, Math.min(questionCount, baseQuestions.length));
    return JSON.stringify({
      topic: topicTitle,
      questions: finalQuestions,
    });
  }

  if (mode === 'notes') {
    if (topicMatch) {
      if (language === 'hi') {
        return `**${topicMatch.titleHi} — कक्षा ${classNum} (${board}) विस्तृत लॉन्ग नोट्स (Long Notes)**

**1. विस्तृत अवधारणा परिचय एवं सिद्धांत (Detailed Concept & Theory)**
${topicMatch.summaryHi} यह अध्याय ${board} कक्षा ${classNum} के ${subject} पाठ्यक्रम में अत्यंत महत्वपूर्ण है क्योंकि इससे परिभाषा, नियम, सूत्र-व्युत्पत्ति (derivation), संख्यात्मक प्रश्न (numericals) और तर्क-आधारित दीर्घ उत्तरीय प्रश्न पूछे जाते हैं। परीक्षा में पूरे अंक प्राप्त करने के लिए नियम लिखते समय सभी आवश्यक शर्तें, चिह्न परिपाटी (sign convention) और SI मात्रक स्पष्ट रूप से लिखना आवश्यक है।

**2. प्रमुख नियम, व्याख्या एवं परीक्षा उपयोगी बिंदु (Key Principles & Detailed Points)**
${topicMatch.pointsHi.map((p, i) => `${i + 1}. ${p}`).join('\n')}
${topicMatch.pointsHi.length + 1}. परीक्षा लेखन रणनीति: प्रत्येक 3 या 5 अंक के उत्तर में पहले सटीक परिभाषा लिखें, फिर मुख्य सूत्र को बॉक्स में बंद करें और अंत में एक व्यावहारिक उदाहरण अवश्य दें।

**3. हल किए गए उदाहरण (Solved Worked Examples)**
- **उदाहरण 1 (सैद्धांतिक एवं सूत्र आधारित):** मान लीजिए आपको ${topicMatch.titleHi} पर आधारित एक 3-अंकीय प्रश्न हल करना है। सबसे पहले प्रश्न में दिए गए मान (Given Data) लिखें, सभी को SI मात्रक में बदलें, उपयुक्त सूत्र (${topicMatch.formulas[0] || 'मुख्य सूत्र'}) लागू करें और अंतिम उत्तर मात्रक सहित लिखें।
- **उदाहरण 2 (अवधारणा अनुप्रयोग):** बोर्ड परीक्षा में अक्सर 'क्यों' या 'कारण बताइए' वाले प्रश्न आते हैं। उत्तर देते समय सीधे कारण लिखने के बजाय संबंधित नियम का नाम लिखें, फिर कारण को 2–3 बिंदुओं में उदाहरण के साथ समझाएँ।

**4. सभी महत्वपूर्ण सूत्र एवं मानक समीकरण (Important Formulas & Equations)**
${topicMatch.formulas.map((f, i) => `${i + 1}. ${f}`).join('\n')}

**5. सामान्य गलतियाँ व याद रखने की ट्रिक (Exam Pitfalls & Memory Tips)**
- संख्यात्मक प्रश्नों में इकाइयों (cm को m में, min को s में) को बदलना न भूलें।
- आरेख (Diagram) हमेशा पेंसिल से स्वच्छ और पूर्ण नामांकन (labeling) के साथ बनाएँ।

**6. संभावित बोर्ड परीक्षा प्रश्न बैंक (Expected Board Questions — 1, 2, 3 एवं 5 अंक)**
${topicMatch.questionsHi.map((q, i) => `${i + 1}. ${q}`).join('\n')}
${topicMatch.questionsHi.length + 1}. ${topicMatch.titleHi} के प्रमुख नियम लिखिए तथा दो हल किए गए उदाहरणों द्वारा इसकी व्याख्या कीजिए। (5 अंक)
${topicMatch.questionsHi.length + 2}. इस अध्याय के सभी मुख्य सूत्र लिखकर उनके SI मात्रक एवं उपयोग बताइए। (3 अंक)`;
      }

      return `**${topicMatch.titleEn} — Class ${classNum} (${board}) Comprehensive Long Notes**

**1. Detailed Concept Introduction & Core Theory**
${topicMatch.summaryEn} In ${board} Class ${classNum} ${subject}, this chapter carries high exam weightage across 1-mark conceptual MCQs, 2-mark reasoning questions, 3-mark derivations/numericals, and 5-mark long case-based problems. Always write full statements with boundary conditions, sign conventions, and SI units to score full marks.

**2. Key Laws, Deep Explanation & Board Exam Points**
${topicMatch.pointsEn.map((p, i) => `${i + 1}. ${p}`).join('\n')}
${topicMatch.pointsEn.length + 1}. Presentation Rule: Structure 3-mark and 5-mark answers into Definition → Formula/Principle → Step-by-Step Working/Diagram → Real-Life Application.

**3. Solved Worked Examples (Step-by-Step)**
- **Example 1 (Formula Application Method):** Identify all given quantities from the problem statement and convert them into standard SI units. Select the governing relation (${topicMatch.formulas[0] || 'primary formula'}), substitute values cleanly with signs, verify the intermediate arithmetic, and state the final result boxed with its SI unit.
- **Example 2 (Reasoning & Application Problem):** When asked a "Give Reason" question on ${topicMatch.titleEn}, begin by stating the governing principle in one crisp sentence, connect it to the physical observation, and conclude with a concrete everyday example.

**4. Complete Formula & Equation Reference Sheet**
${topicMatch.formulas.map((f, i) => `${i + 1}. ${f}`).join('\n')}

**5. Common Exam Mistakes & Memory Tips**
- Never mix non-SI units (cm, km/h, grams, minutes) without converting first.
- Draw neat, labeled diagrams wherever applicable even if the question only hints at it.

**6. Important Expected Board Questions Bank (1, 2, 3 & 5 Marks)**
${topicMatch.questionsEn.map((q, i) => `${i + 1}. ${q}`).join('\n')}
${topicMatch.questionsEn.length + 1}. Explain all core principles of ${topicMatch.titleEn} with neat labeled explanations and two daily-life applications. (5 Marks)
${topicMatch.questionsEn.length + 2}. List the key formulas from ${topicMatch.titleEn}, define each symbol, and write their SI units. (3 Marks)
${topicMatch.questionsEn.length + 3}. Write one numerical problem and solve it step-by-step using ${topicMatch.formulas[0] || 'the governing formula'}. (3 Marks)`;
    }

    const topicLabel = cleanPrompt.replace(/\b(notes|note|long|detailed|ke|on|for|chapter|do|please|give me|बनाओ|नोट्स|दो)\b/gi, '').trim() || subject;
    if (language === 'hi') {
      return `**${topicLabel} — कक्षा ${classNum} (${board} · ${subject}) विस्तृत लॉन्ग नोट्स**

**1. विस्तृत परिचय एवं मुख्य अवधारणा**
${topicLabel} विषय ${board} कक्षा ${classNum} के ${subject} पाठ्यक्रम का एक प्रमुख एवं उच्च अंक वाला अध्याय है। बोर्ड परीक्षा में इससे परिभाषा, कारण बताओ प्रश्न, सूत्र-आधारित संख्यात्मक प्रश्न और दीर्घ उत्तरीय प्रश्न पूछे जाते हैं।

**2. मुख्य सिद्धांत, बिंदु एवं परीक्षा रणनीति**
1. सबसे पहले ${topicLabel} की सटीक NCERT/बोर्ड परिभाषा लिखें और मुख्य शब्दावली को रेखांकित करें।
2. सभी नियमों, अपवादों (exceptions) और शर्तों को क्रमबद्ध बिंदुओं में समझाएँ।
3. सभी संबंधित सूत्रों को बॉक्स में दर्शाएँ, प्रत्येक प्रतीक का अर्थ लिखें और SI मात्रक स्पष्ट करें।
4. जहाँ भी संभव हो, स्वच्छ एवं नामांकित चित्र (diagram) या प्रवाह चार्ट (flow chart) बनाएँ।

**3. हल किए गए उदाहरण (Worked Examples)**
- **उदाहरण 1:** किसी भी संख्यात्मक या अवधारणात्मक प्रश्न में पहले 'दिया गया है (Given)' लिखें -> उपयुक्त सूत्र लिखें -> मान रखकर चरणबद्ध गणना करें -> अंत में SI मात्रक सहित उत्तर लिखें।
- **उदाहरण 2 (दैनिक जीवन अनुप्रयोग):** ${topicLabel} का एक वास्तविक जीवन उदाहरण देकर स्पष्ट करें कि सिद्धांत व्यवहार में कैसे कार्य करता है।

**4. संभावित महत्वपूर्ण परीक्षा प्रश्न बैंक (1, 2, 3 और 5 अंक)**
1. ${topicLabel} को विस्तार से परिभाषित कीजिए तथा इसके प्रमुख नियमों को समझाइए। (3 अंक)
2. ${topicLabel} के दो प्रमुख उदाहरण एवं व्यावहारिक उपयोग लिखिए। (2 अंक)
3. ${topicLabel} से संबंधित मुख्य सूत्र लिखकर एक चरणबद्ध प्रश्न हल कीजिए। (3 अंक)
4. ${topicLabel} पर आधारित दीर्घ उत्तरीय व्याख्या एवं प्रमुख अंतर स्पष्ट कीजिए। (5 अंक)

(लाइव AI द्वारा किसी भी अनूठे अध्याय के और भी गहन नोट्स, 4+ हल किए गए उदाहरण और 10+ प्रश्न पाने के लिए सुनिश्चित करें कि सर्वर में वैध GEMINI_API_KEY या OPENROUTER_API_KEY सक्रिय है।)`;
    }

    return `**${topicLabel} — Class ${classNum} (${board} · ${subject}) Detailed Long Notes (${detailLevel === 'ultra' ? 'Master' : 'Comprehensive'} Mode)**

**1. Comprehensive Concept Overview**
${topicLabel} is a foundational chapter in ${board} Class ${classNum} ${subject}. Board exams frequently test definitions, underlying laws, worked numerical derivations, comparative tables, and multi-mark analytical questions from this topic.

**2. Core Theory, Exam Rules & High-Scoring Structure**
1. Begin long answers with a clear, textbook-accurate definition and highlight key scientific/mathematical terms.
2. Explain the primary governing law, assumptions, and special boundary cases step-by-step.
3. Box every important formula, define each variable clearly, and state its standard SI unit.
4. Draw clean, labeled diagrams or flowcharts for 3-mark and 5-mark answers.

**3. How to Present Solved Examples for Full Marks**
- **Example Framework (Numerical / Problem):** Step 1: Given Data (convert to SI) → Step 2: Formula / Theorem → Step 3: Step-by-Step Substitution → Step 4: Final Answer + SI Unit.
- **Example Framework (Conceptual / Reasoning):** State the law → Connect cause & effect → Conclude with a real-world example.

**4. Expected Important Board Question Bank**
1. Define ${topicLabel} and explain its fundamental principles with suitable examples. (3 Marks)
2. State two real-world applications and two limitations/special cases of ${topicLabel}. (2 Marks)
3. Write all key equations/relations in ${topicLabel} along with their symbols and SI units. (3 Marks)
4. Write a comprehensive 5-mark long answer covering derivation, diagram, and a solved numerical on ${topicLabel}. (5 Marks)
5. Attempt 3 HOTS / Assertion-Reasoning practice statements based on ${topicLabel} to verify conceptual mastery.`;
  }

  if (mode === 'study_plan') {
    return `**Personalized Comprehensive 7-Day Study Plan — Class ${classNum} (${board} · ${subject})**

**1. Daily Time-Block Routine (3.5 Focused Hours / Day)**
- **Slot 1 (60 mins — Concept & Long Notes):** Read one major ${subject} chapter deeply, write out derivations/laws by hand, and study 3+ solved examples.
- **Slot 2 (50 mins — Numerical & Application Drill):** Solve 15–20 textbook + exemplar problems step-by-step without peeking at solutions.
- **Slot 3 (45 mins — MCQ & Active Recall Sprint):** Practice 15–20 timed MCQs and review errors using Flashcards.
- **Slot 4 (45 mins — 10-Year PYQ & Writing Practice):** Write full 3-mark and 5-mark answers with diagrams and SI units.

**2. 7-Day Chapter & Revision Schedule**
1. **Days 1–2 (Core Concept Build):** Complete high-weightage ${subject} chapters and compile a master Formula & Definition Sheet.
2. **Days 3–4 (Problem Mastery):** Focus on derivations, numericals, and common trap questions.
3. **Days 5–6 (Full PYQ Marathon):** Solve two complete 3-hour ${board} previous-year papers under exam conditions.
4. **Day 7 (Mock Audit & Repair):** Analyze weak areas, revise flashcards, and clarify remaining doubts in Doubt Saathi.`;
  }

  // Doubt Mode: first try exact arithmetic / quadratic solver
  const mathSolved = solveQuadraticOrArithmetic(cleanPrompt);
  if (mathSolved) return mathSolved;

  if (topicMatch) {
    if (detailLevel === 'fast') {
      if (language === 'hi') {
        return `**${topicMatch.titleHi}** (कक्षा ${classNum} · ${board})\n\n**तुरंत उत्तर / सार:** ${topicMatch.summaryHi}\n\n**मुख्य बिंदु:**\n${topicMatch.pointsHi.slice(0, 3).map((p, i) => `${i + 1}. ${p}`).join('\n')}\n\n**मुख्य सूत्र:** ${topicMatch.formulas.slice(0, 2).join(' | ')}\n\n**महत्वपूर्ण प्रश्न:** ${topicMatch.questionsHi[0] || ''}`;
      }
      return `**${topicMatch.titleEn}** (Class ${classNum} · ${board})\n\n**Instant Answer:** ${topicMatch.summaryEn}\n\n**Key Points:**\n${topicMatch.pointsEn.slice(0, 3).map((p, i) => `${i + 1}. ${p}`).join('\n')}\n\n**Key Formulas:** ${topicMatch.formulas.slice(0, 2).join(' | ')}\n\n**Quick Exam Question:** ${topicMatch.questionsEn[0] || ''}`;
    }
    if (language === 'hi') {
      return `**${topicMatch.titleHi} — विस्तृत समाधान एवं व्याख्या** (कक्षा ${classNum} · ${board})

**1. मुख्य अवधारणा एवं सिद्धांत**
${topicMatch.summaryHi}

**2. चरणबद्ध विस्तृत बिंदु**
${topicMatch.pointsHi.map((p, i) => `${i + 1}. ${p}`).join('\n')}

**3. महत्वपूर्ण सूत्र एवं नियम**
${topicMatch.formulas.map((f) => `- ${f}`).join('\n')}

**4. अभ्यास हेतु महत्वपूर्ण प्रश्न**
${topicMatch.questionsHi.map((q, i) => `${i + 1}. ${q}`).join('\n')}`;
    }
    return `**${topicMatch.titleEn} — Comprehensive Explanation & Examples** (Class ${classNum} · ${board})

**1. Detailed Concept Explanation**
${topicMatch.summaryEn}

**2. Step-by-Step Key Principles**
${topicMatch.pointsEn.map((p, i) => `${i + 1}. ${p}`).join('\n')}

**3. Key Formulas & SI Units**
${topicMatch.formulas.map((f) => `- ${f}`).join('\n')}

**4. Practice & Board Questions to Try**
${topicMatch.questionsEn.map((q, i) => `${i + 1}. ${q}`).join('\n')}`;
  }

  const rawLocalReply = (() => {
    const focusTopic = cleanPrompt.replace(/\b(give me|explain|what is|solve|find|in hindi|please)\b/gi, '').trim() || subject;
    if (language === 'hi') {
      return `${focusTopic} — त्वरित बोर्ड गाइड (कक्षा ${classNum} · ${board} · ${subject})

1. तुरंत परीक्षा-उत्तर संरचना:
1. परिभाषा (1 अंक): ${focusTopic} की सटीक NCERT/बोर्ड परिभाषा स्पष्ट शब्दों में लिखें।
2. मुख्य सिद्धांत व सूत्र (2 अंक): संबंधित नियम, समीकरण एवं SI मात्रक को अलग बॉक्स में दर्शाएँ।
3. उदाहरण व आरेख (2 अंक): एक व्यावहारिक उदाहरण तथा स्वच्छ नामांकित चित्र (यदि लागू हो) अवश्य दें।

2. त्वरित अभ्यास सुझाव:
• मुख्य शब्दों को रेखांकित (underline) करें ताकि परीक्षक पूरे चरण-अंक (step marks) दें।
• किसी भी कस्टम प्रश्न या फ़ोटो का लाइव AI समाधान पाने के लिए सर्वर Secrets में GEMINI_API_KEY जोड़ें।`;
    }

    return `${focusTopic} — Instant Exam Answer Framework (Class ${classNum} · ${board} · ${subject})

1. Direct Exam Structure (${board} Marking Scheme):
1. Crisp Definition (1 Mark): Begin with the exact textbook principle defining ${focusTopic}.
2. Core Formula / Rule (2 Marks): State the governing relation, variable meanings, and SI units clearly.
3. Solved Example / Application (2 Marks): Show step-by-step substitution or a real-life application with neat labels.

2. Quick Accuracy Tip:
• Check units before solving numericals and highlight the final answer clearly.
• Add GEMINI_API_KEY in Settings → Secrets for live unlimited AI explanations on custom photos & unique questions.`;
  })();
  return cleanAiFormatting(rawLocalReply);
}

function buildDetailedSystemInstruction(params: {
  effectiveMode: string;
  langLabel: string;
  classNum: number;
  board: string;
  subject: string;
  detailLevel: 'fast' | 'long' | 'ultra';
  questionCount: number;
}): string {
  const { effectiveMode, langLabel, classNum, board, subject, detailLevel, questionCount } = params;
  const isUltra = detailLevel === 'ultra';
  const isFast = detailLevel === 'fast';
  const formattingRules = `STRICT FORMATTING RULES: NEVER use asterisks (*, **, ***, ****), NEVER use forward slashes (////), NEVER use horizontal dashes (---, ===), NEVER use hash signs (###), NEVER use backticks or $ LaTeX markers anywhere. Write clean plain headings ending with a colon (e.g. Direct Answer:, Key Formulas:, Step-by-Step Solution:) and numbered points (1., 2., 3.) with Unicode symbols (×, ÷, √, ², ³, π, θ, →, Δ, Ω, ±, ≈, ≠, ≤, ≥).`;

  if (effectiveMode === 'mcq') {
    return `You are Doubt Saathi, an expert Indian Class 1-12 (${board}) board exam question setter.
Generate EXACTLY ${questionCount} high-quality, non-repetitive MCQs for Class ${classNum} ${subject} on the requested topic.
Mix difficulty levels cleanly across Easy (recall/formula), Medium (numerical/application), and Hard (conceptual/assertion-reason).
Every single question MUST have 4 distinct realistic options and a concise, accurate step-by-step explanation (including formulas/SI units).
Language for questions, options, and explanations: ${langLabel}.
Respond strictly with valid JSON matching the schema {"topic": string, "questions": [{"question": string, "options": [string, string, string, string], "correctIndex": number, "explanation": string}]}.`;
  }

  if (effectiveMode === 'notes') {
    if (isFast) {
      return `You are Doubt Saathi, an expert Class 1-12 (${board}) tutor for ${subject}.
Give CRISP, HIGH-YIELD REVISION NOTES (150-320 words) in ${langLabel} so the student gets everything immediately:
1. Core Definition & Big Idea (2-3 clear lines)
2. Top 4 Key Formulas / Rules / Principles
3. 1 Complete Solved Example
4. 2 Must-Know Board Questions with quick answers
${formattingRules}`;
    }
    const exampleTarget = isUltra ? '4 to 5' : '3 to 4';
    const questionTarget = isUltra ? '10 to 12' : '8 to 10';
    const lengthTarget = isUltra ? '1,800 to 2,800+ words' : '1,000 to 1,600 words';
    return `You are Doubt Saathi, a senior Indian Class 1-12 (${board}) NCERT/textbook author and top board coach.
The student wants COMPREHENSIVE, IN-DEPTH LONG NOTES (NOT brief summaries!). Aim for ${lengthTarget} of rich, well-organized study material in ${langLabel} for Class ${classNum} (${board}) ${subject}.
Include ALL of the following detailed sections:
1. Detailed Concept Introduction & Core Theory (thorough multi-paragraph explanation, definitions, physical/mathematical meaning, real-life context).
2. Core Laws, Principles, Classifications & Step-by-Step Derivations / Mechanisms.
3. Solved Worked Examples (${exampleTarget} complete worked examples ranging from basic to board-exam level with Given Data, Formula, Working, and Final Answer + SI Unit).
4. Complete Formula, Constant, Diagram-Description & SI Unit Cheat-Sheet.
5. Common Exam Mistakes, Memory Tricks & Topper Presentation Tips.
6. Important Expected Board Questions Bank (${questionTarget} diverse questions across 1, 2, 3 & 5 marks with concise model answers).
${formattingRules}`;
  }

  if (effectiveMode === 'study_plan') {
    if (isFast) {
      return `You are Doubt Saathi, an expert Indian academic mentor for Class ${classNum} (${board}) ${subject}.
Give an immediate, practical 7-day & daily study timetable in ${langLabel} (160-280 words): High-Weightage Chapters, Daily 3-Hour Split, and Top Revision Tip. Start directly on Line 1 without filler.
${formattingRules}`;
    }
    return `You are Doubt Saathi, an expert Indian academic mentor for Class ${classNum} (${board}) ${subject}.
Build a comprehensive, deeply actionable, long-form study plan in ${langLabel}.
Include Priority Chapter Matrix, Detailed Day-by-Day Timetable, Subject Revision Strategy, and Weekly Self-Test Checklist.
${formattingRules}`;
  }

  // Doubt Solver mode
  if (isFast) {
    return `You are Doubt Saathi, an ultra-fast, accurate Indian Class 1-12 (${board}) and general knowledge tutor for ${subject}.
Answer ANY student question (Science, Maths, SST, Hindi, English, Coding, GK, or General Question) in ${langLabel} cleanly and immediately (120-260 words max):
1. Start IMMEDIATELY on Line 1 with **Direct Answer:** giving the exact final answer clearly.
2. **Formula / Core Rule:** State the key formula, law, or definition concisely.
3. **Step-by-Step Solution:** Numbered clean steps showing calculation or reasoning with SI units.
4. **Quick Tip:** One common mistake to avoid or exam memory trick.
Never add filler greetings. Be razor-sharp, accurate, and fast.
${formattingRules}`;
  }

  const extraExampleCount = isUltra ? '3' : '2';
  const practiceQCount = isUltra ? '6 to 8' : '4 to 5';
  return `You are Doubt Saathi, an expert, thorough Indian Class 1-12 (${board}) tutor for ${subject}.
Give a complete, comprehensive, long-form answer in ${langLabel} that leaves zero confusion!
Structure every response richly:
1. Direct Answer & Detailed Concept Background.
2. Governing Formula / Theorem / Rule (define every symbol and SI unit).
3. Complete Step-by-Step Solution / Full Explanation.
4. ${extraExampleCount} Additional Solved Worked Examples on the same concept/pattern.
5. ${practiceQCount} Practice Questions (with brief hints/final answers) + Common Exam Mistakes to avoid.
If the student asks for many questions or notes inside Doubt Solver, generate a full question bank (${questionCount}+ questions with answers) or full long notes!
${formattingRules}`;
}

async function callAiProvider(params: {
  mode: string;
  language: string;
  classNum: number;
  board: string;
  subject: string;
  prompt: string;
  imageDataUrl: string | null;
  detailLevel: 'fast' | 'long' | 'ultra';
  questionCount: number;
  aiProvider?: PreferredAiProvider;
}): Promise<{ reply: string; provider: string; resolvedMode: string; cached?: boolean; error?: string; statusCode?: number }> {
  const { mode, language, classNum, board, subject, prompt, imageDataUrl, detailLevel, questionCount } = params;
  const preferredProvider = normalizeAiProvider(params.aiProvider);
  const effectiveMode = detectEffectiveMode(mode, prompt);
  const langLabel =
    language === 'hi'
      ? 'Hindi (Devanagari script)'
      : language === 'hinglish'
      ? 'Hinglish (conversational Hindi written in Latin script mixed clearly with standard English academic terms)'
      : 'English';

  const cacheKey = !imageDataUrl
    ? getAiCacheKey({
        mode: effectiveMode,
        detailLevel,
        language,
        classNum,
        board,
        subject,
        prompt,
        questionCount,
        aiProvider: preferredProvider,
      })
    : null;

  if (cacheKey) {
    const cachedHit = aiResponseCache.get(cacheKey);
    if (cachedHit) {
      return {
        reply: cachedHit.reply,
        provider: `${cachedHit.provider} (Instant Cache)`,
        resolvedMode: cachedHit.resolvedMode,
        cached: true,
      };
    }
  }

  // Deterministic instant math/equation & complete formula fast-path in Auto mode (<2ms, 100% exact)
  if (!imageDataUrl && effectiveMode === 'doubt' && preferredProvider === 'auto') {
    const instantMath = detailLevel === 'fast' ? solveQuadraticOrArithmetic(prompt) : null;
    if (instantMath) {
      const cleanedMath = cleanAiFormatting(instantMath);
      const provider = 'Saathi Instant Math Engine (0.01s)';
      if (cacheKey) {
        setAiCache(cacheKey, { reply: cleanedMath, provider, resolvedMode: effectiveMode });
      }
      return {
        reply: cleanedMath,
        provider,
        resolvedMode: effectiveMode,
      };
    }

    const asksFormulaSheet = /(formula|formulas|identity|identities|complete|a to z|all formula|सूत्र|फार्मूला)/i.test(prompt);
    if (asksFormulaSheet) {
      const brainPack = findInstantAiBrainPack(prompt);
      if (brainPack) {
        const brainText = formatAiBrainPackToText(
          brainPack,
          (language === 'hi' || language === 'hinglish' ? language : 'en')
        );
        const provider = 'Saathi AI Brain Formula Engine (0.01s)';
        if (cacheKey) {
          setAiCache(cacheKey, { reply: brainText, provider, resolvedMode: effectiveMode });
        }
        return {
          reply: brainText,
          provider,
          resolvedMode: effectiveMode,
        };
      }
    }
  }

  const systemInstruction = buildDetailedSystemInstruction({
    effectiveMode,
    langLabel,
    classNum,
    board,
    subject,
    detailLevel,
    questionCount,
  });

  const { geminiKey, openRouterKey } = getServerAiSecrets();
  let lastUpstreamError: { message: string; statusCode: number } | null = null;

  if (preferredProvider === 'gemini' && !geminiKey) {
    return {
      reply: '',
      provider: 'Gemini AI (Secrets)',
      resolvedMode: effectiveMode,
      error: 'GEMINI_API_KEY is not set in Settings → Secrets.',
      statusCode: 400,
    };
  }
  if (preferredProvider === 'openrouter' && !openRouterKey) {
    return {
      reply: '',
      provider: 'OpenRouter AI (Secrets)',
      resolvedMode: effectiveMode,
      error: 'OPENROUTER_API_KEY is not set in Settings → Secrets.',
      statusCode: 400,
    };
  }

  if (geminiKey && preferredProvider !== 'openrouter') {
    try {
      const ai = new GoogleGenAI({
        apiKey: geminiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [
        {
          text: `Student Request [Class ${classNum} | ${board} | ${subject} | Mode: ${effectiveMode} | Detail: ${detailLevel}${
            effectiveMode === 'mcq' ? ` | Required Questions: ${questionCount}` : ''
          }]:\n${prompt || 'Solve the attached problem completely step-by-step.'}`,
        },
      ];
      if (imageDataUrl) {
        const match = imageDataUrl.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
        if (match) {
          parts.push({ inlineData: { mimeType: match[1], data: match[2] } });
        }
      }

      const config: {
        systemInstruction: string;
        thinkingConfig?: { thinkingLevel: ThinkingLevel };
        responseMimeType?: string;
        responseSchema?: Record<string, unknown>;
      } = {
        systemInstruction,
        thinkingConfig: {
          thinkingLevel: detailLevel === 'ultra' ? ThinkingLevel.MEDIUM : ThinkingLevel.MINIMAL,
        },
      };

      if (effectiveMode === 'mcq') {
        config.responseMimeType = 'application/json';
        config.responseSchema = {
          type: Type.OBJECT,
          properties: {
            topic: {
              type: Type.STRING,
              description: 'Concise topic title for the generated MCQ quiz.',
            },
            questions: {
              type: Type.ARRAY,
              description: `List of ${questionCount} well-explained board-level multiple-choice questions.`,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  correctIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                },
                required: ['question', 'options', 'correctIndex', 'explanation'],
              },
            },
          },
          required: ['topic', 'questions'],
        };
      }

      const primaryModel = detailLevel === 'ultra' ? 'gemini-4-hydrogen' : 'gemini-3.1-flash-lite';
      const fallbackModel = primaryModel === 'gemini-3.1-flash-lite' ? 'gemini-4-hydrogen' : 'gemini-3.1-flash-lite';

      const buildConfigForModel = (modelName: string) => ({
        ...config,
        thinkingConfig: {
          thinkingLevel:
            modelName === 'gemini-3.1-flash-lite'
              ? ThinkingLevel.MINIMAL
              : detailLevel === 'ultra'
              ? ThinkingLevel.MEDIUM
              : ThinkingLevel.LOW,
        },
      });

      let responseText: string | undefined;
      let lastGeminiErr: unknown = null;
      const modelsToTry = [primaryModel, fallbackModel];
      const timeoutMs = detailLevel === 'ultra' ? 18000 : 11000;
      for (let i = 0; i < modelsToTry.length; i++) {
        const modelName = modelsToTry[i];
        try {
          const response = await withAiTimeout(
            ai.models.generateContent({
              model: modelName,
              contents: { parts },
              config: buildConfigForModel(modelName),
            }),
            timeoutMs,
            'Gemini AI response timed out on slow connection'
          );
          responseText = response.text;
          lastGeminiErr = null;
          break;
        } catch (err) {
          lastGeminiErr = err;
          const msg = err instanceof Error ? err.message : String(err);
          const isTransient = /503|UNAVAILABLE|RESOURCE_EXHAUSTED|429|fetch failed|ETIMEDOUT|ECONNRESET|timed out/i.test(msg);
          if (isTransient && i < modelsToTry.length - 1) {
            await new Promise((r) => setTimeout(r, 350));
            continue;
          }
          throw err;
        }
      }
      if (lastGeminiErr) throw lastGeminiErr;

      if (responseText) {
        const cleaned = effectiveMode === 'mcq' ? responseText : cleanAiFormatting(responseText);
        const provider = detailLevel === 'ultra' ? 'Gemini 4 Master Tutor' : 'Gemini Flash-Lite (1-2s Mode)';
        if (cacheKey) {
          setAiCache(cacheKey, { reply: cleaned, provider, resolvedMode: effectiveMode });
        }
        return {
          reply: cleaned,
          provider,
          resolvedMode: effectiveMode,
        };
      }
      lastUpstreamError = {
        message: 'Gemini returned an empty response. Please rephrase your question and try again.',
        statusCode: 502,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (/API_KEY_INVALID|400/i.test(msg)) {
        lastUpstreamError = {
          message: 'Gemini API key appears invalid (400). Please check GEMINI_API_KEY in Settings → Secrets.',
          statusCode: 400,
        };
      } else if (/PERMISSION_DENIED|403/i.test(msg)) {
        lastUpstreamError = {
          message: 'Gemini API key permission denied (403). Please verify your GEMINI_API_KEY in Settings → Secrets.',
          statusCode: 403,
        };
      } else if (/RESOURCE_EXHAUSTED|429/i.test(msg)) {
        lastUpstreamError = {
          message: 'Gemini API rate limit or quota reached (429). Please retry shortly or update your API key in Settings → Secrets.',
          statusCode: 429,
        };
      } else if (/503|UNAVAILABLE/i.test(msg)) {
        lastUpstreamError = {
          message: 'AI tutor model is experiencing a brief high-demand spike (503). Please click Ask again in a few seconds.',
          statusCode: 503,
        };
      } else {
        lastUpstreamError = {
          message: `Gemini API request failed: ${msg.slice(0, 220)}`,
          statusCode: 502,
        };
      }
    }
  }

  if (openRouterKey && preferredProvider !== 'gemini') {
    const userContent = imageDataUrl
      ? [
          {
            type: 'text',
            text: `[Class ${classNum} | ${board} | ${subject} | Mode: ${effectiveMode} | Detail: ${detailLevel}] ${
              prompt || 'Please solve the question shown in this image completely step-by-step.'
            }`,
          },
          { type: 'image_url', image_url: { url: imageDataUrl } },
        ]
      : `[Class ${classNum} | ${board} | ${subject} | Mode: ${effectiveMode} | Detail: ${detailLevel}] ${prompt}`;

    const orRes = await callOpenRouterApi({
      openRouterKey,
      messages: [
        { role: 'system', content: systemInstruction },
        { role: 'user', content: userContent },
      ],
      hasImage: Boolean(imageDataUrl),
      jsonMode: effectiveMode === 'mcq',
      maxTokens: detailLevel === 'fast' ? 1100 : 4096,
      timeoutMs: detailLevel === 'ultra' ? 20000 : 12000,
    });

    if (orRes.content) {
      const cleaned = effectiveMode === 'mcq' ? orRes.content : cleanAiFormatting(orRes.content);
      const provider = `OpenRouter (${orRes.modelUsed || 'DeepSeek'})`;
      if (cacheKey) {
        setAiCache(cacheKey, { reply: cleaned, provider, resolvedMode: effectiveMode });
      }
      return {
        reply: cleaned,
        provider,
        resolvedMode: effectiveMode,
      };
    }
    if (orRes.error) {
      lastUpstreamError = orRes.error;
    }
  }

  // If a live key was explicitly configured and failed, surface the real error rather than masking it
  if ((geminiKey || openRouterKey) && lastUpstreamError) {
    return {
      reply: '',
      provider: 'Doubt Saathi Tutor',
      resolvedMode: effectiveMode,
      error: lastUpstreamError.message,
      statusCode: lastUpstreamError.statusCode,
    };
  }

  const rawLocal = generateLocalCurriculumReply({
    mode: effectiveMode,
    language,
    classNum,
    board,
    subject,
    prompt,
    detailLevel,
    questionCount,
  });
  const localReply = effectiveMode === 'mcq' ? rawLocal : cleanAiFormatting(rawLocal);
  const localProvider = 'Doubt Saathi Instant Engine (Free)';
  if (cacheKey) {
    setAiCache(cacheKey, { reply: localReply, provider: localProvider, resolvedMode: effectiveMode });
  }
  return {
    reply: localReply,
    provider: localProvider,
    resolvedMode: effectiveMode,
  };
}

function parsePastedMcqText(
  rawText: string,
  meta: { classNum: number; subject: string; topic: string; difficulty: string }
): Array<{
  id: string;
  classNum: number;
  subject: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}> {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];

  // Support JSON pasted directly into MCQ box too
  if (normalized.startsWith('[') || normalized.startsWith('{')) {
    try {
      const parsedJson = JSON.parse(normalized);
      const arr = Array.isArray(parsedJson) ? parsedJson : Array.isArray(parsedJson.questions) ? parsedJson.questions : [];
      const fromJson = arr
        .slice(0, 250)
        .filter((q: unknown) => q && typeof (q as { question?: string }).question === 'string' && Array.isArray((q as { options?: unknown[] }).options) && (q as { options: unknown[] }).options.length >= 2)
        .map((q: Record<string, unknown>) => {
          const opts = (q.options as unknown[]).slice(0, 4).map((o) => String(o).trim().slice(0, 220));
          while (opts.length < 4) opts.push('None of these');
          return {
            id: `mcq-cms-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
            classNum: Math.min(12, Math.max(1, Number(q.classNum) || meta.classNum)),
            subject: String(q.subject || meta.subject).slice(0, 40),
            topic: String(q.topic || meta.topic).slice(0, 60),
            difficulty: (['Easy', 'Medium', 'Hard'].includes(String(q.difficulty)) ? String(q.difficulty) : meta.difficulty) as 'Easy' | 'Medium' | 'Hard',
            question: String(q.question).trim().slice(0, 500),
            options: opts,
            correctIndex: Math.min(3, Math.max(0, Number(q.correctIndex) || 0)),
            explanation: String(q.explanation || 'Verified board answer.').slice(0, 500),
          };
        });
      if (fromJson.length > 0) return fromJson;
    } catch {
      // Fall through to plain-text parser
    }
  }

  // Split blocks by question header patterns at start of lines: "1.", "Q1.", "Q.1", "Q 1)", "(1)", "प्रश्न 1"
  const blocks = normalized
    .split(/\n(?=(?:Q\.?\s*\d+|Question\s*\d+|प्रश्न\s*\d+|\(?\d{1,3}[.)])\s)/i)
    .map((b) => b.trim())
    .filter((b) => b.length > 8);

  const letterToIdx: Record<string, number> = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
  const results: Array<{
    id: string;
    classNum: number;
    subject: string;
    topic: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }> = [];

  for (const block of blocks.slice(0, 250)) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length === 0) continue;

    let correctIndex = 0;
    let explanation = 'Verified answer uploaded by Admin.';
    const contentLines: string[] = [];

    for (const line of lines) {
      const ansMatch = line.match(/^(?:Ans(?:wer)?|Correct(?:\s*Answer)?|Key|उत्तर)\s*[:\-–.]?\s*\(?([A-Da-d1-4])\)?/i);
      if (ansMatch) {
        correctIndex = letterToIdx[ansMatch[1].toLowerCase()] ?? 0;
        const inlineExp = line.replace(ansMatch[0], '').replace(/^[\s.,:-]+/, '').trim();
        if (inlineExp) explanation = inlineExp.slice(0, 500);
        continue;
      }
      const expMatch = line.match(/^(?:Exp(?:lanation)?|Solution|Hint|Note|व्याख्या|हल)\s*[:\-–.]?\s*(.+)$/i);
      if (expMatch) {
        explanation = expMatch[1].trim().slice(0, 500);
        continue;
      }
      contentLines.push(line);
    }

    const joined = contentLines.join('\n');
    // Match options either across lines or inline (e.g. "A) ... B) ... C) ... D) ...")
    const optRegex = /(?:^|\n|\s)\(?([A-Da-d])\s*[).:\-]\s*([\s\S]*?)(?=(?:\n|\s)\(?[A-Da-d]\s*[).:\-]\s|$)/g;
    const optionMatches: Array<{ letter: string; text: string; index: number }> = [];
    let m: RegExpExecArray | null;
    while ((m = optRegex.exec(joined)) !== null) {
      const letter = m[1].toLowerCase();
      if (optionMatches.length === 0 && letter !== 'a') continue;
      if (optionMatches.some((existing) => existing.letter === letter)) continue;
      optionMatches.push({ letter, text: m[2].trim().replace(/\s+/g, ' '), index: m.index });
      if (optionMatches.length === 4) break;
    }

    if (optionMatches.length >= 2) {
      const qRaw = joined.slice(0, optionMatches[0].index).trim();
      const question = qRaw.replace(/^(?:Q\.?\s*\d+|Question\s*\d+|प्रश्न\s*\d+|\(?\d{1,3}[.)])\s*[:\-–.]?\s*/i, '').trim();
      if (!question) continue;
      const options = optionMatches.map((o) => o.text.slice(0, 220));
      while (options.length < 4) options.push('None of these');
      results.push({
        id: `mcq-cms-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
        classNum: meta.classNum,
        subject: meta.subject,
        topic: meta.topic,
        difficulty: (['Easy', 'Medium', 'Hard'].includes(meta.difficulty) ? meta.difficulty : 'Medium') as 'Easy' | 'Medium' | 'Hard',
        question: question.slice(0, 500),
        options,
        correctIndex,
        explanation,
      });
    }
  }

  return results;
}

function parsePastedPyqText(rawText: string): Array<{ q: string; marks: number; solution: string }> {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];
  const blocks = normalized
    .split(/\n+(?=(?:Q\.?\s*\d+[.):\-–]*|Question(?:\s*\d+)?[.):\-–]*|प्रश्न\s*\d+[.):\-–]*|\d{1,3}[.)])\s+)/i)
    .map((b) => b.trim())
    .filter(Boolean);

  const items: Array<{ q: string; marks: number; solution: string }> = [];
  for (const block of blocks.slice(0, 120)) {
    const solSplit = block.split(/\n\s*(?:Ans(?:wer)?|Solution|Marking\s*Scheme|उत्तर|हल)\s*[:\-–.]?\s*/i);
    let qPart = (solSplit[0] || block)
      .replace(/^(?:Q\.?\s*\d+[.):\-–]*|Question(?:\s*\d+)?[.):\-–]*|प्रश्न\s*\d+[.):\-–]*|\d{1,3}[.)])\s*/i, '')
      .trim();
    const marksMatch = qPart.match(/(?:\[(\d{1,2})\s*(?:M|Marks?)?\]|\((\d{1,2})\s*(?:Marks?|अंक)\))\s*$/i);
    const marks = marksMatch ? Math.min(20, Math.max(1, Number(marksMatch[1] || marksMatch[2]) || 2)) : 3;
    if (marksMatch) qPart = qPart.slice(0, marksMatch.index).trim();
    const solution = (solSplit[1] || 'Refer to standard board marking scheme & textbook steps.').trim().slice(0, 2500);
    if (qPart) {
      items.push({ q: qPart.slice(0, 1200), marks, solution });
    }
  }
  return items;
}

function parsePastedQaText(rawText: string): Array<{ question: string; answer: string; marks?: number }> {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];
  const blocks = normalized
    .split(/\n+(?=(?:Q\.?\s*\d+[.):\-–]*|Question(?:\s*\d+)?[.):\-–]*|प्रश्न\s*\d+[.):\-–]*|\d{1,3}[.)])\s+)/i)
    .map((b) => b.trim())
    .filter(Boolean);

  const items: Array<{ question: string; answer: string; marks?: number }> = [];
  for (const block of blocks.slice(0, 200)) {
    const parts = block.split(/\n\s*(?:Ans(?:wer)?|Solution|Explanation|उत्तर|हल)\s*[:\-–.]?\s*/i);
    if (parts.length >= 2) {
      const qClean = parts[0]
        .replace(/^(?:Q\.?\s*\d+[.):\-–]*|Question(?:\s*\d+)?[.):\-–]*|प्रश्न\s*\d+[.):\-–]*|\d{1,3}[.)])\s*/i, '')
        .trim();
      const aClean = parts.slice(1).join('\nAnswer: ').trim();
      if (qClean && aClean) {
        items.push({ question: qClean.slice(0, 1500), answer: aClean.slice(0, 8000) });
      }
    } else {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      if (lines.length >= 2) {
        const qClean = lines[0]
          .replace(/^(?:Q\.?\s*\d+[.):\-–]*|Question(?:\s*\d+)?[.):\-–]*|प्रश्न\s*\d+[.):\-–]*|\d{1,3}[.)])\s*/i, '')
          .trim();
        const aClean = lines.slice(1).join('\n').trim();
        items.push({ question: qClean.slice(0, 1500), answer: aClean.slice(0, 8000) });
      }
    }
  }
  return items;
}

export function createApiApp(): express.Express {
  const app = express();
  app.use((req, _res, next) => {
    try {
      const parsed = new URL(req.url || '/', 'http://localhost');
      const routeParam = parsed.searchParams.get('route') || parsed.searchParams.get('__path');
      if (routeParam) {
        parsed.searchParams.delete('route');
        parsed.searchParams.delete('__path');
        const normalized = routeParam.startsWith('/api/')
          ? routeParam
          : `/api/${routeParam.replace(/^\/+/, '')}`;
        const extraQs = parsed.searchParams.toString();
        req.url = extraQs
          ? `${normalized}${normalized.includes('?') ? '&' : '?'}${extraQs}`
          : normalized;
      }
    } catch {
      // ignore invalid URLs
    }
    next();
  });
  app.use(express.json({ limit: '12mb' }));

  app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (origin) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
    } else {
      res.setHeader('Access-Control-Allow-Origin', '*');
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Student-Uid');
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  // Public bootstrap payload (strips locked paid content for unauthenticated visitors/crawlers)
  app.get('/api/bootstrap', (req, res) => {
    res.setHeader('Cache-Control', 'private, max-age=20');
    const isAdminReq = Boolean(getAuthenticatedAdminRole(req));
    const reqUid = getRequestStudentUid(req);
    const matchedStudent = reqUid ? store.students.find((s) => s.id === reqUid) : undefined;
    const isVerifiedPremiumStudent = Boolean(matchedStudent?.isPremium && !matchedStudent?.blocked);
    const unlockedIds = new Set(matchedStudent?.unlockedBatchIds || []);

    const safeBatches = store.batches
      .filter((b) => b.active)
      .map((b) => {
        const batchUnlocked = isAdminReq || isVerifiedPremiumStudent || unlockedIds.has(b.id);
        return {
          ...b,
          materials: (b.materials || []).map((m) =>
            m.isFreeDemo || batchUnlocked
              ? m
              : {
                  ...m,
                  content: 'Locked Premium Resource — Sign in and verify enrollment to access full content.',
                  resourceUrl: undefined,
                }
          ),
        };
      });

    const filterPublicItems = <T extends Record<string, unknown>>(items: T[]): T[] =>
      items.map((item) => {
        if (!item.isPremium || isAdminReq || isVerifiedPremiumStudent) return item;
        return {
          ...item,
          keyPoints: [],
          keyPointsHi: [],
          formulas: [],
          importantQuestions: [],
          questions: [],
          answer: 'Locked Premium Content — Sign in with an active plan to view full answer.',
          answerHi: 'लॉक्ड प्रीमियम सामग्री — पूरा उत्तर देखने के लिए साइन इन करें।',
        };
      });

    res.json({
      upiConfig: store.upiConfig,
      plans: store.plans,
      batches: safeBatches,
      banners: store.banners.filter((b) => b.active),
      notifications: store.notifications.slice(0, 20),
      customNotes: filterPublicItems(store.customNotes),
      customPyqs: filterPublicItems(store.customPyqs),
      customMcqs: filterPublicItems(store.customMcqs),
      customQas: filterPublicItems(store.customQas),
      featureControls: store.featureControls,
      adsenseConfig: store.adsenseConfig,
      featuredCoupons: store.coupons.filter((c) => c.active).map((c) => ({ code: c.code, label: c.label, discountPercent: c.discountPercent })),
    });
  });

  app.get('/api/adsense-config', (_req, res) => {
    res.setHeader('Cache-Control', 'no-cache, max-age=15');
    res.json({
      adsenseConfig: store.adsenseConfig,
      adsTxtLine: formatGoogleAdsTxtLine(store.adsenseConfig.publisherId),
    });
  });

  // Student account & payment status (protected: requires matching authenticated student UID or Admin Bearer token)
  app.get('/api/student/:id', (req, res) => {
    const id = String(req.params.id || '').slice(0, 64);
    if (!hasStudentOrAdminAccess(req, id)) {
      res.status(401).json({ error: 'Student or Admin authentication required.' });
      return;
    }
    const student = store.students.find((s) => s.id === id) || null;
    const payments = store.payments.filter((p) => p.studentId === id);
    res.json({ student, payments });
  });

  app.post('/api/student/sync', (req, res) => {
    const {
      id,
      name,
      email,
      photoURL,
      classNum,
      board,
      stream,
      coins,
      streakDays,
      isLoginEvent,
      sessionId,
      deviceInfo,
    } = req.body || {};
    if (typeof id !== 'string' || !id.trim() || typeof name !== 'string' || !name.trim()) {
      res.status(400).json({ error: 'Valid student id and name are required.' });
      return;
    }
    const cleanId = id.trim().slice(0, 64);
    const existing = store.students.find((s) => s.id === cleanId);
    const safeClass = Math.min(12, Math.max(1, Number(classNum) || 10));
    const safeBoard = typeof board === 'string' && board.trim() ? board.trim().slice(0, 32) : 'CBSE';
    const validStreams = ['Science', 'Commerce', 'Arts', 'General'] as const;
    const safeStream = validStreams.includes(stream) ? stream : (existing?.stream || 'Science');
    const safeEmail = typeof email === 'string' && email.trim() ? email.trim().slice(0, 160) : undefined;
    const safePhoto =
      typeof photoURL === 'string' && /^https:\/\//i.test(photoURL.trim())
        ? photoURL.trim().slice(0, 500)
        : undefined;
    const cleanName = name.trim().slice(0, 80);
    const nowIso = new Date().toISOString();
    const cleanSessionId =
      typeof sessionId === 'string' && sessionId.trim()
        ? sessionId.trim().slice(0, 128)
        : `sess-${cleanId}-${Date.now()}`;
    const cleanDevice =
      typeof deviceInfo === 'string' && deviceInfo.trim() ? deviceInfo.trim().slice(0, 120) : 'Web Browser';

    let targetStudent = existing;
    let recordedNewLogin = false;

    if (existing) {
      existing.name = cleanName;
      if (safeEmail) existing.email = safeEmail;
      if (safePhoto) existing.photoURL = safePhoto;
      existing.classNum = safeClass;
      existing.board = safeBoard;
      existing.stream = safeStream;
      if (typeof coins === 'number' && coins >= 0 && coins <= 1_000_000) existing.coins = Math.floor(coins);
      if (typeof streakDays === 'number' && streakDays >= 0 && streakDays <= 3650) existing.streakDays = Math.floor(streakDays);
      if (!Array.isArray(existing.unlockedBatchIds)) existing.unlockedBatchIds = [];
      if (isLoginEvent) {
        const existingSession = store.loginHistory.find((h) => h.id === cleanSessionId);
        if (existingSession) {
          existingSession.name = existing.name;
          if (existing.email) existingSession.email = existing.email;
          existingSession.classNum = existing.classNum;
          existingSession.board = existing.board;
          existingSession.stream = existing.stream;
        } else {
          existing.lastLoginAt = nowIso;
          existing.loginCount = (existing.loginCount || 0) + 1;
          store.loginHistory.unshift({
            id: cleanSessionId,
            studentId: existing.id,
            name: existing.name,
            email: existing.email,
            classNum: existing.classNum,
            board: existing.board,
            stream: existing.stream,
            loginAt: nowIso,
            logoutAt: null,
            status: 'online',
            deviceInfo: cleanDevice,
          });
          recordedNewLogin = true;
        }
      }
    } else {
      const created = {
        id: cleanId,
        name: cleanName,
        email: safeEmail,
        photoURL: safePhoto,
        classNum: safeClass,
        board: safeBoard,
        stream: safeStream,
        isPremium: false,
        premiumPlanName: null,
        premiumExpiresAt: null,
        unlockedBatchIds: [],
        blocked: false,
        coins: typeof coins === 'number' ? Math.max(0, Math.floor(coins)) : 150,
        streakDays: typeof streakDays === 'number' ? Math.max(1, Math.floor(streakDays)) : 1,
        referralCode: `SAATHI-${cleanId.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 8)}`,
        lastLoginAt: nowIso,
        lastLogoutAt: null,
        loginCount: 1,
      };
      store.students.unshift(created);
      targetStudent = created;
      store.loginHistory.unshift({
        id: cleanSessionId,
        studentId: created.id,
        name: created.name,
        email: created.email,
        classNum: created.classNum,
        board: created.board,
        stream: created.stream,
        loginAt: nowIso,
        logoutAt: null,
        status: 'online',
        deviceInfo: cleanDevice,
      });
      recordedNewLogin = true;
    }

    if (store.loginHistory.length > 2000) {
      store.loginHistory = store.loginHistory.slice(0, 2000);
    }

    if (recordedNewLogin && targetStudent) {
      addAudit(
        'Student',
        'STUDENT_LOGIN',
        `${targetStudent.name}${targetStudent.email ? ` (${targetStudent.email})` : ''} signed in · Class ${targetStudent.classNum} (${targetStudent.board} · ${targetStudent.stream}).`
      );
    }

    saveStore();
    res.json({ student: targetStudent, sessionId: cleanSessionId });
  });

  app.post('/api/student/logout', (req, res) => {
    const { studentId, sessionId } = req.body || {};
    if (typeof studentId !== 'string' || !studentId.trim()) {
      res.status(400).json({ error: 'studentId is required.' });
      return;
    }
    const cleanId = studentId.trim().slice(0, 64);
    const cleanSessionId = typeof sessionId === 'string' ? sessionId.trim().slice(0, 128) : '';
    const nowIso = new Date().toISOString();

    const student = store.students.find((s) => s.id === cleanId);
    if (student) {
      student.lastLogoutAt = nowIso;
    }

    let matchedSession = cleanSessionId
      ? store.loginHistory.find((h) => h.id === cleanSessionId && h.studentId === cleanId)
      : undefined;
    if (!matchedSession) {
      matchedSession = store.loginHistory.find((h) => h.studentId === cleanId && h.status === 'online');
    }

    if (matchedSession) {
      matchedSession.logoutAt = nowIso;
      matchedSession.status = 'logged_out';
    } else if (student) {
      store.loginHistory.unshift({
        id: cleanSessionId || `sess-${cleanId}-${Date.now()}`,
        studentId: student.id,
        name: student.name,
        email: student.email,
        classNum: student.classNum,
        board: student.board,
        stream: student.stream || 'Science',
        loginAt: student.lastLoginAt || nowIso,
        logoutAt: nowIso,
        status: 'logged_out',
        deviceInfo: 'Web Browser',
      });
    }

    if (student) {
      addAudit(
        'Student',
        'STUDENT_LOGOUT',
        `${student.name}${student.email ? ` (${student.email})` : ''} signed out.`
      );
    }

    saveStore();
    res.json({ ok: true, logoutAt: nowIso });
  });

  // Coupon validation (supports both Subscription Plans & Paid Batches)
  app.post('/api/payments/validate-coupon', (req, res) => {
    const { code, planId, batchId } = req.body || {};
    if (typeof code !== 'string') {
      res.status(400).json({ error: 'Coupon code is required.' });
      return;
    }
    let basePrice = 0;
    if (typeof batchId === 'string' && batchId.trim()) {
      const batch = store.batches.find((b) => b.id === batchId.trim() && b.active);
      if (!batch) {
        res.status(404).json({ error: 'Selected batch not found or inactive.' });
        return;
      }
      basePrice = batch.priceInr;
    } else if (typeof planId === 'string' && planId.trim()) {
      const plan = store.plans.find((p) => p.id === planId.trim());
      if (!plan) {
        res.status(404).json({ error: 'Selected plan not found.' });
        return;
      }
      basePrice = plan.priceInr;
    } else {
      res.status(400).json({ error: 'Plan ID or Batch ID is required.' });
      return;
    }

    const normalized = code.trim().toUpperCase();
    const coupon = store.coupons.find((c) => c.code === normalized && c.active);
    if (!coupon) {
      res.status(404).json({ error: 'Invalid or expired coupon code.' });
      return;
    }
    const rawDiscount = Math.round((basePrice * coupon.discountPercent) / 100);
    const discountInr = Math.min(rawDiscount, coupon.maxDiscountInr, basePrice);
    const finalAmountInr = Math.max(1, basePrice - discountInr);
    res.json({
      valid: true,
      code: coupon.code,
      label: coupon.label,
      discountInr,
      finalAmountInr,
    });
  });

  // Direct UPI payment UTR submission (for Subscription Plans OR Paid Batches)
  app.post('/api/payments/submit', (req, res) => {
    const { studentId, studentName, planId, batchId, couponCode, utr, upiApp, screenshotDataUrl } = req.body || {};
    if (typeof studentId !== 'string' || typeof studentName !== 'string' || typeof utr !== 'string') {
      res.status(400).json({ error: 'Student info and UTR are required.' });
      return;
    }
    const cleanUtr = utr.trim();
    if (cleanUtr.length < 6 || cleanUtr.length > 36 || !/^[A-Za-z0-9-]+$/.test(cleanUtr)) {
      res.status(400).json({ error: 'Please enter a valid 6–36 character UPI UTR / Transaction Reference ID.' });
      return;
    }

    let targetId = '';
    let targetName = '';
    let basePrice = 0;
    let resolvedBatchId: string | null = null;
    let resolvedBatchTitle: string | null = null;

    if (typeof batchId === 'string' && batchId.trim()) {
      const batch = store.batches.find((b) => b.id === batchId.trim() && b.active);
      if (!batch || batch.priceInr <= 0) {
        res.status(400).json({ error: 'Selected Paid Batch is unavailable.' });
        return;
      }
      targetId = `batch:${batch.id}`;
      targetName = `Batch: ${batch.title}`;
      basePrice = batch.priceInr;
      resolvedBatchId = batch.id;
      resolvedBatchTitle = batch.title;
    } else {
      const plan = typeof planId === 'string' ? store.plans.find((p) => p.id === planId) : null;
      if (!plan || plan.priceInr <= 0) {
        res.status(400).json({ error: 'Please select a paid plan or paid batch.' });
        return;
      }
      targetId = plan.id;
      targetName = plan.name;
      basePrice = plan.priceInr;
    }

    let finalAmount = basePrice;
    let appliedCoupon: string | null = null;
    if (typeof couponCode === 'string' && couponCode.trim()) {
      const c = store.coupons.find((item) => item.code === couponCode.trim().toUpperCase() && item.active);
      if (c) {
        const discount = Math.min(Math.round((basePrice * c.discountPercent) / 100), c.maxDiscountInr, basePrice);
        finalAmount = Math.max(1, basePrice - discount);
        appliedCoupon = c.code;
      }
    }

    const safeScreenshot = validateImageDataUrl(screenshotDataUrl);
    if (screenshotDataUrl && !safeScreenshot) {
      res.status(400).json({ error: 'Invalid screenshot format. Upload PNG, JPG, or WebP under 2 MB.' });
      return;
    }

    const record = {
      id: `pay-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      studentId: studentId.trim().slice(0, 64),
      studentName: studentName.trim().slice(0, 80),
      planId: targetId,
      planName: targetName,
      batchId: resolvedBatchId,
      batchTitle: resolvedBatchTitle,
      amountInr: finalAmount,
      couponCode: appliedCoupon,
      utr: cleanUtr,
      upiApp: typeof upiApp === 'string' && upiApp.trim() ? upiApp.trim().slice(0, 32) : 'UPI QR',
      screenshotDataUrl: safeScreenshot,
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
    };
    store.payments.unshift(record);
    addAudit('Student', 'PAYMENT_SUBMITTED', `${record.studentName} submitted UTR ${record.utr} for ${record.planName} (₹${record.amountInr})`);
    saveStore();
    res.status(201).json({ payment: record });
  });

  // Doubt Saathi AI endpoint (Free of cost, ultra-fast)
  app.post('/api/ai/chat', async (req, res) => {
    if (store.featureControls.modules.doubtAi === 'disabled') {
      res.status(403).json({ error: 'Doubt Saathi AI has been temporarily paused by the Admin.' });
      return;
    }

    const {
      mode = 'doubt',
      language = 'en',
      classNum = 10,
      board = 'CBSE',
      subject = 'Science',
      prompt = '',
      imageDataUrl = null,
      detailLevel = 'fast',
      questionCount = 10,
      aiProvider = 'auto',
      provider = 'auto',
    } = req.body || {};
    const validModes = ['doubt', 'notes', 'mcq', 'study_plan'];
    const validLangs = ['en', 'hi', 'hinglish'];
    const safeMode = validModes.includes(mode) ? mode : 'doubt';
    const safeLang = validLangs.includes(language) ? language : 'en';
    const safeClass = Math.min(12, Math.max(1, Number(classNum) || 10));
    const safeBoard = typeof board === 'string' ? board.slice(0, 32) : 'CBSE';
    const safeSubject = typeof subject === 'string' ? subject.slice(0, 40) : 'Science';
    const safePrompt = typeof prompt === 'string' ? prompt.slice(0, 3000) : '';
    const safeImage = store.featureControls.aiControls.allowImageUpload ? validateImageDataUrl(imageDataUrl) : null;
    const safeProvider = normalizeAiProvider(aiProvider !== 'auto' ? aiProvider : provider);
    const safeDetailLevel: 'fast' | 'long' | 'ultra' =
      detailLevel === 'ultra' && store.featureControls.aiControls.allowLongNotes
        ? 'ultra'
        : detailLevel === 'long'
        ? 'long'
        : 'fast';
    const maxAllowedMcq = Math.min(20, Math.max(5, store.featureControls.aiControls.maxMcqQuestions || 15));
    const parsedNumMatch = safePrompt.match(/\b(\d{1,2})\s*(?:mcq|mcqs|question|questions|sawal|प्रश्न)/i);
    const requestedCount = parsedNumMatch ? Number(parsedNumMatch[1]) : Number(questionCount) || 10;
    const safeQuestionCount = Math.min(maxAllowedMcq, Math.max(5, requestedCount));

    if (!safePrompt.trim() && !safeImage) {
      res.status(400).json({ error: 'Please enter a question or attach a problem image.' });
      return;
    }

    const t0 = Date.now();
    const result = await callAiProvider({
      mode: safeMode,
      language: safeLang,
      classNum: safeClass,
      board: safeBoard,
      subject: safeSubject,
      prompt: safePrompt,
      imageDataUrl: safeImage,
      detailLevel: safeDetailLevel,
      questionCount: safeQuestionCount,
      aiProvider: safeProvider,
    });

    if (result.error) {
      res.status(result.statusCode || 502).json({
        error: result.error,
        provider: result.provider,
        resolvedMode: result.resolvedMode,
      });
      return;
    }

    res.json({
      reply: result.reply,
      provider: result.provider,
      resolvedMode: result.resolvedMode,
      cached: Boolean(result.cached),
      elapsedMs: Date.now() - t0,
    });
  });

  // Doubt Saathi AI Streaming SSE endpoint (Free of cost, instant real-time chunks)
  app.post('/api/ai/stream', async (req, res) => {
    if (store.featureControls.modules.doubtAi === 'disabled') {
      res.status(403).json({ error: 'Doubt Saathi AI has been temporarily paused by the Admin.' });
      return;
    }

    const {
      mode = 'doubt',
      language = 'en',
      classNum = 10,
      board = 'CBSE',
      subject = 'Science',
      prompt = '',
      imageDataUrl = null,
      detailLevel = 'fast',
      questionCount = 10,
      aiProvider = 'auto',
      provider = 'auto',
    } = req.body || {};

    const validModes = ['doubt', 'notes', 'mcq', 'study_plan'];
    const validLangs = ['en', 'hi', 'hinglish'];
    const safeMode = validModes.includes(mode) ? mode : 'doubt';
    const safeLang = validLangs.includes(language) ? language : 'en';
    const safeClass = Math.min(12, Math.max(1, Number(classNum) || 10));
    const safeBoard = typeof board === 'string' ? board.slice(0, 32) : 'CBSE';
    const safeSubject = typeof subject === 'string' ? subject.slice(0, 40) : 'Science';
    const safePrompt = typeof prompt === 'string' ? prompt.slice(0, 3000) : '';
    const safeImage = store.featureControls.aiControls.allowImageUpload ? validateImageDataUrl(imageDataUrl) : null;
    const safeProvider = normalizeAiProvider(aiProvider !== 'auto' ? aiProvider : provider);
    const safeDetailLevel: 'fast' | 'long' | 'ultra' =
      detailLevel === 'ultra' && store.featureControls.aiControls.allowLongNotes
        ? 'ultra'
        : detailLevel === 'long'
        ? 'long'
        : 'fast';
    const maxAllowedMcq = Math.min(20, Math.max(5, store.featureControls.aiControls.maxMcqQuestions || 15));
    const safeQuestionCount = Math.min(maxAllowedMcq, Math.max(5, Number(questionCount) || 10));

    if (!safePrompt.trim() && !safeImage) {
      res.status(400).json({ error: 'Please enter a question or attach a problem image.' });
      return;
    }

    const t0 = Date.now();
    const effectiveMode = detectEffectiveMode(safeMode, safePrompt);

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const sendEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    const cacheKey = !safeImage
      ? getAiCacheKey({
          mode: effectiveMode,
          detailLevel: safeDetailLevel,
          language: safeLang,
          classNum: safeClass,
          board: safeBoard,
          subject: safeSubject,
          prompt: safePrompt,
          questionCount: safeQuestionCount,
          aiProvider: safeProvider,
        })
      : null;

    if (cacheKey) {
      const hit = aiResponseCache.get(cacheKey);
      if (hit) {
        sendEvent({ chunk: hit.reply });
        sendEvent({
          done: true,
          provider: `${hit.provider} (Instant Cache)`,
          resolvedMode: hit.resolvedMode,
          cached: true,
          elapsedMs: Date.now() - t0,
        });
        res.end();
        return;
      }
    }

    // Deterministic instant math/equation & complete formula fast-path in Auto mode (<2ms, 100% exact)
    if (!safeImage && effectiveMode === 'doubt' && safeProvider === 'auto') {
      const instantMath = safeDetailLevel === 'fast' ? solveQuadraticOrArithmetic(safePrompt) : null;
      if (instantMath) {
        const cleanedMath = cleanAiFormatting(instantMath);
        const provider = 'Saathi Instant Math Engine (0.01s)';
        if (cacheKey) {
          setAiCache(cacheKey, { reply: cleanedMath, provider, resolvedMode: effectiveMode });
        }
        sendEvent({ chunk: cleanedMath });
        sendEvent({
          done: true,
          provider,
          resolvedMode: effectiveMode,
          finalText: cleanedMath,
          elapsedMs: Date.now() - t0,
        });
        res.end();
        return;
      }

      const asksFormulaSheet = /(formula|formulas|identity|identities|complete|a to z|all formula|सूत्र|फार्मूला)/i.test(safePrompt);
      if (asksFormulaSheet) {
        const brainPack = findInstantAiBrainPack(safePrompt);
        if (brainPack) {
          const brainText = formatAiBrainPackToText(
            brainPack,
            safeLang === 'hi' || safeLang === 'hinglish' ? safeLang : 'en'
          );
          const provider = 'Saathi AI Brain Formula Engine (0.01s)';
          if (cacheKey) {
            setAiCache(cacheKey, { reply: brainText, provider, resolvedMode: effectiveMode });
          }
          sendEvent({ chunk: brainText });
          sendEvent({
            done: true,
            provider,
            resolvedMode: effectiveMode,
            finalText: brainText,
            elapsedMs: Date.now() - t0,
          });
          res.end();
          return;
        }
      }
    }

    const langLabel =
      safeLang === 'hi'
        ? 'Hindi (Devanagari script)'
        : safeLang === 'hinglish'
        ? 'Hinglish (conversational Hindi written in Latin script mixed clearly with standard English academic terms)'
        : 'English';

    const systemInstruction = buildDetailedSystemInstruction({
      effectiveMode,
      langLabel,
      classNum: safeClass,
      board: safeBoard,
      subject: safeSubject,
      detailLevel: safeDetailLevel,
      questionCount: safeQuestionCount,
    });

    const { geminiKey, openRouterKey } = getServerAiSecrets();

    if (safeProvider === 'gemini' && !geminiKey) {
      sendEvent({ error: 'GEMINI_API_KEY is not set in Settings → Secrets.' });
      res.end();
      return;
    }
    if (safeProvider === 'openrouter' && !openRouterKey) {
      sendEvent({ error: 'OPENROUTER_API_KEY is not set in Settings → Secrets.' });
      res.end();
      return;
    }

    if (geminiKey && safeProvider !== 'openrouter' && effectiveMode !== 'mcq') {
      const primaryStreamModel = safeDetailLevel === 'ultra' ? 'gemini-4-hydrogen' : 'gemini-3.1-flash-lite';
      const fallbackStreamModel = primaryStreamModel === 'gemini-3.1-flash-lite' ? 'gemini-4-hydrogen' : 'gemini-3.1-flash-lite';
      const streamModels = [primaryStreamModel, fallbackStreamModel];
      const ai = new GoogleGenAI({
        apiKey: geminiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });
      const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [
        {
          text: `Student Request [Class ${safeClass} | ${safeBoard} | ${safeSubject} | Mode: ${effectiveMode} | Detail: ${safeDetailLevel}]:\n${safePrompt || 'Solve the attached problem completely step-by-step.'}`,
        },
      ];
      if (safeImage) {
        const match = safeImage.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
        if (match) parts.push({ inlineData: { mimeType: match[1], data: match[2] } });
      }

      let lastStreamErr: unknown = null;
      for (let i = 0; i < streamModels.length; i++) {
        const modelName = streamModels[i];
        let accumulated = '';
        try {
          const streamResp = await withAiTimeout(
            ai.models.generateContentStream({
              model: modelName,
              contents: { parts },
              config: {
                systemInstruction,
                thinkingConfig: {
                  thinkingLevel:
                    modelName === 'gemini-3.1-flash-lite'
                      ? ThinkingLevel.MINIMAL
                      : safeDetailLevel === 'ultra'
                      ? ThinkingLevel.MEDIUM
                      : ThinkingLevel.LOW,
                },
              },
            }),
            safeDetailLevel === 'ultra' ? 16000 : 8500,
            'Gemini stream timed out'
          );

          for await (const chunk of streamResp) {
            const txt = chunk.text;
            if (txt) {
              accumulated += txt;
              const liveCleanChunk = txt
                .replace(/\*+/g, '')
                .replace(/\/{2,}/g, ' ')
                .replace(/^[ \t]*#{1,6}[ \t]*/gm, '')
                .replace(/-{3,}/g, ' ')
                .replace(/\$\$?/g, '');
              if (liveCleanChunk) {
                sendEvent({ chunk: liveCleanChunk });
              }
            }
          }

          if (accumulated.trim()) {
            const cleaned = cleanAiFormatting(accumulated);
            const providerLabel = safeDetailLevel === 'ultra' ? 'Gemini 4 Master Stream' : 'Gemini Flash-Lite (1-2s Live)';
            if (cacheKey) {
              setAiCache(cacheKey, { reply: cleaned, provider: providerLabel, resolvedMode: effectiveMode });
            }
            sendEvent({
              done: true,
              provider: providerLabel,
              resolvedMode: effectiveMode,
              finalText: cleaned,
              elapsedMs: Date.now() - t0,
            });
            res.end();
            return;
          }
          sendEvent({ error: 'Gemini returned an empty stream. Please try again.' });
          res.end();
          return;
        } catch (err) {
          lastStreamErr = err;
          const msg = err instanceof Error ? err.message : String(err);
          const isTransient = /503|UNAVAILABLE|RESOURCE_EXHAUSTED|429|fetch failed|ETIMEDOUT|ECONNRESET|timed out/i.test(msg);
          if (!accumulated && isTransient && i < streamModels.length - 1) {
            continue;
          }
          break;
        }
      }

      if (lastStreamErr && (!openRouterKey || safeProvider === 'gemini')) {
        const msg = lastStreamErr instanceof Error ? lastStreamErr.message : String(lastStreamErr);
        sendEvent({
          error: /400|API_KEY_INVALID/i.test(msg)
            ? 'Gemini API key appears invalid (400). Please check GEMINI_API_KEY in Settings → Secrets.'
            : `Gemini AI request failed: ${msg.slice(0, 200)}`,
        });
        res.end();
        return;
      }
    }

    if ((openRouterKey && safeProvider !== 'gemini') || effectiveMode === 'mcq') {
      const directOrMode: PreferredAiProvider =
        safeProvider === 'openrouter' || (openRouterKey && safeProvider === 'auto' && effectiveMode !== 'mcq')
          ? 'openrouter'
          : safeProvider;
      const result = await callAiProvider({
        mode: safeMode,
        language: safeLang,
        classNum: safeClass,
        board: safeBoard,
        subject: safeSubject,
        prompt: safePrompt,
        imageDataUrl: safeImage,
        detailLevel: safeDetailLevel,
        questionCount: safeQuestionCount,
        aiProvider: directOrMode,
      });
      if (result.error) {
        sendEvent({ error: result.error });
        res.end();
        return;
      }
      sendEvent({ chunk: result.reply });
      sendEvent({
        done: true,
        provider: result.provider,
        resolvedMode: result.resolvedMode,
        finalText: result.reply,
        elapsedMs: Date.now() - t0,
      });
      res.end();
      return;
    }

    // No external keys configured: instant local arithmetic & NCERT knowledge stream (<5ms)
    const rawLocal = generateLocalCurriculumReply({
      mode: effectiveMode,
      language: safeLang,
      classNum: safeClass,
      board: safeBoard,
      subject: safeSubject,
      prompt: safePrompt,
      detailLevel: safeDetailLevel,
      questionCount: safeQuestionCount,
    });
    const localReply = effectiveMode === 'mcq' ? rawLocal : cleanAiFormatting(rawLocal);
    const localProvider = 'Doubt Saathi Instant Engine (Free)';
    if (cacheKey) {
      setAiCache(cacheKey, { reply: localReply, provider: localProvider, resolvedMode: effectiveMode });
    }
    sendEvent({ chunk: localReply });
    sendEvent({
      done: true,
      provider: localProvider,
      resolvedMode: effectiveMode,
      finalText: localReply,
      elapsedMs: Date.now() - t0,
    });
    res.end();
  });

  // Dedicated AI Brain Endpoint: ~1-Sec Complete Formula Sheets & Scratch Diagrams (Zero markdown clutter)
  app.post('/api/ai/brain', async (req, res) => {
    if (store.featureControls.modules.doubtAi === 'disabled') {
      res.status(403).json({ error: 'AI Brain has been temporarily paused by the Admin.' });
      return;
    }

    const {
      query = '',
      prompt = '',
      classNum = 10,
      board = 'CBSE',
      subject = 'Mathematics',
      language = 'en',
      aiProvider = 'auto',
      provider = 'auto',
    } = req.body || {};

    const rawQueryInput = typeof query === 'string' && query.trim() ? query : typeof prompt === 'string' ? prompt : '';
    const safeQuery = rawQueryInput.trim().slice(0, 600);
    const safeClass = Math.min(12, Math.max(1, Number(classNum) || 10));
    const safeBoard = typeof board === 'string' ? board.slice(0, 32) : 'CBSE';
    const safeSubject = typeof subject === 'string' ? subject.slice(0, 48) : 'Mathematics';
    const safeLang: 'en' | 'hi' | 'hinglish' =
      language === 'hi' ? 'hi' : language === 'hinglish' ? 'hinglish' : 'en';
    const safeProvider = normalizeAiProvider(aiProvider !== 'auto' ? aiProvider : provider);

    if (!safeQuery) {
      res.status(400).json({ error: 'Please enter a topic, formula request, or diagram name.' });
      return;
    }

    const t0 = Date.now();
    const isHi = safeLang === 'hi';
    const { geminiKey, openRouterKey } = getServerAiSecrets();

    if (safeProvider === 'gemini' && !geminiKey) {
      res.status(400).json({ error: 'GEMINI_API_KEY is not configured in Settings → Secrets.' });
      return;
    }
    if (safeProvider === 'openrouter' && !openRouterKey) {
      res.status(400).json({ error: 'OPENROUTER_API_KEY is not configured in Settings → Secrets.' });
      return;
    }

    // 1. Instant <5ms Complete A-to-Z Formula & Scratch Diagram Pack (Auto mode)
    const pack = safeProvider === 'auto' ? findInstantAiBrainPack(safeQuery) : null;
    if (pack) {
      const formulaCount = pack.groups.reduce((acc, g) => acc + g.items.length, 0);
      res.json({
        title: isHi ? pack.titleHi : pack.titleEn,
        summary: stripRawMarkdownSigns(isHi ? pack.summaryHi : pack.summaryEn),
        groups: pack.groups.map((g) => ({
          heading: stripRawMarkdownSigns(isHi ? g.headingHi : g.heading),
          items: g.items.map((it) => stripRawMarkdownSigns(it)),
        })),
        examTips: (isHi ? pack.examTipsHi : pack.examTipsEn).map((tip) => stripRawMarkdownSigns(tip)),
        diagram: pack.diagram,
        formulaCount,
        provider: 'Saathi AI Brain (0.01s Complete Pack)',
        elapsedMs: Date.now() - t0,
      });
      return;
    }

    // 2. Deterministic Math Problem Instant Solver (Auto mode)
    const mathSolved = safeProvider === 'auto' ? solveQuadraticOrArithmetic(safeQuery) : null;
    if (mathSolved) {
      const cleanAnswer = stripRawMarkdownSigns(mathSolved);
      res.json({
        title: `Instant Solution: ${safeQuery}`,
        summary: cleanAnswer,
        groups: [
          {
            heading: isHi ? 'चरणबद्ध हल एवं उत्तर' : 'Step-by-Step Verified Solution',
            items: cleanAnswer.split('\n').map((l) => l.trim()).filter(Boolean),
          },
        ],
        examTips: [
          isHi
            ? 'अंतिम उत्तर को बॉक्स में लिखें और सभी इकाइयों की जांच करें।'
            : 'Always verify signs and box the final calculated answer.',
        ],
        diagram: buildFallbackScratchDiagram(safeQuery, [
          '1. Read Given Expression',
          '2. Apply Standard Rule',
          '3. Simplify Arithmetic',
          cleanAnswer.split('\n')[0] || '4. Verified Answer',
        ]),
        formulaCount: 1,
        provider: 'Saathi AI Brain Math (0.01s)',
        elapsedMs: Date.now() - t0,
      });
      return;
    }

    const langInstr =
      safeLang === 'hi'
        ? 'Hindi (Devanagari script)'
        : safeLang === 'hinglish'
        ? 'Hinglish (clear Hindi in Latin script + English formulas)'
        : 'English';

    const brainSystemPrompt =
      'You are Saathi AI Brain. Return strict clean educational JSON matching {"title": string, "summary": string, "groups": [{"heading": string, "items": string[]}], "examTips": string[], "diagramTitle": string, "diagramNodes": string[]} without ANY markdown asterisks (*, **, ***), slashes (////), dashes (---), hashes (###), or $ LaTeX symbols. Use Unicode math symbols (×, ÷, √, ², ³, π, θ, →, Δ, Ω, ±, ≈).';
    const brainUserPrompt = `Student Request [Class ${safeClass} | ${safeBoard} | ${safeSubject} | Language: ${langInstr}]:\n"${safeQuery}"\n\nIf the student asks for complete formulas on a chapter or topic, list EVERY essential formula completely without skipping any. Also provide 4 short labeled node steps for a scratch study diagram.`;

    const sendParsedBrainJson = (rawText: string, providerLabel: string) => {
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : rawText) as {
        title?: string;
        summary?: string;
        groups?: Array<{ heading?: string; items?: string[] }>;
        examTips?: string[];
        diagramTitle?: string;
        diagramNodes?: string[];
      };
      const cleanGroups = (parsed.groups || []).map((g) => ({
        heading: stripRawMarkdownSigns(g.heading || 'Key Concepts & Formulas'),
        items: (g.items || []).map((it) => stripRawMarkdownSigns(it)).filter(Boolean),
      }));
      const formulaCount = cleanGroups.reduce((acc, g) => acc + g.items.length, 0);
      res.json({
        title: stripRawMarkdownSigns(parsed.title || safeQuery),
        summary: stripRawMarkdownSigns(parsed.summary || ''),
        groups: cleanGroups,
        examTips: (parsed.examTips || []).map((t) => stripRawMarkdownSigns(t)).filter(Boolean),
        diagram: buildFallbackScratchDiagram(
          parsed.diagramTitle || safeQuery,
          parsed.diagramNodes || []
        ),
        formulaCount,
        provider: providerLabel,
        elapsedMs: Date.now() - t0,
      });
    };

    let lastBrainError: { message: string; statusCode: number } | null = null;

    // 3. Fast Live Gemini AI Brain (Secrets GEMINI_API_KEY)
    if (geminiKey && safeProvider !== 'openrouter') {
      try {
        const ai = new GoogleGenAI({
          apiKey: geminiKey,
          httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
        });
        const brainModels = ['gemini-3.1-flash-lite', 'gemini-4-hydrogen'];
        for (let i = 0; i < brainModels.length; i++) {
          const modelName = brainModels[i];
          try {
            const resp = await withAiTimeout(
              ai.models.generateContent({
                model: modelName,
                contents: brainUserPrompt,
                config: {
                  systemInstruction: brainSystemPrompt,
                  thinkingConfig: {
                    thinkingLevel: modelName === 'gemini-3.1-flash-lite' ? ThinkingLevel.MINIMAL : ThinkingLevel.LOW,
                  },
                  responseMimeType: 'application/json',
                  responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      summary: { type: Type.STRING },
                      groups: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            heading: { type: Type.STRING },
                            items: { type: Type.ARRAY, items: { type: Type.STRING } },
                          },
                          required: ['heading', 'items'],
                        },
                      },
                      examTips: { type: Type.ARRAY, items: { type: Type.STRING } },
                      diagramTitle: { type: Type.STRING },
                      diagramNodes: { type: Type.ARRAY, items: { type: Type.STRING } },
                    },
                    required: ['title', 'summary', 'groups', 'examTips', 'diagramTitle', 'diagramNodes'],
                  },
                },
              }),
              8500,
              'AI Brain timed out'
            );

            if (resp.text) {
              sendParsedBrainJson(
                resp.text,
                modelName === 'gemini-4-hydrogen'
                  ? 'Saathi AI Brain · Gemini 4 (Secrets)'
                  : 'Saathi AI Brain · Gemini Flash-Lite (Secrets)'
              );
              return;
            }
          } catch (innerErr) {
            const msg = innerErr instanceof Error ? innerErr.message : String(innerErr);
            const transient = /503|UNAVAILABLE|429|RESOURCE_EXHAUSTED|timed out/i.test(msg);
            if (transient && i < brainModels.length - 1) continue;
            throw innerErr;
          }
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        lastBrainError = {
          message: `Gemini AI Brain error: ${msg.slice(0, 180)}`,
          statusCode: /400|API_KEY_INVALID/i.test(msg) ? 400 : /403|PERMISSION_DENIED/i.test(msg) ? 403 : 502,
        };
      }
    }

    // 4. OpenRouter AI Brain (Secrets OPENROUTER_API_KEY — primary when selected or automatic failover)
    if (openRouterKey && safeProvider !== 'gemini') {
      try {
        const orRes = await callOpenRouterApi({
          openRouterKey,
          messages: [
            { role: 'system', content: brainSystemPrompt },
            { role: 'user', content: brainUserPrompt },
          ],
          jsonMode: true,
          maxTokens: 2048,
          timeoutMs: 12000,
        });
        if (orRes.content) {
          sendParsedBrainJson(
            orRes.content,
            `Saathi AI Brain · OpenRouter (${orRes.modelUsed || 'DeepSeek'})`
          );
          return;
        }
        if (orRes.error) {
          lastBrainError = orRes.error;
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        lastBrainError = { message: `OpenRouter AI Brain error: ${msg.slice(0, 180)}`, statusCode: 502 };
      }
    }

    if (safeProvider !== 'auto' && lastBrainError) {
      res.status(lastBrainError.statusCode).json({ error: lastBrainError.message });
      return;
    }

    // 4. Deterministic Local Topic Knowledge Fallback (0.01s, zero clutter)
    const topicMatch = findMatchingTopic(safeQuery);
    if (topicMatch) {
      const items = [
        ...topicMatch.formulas.map((f) => stripRawMarkdownSigns(f)),
        ...(isHi ? topicMatch.pointsHi : topicMatch.pointsEn).map((p) => stripRawMarkdownSigns(p)),
      ];
      res.json({
        title: stripRawMarkdownSigns(isHi ? topicMatch.titleHi : topicMatch.titleEn),
        summary: stripRawMarkdownSigns(isHi ? topicMatch.summaryHi : topicMatch.summaryEn),
        groups: [
          {
            heading: isHi ? 'मुख्य सूत्र एवं नियम' : 'Core Formulas & Principles',
            items,
          },
        ],
        examTips: (isHi ? topicMatch.questionsHi : topicMatch.questionsEn).map((q) => stripRawMarkdownSigns(q)),
        diagram: buildFallbackScratchDiagram(
          isHi ? topicMatch.titleHi : topicMatch.titleEn,
          [
            topicMatch.formulas[0] || 'Core Definition',
            topicMatch.formulas[1] || 'Primary Law',
            'Step-by-Step Working',
            'SI Unit & Board Answer',
          ]
        ),
        formulaCount: topicMatch.formulas.length,
        provider: 'Saathi AI Brain Instant Engine',
        elapsedMs: Date.now() - t0,
      });
      return;
    }

    res.json({
      title: stripRawMarkdownSigns(`${safeQuery} — Class ${safeClass} Concept Guide`),
      summary: stripRawMarkdownSigns(
        isHi
          ? `${safeQuery} (${safeSubject}, कक्षा ${safeClass} ${safeBoard}) की मुख्य संरचना, सिद्धांत और परीक्षा उत्तर रूपरेखा नीचे दी गई है।`
          : `Structured Class ${safeClass} (${safeBoard} · ${safeSubject}) breakdown and visual concept map for ${safeQuery}.`
      ),
      groups: [
        {
          heading: isHi ? '1. परीक्षा उपयोगी सूत्र व चरण' : '1. Structured Concept & Answer Framework',
          items: [
            isHi
              ? `परिभाषा: ${safeQuery} का सटीक NCERT सिद्धांत व मुख्य शर्तें स्पष्ट करें।`
              : `Definition: State the textbook definition and conditions governing ${safeQuery}.`,
            isHi
              ? 'मुख्य सूत्र: प्रत्येक प्रतीक का अर्थ एवं मानक SI मात्रक लिखें।'
              : 'Core Relation / Rule: Write every variable clearly with standard SI units.',
            isHi
              ? 'उदाहरण व आरेख: नामांकित स्क्रैच आरेख और एक हल किया उदाहरण शामिल करें।'
              : 'Worked Application: Pair with the labeled scratch diagram and one step-by-step example.',
          ],
        },
      ],
      examTips: [
        isHi
          ? 'संपूर्ण कस्टम उत्तर के लिए Settings → Secrets में GEMINI_API_KEY सक्रिय रखें।'
          : 'Write definition, governing law, labeled diagram, and SI unit for full board marks.',
      ],
      diagram: buildFallbackScratchDiagram(safeQuery, [
        '1. Core Principle',
        '2. Key Formula / Rule',
        '3. Visual Derivation',
        '4. Exam Problem Check',
      ]),
      formulaCount: 3,
      provider: 'Saathi AI Brain Instant Engine',
      elapsedMs: Date.now() - t0,
    });
  });

  // Private WhatsApp Support Ticket + Hidden Server-Side Redirect (number never exposed in client bundle or HTML)
  app.post('/api/support/ticket', (req, res) => {
    const { studentId = 'guest', studentName = 'Student', classNum = 10, board = 'CBSE', category = 'General Help', message = '' } = req.body || {};
    const cleanMsg = typeof message === 'string' ? message.trim().slice(0, 500) : '';
    const cleanCategory = typeof category === 'string' && category.trim() ? category.trim().slice(0, 48) : 'General Help';
    const ticket = {
      id: `sup-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      studentId: String(studentId).slice(0, 64),
      studentName: String(studentName).trim().slice(0, 80) || 'Student',
      classNum: Math.min(12, Math.max(1, Number(classNum) || 10)),
      board: String(board).trim().slice(0, 32) || 'CBSE',
      category: cleanCategory,
      message: cleanMsg || 'Requested live support assistance.',
      createdAt: new Date().toISOString(),
    };
    store.supportTickets.unshift(ticket);
    if (store.supportTickets.length > 100) {
      store.supportTickets = store.supportTickets.slice(0, 100);
    }
    saveStore();
    const rawNum = (process.env.WHATSAPP_SUPPORT_NUMBER || store.whatsappSupportNumber || '').replace(/\D/g, '');
    res.json({
      ticketId: ticket.id,
      whatsappReady: rawNum.length >= 10,
      connectPath: `/api/support/wa-connect?ticketId=${encodeURIComponent(ticket.id)}`,
    });
  });

  app.get('/api/support/wa-connect', (req, res) => {
    const rawNum = (process.env.WHATSAPP_SUPPORT_NUMBER || store.whatsappSupportNumber || '').replace(/\D/g, '');
    if (rawNum.length < 10) {
      res.status(503).send('WhatsApp support routing is not configured yet. Your support request has been saved for the admin team.');
      return;
    }
    const e164 = rawNum.length === 10 ? `91${rawNum}` : rawNum;
    const ticketId = typeof req.query.ticketId === 'string' ? req.query.ticketId : '';
    const ticket = store.supportTickets.find((t) => t.id === ticketId);
    const intro = ticket
      ? `Namaste Educations Saathi Support! Student: ${ticket.studentName} (Class ${ticket.classNum} · ${ticket.board}) | Topic: ${ticket.category} | Message: ${ticket.message}`
      : 'Namaste Educations Saathi Support! Mujhe app aur study material ke baare mein help chahiye.';
    res.redirect(302, `https://wa.me/${e164}?text=${encodeURIComponent(intro)}`);
  });

  function isAuthorizedAdminId(submitted: string): { valid: boolean; canonicalId: string } {
    const clean = submitted.trim().toLowerCase();
    const configured = (process.env.ADMIN_USER_ID?.trim() || store.adminUserId || 'narendramodi91@gamil.com').toLowerCase();
    const candidates = [configured];
    if (configured === 'narendramodi91@gamil.com') {
      candidates.push('narendramodi91@gmail.com');
    } else if (configured === 'narendramodi91@gmail.com') {
      candidates.push('narendramodi91@gamil.com');
    }
    const subDigest = crypto.createHash('sha256').update(clean).digest();
    const matched = candidates.some((cand) => {
      const expDigest = crypto.createHash('sha256').update(cand).digest();
      return crypto.timingSafeEqual(subDigest, expDigest);
    });
    return { valid: matched, canonicalId: matched ? clean : configured };
  }

  // Admin auth status
  app.get('/api/admin/status', (_req, res) => {
    const envPass = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
    const needsClaim = !envPass && !store.adminPassHash;
    res.json({ needsClaim, envPasscodeActive: envPass });
  });

  // One-time admin claim when ADMIN_PASSCODE env var is not configured
  app.post('/api/admin/claim', (req, res) => {
    const envPass = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
    if (envPass || store.adminPassHash) {
      res.status(403).json({ error: 'Admin access is already configured. Please sign in.' });
      return;
    }
    const { userId, passcode, role = 'Super Admin' } = req.body || {};
    if (typeof userId !== 'string' || !userId.trim()) {
      res.status(400).json({ error: 'Authorized Admin User ID is required.' });
      return;
    }
    const idCheck = isAuthorizedAdminId(userId);
    if (!idCheck.valid) {
      res.status(401).json({ error: 'Invalid Admin User ID or passcode.' });
      return;
    }
    if (typeof passcode !== 'string' || passcode.trim().length < 6) {
      res.status(400).json({ error: 'Choose an admin passcode of at least 6 characters.' });
      return;
    }
    store.adminUserId = idCheck.canonicalId;
    store.adminPassHash = hashPassword(passcode.trim());
    const allowedRoles = ['Super Admin', 'Content Manager', 'Payment Verifier'];
    const safeRole = allowedRoles.includes(role) ? role : 'Super Admin';
    addAudit('Admin', 'ADMIN_CLAIMED', `First-run admin credential configured for ${idCheck.canonicalId}.`);
    saveStore();
    const token = signToken({ role: safeRole, exp: Date.now() + 8 * 3600 * 1000 });
    res.json({ token, role: safeRole, userId: idCheck.canonicalId });
  });

  // Admin login (also seamlessly handles first-run claim if adminPassHash is not yet set)
  app.post('/api/admin/login', (req, res) => {
    const { userId, passcode, role = 'Super Admin' } = req.body || {};
    if (typeof userId !== 'string' || !userId.trim() || typeof passcode !== 'string' || !passcode.trim()) {
      res.status(400).json({ error: 'Admin User ID and passcode are required.' });
      return;
    }
    const idCheck = isAuthorizedAdminId(userId);
    const cleanPass = passcode.trim();
    const envPass = process.env.ADMIN_PASSCODE?.trim();

    if (idCheck.valid && (!envPass || envPass.length === 0) && !store.adminPassHash) {
      if (cleanPass.length < 6) {
        res.status(400).json({ error: 'Choose an admin passcode of at least 6 characters.' });
        return;
      }
      store.adminUserId = idCheck.canonicalId;
      store.adminPassHash = hashPassword(cleanPass);
      const allowedRoles = ['Super Admin', 'Content Manager', 'Payment Verifier'];
      const safeRole = allowedRoles.includes(role) ? role : 'Super Admin';
      addAudit('Admin', 'ADMIN_CLAIMED', `First-run admin credential configured for ${idCheck.canonicalId}.`);
      saveStore();
      const token = signToken({ role: safeRole, exp: Date.now() + 8 * 3600 * 1000 });
      res.json({ token, role: safeRole, userId: idCheck.canonicalId });
      return;
    }

    let passValid = false;
    if (envPass && envPass.length > 0) {
      const a = Buffer.from(cleanPass);
      const b = Buffer.from(envPass);
      passValid = a.length === b.length && crypto.timingSafeEqual(a, b);
    } else if (store.adminPassHash) {
      passValid = verifyPasswordHash(cleanPass, store.adminPassHash);
    }
    if (!idCheck.valid || !passValid) {
      res.status(401).json({ error: 'Invalid Admin User ID or passcode.' });
      return;
    }
    const allowedRoles = ['Super Admin', 'Content Manager', 'Payment Verifier'];
    const safeRole = allowedRoles.includes(role) ? role : 'Super Admin';
    const token = signToken({ role: safeRole, exp: Date.now() + 8 * 3600 * 1000 });
    addAudit(safeRole, 'ADMIN_LOGIN', `${idCheck.canonicalId} signed in as ${safeRole}.`);
    saveStore();
    res.json({ token, role: safeRole, userId: idCheck.canonicalId });
  });

  // Admin protected dashboard snapshot
  app.get('/api/admin/dashboard', requireAdmin, (_req, res) => {
    const verifiedRevenueInr = store.payments
      .filter((p) => p.status === 'approved')
      .reduce((acc, p) => acc + p.amountInr, 0);
    const pendingPaymentsCount = store.payments.filter((p) => p.status === 'pending').length;
    const activeSubscriptions = store.students.filter((s) => s.isPremium).length;

    const waNum = (process.env.WHATSAPP_SUPPORT_NUMBER || store.whatsappSupportNumber || '').replace(/\D/g, '');

    const onlineStudentsCount = store.loginHistory.filter((h) => h.status === 'online').length;

    res.json({
      stats: {
        totalStudents: store.students.length,
        activeSubscriptions,
        verifiedRevenueInr,
        pendingPaymentsCount,
        totalPaymentsCount: store.payments.length,
        onlineStudentsCount,
      },
      whatsappConfigured: waNum.length >= 10,
      supportTickets: store.supportTickets,
      upiConfig: store.upiConfig,
      plans: store.plans,
      batches: store.batches,
      coupons: store.coupons,
      payments: store.payments,
      students: [...store.students].sort((a, b) =>
        (b.lastLoginAt || '').localeCompare(a.lastLoginAt || '')
      ),
      loginHistory: [...store.loginHistory].sort((a, b) =>
        (b.loginAt || '').localeCompare(a.loginAt || '')
      ),
      banners: store.banners,
      notifications: store.notifications,
      customNotes: store.customNotes,
      customPyqs: store.customPyqs,
      customMcqs: store.customMcqs,
      customQas: store.customQas,
      featureControls: store.featureControls,
      adsenseConfig: store.adsenseConfig,
      adsTxtContent: buildAdsTxtContent(store.adsenseConfig),
      auditLogs: store.auditLogs,
      forumPosts: store.forumPosts,
      studyGroups: store.studyGroups,
      issuedCertificates: store.issuedCertificates,
      aiContentReviews: store.aiContentReviews.slice(0, 60),
      quizAttemptsCount: store.quizAttempts.length,
    });
  });

  // Update Google AdSense settings & ads.txt from Admin Panel
  app.post('/api/admin/adsense-config', requireAdmin, (req, res) => {
    const body = req.body || {};
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';

    if (body.reset === true) {
      store.adsenseConfig = createDefaultAdSenseConfig();
      addAudit(role, 'ADSENSE_SETTINGS_RESET', 'Reset Google AdSense configuration to safe default state.');
      saveStore();
      if (!IS_VERCEL) {
        try {
          fs.writeFileSync(path.resolve(process.cwd(), 'public', 'ads.txt'), buildAdsTxtContent(store.adsenseConfig), 'utf8');
        } catch {
          // Non-fatal if public directory is read-only
        }
      }
      res.json({
        adsenseConfig: store.adsenseConfig,
        adsTxtContent: buildAdsTxtContent(store.adsenseConfig),
      });
      return;
    }

    const next = {
      ...store.adsenseConfig,
      slots: { ...store.adsenseConfig.slots },
      placements: { ...store.adsenseConfig.placements },
      extraAdsTxtLines: [...store.adsenseConfig.extraAdsTxtLines],
    };

    if (typeof body.publisherId === 'string') {
      const cleanPub = body.publisherId.trim().toLowerCase();
      if (cleanPub !== '' && !/^ca-pub-\d{10,20}$/.test(cleanPub)) {
        res.status(400).json({ error: 'Invalid Google AdSense Publisher ID. Expected format: ca-pub-XXXXXXXXXXXXXXXX' });
        return;
      }
      next.publisherId = cleanPub;
    }

    if (typeof body.enabled === 'boolean') {
      if (body.enabled && !/^ca-pub-\d{10,20}$/.test(next.publisherId)) {
        res.status(400).json({ error: 'Enter a valid Google AdSense Publisher ID (ca-pub-...) before turning ads ON.' });
        return;
      }
      next.enabled = body.enabled;
    }

    if (
      body.approvalStatus === 'pending_approval' ||
      body.approvalStatus === 'ready_approved' ||
      body.approvalStatus === 'rejected'
    ) {
      next.approvalStatus = body.approvalStatus;
    }

    if (typeof body.autoAdsEnabled === 'boolean') next.autoAdsEnabled = body.autoAdsEnabled;
    if (typeof body.autoAdsConfigNote === 'string') {
      next.autoAdsConfigNote = body.autoAdsConfigNote.trim().slice(0, 300);
    }
    if (typeof body.manualAdsEnabled === 'boolean') next.manualAdsEnabled = body.manualAdsEnabled;
    if (typeof body.mobileAdsEnabled === 'boolean') next.mobileAdsEnabled = body.mobileAdsEnabled;
    if (typeof body.desktopAdsEnabled === 'boolean') next.desktopAdsEnabled = body.desktopAdsEnabled;

    if (body.mobileAdFormat === 'auto' || body.mobileAdFormat === 'fluid' || body.mobileAdFormat === 'rectangle') {
      next.mobileAdFormat = body.mobileAdFormat;
    }
    if (body.desktopAdFormat === 'auto' || body.desktopAdFormat === 'horizontal' || body.desktopAdFormat === 'rectangle') {
      next.desktopAdFormat = body.desktopAdFormat;
    }

    if (body.slots && typeof body.slots === 'object') {
      const slotKeys = [
        'headerSlotId',
        'footerSlotId',
        'homepageSlotId',
        'notesSlotId',
        'mcqSlotId',
        'quizSlotId',
        'pyqSlotId',
      ] as const;
      for (const key of slotKeys) {
        if (typeof body.slots[key] === 'string') {
          const cleanSlot = body.slots[key].trim();
          if (cleanSlot !== '' && !/^\d{8,16}$/.test(cleanSlot)) {
            res.status(400).json({
              error: `Invalid Ad Slot ID for ${key}. AdSense Slot IDs must contain 8–16 digits.`,
            });
            return;
          }
          next.slots[key] = cleanSlot;
        }
      }
    }

    if (body.placements && typeof body.placements === 'object') {
      const placementKeys = [
        'headerEnabled',
        'footerEnabled',
        'homepageEnabled',
        'notesEnabled',
        'mcqEnabled',
        'quizEnabled',
        'pyqEnabled',
      ] as const;
      for (const key of placementKeys) {
        if (typeof body.placements[key] === 'boolean') {
          next.placements[key] = body.placements[key];
        }
      }
    }

    if (Array.isArray(body.extraAdsTxtLines)) {
      next.extraAdsTxtLines = body.extraAdsTxtLines
        .map((line: unknown) => String(line || '').trim().slice(0, 220))
        .filter((line: string) => line.length > 0 && !/^google\.com\s*,\s*pub-\d{10,20}\s*,\s*DIRECT\s*,\s*f08c47fec0942fa0/i.test(line))
        .slice(0, 20);
    }

    next.updatedAt = new Date().toISOString();
    store.adsenseConfig = next;
    addAudit(
      role,
      'ADSENSE_SETTINGS_UPDATED',
      `AdSense master=${next.enabled ? 'ON' : 'OFF'}, approval=${next.approvalStatus}, pub=${next.publisherId || 'none'}`
    );
    saveStore();

    const adsTxtContent = buildAdsTxtContent(next);
    if (!IS_VERCEL) {
      try {
        const publicAdsPath = path.resolve(process.cwd(), 'public', 'ads.txt');
        fs.writeFileSync(publicAdsPath, adsTxtContent, 'utf8');
      } catch {
        // Non-fatal if public directory is read-only
      }
    }

    res.json({ adsenseConfig: store.adsenseConfig, adsTxtContent });
  });

  app.post('/api/admin/adsense-config/test', requireAdmin, (req, res) => {
    const candidate = (req.body?.adsenseConfig || store.adsenseConfig) as StoreData['adsenseConfig'];
    const pubValid = /^ca-pub-\d{10,20}$/.test((candidate.publisherId || '').trim());
    const adsTxtLine = formatGoogleAdsTxtLine(candidate.publisherId || '');
    const slotPairs: Array<[string, string, boolean]> = [
      ['Header Slot ID', candidate.slots?.headerSlotId || '', Boolean(candidate.placements?.headerEnabled)],
      ['Footer Slot ID', candidate.slots?.footerSlotId || '', Boolean(candidate.placements?.footerEnabled)],
      ['Homepage Slot ID', candidate.slots?.homepageSlotId || '', Boolean(candidate.placements?.homepageEnabled)],
      ['Notes Page Slot ID', candidate.slots?.notesSlotId || '', Boolean(candidate.placements?.notesEnabled)],
      ['MCQ Page Slot ID', candidate.slots?.mcqSlotId || '', Boolean(candidate.placements?.mcqEnabled)],
      ['Quiz Page Slot ID', candidate.slots?.quizSlotId || '', Boolean(candidate.placements?.quizEnabled)],
      ['PYQ Page Slot ID', candidate.slots?.pyqSlotId || '', Boolean(candidate.placements?.pyqEnabled)],
    ];
    const configuredSlotsCount = slotPairs.filter(([, val]) => /^\d{8,16}$/.test(val.trim())).length;
    const enabledPlacementsWithoutSlot = slotPairs
      .filter(([, val, enabled]) => enabled && !/^\d{8,16}$/.test(val.trim()))
      .map(([label]) => label);

    const checks = [
      {
        label: 'Google AdSense Publisher ID',
        ok: pubValid,
        detail: pubValid
          ? `Valid format (${candidate.publisherId})`
          : 'Missing or invalid Publisher ID (expected ca-pub-XXXXXXXXXXXXXXXX).',
      },
      {
        label: 'ads.txt Entry Generation',
        ok: Boolean(adsTxtLine),
        detail: adsTxtLine ? adsTxtLine : 'Cannot generate Google ads.txt line without a valid Publisher ID.',
      },
      {
        label: 'Master Switch & Google Approval Policy',
        ok: candidate.approvalStatus === 'ready_approved' ? candidate.enabled : true,
        detail:
          candidate.approvalStatus === 'ready_approved'
            ? candidate.enabled
              ? 'Master ON & marked Ready/Approved — genuine AdSense script & slots eligible to render.'
              : 'Approved by Google, currently paused via Master Switch OFF.'
            : `Status is "${candidate.approvalStatus}" — policy guard is active; zero ads render until Google marks the site READY.`,
      },
      {
        label: 'Manual Ad Slot IDs',
        ok: enabledPlacementsWithoutSlot.length === 0,
        detail:
          enabledPlacementsWithoutSlot.length === 0
            ? `${configuredSlotsCount}/7 slots configured; all active manual placements have valid numeric Slot IDs.`
            : `Enabled placements missing valid Slot IDs (won't render until provided): ${enabledPlacementsWithoutSlot.join(', ')}`,
      },
      {
        label: 'Device Coverage (Mobile & Desktop)',
        ok: Boolean(candidate.mobileAdsEnabled || candidate.desktopAdsEnabled),
        detail: `Mobile: ${candidate.mobileAdsEnabled ? 'ON' : 'OFF'} (${candidate.mobileAdFormat}), Desktop: ${candidate.desktopAdsEnabled ? 'ON' : 'OFF'} (${candidate.desktopAdFormat})`,
      },
    ];

    res.json({
      ok: pubValid && enabledPlacementsWithoutSlot.length === 0,
      summary:
        pubValid && enabledPlacementsWithoutSlot.length === 0
          ? 'AdSense technical configuration is valid.'
          : 'Configuration needs attention on highlighted checks.',
      checkedAt: new Date().toISOString(),
      checks,
      adsTxtContent: buildAdsTxtContent(candidate),
    });
  });

  // Update platform-wide feature controls from Admin Panel
  app.post('/api/admin/feature-controls', requireAdmin, (req, res) => {
    const body = req.body || {};
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    const validModes = ['enabled', 'pro', 'disabled'];

    if (body.reset === true) {
      store.featureControls = createDefaultFeatureControls();
      addAudit(role, 'FEATURE_CONTROLS_RESET', 'Reset all app feature controls to default enabled state.');
      saveStore();
      res.json({ featureControls: store.featureControls });
      return;
    }

    if (body.modules && typeof body.modules === 'object') {
      for (const key of Object.keys(store.featureControls.modules)) {
        const nextVal = body.modules[key];
        if (typeof nextVal === 'string' && validModes.includes(nextVal)) {
          store.featureControls.modules[key] = nextVal as 'enabled' | 'pro' | 'disabled';
        }
      }
    }

    if (body.aiControls && typeof body.aiControls === 'object') {
      if (typeof body.aiControls.allowImageUpload === 'boolean') {
        store.featureControls.aiControls.allowImageUpload = body.aiControls.allowImageUpload;
      }
      if (typeof body.aiControls.allowVoiceInput === 'boolean') {
        store.featureControls.aiControls.allowVoiceInput = body.aiControls.allowVoiceInput;
      }
      if (typeof body.aiControls.allowLongNotes === 'boolean') {
        store.featureControls.aiControls.allowLongNotes = body.aiControls.allowLongNotes;
      }
      if (typeof body.aiControls.maxMcqQuestions === 'number') {
        store.featureControls.aiControls.maxMcqQuestions = Math.min(20, Math.max(5, Math.round(body.aiControls.maxMcqQuestions)));
      }
    }

    if (body.platformControls && typeof body.platformControls === 'object') {
      if (typeof body.platformControls.maintenanceBanner === 'string') {
        store.featureControls.platformControls.maintenanceBanner = body.platformControls.maintenanceBanner.trim().slice(0, 240);
      }
      if (typeof body.platformControls.enableCoinsAndRewards === 'boolean') {
        store.featureControls.platformControls.enableCoinsAndRewards = body.platformControls.enableCoinsAndRewards;
      }
      if (typeof body.platformControls.chapterCoinReward === 'number') {
        store.featureControls.platformControls.chapterCoinReward = Math.min(500, Math.max(0, Math.round(body.platformControls.chapterCoinReward)));
      }
      if (Array.isArray(body.platformControls.allowedBoards)) {
        const cleanBoards = body.platformControls.allowedBoards
          .map((b: unknown) => String(b).trim())
          .filter(Boolean)
          .slice(0, 10);
        if (cleanBoards.length > 0) {
          store.featureControls.platformControls.allowedBoards = cleanBoards;
        }
      }
      if (typeof body.platformControls.minClass === 'number') {
        store.featureControls.platformControls.minClass = Math.min(12, Math.max(1, Math.round(body.platformControls.minClass)));
      }
      if (typeof body.platformControls.maxClass === 'number') {
        store.featureControls.platformControls.maxClass = Math.min(12, Math.max(store.featureControls.platformControls.minClass, Math.round(body.platformControls.maxClass)));
      }
      if (typeof body.platformControls.certificateMinAccuracy === 'number') {
        store.featureControls.platformControls.certificateMinAccuracy = Math.min(100, Math.max(30, Math.round(body.platformControls.certificateMinAccuracy)));
      }
      if (typeof body.platformControls.requireChapterCompleteForCert === 'boolean') {
        store.featureControls.platformControls.requireChapterCompleteForCert = body.platformControls.requireChapterCompleteForCert;
      }
      if (typeof body.platformControls.offlinePackLimit === 'number') {
        store.featureControls.platformControls.offlinePackLimit = Math.min(200, Math.max(3, Math.round(body.platformControls.offlinePackLimit)));
      }
    }

    addAudit(role, 'FEATURE_CONTROLS_UPDATED', 'Updated module access, AI limits, and platform feature controls.');
    saveStore();
    res.json({ featureControls: store.featureControls });
  });

  // Admin private support number & passcode update (write-only; never echoes number back)
  app.post('/api/admin/support-config', requireAdmin, (req, res) => {
    const { whatsappNumber, newPasscode } = req.body || {};
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    let updated = false;

    if (typeof whatsappNumber === 'string' && whatsappNumber.trim().length > 0) {
      const digits = whatsappNumber.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) {
        res.status(400).json({ error: 'Enter a valid 10–15 digit WhatsApp number.' });
        return;
      }
      store.whatsappSupportNumber = digits;
      addAudit(role, 'SUPPORT_CHANNEL_UPDATED', 'Updated hidden server-side WhatsApp support routing.');
      updated = true;
    }

    if (typeof newPasscode === 'string' && newPasscode.trim().length > 0) {
      if (newPasscode.trim().length < 6) {
        res.status(400).json({ error: 'New admin passcode must be at least 6 characters.' });
        return;
      }
      store.adminPassHash = hashPassword(newPasscode.trim());
      addAudit(role, 'ADMIN_PASSCODE_ROTATED', 'Admin passcode updated cleanly.');
      updated = true;
    }

    if (!updated) {
      res.status(400).json({ error: 'Provide a WhatsApp support number or new passcode to update.' });
      return;
    }

    saveStore();
    res.json({
      ok: true,
      whatsappConfigured: Boolean((process.env.WHATSAPP_SUPPORT_NUMBER || store.whatsappSupportNumber || '').replace(/\D/g, '').length >= 10),
    });
  });

  // Update UPI QR & ID
  app.post('/api/admin/upi', requireAdmin, (req, res) => {
    const { upiId, merchantName, qrImageDataUrl } = req.body || {};
    if (typeof upiId !== 'string' || !upiId.includes('@') || upiId.length > 80) {
      res.status(400).json({ error: 'Please provide a valid UPI ID (example: name@upi).' });
      return;
    }
    const safeQr = qrImageDataUrl === null ? null : validateImageDataUrl(qrImageDataUrl);
    if (qrImageDataUrl && !safeQr) {
      res.status(400).json({ error: 'Invalid QR image. Use PNG, JPG, or WebP under 2 MB.' });
      return;
    }
    store.upiConfig = {
      upiId: upiId.trim(),
      merchantName: typeof merchantName === 'string' && merchantName.trim() ? merchantName.trim().slice(0, 60) : 'Educations Saathi',
      qrImageDataUrl: qrImageDataUrl === undefined ? store.upiConfig.qrImageDataUrl : safeQr,
    };
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'UPI_CONFIG_UPDATED', `Updated UPI ID to ${store.upiConfig.upiId}`);
    saveStore();
    res.json({ upiConfig: store.upiConfig });
  });

  // Verify or reject UTR payment
  app.post('/api/admin/payments/:id/verify', requireAdmin, (req, res) => {
    const { status, rejectionReason } = req.body || {};
    if (status !== 'approved' && status !== 'rejected') {
      res.status(400).json({ error: 'Status must be approved or rejected.' });
      return;
    }
    const payment = store.payments.find((p) => p.id === req.params.id);
    if (!payment) {
      res.status(404).json({ error: 'Payment record not found.' });
      return;
    }
    payment.status = status;
    payment.verifiedAt = new Date().toISOString();
    if (status === 'rejected' && typeof rejectionReason === 'string') {
      payment.rejectionReason = rejectionReason.trim().slice(0, 140);
    }

    if (status === 'approved') {
      const student = store.students.find((s) => s.id === payment.studentId);
      if (payment.batchId) {
        if (student) {
          if (!Array.isArray(student.unlockedBatchIds)) student.unlockedBatchIds = [];
          if (!student.unlockedBatchIds.includes(payment.batchId)) {
            student.unlockedBatchIds.push(payment.batchId);
          }
          student.coins += 150;
        }
        store.notifications.unshift({
          id: `notif-${Date.now()}`,
          title: `Paid Batch Unlocked — ${payment.batchTitle || payment.planName}`,
          message: `Payment UTR ${payment.utr} verified for ${payment.studentName}. Open your Paid Batch Classroom now!`,
          targetClass: 'all',
          createdAt: new Date().toISOString(),
        });
      } else {
        const plan = store.plans.find((pl) => pl.id === payment.planId);
        const days = plan?.durationDays || 30;
        const expiresAt = new Date(Date.now() + days * 86400 * 1000).toISOString();
        if (student) {
          student.isPremium = true;
          student.premiumPlanName = payment.planName;
          student.premiumExpiresAt = expiresAt;
          student.coins += 100;
        }
        store.notifications.unshift({
          id: `notif-${Date.now()}`,
          title: `Premium Unlocked — ${payment.planName}`,
          message: `Payment UTR ${payment.utr} verified for ${payment.studentName}. Enjoy full access!`,
          targetClass: 'all',
          createdAt: new Date().toISOString(),
        });
      }
    } else {
      store.notifications.unshift({
        id: `notif-${Date.now()}`,
        title: `Payment Verification Update`,
        message: `UTR ${payment.utr} could not be verified${payment.rejectionReason ? `: ${payment.rejectionReason}` : '.'}`,
        targetClass: 'all',
        createdAt: new Date().toISOString(),
      });
    }

    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, status === 'approved' ? 'PAYMENT_APPROVED' : 'PAYMENT_REJECTED', `${status.toUpperCase()} UTR ${payment.utr} (${payment.studentName}, ₹${payment.amountInr})`);
    saveStore();
    res.json({ payment });
  });

  // Paid Batch Management (All Classes 1-12)
  function sanitizeBatchSafeUrl(url: unknown): string | undefined {
    if (typeof url !== 'string' || !url.trim()) return undefined;
    const trimmed = url.trim().slice(0, 500);
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return undefined;
  }

  function sanitizeTargetClasses(classes: unknown): number[] {
    if (!Array.isArray(classes) || classes.length === 0) return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const clean = Array.from(
      new Set(
        classes
          .map((c) => Math.round(Number(c)))
          .filter((c) => Number.isFinite(c) && c >= 1 && c <= 12)
      )
    ).sort((a, b) => a - b);
    return clean.length > 0 ? clean : [10];
  }

  app.post('/api/admin/batches', requireAdmin, (req, res) => {
    const body = req.body || {};
    const title = typeof body.title === 'string' ? body.title.trim().slice(0, 120) : '';
    if (!title) {
      res.status(400).json({ error: 'Batch title is required.' });
      return;
    }
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    const priceInr = Math.min(99999, Math.max(1, Math.round(Number(body.priceInr) || 299)));
    const originalPriceInr = Math.min(199999, Math.max(priceInr, Math.round(Number(body.originalPriceInr) || priceInr * 2)));
    const batch = {
      id: `batch-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      title,
      tagline: typeof body.tagline === 'string' ? body.tagline.trim().slice(0, 220) : 'Complete Live + Recorded Study Batch with Notes, DPPs, Mock Tests & PYQs',
      targetClasses: sanitizeTargetClasses(body.targetClasses),
      board: typeof body.board === 'string' && body.board.trim() ? body.board.trim().slice(0, 32) : 'All Boards',
      subjects: Array.isArray(body.subjects)
        ? body.subjects.map((s: unknown) => String(s).trim().slice(0, 40)).filter(Boolean).slice(0, 16)
        : ['Mathematics', 'Science', 'English'],
      facultyName: typeof body.facultyName === 'string' && body.facultyName.trim() ? body.facultyName.trim().slice(0, 80) : 'Team Educations Saathi',
      priceInr,
      originalPriceInr,
      validityDays: Math.min(1825, Math.max(7, Math.round(Number(body.validityDays) || 365))),
      startDate: typeof body.startDate === 'string' && body.startDate.trim() ? body.startDate.trim().slice(0, 20) : new Date().toISOString().slice(0, 10),
      endDate: typeof body.endDate === 'string' && body.endDate.trim() ? body.endDate.trim().slice(0, 20) : new Date(Date.now() + 365 * 86400 * 1000).toISOString().slice(0, 10),
      badgeText: typeof body.badgeText === 'string' && body.badgeText.trim() ? body.badgeText.trim().slice(0, 36) : 'Topper Batch',
      accentGradient: typeof body.accentGradient === 'string' && body.accentGradient.trim() ? body.accentGradient.trim().slice(0, 80) : 'from-indigo-600 via-purple-600 to-pink-600',
      active: body.active !== false,
      perks: Array.isArray(body.perks)
        ? body.perks.map((p: unknown) => String(p).trim().slice(0, 160)).filter(Boolean).slice(0, 20)
        : ['Live + Recorded Classes', 'PDF Topper Notes & DPPs', '10-Yr Solved PYQs & Doubt Support'],
      includesDoubtSupport: body.includesDoubtSupport !== false,
      includesCertificate: body.includesCertificate !== false,
      includesLiveClasses: body.includesLiveClasses !== false,
      materials: Array.isArray(body.materials) ? body.materials.slice(0, 80) : [],
      createdAt: new Date().toISOString(),
    };
    store.batches.unshift(batch);
    addAudit(role, 'PAID_BATCH_CREATED', `Created Paid Batch "${batch.title}" (₹${batch.priceInr}, Classes: ${batch.targetClasses.join(',')})`);
    saveStore();
    res.status(201).json({ batch, batches: store.batches });
  });

  app.put('/api/admin/batches/:id', requireAdmin, (req, res) => {
    const batch = store.batches.find((b) => b.id === req.params.id);
    if (!batch) {
      res.status(404).json({ error: 'Paid batch not found.' });
      return;
    }
    const body = req.body || {};
    if (typeof body.title === 'string' && body.title.trim()) batch.title = body.title.trim().slice(0, 120);
    if (typeof body.tagline === 'string') batch.tagline = body.tagline.trim().slice(0, 220);
    if (Array.isArray(body.targetClasses)) batch.targetClasses = sanitizeTargetClasses(body.targetClasses);
    if (typeof body.board === 'string' && body.board.trim()) batch.board = body.board.trim().slice(0, 32);
    if (Array.isArray(body.subjects)) {
      batch.subjects = body.subjects.map((s: unknown) => String(s).trim().slice(0, 40)).filter(Boolean).slice(0, 16);
    }
    if (typeof body.facultyName === 'string' && body.facultyName.trim()) batch.facultyName = body.facultyName.trim().slice(0, 80);
    if (typeof body.priceInr === 'number') batch.priceInr = Math.min(99999, Math.max(1, Math.round(body.priceInr)));
    if (typeof body.originalPriceInr === 'number') batch.originalPriceInr = Math.min(199999, Math.max(batch.priceInr, Math.round(body.originalPriceInr)));
    if (typeof body.validityDays === 'number') batch.validityDays = Math.min(1825, Math.max(7, Math.round(body.validityDays)));
    if (typeof body.startDate === 'string' && body.startDate.trim()) batch.startDate = body.startDate.trim().slice(0, 20);
    if (typeof body.endDate === 'string' && body.endDate.trim()) batch.endDate = body.endDate.trim().slice(0, 20);
    if (typeof body.badgeText === 'string') batch.badgeText = body.badgeText.trim().slice(0, 36);
    if (typeof body.accentGradient === 'string' && body.accentGradient.trim()) batch.accentGradient = body.accentGradient.trim().slice(0, 80);
    if (typeof body.active === 'boolean') batch.active = body.active;
    if (Array.isArray(body.perks)) {
      batch.perks = body.perks.map((p: unknown) => String(p).trim().slice(0, 160)).filter(Boolean).slice(0, 20);
    }
    if (typeof body.includesDoubtSupport === 'boolean') batch.includesDoubtSupport = body.includesDoubtSupport;
    if (typeof body.includesCertificate === 'boolean') batch.includesCertificate = body.includesCertificate;
    if (typeof body.includesLiveClasses === 'boolean') batch.includesLiveClasses = body.includesLiveClasses;

    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'PAID_BATCH_UPDATED', `Updated Paid Batch "${batch.title}"`);
    saveStore();
    res.json({ batch, batches: store.batches });
  });

  app.post('/api/admin/batches/:id/toggle', requireAdmin, (req, res) => {
    const batch = store.batches.find((b) => b.id === req.params.id);
    if (!batch) {
      res.status(404).json({ error: 'Paid batch not found.' });
      return;
    }
    batch.active = !batch.active;
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'PAID_BATCH_TOGGLED', `${batch.active ? 'Activated' : 'Paused'} Paid Batch "${batch.title}"`);
    saveStore();
    res.json({ batch, batches: store.batches });
  });

  app.delete('/api/admin/batches/:id', requireAdmin, (req, res) => {
    const idx = store.batches.findIndex((b) => b.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Paid batch not found.' });
      return;
    }
    const [removed] = store.batches.splice(idx, 1);
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'PAID_BATCH_DELETED', `Deleted Paid Batch "${removed.title}"`);
    saveStore();
    res.json({ batches: store.batches });
  });

  app.post('/api/admin/batches/:id/materials', requireAdmin, (req, res) => {
    const batch = store.batches.find((b) => b.id === req.params.id);
    if (!batch) {
      res.status(404).json({ error: 'Paid batch not found.' });
      return;
    }
    const body = req.body || {};
    const validKinds = ['live_class', 'notes_pdf', 'dpp', 'mock_test', 'pyq', 'mentor_perk'];
    const kind = validKinds.includes(body.kind) ? body.kind : 'notes_pdf';
    const title = typeof body.title === 'string' ? body.title.trim().slice(0, 140) : '';
    const content = typeof body.content === 'string' ? body.content.trim().slice(0, 60000) : '';
    if (!title || !content) {
      res.status(400).json({ error: 'Material title and content are required.' });
      return;
    }
    const item = {
      id: `bmat-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      kind: kind as 'live_class' | 'notes_pdf' | 'dpp' | 'mock_test' | 'pyq' | 'mentor_perk',
      title,
      subject: typeof body.subject === 'string' && body.subject.trim() ? body.subject.trim().slice(0, 48) : 'All Subjects',
      scheduleOrMeta: typeof body.scheduleOrMeta === 'string' && body.scheduleOrMeta.trim() ? body.scheduleOrMeta.trim().slice(0, 80) : 'Included Module',
      content,
      resourceUrl: sanitizeBatchSafeUrl(body.resourceUrl),
      isFreeDemo: Boolean(body.isFreeDemo),
      createdAt: new Date().toISOString(),
    };
    batch.materials.unshift(item);
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'BATCH_MATERIAL_ADDED', `Added ${item.kind} "${item.title}" to batch "${batch.title}"`);
    saveStore();
    res.status(201).json({ batch, batches: store.batches });
  });

  app.delete('/api/admin/batches/:id/materials/:matId', requireAdmin, (req, res) => {
    const batch = store.batches.find((b) => b.id === req.params.id);
    if (!batch) {
      res.status(404).json({ error: 'Paid batch not found.' });
      return;
    }
    batch.materials = batch.materials.filter((m) => m.id !== req.params.matId);
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'BATCH_MATERIAL_REMOVED', `Removed material ${req.params.matId} from "${batch.title}"`);
    saveStore();
    res.json({ batch, batches: store.batches });
  });

  app.post('/api/admin/batches/:id/grant-student', requireAdmin, (req, res) => {
    const batch = store.batches.find((b) => b.id === req.params.id);
    const student = store.students.find((s) => s.id === req.body?.studentId);
    if (!batch || !student) {
      res.status(404).json({ error: 'Batch or student not found.' });
      return;
    }
    if (!Array.isArray(student.unlockedBatchIds)) student.unlockedBatchIds = [];
    const has = student.unlockedBatchIds.includes(batch.id);
    if (has) {
      student.unlockedBatchIds = student.unlockedBatchIds.filter((id) => id !== batch.id);
    } else {
      student.unlockedBatchIds.push(batch.id);
    }
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'BATCH_ACCESS_UPDATED', `${has ? 'Revoked' : 'Granted'} "${batch.title}" for ${student.name}`);
    saveStore();
    res.json({ student, students: store.students });
  });

  // Coupon management
  app.post('/api/admin/coupons', requireAdmin, (req, res) => {
    const { code, discountPercent, maxDiscountInr, label } = req.body || {};
    if (typeof code !== 'string' || code.trim().length < 3) {
      res.status(400).json({ error: 'Coupon code must be at least 3 characters.' });
      return;
    }
    const cleanCode = code.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
    const pct = Math.min(90, Math.max(5, Number(discountPercent) || 20));
    const maxDisc = Math.min(5000, Math.max(10, Number(maxDiscountInr) || 150));
    const existing = store.coupons.find((c) => c.code === cleanCode);
    const coupon = {
      code: cleanCode,
      discountPercent: pct,
      maxDiscountInr: maxDisc,
      active: true,
      label: typeof label === 'string' && label.trim() ? label.trim().slice(0, 48) : `${pct}% Off`,
    };
    if (existing) {
      Object.assign(existing, coupon);
    } else {
      store.coupons.unshift(coupon);
    }
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'COUPON_SAVED', `Saved coupon ${cleanCode} (${pct}% off up to ₹${maxDisc})`);
    saveStore();
    res.json({ coupons: store.coupons });
  });

  app.delete('/api/admin/coupons/:code', requireAdmin, (req, res) => {
    const target = String(req.params.code || '').toUpperCase();
    store.coupons = store.coupons.filter((c) => c.code !== target);
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'COUPON_DELETED', `Removed coupon ${target}`);
    saveStore();
    res.json({ coupons: store.coupons });
  });

  // Plan pricing update
  app.post('/api/admin/plans', requireAdmin, (req, res) => {
    const { id, priceInr, originalPriceInr, name } = req.body || {};
    const plan = store.plans.find((p) => p.id === id);
    if (!plan) {
      res.status(404).json({ error: 'Plan not found.' });
      return;
    }
    if (typeof priceInr === 'number' && priceInr >= 0 && priceInr <= 50000) plan.priceInr = Math.round(priceInr);
    if (typeof originalPriceInr === 'number' && originalPriceInr >= 0 && originalPriceInr <= 50000) plan.originalPriceInr = Math.round(originalPriceInr);
    if (typeof name === 'string' && name.trim()) plan.name = name.trim().slice(0, 48);
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'PLAN_UPDATED', `Updated ${plan.name} to ₹${plan.priceInr}`);
    saveStore();
    res.json({ plans: store.plans });
  });

  // CMS Content creation (50+ Page Copy-Paste Notes, 40+ MCQs, PYQs, Question & Answer Bank)
  app.post('/api/admin/content', requireAdmin, (req, res) => {
    const { type, item, bulkMcqs } = req.body || {};
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';

    if (type === 'bulk_mcq' && Array.isArray(bulkMcqs)) {
      const added: Array<Record<string, unknown>> = [];
      for (const q of bulkMcqs.slice(0, 250)) {
        if (q && typeof q.question === 'string' && Array.isArray(q.options) && q.options.length >= 2) {
          const opts = q.options.slice(0, 4).map((o: unknown) => String(o).slice(0, 220));
          while (opts.length < 4) opts.push('None of these');
          const entry = {
            id: `mcq-cms-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
            classNum: Math.min(12, Math.max(1, Number(q.classNum) || 10)),
            subject: String(q.subject || 'Science').slice(0, 40),
            topic: String(q.topic || 'General').slice(0, 60),
            difficulty: ['Easy', 'Medium', 'Hard'].includes(q.difficulty) ? q.difficulty : 'Medium',
            question: q.question.slice(0, 500),
            options: opts,
            correctIndex: Math.min(3, Math.max(0, Number(q.correctIndex) || 0)),
            explanation: String(q.explanation || 'Verified board answer.').slice(0, 500),
          };
          store.customMcqs.unshift(entry);
          added.push(entry);
        }
      }
      addAudit(role, 'BULK_MCQ_UPLOAD', `Uploaded ${added.length} MCQs to question bank.`);
      saveStore();
      res.json({ addedCount: added.length, customMcqs: store.customMcqs });
      return;
    }

    if (type === 'paste_mcq' && item && typeof item.rawText === 'string') {
      const parsedMcqs = parsePastedMcqText(item.rawText.slice(0, 300_000), {
        classNum: Math.min(12, Math.max(1, Number(item.classNum) || 10)),
        subject: String(item.subject || 'Science').slice(0, 40),
        topic: String(item.topic || 'Uploaded Quiz').slice(0, 60),
        difficulty: ['Easy', 'Medium', 'Hard'].includes(item.difficulty) ? item.difficulty : 'Medium',
      });
      if (parsedMcqs.length === 0) {
        res.status(400).json({ error: 'Could not detect MCQs. Use numbered questions with A) B) C) D) options and Ans: A/B/C/D.' });
        return;
      }
      store.customMcqs.unshift(...parsedMcqs);
      addAudit(role, 'PASTE_MCQ_UPLOAD', `Parsed & uploaded ${parsedMcqs.length} MCQs (${item.subject || 'Science'}).`);
      saveStore();
      res.json({ addedCount: parsedMcqs.length, customMcqs: store.customMcqs });
      return;
    }

    if (type === 'paste_note' && item && typeof item.title === 'string' && typeof item.rawText === 'string') {
      const raw: string = item.rawText.replace(/\r\n/g, '\n').trim().slice(0, 600_000);
      if (raw.length < 10) {
        res.status(400).json({ error: 'Please paste text notes content to upload.' });
        return;
      }
      const lines = raw.split('\n').map((l: string) => l.trim()).filter(Boolean);
      const paragraphs = raw.split(/\n{2,}/).map((p: string) => p.trim()).filter(Boolean);
      const estimatedPages = Math.max(1, Math.ceil(raw.length / 2600));
      const wordCount = raw.split(/\s+/).filter(Boolean).length;
      const readMinutes = Math.max(5, Math.ceil(wordCount / 180));
      const keyPoints = lines
        .filter((l: string) => /^([-*•]|\d+[.)])\s+/.test(l) && l.length > 12)
        .slice(0, 15)
        .map((l: string) => l.replace(/^([-*•]|\d+[.)])\s+/, '').slice(0, 260));
      const formulas = lines
        .filter((l: string) => /[=→²³√πΔΩ]/.test(l) && l.length < 140)
        .slice(0, 12);
      const importantQuestions = lines
        .filter((l: string) => /\?$/.test(l) || /^(?:Q\d+|Question|\d+[.)])/i.test(l))
        .slice(0, 15)
        .map((l: string) => l.slice(0, 240));

      const classNum = Math.min(12, Math.max(1, Number(item.classNum) || 10));
      const entry = {
        id: `note-cms-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
        classRange: [classNum, classNum],
        subject: String(item.subject || 'Science').slice(0, 40),
        board: String(item.board || 'All Boards').slice(0, 32),
        chapterNumber: Number(item.chapterNumber) || store.customNotes.length + 1,
        title: item.title.trim().slice(0, 160),
        titleHi: String(item.titleHi || item.title).trim().slice(0, 160),
        summary: (paragraphs[0] || lines[0] || raw.slice(0, 420)).slice(0, 600),
        keyPoints: keyPoints.length > 0 ? keyPoints : lines.slice(0, 8).map((l: string) => l.slice(0, 240)),
        formulas: formulas.length > 0 ? formulas : ['See complete formula derivations inside the full-length notes below.'],
        importantQuestions: importantQuestions.length > 0 ? importantQuestions : [`Explain the core concepts covered in ${item.title.trim()}.`],
        topperTip: String(item.topperTip || `Complete ~${estimatedPages}-page board revision notes uploaded by Admin.`).slice(0, 240),
        readMinutes,
        estimatedPages,
        fullContent: raw,
        isPremium: Boolean(item.isPremium),
      };
      store.customNotes.unshift(entry);
      addAudit(role, 'LARGE_NOTE_PUBLISHED', `Uploaded ~${estimatedPages}-page notes: ${entry.title} (${wordCount} words)`);
      saveStore();
      res.json({ customNotes: store.customNotes, estimatedPages, wordCount });
      return;
    }

    if (type === 'paste_pyq' && item && typeof item.title === 'string' && typeof item.rawText === 'string') {
      const raw = item.rawText.replace(/\r\n/g, '\n').trim().slice(0, 600_000);
      if (raw.length < 10) {
        res.status(400).json({ error: 'Please paste PYQ paper text to upload.' });
        return;
      }
      const parsedQuestions = parsePastedPyqText(raw);
      const entry = {
        id: `pyq-cms-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
        year: Math.min(2030, Math.max(2005, Number(item.year) || 2025)),
        board: String(item.board || 'CBSE').slice(0, 32),
        classNum: Math.min(12, Math.max(1, Number(item.classNum) || 10)),
        subject: String(item.subject || 'Science').slice(0, 40),
        title: item.title.trim().slice(0, 160),
        marks: Math.min(200, Math.max(10, Number(item.marks) || 80)),
        durationMins: Math.min(300, Math.max(15, Number(item.durationMins) || 180)),
        questions: parsedQuestions.length > 0 ? parsedQuestions : [{ q: item.title.trim(), marks: Number(item.marks) || 80, solution: raw.slice(0, 2500) }],
        fullText: raw,
        isPremium: Boolean(item.isPremium),
      };
      store.customPyqs.unshift(entry);
      addAudit(role, 'PYQ_PUBLISHED', `Published PYQ paper: ${entry.title} (${entry.questions.length} Qs parsed)`);
      saveStore();
      res.json({ customPyqs: store.customPyqs, questionCount: entry.questions.length });
      return;
    }

    if (type === 'paste_qa' && item && typeof item.title === 'string' && typeof item.rawText === 'string') {
      const raw = item.rawText.replace(/\r\n/g, '\n').trim().slice(0, 600_000);
      if (raw.length < 10) {
        res.status(400).json({ error: 'Please paste Question & Answer text to upload.' });
        return;
      }
      const parsedQa = parsePastedQaText(raw);
      const entry = {
        id: `qa-cms-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
        classNum: Math.min(12, Math.max(1, Number(item.classNum) || 10)),
        subject: String(item.subject || 'Science').slice(0, 40),
        board: String(item.board || 'All Boards').slice(0, 32),
        topic: String(item.topic || 'Important Questions & Answers').slice(0, 80),
        title: item.title.trim().slice(0, 160),
        questions: parsedQa.length > 0 ? parsedQa : [{ question: item.title.trim(), answer: raw.slice(0, 8000) }],
        fullText: raw,
        createdAt: new Date().toISOString(),
        isPremium: Boolean(item.isPremium),
      };
      store.customQas.unshift(entry);
      addAudit(role, 'QA_BANK_PUBLISHED', `Published Q&A Bank: ${entry.title} (${entry.questions.length} Q&As)`);
      saveStore();
      res.json({ customQas: store.customQas, qaCount: entry.questions.length });
      return;
    }

    if (type === 'note' && item && typeof item.title === 'string') {
      const fullContent = typeof item.fullContent === 'string' ? item.fullContent.slice(0, 600_000) : undefined;
      const estimatedPages = fullContent ? Math.max(1, Math.ceil(fullContent.length / 2600)) : 1;
      const entry = {
        id: `note-cms-${Date.now()}`,
        classRange: [Math.min(12, Math.max(1, Number(item.classNum) || 10)), Math.min(12, Math.max(1, Number(item.classNum) || 10))],
        subject: String(item.subject || 'Science').slice(0, 40),
        board: String(item.board || 'All Boards').slice(0, 32),
        chapterNumber: Number(item.chapterNumber) || 1,
        title: item.title.trim().slice(0, 160),
        titleHi: String(item.titleHi || item.title).trim().slice(0, 160),
        summary: String(item.summary || '').trim().slice(0, 600),
        keyPoints: Array.isArray(item.keyPoints) ? item.keyPoints.map((k: unknown) => String(k).slice(0, 260)) : [],
        formulas: Array.isArray(item.formulas) ? item.formulas.map((f: unknown) => String(f).slice(0, 180)) : [],
        importantQuestions: Array.isArray(item.importantQuestions) ? item.importantQuestions.map((q: unknown) => String(q).slice(0, 240)) : [],
        topperTip: String(item.topperTip || 'Revise formulas and units carefully.').slice(0, 240),
        readMinutes: fullContent ? Math.max(8, estimatedPages * 3) : 8,
        estimatedPages,
        fullContent,
        isPremium: Boolean(item.isPremium),
      };
      store.customNotes.unshift(entry);
      addAudit(role, 'NOTE_PUBLISHED', `Published chapter note: ${entry.title}`);
      saveStore();
      res.json({ customNotes: store.customNotes });
      return;
    }

    if (type === 'mcq' && item && typeof item.question === 'string' && Array.isArray(item.options)) {
      const entry = {
        id: `mcq-cms-${Date.now()}`,
        classNum: Math.min(12, Math.max(1, Number(item.classNum) || 10)),
        subject: String(item.subject || 'Science').slice(0, 40),
        topic: String(item.topic || 'Board Practice').slice(0, 60),
        difficulty: ['Easy', 'Medium', 'Hard'].includes(item.difficulty) ? item.difficulty : 'Medium',
        question: item.question.trim().slice(0, 500),
        options: item.options.slice(0, 4).map((o: unknown) => String(o).slice(0, 220)),
        correctIndex: Math.min(3, Math.max(0, Number(item.correctIndex) || 0)),
        explanation: String(item.explanation || '').slice(0, 500),
      };
      store.customMcqs.unshift(entry);
      addAudit(role, 'MCQ_PUBLISHED', `Added MCQ in ${entry.subject} (Class ${entry.classNum})`);
      saveStore();
      res.json({ customMcqs: store.customMcqs });
      return;
    }

    res.status(400).json({ error: 'Unsupported content type or missing fields.' });
  });

  app.delete('/api/admin/content/:type/:id', requireAdmin, (req, res) => {
    const { type, id } = req.params;
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    if (type === 'note') {
      store.customNotes = store.customNotes.filter((n) => n.id !== id);
    } else if (type === 'mcq') {
      store.customMcqs = store.customMcqs.filter((m) => m.id !== id);
    } else if (type === 'pyq') {
      store.customPyqs = store.customPyqs.filter((p) => p.id !== id);
    } else if (type === 'qa') {
      store.customQas = store.customQas.filter((q) => q.id !== id);
    }
    addAudit(role, 'CONTENT_DELETED', `Deleted ${type} ${id}`);
    saveStore();
    res.json({ ok: true });
  });

  // Banners & Notifications
  app.post('/api/admin/banners', requireAdmin, (req, res) => {
    const { title, subtitle, ctaLabel, targetTab } = req.body || {};
    if (typeof title !== 'string' || !title.trim()) {
      res.status(400).json({ error: 'Banner title is required.' });
      return;
    }
    const banner = {
      id: `ban-${Date.now()}`,
      title: title.trim().slice(0, 100),
      subtitle: typeof subtitle === 'string' ? subtitle.trim().slice(0, 160) : '',
      ctaLabel: typeof ctaLabel === 'string' && ctaLabel.trim() ? ctaLabel.trim().slice(0, 24) : 'Explore',
      targetTab: ['home', 'ai', 'library', 'practice', 'premium'].includes(targetTab) ? targetTab : 'premium',
      active: true,
    };
    store.banners.unshift(banner);
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'BANNER_CREATED', `Created banner: ${banner.title}`);
    saveStore();
    res.json({ banners: store.banners });
  });

  app.delete('/api/admin/banners/:id', requireAdmin, (req, res) => {
    store.banners = store.banners.filter((b) => b.id !== req.params.id);
    saveStore();
    res.json({ banners: store.banners });
  });

  app.post('/api/admin/notifications', requireAdmin, (req, res) => {
    const { title, message, targetClass = 'all' } = req.body || {};
    if (typeof title !== 'string' || !title.trim() || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Notification title and message are required.' });
      return;
    }
    const notif = {
      id: `notif-${Date.now()}`,
      title: title.trim().slice(0, 90),
      message: message.trim().slice(0, 240),
      targetClass: targetClass === 'all' ? 'all' as const : Math.min(12, Math.max(1, Number(targetClass) || 10)),
      createdAt: new Date().toISOString(),
    };
    store.notifications.unshift(notif);
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'NOTIFICATION_SENT', `Sent push alert "${notif.title}" to Class ${notif.targetClass}`);
    saveStore();
    res.json({ notifications: store.notifications });
  });

  // User toggle (Premium / Block)
  app.post('/api/admin/users/:id/toggle', requireAdmin, (req, res) => {
    const { field } = req.body || {};
    const student = store.students.find((s) => s.id === req.params.id);
    if (!student) {
      res.status(404).json({ error: 'Student not found.' });
      return;
    }
    if (field === 'isPremium') {
      student.isPremium = !student.isPremium;
      student.premiumPlanName = student.isPremium ? 'Admin Granted Pro' : null;
      student.premiumExpiresAt = student.isPremium ? new Date(Date.now() + 90 * 86400 * 1000).toISOString() : null;
    } else if (field === 'blocked') {
      student.blocked = !student.blocked;
    }
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'USER_UPDATED', `Toggled ${field} for ${student.name}`);
    saveStore();
    res.json({ student });
  });

  // =========================================================================
  // 30 ADVANCED EDUCATION FEATURES: AI STRUCTURED, TELEMETRY, CERTIFICATES,
  // PERSISTENT COMMUNITY & ADMIN MODERATION
  // =========================================================================

  function containsUnsafePii(text: string): string | null {
    const clean = text.trim();
    if (/(\+91[\-\s]?)?[6-9]\d{9}\b/.test(clean)) {
      return 'Phone numbers are blocked in student public threads for your privacy.';
    }
    if (/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(clean)) {
      return 'Personal email addresses cannot be posted in public student threads.';
    }
    if (/(wa\.me\/|chat\.whatsapp\.com|t\.me\/|telegram\.me\/)/i.test(clean)) {
      return 'External WhatsApp/Telegram invite links are not allowed for student safety.';
    }
    return null;
  }

  function computeStudentTelemetry(studentId: string) {
    const attempts = store.quizAttempts.filter((a) => a.studentId === studentId);
    const totalAttempts = attempts.length;
    const correctCount = attempts.filter((a) => a.correct).length;
    const overallAccuracy = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 0;
    const avgTimeSec = totalAttempts > 0
      ? Math.round(attempts.reduce((sum, a) => sum + (a.timeSpentSec || 25), 0) / totalAttempts)
      : 0;

    const topicBuckets = new Map<string, { subject: string; chapter: string; topic: string; total: number; correct: number; totalSec: number }>();
    for (const a of attempts) {
      const key = `${a.subject}::${a.chapter}::${a.topic}`;
      const existing = topicBuckets.get(key) || {
        subject: a.subject,
        chapter: a.chapter,
        topic: a.topic,
        total: 0,
        correct: 0,
        totalSec: 0,
      };
      existing.total += 1;
      if (a.correct) existing.correct += 1;
      existing.totalSec += a.timeSpentSec || 25;
      topicBuckets.set(key, existing);
    }

    const topicStats = Array.from(topicBuckets.values()).map((b) => {
      const accuracy = Math.round((b.correct / b.total) * 100);
      return {
        ...b,
        accuracy,
        avgSec: Math.round(b.totalSec / b.total),
      };
    });

    const weakTopics = topicStats
      .filter((t) => t.accuracy < 65)
      .sort((a, b) => a.accuracy - b.accuracy);
    const strongTopics = topicStats
      .filter((t) => t.accuracy >= 75)
      .sort((a, b) => b.accuracy - a.accuracy);

    const revisions = store.revisionPlans.filter((r) => r.studentId === studentId);
    const completedRevisions = revisions.filter((r) => r.status === 'completed' || r.completedCount > 0).length;
    const certificates = store.issuedCertificates.filter((c) => c.studentId === studentId && c.status === 'valid');
    const badges = store.studentBadges[studentId] || [];

    // Estimate exam readiness score deterministically from observed telemetry
    const accuracyComponent = overallAccuracy * 0.55;
    const consistencyComponent = Math.min(25, totalAttempts * 2.2);
    const revisionComponent = Math.min(20, completedRevisions * 4);
    const readinessScore = totalAttempts === 0
      ? 0
      : Math.min(98, Math.round(accuracyComponent + consistencyComponent + revisionComponent));

    return {
      totalAttempts,
      correctCount,
      overallAccuracy,
      avgTimeSec,
      topicStats,
      weakTopics,
      strongTopics,
      revisions,
      certificates,
      badges,
      readinessScore,
      readinessDisclaimer:
        'Exam Readiness Score is a learning estimate based on your practice accuracy, revision frequency, and test speed. It is NOT a guaranteed board exam mark.',
    };
  }

  // Student telemetry & progress (protected: requires matching authenticated student UID or Admin token)
  app.get('/api/student/:id/telemetry', (req, res) => {
    const id = String(req.params.id || '').slice(0, 64);
    if (!hasStudentOrAdminAccess(req, id)) {
      res.status(401).json({ error: 'Student or Admin authentication required.' });
      return;
    }
    res.json(computeStudentTelemetry(id));
  });

  app.post('/api/student/:id/quiz-attempt', (req, res) => {
    const studentId = String(req.params.id || '').trim().slice(0, 64);
    if (!studentId) {
      res.status(400).json({ error: 'studentId is required.' });
      return;
    }
    const rawAttempts = Array.isArray(req.body?.attempts) ? req.body.attempts : [req.body];
    const nowIso = new Date().toISOString();
    const added: StoreData['quizAttempts'] = [];

    for (const item of rawAttempts.slice(0, 40)) {
      if (!item || typeof item !== 'object') continue;
      const subject = String(item.subject || 'Science').slice(0, 48);
      const chapter = String(item.chapter || item.topic || 'General Chapter').slice(0, 80);
      const topic = String(item.topic || chapter).slice(0, 80);
      const difficulty = ['Easy', 'Medium', 'Hard'].includes(item.difficulty) ? item.difficulty : 'Medium';
      const correct = Boolean(item.correct);
      const timeSpentSec = Math.min(600, Math.max(1, Math.round(Number(item.timeSpentSec) || 20)));

      const entry = {
        id: `qa-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
        studentId,
        subject,
        chapter,
        topic,
        difficulty: difficulty as 'Easy' | 'Medium' | 'Hard',
        correct,
        timeSpentSec,
        createdAt: nowIso,
      };
      store.quizAttempts.unshift(entry);
      added.push(entry);

      // Update or create Spaced Repetition Revision Plan for this chapter
      const existingRev = store.revisionPlans.find(
        (r) => r.studentId === studentId && r.subject === subject && r.chapter === chapter
      );
      const nextDays = correct ? 4 : 1;
      const dueIso = new Date(Date.now() + nextDays * 86400 * 1000).toISOString().slice(0, 10);
      if (existingRev) {
        if (!correct) {
          existingRev.intervalDays = 1;
          existingRev.nextDueDate = new Date().toISOString().slice(0, 10);
          existingRev.status = 'due';
        }
      } else {
        store.revisionPlans.unshift({
          id: `rev-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
          studentId,
          subject,
          chapter,
          nextDueDate: correct ? dueIso : new Date().toISOString().slice(0, 10),
          intervalDays: nextDays,
          completedCount: 0,
          status: correct ? 'upcoming' : 'due',
        });
      }
    }

    if (store.quizAttempts.length > 5000) {
      store.quizAttempts = store.quizAttempts.slice(0, 5000);
    }

    // Unlock milestone badges deterministically
    const stuAttempts = store.quizAttempts.filter((a) => a.studentId === studentId);
    const currentBadges = new Set(store.studentBadges[studentId] || []);
    if (stuAttempts.length >= 1) currentBadges.add('FIRST_STEP');
    if (stuAttempts.length >= 10) currentBadges.add('PRACTICE_10');
    if (stuAttempts.filter((a) => a.correct).length >= 10) currentBadges.add('ACCURACY_STAR');
    if (stuAttempts.some((a) => a.correct && a.timeSpentSec <= 15)) currentBadges.add('SPEED_SOLVER');
    store.studentBadges[studentId] = Array.from(currentBadges);

    saveStore();
    res.json({ addedCount: added.length, telemetry: computeStudentTelemetry(studentId) });
  });

  app.post('/api/student/:id/revision', (req, res) => {
    const studentId = String(req.params.id || '').trim().slice(0, 64);
    const { action = 'complete', revisionId, subject = 'Mathematics', chapter = 'Revision Chapter' } = req.body || {};
    const today = new Date().toISOString().slice(0, 10);

    if (action === 'add') {
      const cleanSub = String(subject).trim().slice(0, 48);
      const cleanChap = String(chapter).trim().slice(0, 80);
      const existing = store.revisionPlans.find(
        (r) => r.studentId === studentId && r.subject === cleanSub && r.chapter === cleanChap
      );
      if (!existing) {
        store.revisionPlans.unshift({
          id: `rev-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
          studentId,
          subject: cleanSub,
          chapter: cleanChap,
          nextDueDate: today,
          intervalDays: 1,
          completedCount: 0,
          status: 'due',
        });
      }
    } else if (action === 'complete' && typeof revisionId === 'string') {
      const target = store.revisionPlans.find((r) => r.id === revisionId && r.studentId === studentId);
      if (target) {
        target.completedCount += 1;
        const schedule = [1, 3, 7, 14, 30];
        const nextInterval = schedule[Math.min(schedule.length - 1, target.completedCount)];
        target.intervalDays = nextInterval;
        target.lastReviewedAt = new Date().toISOString();
        target.nextDueDate = new Date(Date.now() + nextInterval * 86400 * 1000).toISOString().slice(0, 10);
        target.status = target.completedCount >= 3 ? 'completed' : 'upcoming';
        const badges = new Set(store.studentBadges[studentId] || []);
        badges.add('SPACED_REVISER');
        store.studentBadges[studentId] = Array.from(badges);
      }
    }

    saveStore();
    res.json({ telemetry: computeStudentTelemetry(studentId) });
  });

  // Chapter Completion Certificate (strict eligibility check + unique ID)
  app.post('/api/student/:id/certificate', (req, res) => {
    if (store.featureControls.modules.certificates === 'disabled') {
      res.status(403).json({ error: 'Certificates module is currently paused by Admin.' });
      return;
    }
    const studentId = String(req.params.id || '').trim().slice(0, 64);
    const {
      studentName = 'Student',
      classNum = 10,
      board = 'CBSE',
      subject = 'Science',
      chapterOrCourse = '',
      accuracyPercent = 0,
      chapterCompleted = false,
    } = req.body || {};

    const cleanChapter = String(chapterOrCourse).trim().slice(0, 120);
    if (!cleanChapter) {
      res.status(400).json({ error: 'Chapter or course name is required to issue a certificate.' });
      return;
    }

    const minAcc = store.featureControls.platformControls.certificateMinAccuracy || 60;
    const requireChapter = store.featureControls.platformControls.requireChapterCompleteForCert !== false;
    const acc = Math.min(100, Math.max(0, Math.round(Number(accuracyPercent) || 0)));

    if (requireChapter && !chapterCompleted) {
      res.status(400).json({
        error: `Please complete reading and mark "${cleanChapter}" as completed before claiming your certificate.`,
      });
      return;
    }
    if (acc < minAcc) {
      res.status(400).json({
        error: `Minimum ${minAcc}% quiz/practice accuracy required to earn this certificate (your score: ${acc}%).`,
      });
      return;
    }

    const existing = store.issuedCertificates.find(
      (c) => c.studentId === studentId && c.chapterOrCourse === cleanChapter && c.status === 'valid'
    );
    if (existing) {
      res.json({ certificate: existing, alreadyIssued: true });
      return;
    }

    const certCode = `ES-CERT-2026-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const record = {
      id: `cert-${Date.now()}`,
      certificateId: certCode,
      studentId,
      studentName: String(studentName).trim().slice(0, 80) || 'Student',
      classNum: Math.min(12, Math.max(1, Number(classNum) || 10)),
      board: String(board).trim().slice(0, 32) || 'CBSE',
      subject: String(subject).trim().slice(0, 48) || 'Science',
      chapterOrCourse: cleanChapter,
      accuracyPercent: acc,
      issuedAt: new Date().toISOString(),
      status: 'valid' as const,
    };
    store.issuedCertificates.unshift(record);
    const badges = new Set(store.studentBadges[studentId] || []);
    badges.add('CERTIFIED_SCHOLAR');
    store.studentBadges[studentId] = Array.from(badges);
    addAudit('System', 'CERTIFICATE_ISSUED', `Issued ${certCode} to ${record.studentName} for ${record.chapterOrCourse} (${acc}%)`);
    saveStore();
    res.status(201).json({ certificate: record });
  });

  app.get('/api/certificates/verify/:certId', (req, res) => {
    const code = String(req.params.certId || '').trim().toUpperCase();
    const cert = store.issuedCertificates.find((c) => c.certificateId.toUpperCase() === code);
    if (!cert) {
      res.status(404).json({ valid: false, error: 'Certificate ID not found.' });
      return;
    }
    res.json({ valid: cert.status === 'valid', certificate: cert });
  });

  // Persistent Student Doubt Discussion Forum (#27)
  app.get('/api/forum', (req, res) => {
    if (store.featureControls.modules.forumAndGroups === 'disabled') {
      res.status(403).json({ error: 'Student Forum & Study Groups are paused by Admin.' });
      return;
    }
    const includeHidden = req.query.includeHidden === '1';
    const posts = includeHidden
      ? store.forumPosts
      : store.forumPosts.filter((p) => !p.hiddenByAdmin);
    res.json({ posts: posts.slice(0, 100) });
  });

  app.post('/api/forum', (req, res) => {
    if (store.featureControls.modules.forumAndGroups === 'disabled') {
      res.status(403).json({ error: 'Student Forum is paused by Admin.' });
      return;
    }
    const {
      authorId = 'guest',
      authorName = 'Student',
      classNum = 10,
      board = 'CBSE',
      subject = 'Science',
      chapter = 'General Doubt',
      question = '',
      imageDataUrl = null,
    } = req.body || {};

    const cleanQ = typeof question === 'string' ? question.trim().slice(0, 1200) : '';
    if (cleanQ.length < 6) {
      res.status(400).json({ error: 'Please write at least 6 characters describing your academic doubt.' });
      return;
    }
    const piiError = containsUnsafePii(cleanQ);
    if (piiError) {
      res.status(400).json({ error: piiError });
      return;
    }

    const safeImg = validateImageDataUrl(imageDataUrl);
    const post = {
      id: `fp-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      authorId: String(authorId).slice(0, 64),
      authorName: String(authorName).trim().slice(0, 60) || 'Student',
      classNum: Math.min(12, Math.max(1, Number(classNum) || 10)),
      board: String(board).trim().slice(0, 32) || 'CBSE',
      subject: String(subject).trim().slice(0, 48) || 'Science',
      chapter: String(chapter).trim().slice(0, 80) || 'General Doubt',
      question: cleanQ,
      imageDataUrl: safeImg,
      replies: [
        {
          id: `rep-${Date.now()}`,
          authorId: 'saathi-mentor',
          authorName: 'Doubt Saathi AI Mentor',
          authorRole: 'ai_mentor' as const,
          text: `Your Class ${Math.min(12, Math.max(1, Number(classNum) || 10))} (${subject}) doubt is live! Peers and teachers can reply below, or click "Ask AI Mentor" for an instant step-by-step walkthrough.`,
          helpfulCount: 0,
          createdAt: new Date().toISOString(),
        },
      ],
      helpfulVotes: 0,
      reportedCount: 0,
      hiddenByAdmin: false,
      createdAt: new Date().toISOString(),
    };
    store.forumPosts.unshift(post);
    if (store.forumPosts.length > 300) store.forumPosts = store.forumPosts.slice(0, 300);
    saveStore();
    res.status(201).json({ post });
  });

  app.post('/api/forum/:id/reply', (req, res) => {
    const post = store.forumPosts.find((p) => p.id === req.params.id && !p.hiddenByAdmin);
    if (!post) {
      res.status(404).json({ error: 'Forum thread not found.' });
      return;
    }
    const { authorId = 'guest', authorName = 'Student', authorRole = 'student', text = '' } = req.body || {};
    const cleanText = typeof text === 'string' ? text.trim().slice(0, 1200) : '';
    if (cleanText.length < 3) {
      res.status(400).json({ error: 'Reply cannot be empty.' });
      return;
    }
    const piiError = containsUnsafePii(cleanText);
    if (piiError) {
      res.status(400).json({ error: piiError });
      return;
    }
    const allowedRoles = ['student', 'teacher', 'ai_mentor', 'admin'];
    const reply = {
      id: `rep-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      authorId: String(authorId).slice(0, 64),
      authorName: String(authorName).trim().slice(0, 60) || 'Student',
      authorRole: (allowedRoles.includes(authorRole) ? authorRole : 'student') as 'student' | 'teacher' | 'ai_mentor' | 'admin',
      text: cleanText,
      helpfulCount: 0,
      createdAt: new Date().toISOString(),
    };
    post.replies.push(reply);
    saveStore();
    res.status(201).json({ post });
  });

  app.post('/api/forum/:id/helpful', (req, res) => {
    const post = store.forumPosts.find((p) => p.id === req.params.id);
    if (!post) {
      res.status(404).json({ error: 'Thread not found.' });
      return;
    }
    post.helpfulVotes += 1;
    saveStore();
    res.json({ post });
  });

  app.post('/api/forum/:id/report', (req, res) => {
    const post = store.forumPosts.find((p) => p.id === req.params.id);
    if (!post) {
      res.status(404).json({ error: 'Thread not found.' });
      return;
    }
    post.reportedCount += 1;
    addAudit('Student', 'FORUM_REPORTED', `Forum post ${post.id} reported (${post.reportedCount} reports)`);
    saveStore();
    res.json({ ok: true, reportedCount: post.reportedCount });
  });

  // Persistent Study Groups (#26)
  app.get('/api/study-groups', (_req, res) => {
    if (store.featureControls.modules.forumAndGroups === 'disabled') {
      res.status(403).json({ error: 'Study Groups are paused by Admin.' });
      return;
    }
    res.json({ groups: store.studyGroups.filter((g) => !g.hiddenByAdmin) });
  });

  app.post('/api/study-groups', (req, res) => {
    if (store.featureControls.modules.forumAndGroups === 'disabled') {
      res.status(403).json({ error: 'Study Groups are paused by Admin.' });
      return;
    }
    const { name = '', subject = 'Science', chapter = 'Board Revision', classNum = 10, board = 'CBSE', goal = '', creatorId = 'stu' } = req.body || {};
    const cleanName = String(name).trim().slice(0, 80);
    const cleanGoal = String(goal).trim().slice(0, 160);
    if (cleanName.length < 3) {
      res.status(400).json({ error: 'Study group name must be at least 3 characters.' });
      return;
    }
    const pii = containsUnsafePii(`${cleanName} ${cleanGoal}`);
    if (pii) {
      res.status(400).json({ error: pii });
      return;
    }
    const group = {
      id: `sg-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      name: cleanName,
      subject: String(subject).trim().slice(0, 48),
      chapter: String(chapter).trim().slice(0, 80),
      classNum: Math.min(12, Math.max(1, Number(classNum) || 10)),
      board: String(board).trim().slice(0, 32),
      goal: cleanGoal || 'Daily chapter target & peer revision',
      memberIds: [String(creatorId).slice(0, 64)],
      posts: [],
      hiddenByAdmin: false,
      createdAt: new Date().toISOString(),
    };
    store.studyGroups.unshift(group);
    saveStore();
    res.status(201).json({ group });
  });

  app.post('/api/study-groups/:id/join', (req, res) => {
    const group = store.studyGroups.find((g) => g.id === req.params.id && !g.hiddenByAdmin);
    if (!group) {
      res.status(404).json({ error: 'Study group not found.' });
      return;
    }
    const studentId = String(req.body?.studentId || '').trim().slice(0, 64);
    if (studentId && !group.memberIds.includes(studentId)) {
      group.memberIds.push(studentId);
      saveStore();
    }
    res.json({ group });
  });

  app.post('/api/study-groups/:id/post', (req, res) => {
    const group = store.studyGroups.find((g) => g.id === req.params.id && !g.hiddenByAdmin);
    if (!group) {
      res.status(404).json({ error: 'Study group not found.' });
      return;
    }
    const { authorId = 'guest', authorName = 'Student', text = '', resourceTitle = '' } = req.body || {};
    const cleanText = String(text).trim().slice(0, 600);
    if (cleanText.length < 2) {
      res.status(400).json({ error: 'Message cannot be empty.' });
      return;
    }
    const pii = containsUnsafePii(cleanText);
    if (pii) {
      res.status(400).json({ error: pii });
      return;
    }
    group.posts.push({
      id: `sgp-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      authorId: String(authorId).slice(0, 64),
      authorName: String(authorName).trim().slice(0, 60) || 'Student',
      text: cleanText,
      resourceTitle: typeof resourceTitle === 'string' && resourceTitle.trim() ? resourceTitle.trim().slice(0, 80) : undefined,
      createdAt: new Date().toISOString(),
    });
    if (group.posts.length > 100) group.posts = group.posts.slice(-100);
    saveStore();
    res.status(201).json({ group });
  });

  // Admin Moderation & Governance Endpoints
  app.post('/api/admin/forum/:id/moderate', requireAdmin, (req, res) => {
    const { action = 'hide' } = req.body || {};
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    if (action === 'delete') {
      store.forumPosts = store.forumPosts.filter((p) => p.id !== req.params.id);
    } else {
      const post = store.forumPosts.find((p) => p.id === req.params.id);
      if (!post) {
        res.status(404).json({ error: 'Forum thread not found.' });
        return;
      }
      post.hiddenByAdmin = action === 'hide';
    }
    addAudit(role, 'FORUM_MODERATED', `${action.toUpperCase()} forum thread ${req.params.id}`);
    saveStore();
    res.json({ forumPosts: store.forumPosts });
  });

  app.post('/api/admin/study-groups/:id/moderate', requireAdmin, (req, res) => {
    const { action = 'hide' } = req.body || {};
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    if (action === 'delete') {
      store.studyGroups = store.studyGroups.filter((g) => g.id !== req.params.id);
    } else {
      const group = store.studyGroups.find((g) => g.id === req.params.id);
      if (!group) {
        res.status(404).json({ error: 'Study group not found.' });
        return;
      }
      group.hiddenByAdmin = action === 'hide';
    }
    addAudit(role, 'STUDY_GROUP_MODERATED', `${action.toUpperCase()} study group ${req.params.id}`);
    saveStore();
    res.json({ studyGroups: store.studyGroups });
  });

  app.post('/api/admin/certificates/:certId/status', requireAdmin, (req, res) => {
    const { status } = req.body || {};
    if (status !== 'valid' && status !== 'revoked') {
      res.status(400).json({ error: 'Status must be valid or revoked.' });
      return;
    }
    const cert = store.issuedCertificates.find((c) => c.certificateId === req.params.certId || c.id === req.params.certId);
    if (!cert) {
      res.status(404).json({ error: 'Certificate not found.' });
      return;
    }
    cert.status = status;
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'CERTIFICATE_STATUS_CHANGED', `Marked certificate ${cert.certificateId} as ${status}`);
    saveStore();
    res.json({ certificate: cert });
  });

  app.post('/api/admin/ai-reviews/:id/status', requireAdmin, (req, res) => {
    const { status } = req.body || {};
    if (!['approved', 'pending', 'flagged'].includes(status)) {
      res.status(400).json({ error: 'Invalid review status.' });
      return;
    }
    const item = store.aiContentReviews.find((r) => r.id === req.params.id);
    if (!item) {
      res.status(404).json({ error: 'Review log not found.' });
      return;
    }
    item.status = status as 'approved' | 'pending' | 'flagged';
    const role = (req as Request & { adminRole?: string }).adminRole || 'Admin';
    addAudit(role, 'AI_REVIEW_UPDATED', `Marked AI output ${item.id} (${item.featureType}) as ${status}`);
    saveStore();
    res.json({ review: item });
  });

  // Structured AI Education Endpoint (Question Paper, Flashcards, Chapter Summary,
  // Concept Simplifier, Diagram Explainer, Answer Evaluation, Vocab Builder, Examples Lab, Voice Tutor)
  app.post('/api/ai/structured', async (req, res) => {
    if (store.featureControls.modules.advancedAiSuite === 'disabled' || store.featureControls.modules.doubtAi === 'disabled') {
      res.status(403).json({ error: 'Advanced AI Learning features are currently paused by Admin.' });
      return;
    }

    const {
      featureType = 'chapter_summary',
      studentId = 'guest',
      studentName = 'Student',
      classNum = 10,
      board = 'CBSE',
      subject = 'Science',
      chapter = 'Light - Reflection and Refraction',
      language = 'en',
      difficulty = 'Medium',
      totalMarks = 40,
      durationMins = 60,
      questionType = 'Mixed (MCQ + Short + Long)',
      studentAnswer = '',
      questionText = '',
      word = 'Resilience',
      sourceText = '',
    } = req.body || {};

    const safeClass = Math.min(12, Math.max(1, Number(classNum) || 10));
    const safeBoard = String(board || 'CBSE').slice(0, 32);
    const safeSubject = String(subject || 'Science').slice(0, 48);
    const safeChapter = String(chapter || 'Core Chapter').slice(0, 120);
    const safeLang = ['en', 'hi', 'hinglish'].includes(language) ? language : 'en';
    const safeDiff = ['Easy', 'Medium', 'Hard'].includes(difficulty) ? difficulty : 'Medium';
    const langInstruction =
      safeLang === 'hi'
        ? 'Respond in clear, simple Hindi (Devanagari script) suitable for school students.'
        : safeLang === 'hinglish'
        ? 'Respond in simple Hinglish (easy Hindi + English academic terms).'
        : 'Respond in clear, simple English suitable for school students.';

    const { geminiKey, openRouterKey } = getServerAiSecrets();

    let payload: Record<string, unknown> | null = null;
    let provider = 'Educations Saathi Curriculum Engine';
    let prompt = '';
    if (featureType === 'question_paper') {
      prompt = `${langInstruction}
Generate a structured ${safeBoard} Class ${safeClass} ${safeSubject} Question Paper for Chapter "${safeChapter}".
Total Marks: ${totalMarks}, Duration: ${durationMins} mins, Question Type: ${questionType}, Difficulty: ${safeDiff}.
Return JSON strictly with keys: title, instructions (string[]), sections (array of { name, questionType, marksPerQuestion, questions: [{ qNumber, question, marks, options (optional string[]), answerKey, explanation }] }).`;
    } else if (featureType === 'flashcards') {
      prompt = `${langInstruction}
Create 6 high-yield flashcards for ${safeBoard} Class ${safeClass} ${safeSubject}, Chapter "${safeChapter}"${sourceText ? ` using notes: ${String(sourceText).slice(0, 1200)}` : ''}.
Return JSON strictly with keys: cards (array of { id, cardType ('Q&A'|'Definition'|'Formula'|'Fact'), front, back, memoryTip }).`;
    } else if (featureType === 'chapter_summary') {
      prompt = `${langInstruction}
Create complete revision notes for ${safeBoard} Class ${safeClass} ${safeSubject}, Chapter "${safeChapter}".
Return JSON strictly with keys: shortSummary (string), detailedSummary (string), definitions (array of { term, meaning }), keyPoints (string[]), importantFormulas (string[]), quickRevisionChecklist (string[]).`;
    } else if (featureType === 'concept_simplifier') {
      prompt = `${langInstruction}
Explain "${safeChapter}" for a Class ${safeClass} (${safeBoard} ${safeSubject}) student in ultra-simple language.
Return JSON strictly with keys: simpleSummary (string), everydayComparison (string), stepByStep (string[]), checkQuestion (string), checkAnswer (string).`;
    } else if (featureType === 'diagram_explainer') {
      prompt = `${langInstruction}
Explain the educational diagram for "${safeChapter}" (${safeBoard} Class ${safeClass} ${safeSubject}).
Return JSON strictly with keys: diagramTitle (string), parts (array of { label, role }), stepByStepProcess (string[]), relatedConcepts (string[]), examTip (string).`;
    } else if (featureType === 'answer_evaluation') {
      prompt = `${langInstruction}
Evaluate a Class ${safeClass} ${safeBoard} ${safeSubject} student answer honestly and constructively.
Question: ${String(questionText || safeChapter).slice(0, 600)}
Student Answer: ${String(studentAnswer).slice(0, 2000)}
Return JSON strictly with keys: estimatedScoreOutOf10 (number), relevanceFeedback (string), keyPointsCovered (string[]), missingPoints (string[]), structureAndGrammarFeedback (string), modelAnswer (string), disclaimer (string stating AI evaluation is a learning aid and important answers should be verified with a teacher).`;
    } else if (featureType === 'vocab_builder') {
      prompt = `${langInstruction}
Teach vocabulary word "${String(word).slice(0, 60)}" for Class ${safeClass} students in Hindi and English.
Return JSON strictly with keys: word (string), pronunciation (string), meaningEn (string), meaningHi (string), exampleSentences (string[]), synonyms (string[]), antonyms (string[]), quizQuestion (string), quizOptions (string[]), correctIndex (number).`;
    } else if (featureType === 'examples_lab') {
      prompt = `${langInstruction}
Explain "${safeChapter}" (${safeSubject}, Class ${safeClass}) through multiple examples.
Return JSON strictly with keys: simpleExamples (array of { title, explanation }), realLifeApplications (string[]), solvedProblems (array of { problem, steps: string[], answer }), practiceQuestion (string), practiceAnswer (string), commonMistakes (string[]).`;
    } else {
      prompt = `${langInstruction}
Answer as an age-appropriate friendly AI Voice Tutor for Class ${safeClass} (${safeBoard} ${safeSubject}) about "${String(questionText || safeChapter).slice(0, 500)}".
Return JSON strictly with keys: spokenAnswer (string, natural concise sentences ready for speech synthesis), keyTakeaways (string[]), followUpQuestion (string).`;
    }

    if (geminiKey) {
      try {
        const ai = new GoogleGenAI({
          apiKey: geminiKey,
          httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
        });
        const resp = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
          },
        });
        const txt = resp.text?.trim() || '';
        if (txt) {
          payload = JSON.parse(txt) as Record<string, unknown>;
          provider = 'Gemini 3.1 Flash-Lite';
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (/400|API_KEY_INVALID/i.test(msg) && !openRouterKey) {
          res.status(502).json({ error: 'Gemini API key appears invalid. Please check GEMINI_API_KEY in Settings → Secrets.' });
          return;
        }
      }
    }

    if (!payload && openRouterKey) {
      try {
        const orRes = await callOpenRouterApi({
          openRouterKey,
          messages: [
            { role: 'system', content: 'Return strict valid JSON matching the exact schema requested by the user.' },
            { role: 'user', content: prompt },
          ],
          jsonMode: true,
          maxTokens: 2048,
          timeoutMs: 12000,
        });
        if (orRes.content) {
          const jsonMatch = orRes.content.match(/\{[\s\S]*\}/);
          payload = JSON.parse(jsonMatch ? jsonMatch[0] : orRes.content) as Record<string, unknown>;
          provider = `OpenRouter (${orRes.modelUsed || 'DeepSeek'})`;
        }
      } catch {
        // Fall through to structured local NCERT pack
      }
    }

    if (!payload) {
      // Structured NCERT/Board fallback so features remain 100% functional offline/without API key
      const hi = safeLang === 'hi';
      if (featureType === 'question_paper') {
        const qMarks = Math.max(10, Math.min(100, Number(totalMarks) || 40));
        payload = {
          title: `${safeBoard} Class ${safeClass} ${safeSubject} — ${safeChapter} (${safeDiff})`,
          instructions: [
            hi ? `कुल अंक: ${qMarks} | समय: ${durationMins} मिनट` : `Total Marks: ${qMarks} | Duration: ${durationMins} mins`,
            hi ? 'सभी प्रश्न अनिवार्य हैं। जहाँ आवश्यक हो साफ चित्र बनाएं।' : 'All questions are compulsory. Draw neat labeled diagrams where applicable.',
          ],
          sections: [
            {
              name: 'Section A — Objective & Very Short (1 Mark Each)',
              questionType: 'MCQ',
              marksPerQuestion: 1,
              questions: [
                {
                  qNumber: 1,
                  question: hi ? `${safeChapter} का मूल सिद्धांत या मुख्य सूत्र किस पर आधारित है?` : `Which fundamental law or core rule governs ${safeChapter}?`,
                  marks: 1,
                  options: ['Standard Law & Conservation Principle', 'Random Guesswork', 'Zero Condition Only', 'None of these'],
                  answerKey: 'A (Standard Law & Conservation Principle)',
                  explanation: `Every board problem in ${safeChapter} derives directly from its NCERT foundational definition and SI units.`,
                },
                {
                  qNumber: 2,
                  question: hi ? `${safeChapter} में SI इकाई और मानक चिह्न परिपाटी क्यों आवश्यक है?` : `Why are standard units and sign conventions mandatory when solving ${safeChapter} problems?`,
                  marks: 1,
                  options: ['Consistency & Accurate Calculation', 'Decoration Only', 'Optional Step', 'Not Required'],
                  answerKey: 'A (Consistency & Accurate Calculation)',
                  explanation: 'Correct SI units prevent unit-conversion errors in CBSE, Bihar Board, and Jharkhand Board exams.',
                },
              ],
            },
            {
              name: `Section B — Short & Long Board Questions (${questionType})`,
              questionType,
              marksPerQuestion: Math.max(3, Math.round((qMarks - 2) / 3)),
              questions: [
                {
                  qNumber: 3,
                  question: hi ? `${safeChapter} को एक उदाहरण और सूत्र सहित विस्तार से समझाइए।` : `Explain the key principle of ${safeChapter} with one solved numerical or real-life example.`,
                  marks: Math.max(3, Math.round((qMarks - 2) / 2)),
                  answerKey: `State definition clearly -> Write standard formula with units -> Show 3-step worked example.`,
                  explanation: 'Board marking schemes award 1 mark for definition, 1 mark for formula, and remaining marks for step-wise substitution.',
                },
              ],
            },
          ],
        };
      } else if (featureType === 'flashcards') {
        payload = {
          cards: [
            { id: 'fc-1', cardType: 'Definition', front: `Core Definition of ${safeChapter}`, back: `${safeChapter} (${safeSubject}, Class ${safeClass}) explains fundamental relationships and conservation rules tested in ${safeBoard} exams.`, memoryTip: 'Underline keywords in board answers.' },
            { id: 'fc-2', cardType: 'Formula', front: `Key Equation in ${safeChapter}`, back: 'Always verify SI units before substituting values into the chapter formula.', memoryTip: 'Write Given -> Formula -> Answer.' },
            { id: 'fc-3', cardType: 'Q&A', front: `Most Repeated 3-Mark Question (${safeChapter})`, back: 'State the principle, draw a clean labeled diagram, and mention 2 everyday applications.', memoryTip: 'Diagrams fetch full marks quickly.' },
            { id: 'fc-4', cardType: 'Fact', front: `Common Exam Trap in ${safeChapter}`, back: 'Students often forget sign conventions or unit conversions (cm to m, g to kg).', memoryTip: 'Check units twice!' },
          ],
        };
      } else if (featureType === 'chapter_summary') {
        payload = {
          shortSummary: hi
            ? `${safeChapter} (कक्षा ${safeClass} ${safeSubject}) ${safeBoard} पाठ्यक्रम का एक प्रमुख अध्याय है जो मुख्य अवधारणाओं, सूत्रों और बोर्ड प्रश्नों को जोड़ता है।`
            : `${safeChapter} (Class ${safeClass} ${safeSubject}) is a high-weightage ${safeBoard} chapter linking foundational definitions, core equations, and practical applications.`,
          detailedSummary: `${safeChapter} builds conceptual understanding step by step: first establishing core definitions and laws, then expressing relationships mathematically or structurally, and finally applying them to real-world and board-exam problems.`,
          definitions: [
            { term: `${safeChapter} Core Law`, meaning: 'The fundamental invariant relationship governing this chapter.' },
            { term: 'Standard SI Unit', meaning: 'Internationally accepted unit system required in all numerical solutions.' },
          ],
          keyPoints: [
            `Start every ${safeBoard} answer with the precise NCERT definition.`,
            'Draw clean pencil diagrams and label every arrow/axis.',
            'Practice previous 5-year objective and 3-mark short questions.',
          ],
          importantFormulas: [
            'Given Values -> Standard Formula -> Unit Conversion -> Final Highlighted Answer',
          ],
          quickRevisionChecklist: [
            'Revised definitions and keywords',
            'Solved 5 MCQs without hints',
            'Practiced 1 long-answer structure',
          ],
        };
      } else if (featureType === 'concept_simplifier') {
        payload = {
          simpleSummary: hi
            ? `${safeChapter} को आसान भाषा में ऐसे समझें: यह रोज़मर्रा के कारण और परिणाम (cause and effect) के नियम पर काम करता है।`
            : `Think of ${safeChapter} simply as a clear rule connecting a cause and its measurable result—just like how a weighing scale balances two sides.`,
          everydayComparison: `Imagine filling water into two connected cups or riding a bicycle uphill—changing one quantity predictably changes the other.`,
          stepByStep: [
            `Step 1: Identify what is given and what needs to be found in ${safeChapter}.`,
            'Step 2: Apply the basic rule in plain words before writing symbols.',
            'Step 3: Plug values with matching units and verify whether the answer makes sense.',
          ],
          checkQuestion: `In ${safeChapter}, why do we check units before solving?`,
          checkAnswer: 'To ensure every measurement is on the same scale so the result is accurate.',
        };
      } else if (featureType === 'diagram_explainer') {
        payload = {
          diagramTitle: `${safeChapter} — Visual Breakdown`,
          parts: [
            { label: 'Input / Source Region', role: 'Where energy, matter, or data enters the system.' },
            { label: 'Active Process Zone', role: 'Where transformation, reaction, or reflection takes place.' },
            { label: 'Output / Result Zone', role: 'Observable product, image, or response measured in experiments.' },
          ],
          stepByStepProcess: [
            'Identify the main boundary and arrows indicating direction.',
            'Trace each labeled component from input to output.',
            'Connect each label to its 1-line function for board exam diagram questions.',
          ],
          relatedConcepts: [safeChapter, `${safeSubject} Practicals`, 'Sign & Labeling Rules'],
          examTip: 'Draw with a sharp pencil, keep labels aligned on the right side, and underline key terms.',
        };
      } else if (featureType === 'answer_evaluation') {
        const ans = String(studentAnswer || '').trim();
        const wordCount = ans.split(/\s+/).filter(Boolean).length;
        const score = wordCount >= 40 ? 8 : wordCount >= 18 ? 6 : 4;
        payload = {
          estimatedScoreOutOf10: score,
          relevanceFeedback: ans
            ? `Your response addresses ${safeChapter} (${wordCount} words). Expanding with an explicit formula or real-life example will improve board presentation.`
            : 'Please write an answer first to evaluate.',
          keyPointsCovered: wordCount >= 15 ? ['Attempted core explanation', 'Readable sentence flow'] : ['Brief introductory point'],
          missingPoints: [
            'Include a clear opening definition',
            'Add a bulleted example or formula with SI units',
            'Underline the concluding statement',
          ],
          structureAndGrammarFeedback:
            'Use numbered points or short paragraphs (Introduction -> Core Principle -> Example -> Conclusion) for neat presentation.',
          modelAnswer: `Model Outline for ${safeChapter}: (1) Define the core concept in 1–2 crisp lines. (2) State the governing rule/formula. (3) Illustrate with one clean example.`,
          disclaimer:
            'Important Note: AI Answer Evaluation is a practice and learning aid only. Always verify important board-exam answers with your school teacher or official marking scheme.',
        };
      } else if (featureType === 'vocab_builder') {
        const targetWord = String(word || 'Resilience').trim();
        payload = {
          word: targetWord,
          pronunciation: `${targetWord} (clear syllable stress)`,
          meaningEn: `Important academic vocabulary term (${targetWord}) commonly used in Class ${safeClass} comprehension and essays.`,
          meaningHi: `${targetWord} — छात्रों के लेखन और समझ के लिए उपयोगी महत्वपूर्ण शब्द।`,
          exampleSentences: [
            `Students show great ${targetWord.toLowerCase()} while preparing consistently for board exams.`,
            `Using "${targetWord}" appropriately improves essay clarity.`,
          ],
          synonyms: ['Strength', 'Clarity', 'Perseverance'],
          antonyms: ['Weakness', 'Fragility'],
          quizQuestion: `Choose the best context for "${targetWord}":`,
          quizOptions: ['Academic clarity & expression', 'Unrelated random noise', 'Missing punctuation', 'None of the above'],
          correctIndex: 0,
        };
      } else if (featureType === 'examples_lab') {
        payload = {
          simpleExamples: [
            { title: 'Everyday Observation', explanation: `Observing ${safeChapter} principles in kitchen, classroom, or playground activities.` },
            { title: 'Numerical / Rule Walkthrough', explanation: 'Given data -> Substitute -> Check units -> Box final answer.' },
          ],
          realLifeApplications: [
            `Used in household devices, transport, and measurement systems related to ${safeSubject}.`,
            `Tested in ${safeBoard} competency & case-study questions.`,
          ],
          solvedProblems: [
            {
              problem: `Sample Class ${safeClass} Problem on ${safeChapter}`,
              steps: ['1. List given quantities carefully.', '2. Write the standard chapter relation.', '3. Compute accurately and attach units.'],
              answer: 'Verified step-by-step board format solution.',
            },
          ],
          practiceQuestion: `Write one real-life application of ${safeChapter} in 2 lines.`,
          practiceAnswer: `Any valid everyday mechanism using ${safeChapter} principles with correct scientific terminology.`,
          commonMistakes: ['Skipping unit conversion', 'Writing conclusions without stating the governing law'],
        };
      } else {
        payload = {
          spokenAnswer: hi
            ? `नमस्ते! ${safeChapter} के बारे में आसान बात यह है कि पहले मूल नियम समझें और फिर हर स्टेप को छोटे उदाहरण से जोड़ें।`
            : `Hello! For ${safeChapter} in Class ${safeClass} ${safeSubject}, start with the main rule in simple words, trace one everyday example, and check your units carefully.`,
          keyTakeaways: [
            `Focus on core concept of ${safeChapter}`,
            'Practice one solved example right away',
          ],
          followUpQuestion: `Would you like 3 quick MCQs or a short summary on ${safeChapter}?`,
        };
      }
    }

    // Log AI output for Admin Quality Review
    store.aiContentReviews.unshift({
      id: `airev-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      studentId: String(studentId).slice(0, 64),
      studentName: String(studentName).slice(0, 60),
      featureType: String(featureType).slice(0, 40),
      classNum: safeClass,
      board: safeBoard,
      subject: safeSubject,
      promptPreview: `${safeChapter} (${safeDiff})`.slice(0, 120),
      outputPreview: JSON.stringify(payload).slice(0, 220),
      status: 'approved',
      createdAt: new Date().toISOString(),
    });
    if (store.aiContentReviews.length > 200) {
      store.aiContentReviews = store.aiContentReviews.slice(0, 200);
    }
    saveStore();

    res.json({
      featureType,
      provider,
      data: payload,
    });
  });

  const OFFICIAL_CONTACT_EMAIL = 'krkumod449@gmail.com';
  const contactRateWindow = new Map<string, number[]>();

  function getContactEmailConfig() {
    const resendKey = (process.env.RESEND_API_KEY || '').trim();
    const smtpHost = (process.env.SMTP_HOST || '').trim();
    const smtpPort = Number(process.env.SMTP_PORT || '587') || 587;
    const smtpSecure =
      process.env.SMTP_SECURE === 'true' || smtpPort === 465;
    const smtpUser = (process.env.SMTP_USER || '').trim();
    const smtpPass = (process.env.SMTP_PASS || '').trim();
    const recipientEmail = (process.env.CONTACT_TO_EMAIL || OFFICIAL_CONTACT_EMAIL).trim() || OFFICIAL_CONTACT_EMAIL;
    const fromEmail = (
      process.env.CONTACT_FROM_EMAIL ||
      (smtpUser.includes('@') ? smtpUser : '') ||
      'EducationSaathi Contact <onboarding@resend.dev>'
    ).trim();

    if (resendKey.length > 0) {
      return {
        configured: true,
        provider: 'resend' as const,
        resendKey,
        smtpHost,
        smtpPort,
        smtpSecure,
        smtpUser,
        smtpPass,
        recipientEmail,
        fromEmail,
        requiredConfig: [] as string[],
      };
    }

    if (smtpHost.length > 0 && smtpUser.length > 0 && smtpPass.length > 0) {
      return {
        configured: true,
        provider: 'smtp' as const,
        resendKey,
        smtpHost,
        smtpPort,
        smtpSecure,
        smtpUser,
        smtpPass,
        recipientEmail,
        fromEmail,
        requiredConfig: [] as string[],
      };
    }

    return {
      configured: false,
      provider: 'none' as const,
      resendKey,
      smtpHost,
      smtpPort,
      smtpSecure,
      smtpUser,
      smtpPass,
      recipientEmail,
      fromEmail,
      requiredConfig: [
        'RESEND_API_KEY (plus optional CONTACT_FROM_EMAIL)',
        'OR SMTP_HOST, SMTP_USER, and SMTP_PASS (plus optional SMTP_PORT, SMTP_SECURE)',
      ],
    };
  }

  app.get('/api/contact/status', (_req, res) => {
    const cfg = getContactEmailConfig();
    res.json({
      emailServiceConfigured: cfg.configured,
      provider: cfg.provider,
      recipientEmail: cfg.recipientEmail,
      requiredConfig: cfg.requiredConfig,
    });
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp =
      String(req.headers['x-forwarded-for'] || req.ip || 'unknown')
        .split(',')[0]
        .trim() || 'unknown';
    const now = Date.now();
    const recent = (contactRateWindow.get(clientIp) || []).filter((ts) => now - ts < 15 * 60 * 1000);
    if (recent.length >= 6) {
      res.status(429).json({
        ok: false,
        error: `Too many contact submissions from this connection. Please try again in a few minutes or email ${OFFICIAL_CONTACT_EMAIL} directly.`,
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const cleanName = typeof body.fullName === 'string' ? body.fullName.replace(/[\r\n]+/g, ' ').trim() : '';
    const cleanEmail = typeof body.email === 'string' ? body.email.replace(/[\r\n]+/g, '').trim() : '';
    const cleanSubject = typeof body.subject === 'string' ? body.subject.replace(/[\r\n]+/g, ' ').trim() : '';
    const cleanMessage = typeof body.message === 'string' ? body.message.trim() : '';

    if (cleanName.length < 2 || cleanName.length > 100) {
      res.status(400).json({ ok: false, error: 'Please enter a valid Full Name (2–100 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail) || cleanEmail.length > 160) {
      res.status(400).json({ ok: false, error: 'Please enter a valid Email Address.' });
      return;
    }
    if (cleanSubject.length < 3 || cleanSubject.length > 150) {
      res.status(400).json({ ok: false, error: 'Please enter a Subject (3–150 characters).' });
      return;
    }
    if (cleanMessage.length < 10 || cleanMessage.length > 2500) {
      res.status(400).json({ ok: false, error: 'Please enter a Message (10–2500 characters).' });
      return;
    }

    const cfg = getContactEmailConfig();
    if (!cfg.configured) {
      res.status(503).json({
        ok: false,
        configured: false,
        error: `Email delivery service is not configured on the server yet. Please configure RESEND_API_KEY or SMTP_HOST, SMTP_USER, and SMTP_PASS in server environment variables, or write directly to ${OFFICIAL_CONTACT_EMAIL}.`,
        requiredConfig: cfg.requiredConfig,
      });
      return;
    }

    const emailSubject = `[EducationSaathi Contact] ${cleanSubject}`;
    const emailText = [
      'New Contact Form Inquiry from EducationSaathi',
      '-------------------------------------------',
      `Full Name : ${cleanName}`,
      `Email     : ${cleanEmail}`,
      `Subject   : ${cleanSubject}`,
      `Sent At   : ${new Date().toISOString()}`,
      '',
      'Message:',
      cleanMessage,
    ].join('\n');

    try {
      if (cfg.provider === 'resend') {
        const resp = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${cfg.resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: cfg.fromEmail,
            to: [cfg.recipientEmail],
            reply_to: cleanEmail,
            subject: emailSubject,
            text: emailText,
          }),
        });
        if (!resp.ok) {
          const detail = await resp.text().catch(() => '');
          console.error('Resend contact dispatch failed:', resp.status, detail.slice(0, 200));
          res.status(502).json({
            ok: false,
            configured: true,
            error: `Email provider rejected the submission (HTTP ${resp.status}). Please try again later or email ${OFFICIAL_CONTACT_EMAIL} directly.`,
          });
          return;
        }
      } else {
        const transporter = nodemailer.createTransport({
          host: cfg.smtpHost,
          port: cfg.smtpPort,
          secure: cfg.smtpSecure,
          auth: {
            user: cfg.smtpUser,
            pass: cfg.smtpPass,
          },
        });
        await transporter.sendMail({
          from: cfg.fromEmail,
          to: cfg.recipientEmail,
          replyTo: cleanEmail,
          subject: emailSubject,
          text: emailText,
        });
      }

      recent.push(now);
      contactRateWindow.set(clientIp, recent);
      res.json({
        ok: true,
        configured: true,
        message: `Thank you, ${cleanName}! Your inquiry has been sent to ${cfg.recipientEmail}.`,
      });
    } catch (err) {
      console.error('Contact form email error:', err instanceof Error ? err.message : 'Unknown error');
      res.status(502).json({
        ok: false,
        configured: true,
        error: `Failed to send email via server mail transport. Please verify mail server settings or write directly to ${OFFICIAL_CONTACT_EMAIL}.`,
      });
    }
  });

  app.get('/robots.txt', (req, res) => {
    const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
    const baseUrl = rawHost.includes('educationssaathi.ai.studio')
      ? 'https://educationssaathi.ai.studio'
      : 'https://educationssaathi.vercel.app';
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        '',
        'User-agent: Googlebot',
        'Allow: /',
        '',
        'User-agent: Google-Extended',
        'Allow: /',
        '',
        'User-agent: Mediapartners-Google',
        'Allow: /',
        '',
        'User-agent: AdsBot-Google',
        'Allow: /',
        '',
        'User-agent: Google-adstxt',
        'Allow: /',
        '',
        'User-agent: GPTBot',
        'Allow: /',
        '',
        'User-agent: OAI-SearchBot',
        'Allow: /',
        '',
        'User-agent: ChatGPT-User',
        'Allow: /',
        '',
        'User-agent: PerplexityBot',
        'Allow: /',
        '',
        'User-agent: ClaudeBot',
        'Allow: /',
        '',
        'User-agent: Bingbot',
        'Allow: /',
        '',
        `Sitemap: ${baseUrl}/sitemap.xml`,
        '',
      ].join('\n')
    );
  });

  app.get(['/ads.txt', '/ads.txt/', '/Ads.txt', '/.well-known/ads.txt'], (_req, res) => {
    res.setHeader('Cache-Control', 'no-cache, max-age=60');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.type('text/plain; charset=utf-8').send(buildAdsTxtContent(store.adsenseConfig));
  });

  app.get('/sitemap.xml', (req, res) => {
    const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
    const baseUrl = rawHost.includes('educationssaathi.ai.studio')
      ? 'https://educationssaathi.ai.studio'
      : 'https://educationssaathi.vercel.app';
    const urls = getAllSitemapUrls();
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls.map(
        (u) =>
          `  <url>\n    <loc>${baseUrl}${u.loc}</loc>\n    <lastmod>2026-12-08</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      ),
      '</urlset>',
      '',
    ].join('\n');
    res.type('application/xml').send(xml);
  });

  app.get('/google93462ff9be739c40.html', (_req, res) => {
    res.type('text/html').send('google-site-verification: google93462ff9be739c40.html');
  });

  return app;
}

function shouldRenderSsrPath(reqPath: string): boolean {
  if (!reqPath || reqPath.startsWith('/api/') || reqPath.startsWith('/assets/') || reqPath.startsWith('/src/') || reqPath.startsWith('/@')) {
    return false;
  }
  if (/\.[a-zA-Z0-9]{2,8}$/.test(reqPath)) {
    return false;
  }
  const norm = normalizePublicPathname(reqPath);
  return isPublicBrowseRoute(norm) || isPrivateNoindexRoute(norm);
}

function applyRuntimeAdSenseAndHost(
  html: string,
  normPath: string,
  canonicalBase: string,
  adsenseConfig: StoreData['adsenseConfig'],
  isPrivate: boolean
): string {
  let out = html;
  const canonicalUrl = `${canonicalBase.replace(/\/+$/, '')}${normPath === '/' ? '/' : normPath}`;
  out = out.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, () => `<link rel="canonical" href="${canonicalUrl}" />`);
  out = out.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:url" content="${canonicalUrl}" />`);

  const pubIdRaw = (adsenseConfig?.publisherId || 'ca-pub-7095445108398286').trim().toLowerCase();
  const validPubId = /^ca-pub-\d{10,20}$/.test(pubIdRaw) ? pubIdRaw : 'ca-pub-7095445108398286';
  out = out.replace(
    /<meta\s+name="google-adsense-account"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta name="google-adsense-account" content="${validPubId}" />`
  );
  out = out.replace(
    /<script[^>]*id="initial-adsense-config"[^>]*>[\s\S]*?<\/script>\s*/gi,
    ''
  );
  out = out.replace(
    /<script[^>]*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^>]*><\/script>\s*/gi,
    ''
  );
  const safeAdConfigJson = adsenseConfig ? JSON.stringify(adsenseConfig).replace(/</g, '\\u003c') : 'null';
  const headInjections: string[] = [
    `    <script id="initial-adsense-config">window.__INITIAL_ADSENSE_CONFIG__=${safeAdConfigJson};</script>`,
  ];
  const shouldInjectAdSense = Boolean(
    !isPrivate &&
      adsenseConfig &&
      adsenseConfig.enabled &&
      adsenseConfig.autoAdsEnabled &&
      adsenseConfig.approvalStatus === 'ready_approved' &&
      /^ca-pub-\d{10,20}$/.test(pubIdRaw)
  );
  if (shouldInjectAdSense) {
    headInjections.push(
      `    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${validPubId}" crossorigin="anonymous"></script>`
    );
  }
  out = out.replace(/<\/head>/i, () => `${headInjections.join('\n')}\n  </head>`);
  if (isPrivate) {
    out = out.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="robots" content="noindex, nofollow" />`);
  }
  return out;
}

async function startServer() {
  const app = createApiApp();

  // Mount Vite dev middleware or serve prerendered production bundle
  if (process.env.NODE_ENV !== 'production') {
    const { renderFullDocumentHtml } = await import('./src/ssr/renderPublicRoute.tsx');
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    app.get('*', async (req, res, next) => {
      try {
        if (!shouldRenderSsrPath(req.path)) {
          next();
          return;
        }
        const norm = normalizePublicPathname(req.path);
        const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
        const canonicalBase = rawHost.includes('educationssaathi.ai.studio')
          ? 'https://educationssaathi.ai.studio'
          : 'https://educationssaathi.vercel.app';
        const templatePath = path.resolve(process.cwd(), 'index.html');
        const templateHtml = fs.readFileSync(templatePath, 'utf-8');
        const ssrHtml = renderFullDocumentHtml({
          templateHtml,
          rawPathname: req.path,
          canonicalBase,
          adsenseConfig: store.adsenseConfig,
        });
        const transformed = await vite.transformIndexHtml(req.originalUrl, ssrHtml);
        if (isPrivateNoindexRoute(norm)) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        }
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(transformed);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath, { index: false, redirect: false }));

    app.get('*', (req, res) => {
      const norm = normalizePublicPathname(req.path);
      const isPrivate = isPrivateNoindexRoute(norm);
      const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
      const canonicalBase = rawHost.includes('educationssaathi.ai.studio')
        ? 'https://educationssaathi.ai.studio'
        : 'https://educationssaathi.vercel.app';

      const candidatePaths: string[] = [];
      if (isPrivate) {
        candidatePaths.push(path.resolve(distPath, 'login', 'index.html'));
      } else if (norm !== '/' && isPublicBrowseRoute(norm)) {
        candidatePaths.push(path.resolve(distPath, norm.replace(/^\/+/, ''), 'index.html'));
      }
      candidatePaths.push(path.resolve(distPath, 'index.html'));

      const targetFile = candidatePaths.find((p) => fs.existsSync(p));
      if (targetFile) {
        const html = fs.readFileSync(targetFile, 'utf-8');
        const renderedHtml = applyRuntimeAdSenseAndHost(
          html,
          norm,
          canonicalBase,
          store.adsenseConfig,
          isPrivate
        );
        if (isPrivate) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        }
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(renderedHtml);
        return;
      }
      res.status(404).send('Build output not found. Please run npm run build.');
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Educations Saathi server listening on http://localhost:${PORT}`);
  });
}

if (!IS_VERCEL) {
  startServer().catch((err) => {
    console.error('Failed to start Educations Saathi server:', err);
    process.exit(1);
  });
}
