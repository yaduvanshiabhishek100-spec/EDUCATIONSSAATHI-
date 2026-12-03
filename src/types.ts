export type LanguageMode = 'en' | 'hi' | 'hinglish';

export type BoardName =
  | 'CBSE'
  | 'ICSE'
  | 'UP Board'
  | 'Bihar Board'
  | 'Jharkhand Board'
  | 'MP Board'
  | 'Rajasthan Board'
  | 'Maharashtra Board';

export type AcademicStream = 'Science' | 'Commerce' | 'Arts' | 'General';

export type NavTab = 'home' | 'ai' | 'library' | 'practice' | 'advanced' | 'features' | 'premium' | 'admin';

export interface FeatureDeepLink {
  subTool?: string;
  numericId?: number;
  tableNum?: number;
  elementNum?: number;
  labTab?: 'ohms' | 'optics' | 'ph' | 'biology';
  libraryTab?: 'notes' | 'pyq' | 'qa' | 'videos' | 'forum' | 'saved';
  geoMode?: 'parabola' | 'triangle' | 'mensuration';
  formulaSubject?: 'All' | 'Mathematics' | 'Physics' | 'Chemistry' | 'Science' | 'Commerce';
  formulaClass?: number | 'all';
  advancedTool?: AdvancedFeatureId;
  fromPath?: 'features-chemistry';
  nonce: number;
}

export type AdvancedFeatureId =
  | 'weakness_detector'
  | 'adaptive_learning'
  | 'revision_scheduler'
  | 'question_paper'
  | 'concept_map'
  | 'learning_path'
  | 'voice_tutor'
  | 'recommendations'
  | 'ai_flashcards'
  | 'chapter_summary'
  | 'concept_simplifier'
  | 'diagram_explainer'
  | 'formula_assistant'
  | 'vocab_builder'
  | 'examples_lab'
  | 'certificates'
  | 'time_trainer'
  | 'answer_writing'
  | 'difficulty_selector'
  | 'readiness_score'
  | 'science_experiments'
  | 'maths_lab'
  | 'history_timeline'
  | 'puzzles'
  | 'map_learning'
  | 'study_groups'
  | 'doubt_forum'
  | 'badges'
  | 'offline_sync'
  | 'multilingual';

export interface DoubtAutoQuery {
  prompt: string;
  mode?: 'doubt' | 'notes' | 'mcq' | 'study_plan';
  detailLevel?: 'fast' | 'long' | 'ultra';
  nonce: number;
}

export type PracticeToolId =
  | 'mock'
  | 'flashcards'
  | 'formulas'
  | 'periodic'
  | 'pomodoro'
  | 'tables'
  | 'calculator'
  | 'vocab'
  | 'labs'
  | 'rewards'
  | 'atlas'
  | 'geometry'
  | 'coding'
  | 'gk_atlas'
  | 'exam_studio'
  | 'top_edu'
  | 'top_100_essential'
  | 'edu_30_plus'
  | 'top_20_edu'
  | 'premium_12_suite';

export type BatchMaterialKind =
  | 'live_class'
  | 'notes_pdf'
  | 'dpp'
  | 'mock_test'
  | 'pyq'
  | 'mentor_perk';

export interface BatchMaterialItem {
  id: string;
  kind: BatchMaterialKind;
  title: string;
  subject: string;
  scheduleOrMeta: string;
  content: string;
  resourceUrl?: string;
  isFreeDemo: boolean;
  createdAt: string;
  classNum?: number;
  stream?: AcademicStream;
  chapterPackId?: string;
}

export interface PaidBatch {
  id: string;
  title: string;
  tagline: string;
  targetClasses: number[];
  board: BoardName | 'All Boards';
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
  materials: BatchMaterialItem[];
  createdAt: string;
}

export interface ClassTheme {
  classNum: number;
  label: string;
  stage: string;
  accentHex: string;
  accentClass: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  heroGradient: string;
  softSurface: string;
}

export interface ChapterNote {
  id: string;
  classRange: [number, number];
  subject: string;
  board: BoardName | 'All Boards';
  stream?: AcademicStream;
  chapterNumber: number;
  title: string;
  titleHi: string;
  summary: string;
  summaryHi?: string;
  keyPoints: string[];
  keyPointsHi?: string[];
  formulas: string[];
  importantQuestions: string[];
  importantQuestionsHi?: string[];
  topperTip: string;
  topperTipHi?: string;
  readMinutes: number;
  isPremium?: boolean;
  fullContent?: string;
  fullContentHi?: string;
  estimatedPages?: number;
}

export interface PyqPaper {
  id: string;
  year: number;
  board: BoardName;
  classNum: number;
  subject: string;
  stream?: AcademicStream;
  title: string;
  titleHi?: string;
  marks: number;
  durationMins: number;
  questions: {
    q: string;
    qHi?: string;
    marks: number;
    solution: string;
    solutionHi?: string;
  }[];
  fullText?: string;
  isPremium?: boolean;
}

export interface QaItem {
  id: string;
  classNum: number;
  subject: string;
  board: BoardName | 'All Boards';
  stream?: AcademicStream;
  topic: string;
  title: string;
  titleHi?: string;
  questions: {
    question: string;
    questionHi?: string;
    answer: string;
    answerHi?: string;
    marks?: number;
  }[];
  fullText?: string;
  createdAt: string;
  isPremium?: boolean;
}

export type FeatureControlMode = 'enabled' | 'pro' | 'disabled';

export interface FeatureControlConfig {
  modules: {
    doubtAi: FeatureControlMode;
    notesLibrary: FeatureControlMode;
    pyqPapers: FeatureControlMode;
    qaBank: FeatureControlMode;
    mcqQuiz: FeatureControlMode;
    scienceLabs: FeatureControlMode;
    mathsTools: FeatureControlMode;
    vocabAndLanguages: FeatureControlMode;
    studyPlanner: FeatureControlMode;
    codingAndGk: FeatureControlMode;
    examStudio: FeatureControlMode;
    featureAtlas: FeatureControlMode;
    directUpiPremium: FeatureControlMode;
    whatsappSupport: FeatureControlMode;
    paidBatches?: FeatureControlMode;
    advancedAiSuite?: FeatureControlMode;
    forumAndGroups?: FeatureControlMode;
    offlineDownloads?: FeatureControlMode;
    certificates?: FeatureControlMode;
  };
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
    allowedBoards: BoardName[];
    minClass: number;
    maxClass: number;
    certificateMinAccuracy?: number;
    requireChapterCompleteForCert?: boolean;
    offlinePackLimit?: number;
  };
}

export type AdSenseApprovalStatus = 'pending_approval' | 'ready_approved' | 'rejected';

export interface AdSenseSlotsConfig {
  headerSlotId: string;
  footerSlotId: string;
  homepageSlotId: string;
  notesSlotId: string;
  mcqSlotId: string;
  quizSlotId: string;
  pyqSlotId: string;
}

export interface AdSensePlacementsConfig {
  headerEnabled: boolean;
  footerEnabled: boolean;
  homepageEnabled: boolean;
  notesEnabled: boolean;
  mcqEnabled: boolean;
  quizEnabled: boolean;
  pyqEnabled: boolean;
}

export interface AdSenseTestCheck {
  label: string;
  ok: boolean;
  detail: string;
}

export interface AdSenseTestResult {
  ok: boolean;
  summary: string;
  checkedAt: string;
  checks: AdSenseTestCheck[];
}

export interface AdSenseConfig {
  enabled: boolean;
  approvalStatus: AdSenseApprovalStatus;
  publisherId: string;
  autoAdsEnabled: boolean;
  autoAdsConfigNote: string;
  manualAdsEnabled: boolean;
  mobileAdsEnabled: boolean;
  desktopAdsEnabled: boolean;
  mobileAdFormat: 'auto' | 'fluid' | 'rectangle';
  desktopAdFormat: 'auto' | 'horizontal' | 'rectangle';
  slots: AdSenseSlotsConfig;
  placements: AdSensePlacementsConfig;
  extraAdsTxtLines: string[];
  updatedAt?: string;
}

export interface McqQuestion {
  id: string;
  classNum: number;
  subject: string;
  stream?: AcademicStream;
  board?: BoardName | 'All Boards';
  chapterPackId?: string;
  isQuiz?: boolean;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  questionHi?: string;
  options: string[];
  optionsHi?: string[];
  correctIndex: number;
  explanation: string;
  explanationHi?: string;
}

export interface FlashcardItem {
  id: string;
  subject: string;
  topic: string;
  topicHi?: string;
  front: string;
  frontHi?: string;
  back: string;
  backHi?: string;
}

export interface FormulaEntry {
  id: string;
  subject: 'Mathematics' | 'Physics' | 'Chemistry' | 'Science' | 'Commerce';
  classNum?: number;
  chapter?: string;
  chapterHi?: string;
  topic: string;
  topicHi?: string;
  name: string;
  nameHi?: string;
  expression: string;
  variables: string;
  variablesHi?: string;
  meaning?: string;
  meaningHi?: string;
  units?: string;
  derivation?: string;
  derivationHi?: string;
  solvedExample?: string;
  solvedExampleHi?: string;
  practiceQuestion?: string;
  practiceAnswer?: string;
  commonMistake?: string;
  commonMistakeHi?: string;
}

export interface QuizAttemptTelemetry {
  id: string;
  studentId: string;
  subject: string;
  chapter: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  correct: boolean;
  timeSpentSec: number;
  createdAt: string;
}

export interface RevisionPlanItem {
  id: string;
  studentId: string;
  subject: string;
  chapter: string;
  nextDueDate: string;
  intervalDays: number;
  completedCount: number;
  lastReviewedAt?: string;
  status: 'due' | 'upcoming' | 'completed';
}

export interface IssuedCertificateRecord {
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
}

export interface ForumReplyRecord {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: 'student' | 'teacher' | 'ai_mentor' | 'admin';
  text: string;
  helpfulCount: number;
  createdAt: string;
}

export interface ForumPostRecord {
  id: string;
  authorId: string;
  authorName: string;
  classNum: number;
  board: string;
  subject: string;
  chapter: string;
  question: string;
  imageDataUrl?: string | null;
  replies: ForumReplyRecord[];
  helpfulVotes: number;
  reportedCount: number;
  hiddenByAdmin?: boolean;
  createdAt: string;
}

export interface StudyGroupPostRecord {
  id: string;
  authorId: string;
  authorName: string;
  text: string;
  resourceTitle?: string;
  reported?: boolean;
  createdAt: string;
}

export interface StudyGroupRecord {
  id: string;
  name: string;
  subject: string;
  chapter: string;
  classNum: number;
  board: string;
  goal: string;
  memberIds: string[];
  posts: StudyGroupPostRecord[];
  hiddenByAdmin?: boolean;
  createdAt: string;
}

export interface AiContentReviewRecord {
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
}

export interface ElementData {
  number: number;
  symbol: string;
  name: string;
  nameHi?: string;
  mass: string;
  category:
    | 'Nonmetal'
    | 'Noble Gas'
    | 'Alkali Metal'
    | 'Alkaline Earth'
    | 'Metalloid'
    | 'Halogen'
    | 'Transition Metal'
    | 'Post-Transition'
    | 'Lanthanide'
    | 'Actinide';
  categoryHi?: string;
  config: string;
  group: number;
  period: number;
  block?: 's' | 'p' | 'd' | 'f';
  usesEn?: string;
  usesHi?: string;
}

export interface VocabEntry {
  id: string;
  word: string;
  pos: string;
  meaningEn: string;
  meaningHi: string;
  example: string;
  synonym: string;
  category: 'Board Vocab' | 'Idiom' | 'Grammar Rule' | 'Hindi Vyakaran';
}

export interface FeaturePillar {
  id: string;
  title: string;
  subtitle: string;
  colorGradient: string;
  surfaceTint: string;
  borderTint: string;
  textTint: string;
  targetTab: NavTab;
  targetTool?: PracticeToolId;
  count: number;
  isNewBoost?: boolean;
  capabilities: string[];
}

export interface SupportTicket {
  id: string;
  studentId: string;
  studentName: string;
  classNum: number;
  board: string;
  category: string;
  message: string;
  createdAt: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  audience: string;
  durationDays: number;
  priceInr: number;
  originalPriceInr: number;
  features: string[];
  badge?: string;
}

export interface CouponCode {
  code: string;
  discountPercent: number;
  maxDiscountInr: number;
  active: boolean;
  label: string;
}

export interface UpiConfig {
  upiId: string;
  merchantName: string;
  qrImageDataUrl: string | null;
}

export interface PaymentRecord {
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
}

export interface BannerItem {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetTab: NavTab;
  active: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  targetClass: number | 'all';
  createdAt: string;
}

export interface StudentAccount {
  id: string;
  name: string;
  email?: string;
  photoURL?: string;
  classNum: number;
  board: BoardName;
  stream?: AcademicStream;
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
}

export interface StudentLoginHistoryEntry {
  id: string;
  studentId: string;
  name: string;
  email?: string;
  classNum: number;
  board: string;
  stream?: AcademicStream;
  loginAt: string;
  logoutAt: string | null;
  status: 'online' | 'logged_out';
  deviceInfo?: string;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  action: string;
  detail: string;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  imagePreview?: string;
  mode?: string;
  timestamp: string;
}
