import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  Landmark,
  Layers,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import type {
  ClassTheme,
  FeatureDeepLink,
  LanguageMode,
  StudentAccount,
} from '../types.ts';

export type TopHundredToolId =
  | 'commerce_ratios'
  | 'arts_timeline'
  | 'economics_elasticity'
  | 'morning_capsule'
  | 'exam_time_split'
  | 'ncert_keywords'
  | 'percentage_cgpa'
  | 'priority_matrix'
  | 'word_limit_meter'
  | 'practical_checklist';

interface TopHundredPercentFeaturesSuiteProps {
  classTheme: ClassTheme;
  student: StudentAccount;
  language?: LanguageMode;
  onEarnCoins: (amount: number) => void;
  deepLink?: FeatureDeepLink | null;
}

const ARTS_ERAS = [
  {
    era: 'Ancient India (3300 BCE – 550 CE)',
    period: 'Indus Valley, Vedic, Maurya & Gupta',
    highlights: [
      'Harappa & Mohenjo-daro urban grid planning and Great Bath.',
      'Ashoka’s Dhamma Edicts (3rd century BCE) & Mauryan administration.',
      'Gupta Golden Age: Aryabhata (zero, astronomy), Kalidasa & Nalanda.',
    ],
    question: 'Who authored the Arthashastra during the Mauryan period?',
    options: ['Chanakya (Kautilya)', 'Megasthenes', 'Banabhatta', 'Kalidasa'],
    answer: 0,
  },
  {
    era: 'Medieval India (750 CE – 1757 CE)',
    period: 'Delhi Sultanate, Bhakti-Sufi & Mughals',
    highlights: [
      'Bhakti & Sufi Saints: Kabir, Guru Nanak, Mirabai & Nizamuddin Auliya.',
      'Akbar’s Mansabdari system, Sulh-i-Kul policy & Todar Mal revenue.',
      'Vijayanagara Empire under Krishnadevaraya (Hampi architecture).',
    ],
    question: 'Which Mughal emperor introduced the Mansabdari system?',
    options: ['Babur', 'Akbar', 'Aurangzeb', 'Shah Jahan'],
    answer: 1,
  },
  {
    era: 'Modern India (1757 – 1950)',
    period: '1857 Revolt, Freedom Struggle & Constitution',
    highlights: [
      '1857 First War of Independence: Mangal Pandey, Rani Lakshmibai & Kunwar Singh.',
      'Gandhian Movements: Champaran (1917), Non-Cooperation (1920), Dandi March (1930), Quit India (1942).',
      'Constituent Assembly adopted Constitution on 26 Nov 1949; enforced 26 Jan 1950.',
    ],
    question: 'In which year did Mahatma Gandhi lead the Dandi Salt Satyagraha?',
    options: ['1920', '1927', '1930', '1942'],
    answer: 2,
  },
  {
    era: 'World History (French Revolution to Cold War)',
    period: 'Europe, Industrialisation & UNO',
    highlights: [
      '1789 French Revolution: Liberty, Equality, Fraternity & Fall of Bastille.',
      'Industrial Revolution began in Britain (steam engine, textile mills).',
      'United Nations (UN) founded on 24 October 1945 after World War II.',
    ],
    question: 'On which date did the Storming of the Bastille happen?',
    options: ['14 July 1789', '26 January 1791', '4 July 1776', '15 August 1945'],
    answer: 0,
  },
];

const MORNING_CAPSULES = [
  {
    subject: 'Science / Physics',
    fact: 'SI unit of Electric Charge is Coulomb (C), and 1 Ampere = 1 Coulomb / 1 Second (I = Q/t).',
    factHi: 'विद्युत आवेश (Charge) का SI मात्रक कूलॉम (C) है, तथा 1 एम्पीयर = 1 कूलॉम / 1 सेकंड।',
    tip: 'Always write the formula I = Q/t before substituting numbers to get step marks.',
  },
  {
    subject: 'Commerce / Accountancy',
    fact: 'Ideal Current Ratio = 2:1 and Ideal Quick (Liquid) Ratio = 1:1. Closing stock is excluded from Quick Assets.',
    factHi: 'आदर्श चालू अनुपात 2:1 और आदर्श तरल अनुपात 1:1 होता है। अंतिम रहतिया (Closing Stock) तरल संपत्ति में नहीं जुड़ता।',
    tip: 'Remember: Quick Assets = Current Assets − Inventory − Prepaid Expenses.',
  },
  {
    subject: 'Arts / Political Science',
    fact: 'Article 32 (Constitutional Remedies) was called the "Heart and Soul of the Constitution" by Dr. B.R. Ambedkar.',
    factHi: 'अनुच्छेद 32 (संवैधानिक उपचारों का अधिकार) को डॉ. बी.आर. अंबेडकर ने "संविधान की आत्मा" कहा।',
    tip: 'Quote the exact Article number and 5 Writs (Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari).',
  },
  {
    subject: 'Mathematics',
    fact: 'For ax² + bx + c = 0, Discriminant D = b² − 4ac. If D > 0 (distinct real roots), D = 0 (equal roots), D < 0 (no real roots).',
    factHi: 'द्विघात समीकरण ax² + bx + c = 0 में विविक्तकर D = b² − 4ac। D > 0 पर दो भिन्न वास्तविक मूल।',
    tip: 'State the condition "D ≥ 0 for real roots" clearly in 2-mark board problems.',
  },
  {
    subject: 'Chemistry',
    fact: 'pH < 7 is Acidic, pH = 7 is Neutral (pure water at 25°C), pH > 7 is Basic. Tooth decay starts below pH 5.5.',
    factHi: 'pH < 7 अम्लीय, pH = 7 उदासीन, pH > 7 क्षारीय। दाँतों का क्षय pH 5.5 से कम होने पर शुरू होता है।',
    tip: 'Mention exact pH 5.5 and Calcium Hydroxyapatite enamel in Science board answers.',
  },
];

const NCERT_KEYWORD_BANK = [
  {
    subject: 'Physics',
    term: "Ohm's Law & Resistance",
    keywords: ['Constant temperature', 'V ∝ I', 'V = IR', 'Linear V-I graph', 'Slope = R', 'Ohmic conductor'],
    sentence: 'At constant temperature and physical conditions, the current flowing through a metallic conductor is directly proportional to the potential difference across its ends (V = IR).',
  },
  {
    subject: 'Chemistry',
    term: 'Oxidation & Reduction (Redox)',
    keywords: ['Gain of oxygen / Loss of hydrogen', 'Loss of electrons (OIL)', 'Gain of electrons (RIG)', 'Oxidising agent', 'Reducing agent'],
    sentence: 'Oxidation involves gain of oxygen or loss of electrons, while reduction involves gain of electrons; the substance reduced acts as the oxidising agent.',
  },
  {
    subject: 'Biology',
    term: 'Photosynthesis Equation & Steps',
    keywords: ['Chlorophyll', '6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O', 'Photolysis of water', 'Reduction of CO₂', 'Stomata'],
    sentence: 'Autotrophs convert CO₂ and water into carbohydrates in the presence of sunlight and chlorophyll via light absorption, water splitting, and CO₂ reduction.',
  },
  {
    subject: 'Commerce (Accountancy)',
    term: 'Goodwill & Partnership Admission',
    keywords: ['Intangible asset', 'Super profit', 'Sacrificing ratio (Old − New)', 'Revaluation Account', 'Premium for Goodwill'],
    sentence: 'Upon admission of a new partner, incoming partner brings Premium for Goodwill distributed among old partners in their Sacrificing Ratio (Old Share − New Share).',
  },
  {
    subject: 'Economics',
    term: 'Law of Demand & Exceptions',
    keywords: ['Ceteris paribus (other things constant)', 'Inverse relationship', 'Price ↑ Quantity Demanded ↓', 'Giffen goods', 'Veblen prestige goods'],
    sentence: 'Ceteris paribus, quantity demanded of a commodity rises when its price falls and falls when its price rises, showing an inverse relation.',
  },
  {
    subject: 'Arts (History / Civics)',
    term: 'Federalism & 3 Lists',
    keywords: ['Division of powers', 'Union List', 'State List', 'Concurrent List', 'Residuary subjects', 'Independent Judiciary'],
    sentence: 'Federalism is a two-tier system dividing constitutional powers across Union, State, and Concurrent Lists with an independent Judiciary resolving disputes.',
  },
];

const PRACTICAL_ITEMS_DEFAULT = [
  { id: 'p1', label: 'Complete & Index All Lab Experiments / Project Sheets', marks: '5 Marks', done: false },
  { id: 'p2', label: 'Get Teacher Signature & School Stamp on Practical File', marks: '5 Marks', done: false },
  { id: 'p3', label: 'Draw Neat Pencil Diagrams / Balance Sheet Formats / Maps', marks: '4 Marks', done: false },
  { id: 'p4', label: 'Prepare 10 Core Viva-Voce Questions on Your Project Topic', marks: '6 Marks', done: false },
  { id: 'p5', label: 'Verify Precaution, Formula, Observation & Result Tables', marks: '5 Marks', done: false },
  { id: 'p6', label: 'Revise Periodic Attendance, Notebook & Internal Unit Test', marks: '5 Marks', done: false },
];

export const TopHundredPercentFeaturesSuite: React.FC<TopHundredPercentFeaturesSuiteProps> = ({
  classTheme,
  student,
  language = 'en',
  onEarnCoins,
  deepLink,
}) => {
  const isHi = language === 'hi';
  const [activeTool, setActiveTool] = useState<TopHundredToolId>('commerce_ratios');

  useEffect(() => {
    const sub = deepLink?.subTool as TopHundredToolId | undefined;
    if (sub) {
      setActiveTool(sub);
    }
  }, [deepLink]);

  // 1. Commerce Ratio Calculator State
  const [currAssets, setCurrAssets] = useState(240000);
  const [inventory, setInventory] = useState(60000);
  const [currLiab, setCurrLiab] = useState(120000);
  const [netProfit, setNetProfit] = useState(90000);
  const [revenue, setRevenue] = useState(600000);

  const ratioStats = useMemo(() => {
    const ca = Math.max(0, currAssets);
    const inv = Math.max(0, inventory);
    const cl = Math.max(1, currLiab);
    const rev = Math.max(1, revenue);
    const quickAssets = Math.max(0, ca - inv);
    const currentRatio = (ca / cl).toFixed(2);
    const quickRatio = (quickAssets / cl).toFixed(2);
    const workingCapital = ca - cl;
    const netProfitRatio = ((netProfit / rev) * 100).toFixed(2);
    return { currentRatio, quickRatio, workingCapital, netProfitRatio, quickAssets };
  }, [currAssets, inventory, currLiab, netProfit, revenue]);

  // 2. Arts Historical Timeline State
  const [eraIdx, setEraIdx] = useState(0);
  const [eraChoice, setEraChoice] = useState<number | null>(null);
  const [eraScoreClaimed, setEraScoreClaimed] = useState(false);

  // 3. Economics Elasticity & Multiplier State
  const [oldP, setOldP] = useState(20);
  const [newP, setNewP] = useState(25);
  const [oldQ, setOldQ] = useState(100);
  const [newQ, setNewQ] = useState(60);
  const [mpc, setMpc] = useState(0.8);

  const econStats = useMemo(() => {
    const dP = newP - oldP;
    const dQ = newQ - oldQ;
    const ed = dP === 0 || oldQ === 0 ? 0 : Math.abs((dQ / oldQ) / (dP / oldP));
    const edType =
      ed > 1 ? 'Elastic Demand (Ed > 1)' : ed === 1 ? 'Unitary Elastic (Ed = 1)' : 'Inelastic Demand (Ed < 1)';
    const safeMpc = Math.min(0.95, Math.max(0.05, mpc));
    const mps = +(1 - safeMpc).toFixed(2);
    const multiplier = (1 / mps).toFixed(2);
    return { ed: ed.toFixed(2), edType, mps, multiplier };
  }, [oldP, newP, oldQ, newQ, mpc]);

  // 4. Morning Capsule State
  const [capsuleIdx, setCapsuleIdx] = useState(0);
  const [capsuleDoneIds, setCapsuleDoneIds] = useState<number[]>([]);

  // 5. Exam Time Split State
  const [examMinutes, setExamMinutes] = useState(180);
  const [mcqCount, setMcqCount] = useState(20);
  const [shortCount, setShortCount] = useState(11);
  const [longCount, setLongCount] = useState(5);

  const timePlan = useMemo(() => {
    const readingBuffer = 10;
    const revisionBuffer = Math.min(20, Math.round(examMinutes * 0.1));
    const writingPool = Math.max(20, examMinutes - revisionBuffer);
    const weightedTotal = Math.max(1, mcqCount * 1 + shortCount * 4 + longCount * 9);
    const mcqMins = Math.max(5, Math.round((writingPool * mcqCount * 1) / weightedTotal));
    const shortMins = Math.max(5, Math.round((writingPool * shortCount * 4) / weightedTotal));
    const longMins = Math.max(5, writingPool - mcqMins - shortMins);
    return { readingBuffer, revisionBuffer, mcqMins, shortMins, longMins };
  }, [examMinutes, mcqCount, shortCount, longCount]);

  // 6. NCERT Keyword Bank State
  const [kwSearch, setKwSearch] = useState('');
  const filteredKeywords = useMemo(() => {
    const q = kwSearch.trim().toLowerCase();
    if (!q) return NCERT_KEYWORD_BANK;
    return NCERT_KEYWORD_BANK.filter(
      (k) =>
        k.subject.toLowerCase().includes(q) ||
        k.term.toLowerCase().includes(q) ||
        k.keywords.some((w) => w.toLowerCase().includes(q))
    );
  }, [kwSearch]);

  // 7. Percentage & CGPA State
  const [marks, setMarks] = useState<number[]>([88, 92, 85, 90, 94]);
  const [targetPct, setTargetPct] = useState(95);

  const marksSummary = useMemo(() => {
    const total = marks.reduce((a, b) => a + b, 0);
    const maxTotal = marks.length * 100;
    const pct = (total / maxTotal) * 100;
    const cgpa = pct / 9.5;
    const division = pct >= 75 ? 'Distinction (Topper Band)' : pct >= 60 ? 'First Division' : 'Pass / Improve';
    const needed = Math.max(0, Math.round((targetPct / 100) * maxTotal - total));
    return { total, maxTotal, pct: pct.toFixed(2), cgpa: cgpa.toFixed(2), division, needed };
  }, [marks, targetPct]);

  // 8. Priority Matrix State
  const [chapters, setChapters] = useState([
    { name: 'Trigonometry / Ratios', weightage: 12, confidence: 2 },
    { name: 'Electricity & Circuits', weightage: 10, confidence: 3 },
    { name: 'Nationalism in India / Polity', weightage: 8, confidence: 4 },
  ]);
  const [newChapName, setNewChapName] = useState('');
  const [newChapWeight, setNewChapWeight] = useState(8);
  const [newChapConf, setNewChapConf] = useState(2);

  const rankedChapters = useMemo(
    () =>
      [...chapters]
        .map((c) => ({ ...c, urgency: +(c.weightage * (6 - c.confidence)).toFixed(1) }))
        .sort((a, b) => b.urgency - a.urgency),
    [chapters]
  );

  // 9. Essay Word-Limit Meter State
  const [draftText, setDraftText] = useState('');
  const [targetWords, setTargetWords] = useState(120);
  const draftStats = useMemo(() => {
    const words = draftText.trim() ? draftText.trim().split(/\s+/).length : 0;
    const sentences = draftText.trim() ? draftText.split(/[.!?।]+/).filter((s) => s.trim().length > 0).length : 0;
    const status =
      words === 0
        ? 'Start writing to inspect word limit'
        : words < targetWords * 0.8
        ? `Add ~${Math.ceil(targetWords * 0.85 - words)} more words to meet CBSE length`
        : words <= targetWords * 1.15
        ? 'Ideal Exam Word Count! Full marks range'
        : `Trim ~${words - targetWords} words to keep answer crisp`;
    return { words, sentences, status };
  }, [draftText, targetWords]);

  // 10. Practical Checklist State
  const [practicalItems, setPracticalItems] = useState(() => {
    try {
      const saved = localStorage.getItem('saathi_practical_checklist');
      return saved ? (JSON.parse(saved) as typeof PRACTICAL_ITEMS_DEFAULT) : PRACTICAL_ITEMS_DEFAULT;
    } catch {
      return PRACTICAL_ITEMS_DEFAULT;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('saathi_practical_checklist', JSON.stringify(practicalItems));
    } catch {
      // Ignore storage error
    }
  }, [practicalItems]);

  const tools: Array<{ id: TopHundredToolId; num: number; label: string; icon: typeof Sparkles }> = [
    { id: 'commerce_ratios', num: 1, label: 'Commerce Ratios', icon: Calculator },
    { id: 'arts_timeline', num: 2, label: 'Arts History Quiz', icon: Landmark },
    { id: 'economics_elasticity', num: 3, label: 'Econ Elasticity', icon: TrendingUp },
    { id: 'morning_capsule', num: 4, label: '5-Min Revision', icon: Sparkles },
    { id: 'exam_time_split', num: 5, label: 'Exam Time Split', icon: Clock },
    { id: 'ncert_keywords', num: 6, label: 'NCERT Keywords', icon: BookOpenCheck },
    { id: 'percentage_cgpa', num: 7, label: '% & CGPA Calc', icon: Award },
    { id: 'priority_matrix', num: 8, label: 'Priority Matrix', icon: Target },
    { id: 'word_limit_meter', num: 9, label: 'Essay Word Meter', icon: FileText },
    { id: 'practical_checklist', num: 10, label: 'Practical Tracker', icon: ClipboardCheck },
  ];

  const practicalDoneCount = practicalItems.filter((p) => p.done).length;

  return (
    <div className="space-y-6">
      <div
        className={`p-5 rounded-3xl border border-slate-200 dark:border-slate-800 ${classTheme.softSurface} flex flex-col md:flex-row md:items-center justify-between gap-4`}
      >
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <Layers className="w-4 h-4" />
            <span>Top Features 100% · 10 Essential Board Tools</span>
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
            {isHi
              ? 'कक्षा 1–12 (Science, Commerce & Arts) के 10 सबसे उपयोगी 100% फ़्री टूल्स'
              : '10 Top 100% Working Exam, Commerce, Arts & Science Boosters'}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
            Class {classTheme.classNum} · {student.board} · {student.stream || 'Science'} Stream
          </p>
        </div>
        <span className="text-xs font-bold px-3.5 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 whitespace-nowrap">
          10/10 Active · 100% Free
        </span>
      </div>

      {/* 10 Top Feature Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {tools.map((t) => {
          const Icon = t.icon;
          const active = activeTool === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTool(t.id)}
              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                active
                  ? `bg-gradient-to-r ${classTheme.heroGradient} text-white border-transparent shadow-sm`
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-extrabold ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Icon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className={`text-[10px] font-bold uppercase ${active ? 'text-white/80' : 'text-slate-400'}`}>
                  Top #{t.num}
                </p>
                <p className="text-xs font-bold truncate">{t.label}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* 1. COMMERCE ACCOUNTANCY RATIO SOLVER */}
      {activeTool === 'commerce_ratios' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              1. Commerce Accountancy Balance Sheet & Financial Ratio Solver
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Calculate Current Ratio, Quick (Liquid) Ratio, Working Capital & Net Profit Margin instantly.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {[
              { label: 'Current Assets (₹)', val: currAssets, set: setCurrAssets },
              { label: 'Inventory / Stock (₹)', val: inventory, set: setInventory },
              { label: 'Current Liabilities (₹)', val: currLiab, set: setCurrLiab },
              { label: 'Net Profit (₹)', val: netProfit, set: setNetProfit },
              { label: 'Revenue from Ops (₹)', val: revenue, set: setRevenue },
            ].map((f) => (
              <label key={f.label} className="text-xs font-semibold text-slate-700 dark:text-slate-300 space-y-1">
                <span>{f.label}</span>
                <input
                  type="number"
                  value={f.val}
                  onChange={(e) => f.set(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono"
                />
              </label>
            ))}
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
              <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">Current Ratio (Ideal 2:1)</p>
              <p className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{ratioStats.currentRatio} : 1</p>
            </div>
            <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800">
              <p className="text-[11px] font-bold text-sky-700 dark:text-sky-300">Quick Ratio (Ideal 1:1)</p>
              <p className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{ratioStats.quickRatio} : 1</p>
            </div>
            <div className="p-4 rounded-2xl bg-violet-50 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-800">
              <p className="text-[11px] font-bold text-violet-700 dark:text-violet-300">Working Capital</p>
              <p className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
                ₹{ratioStats.workingCapital.toLocaleString()}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
              <p className="text-[11px] font-bold text-amber-700 dark:text-amber-300">Net Profit Margin</p>
              <p className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{ratioStats.netProfitRatio}%</p>
            </div>
          </div>
        </div>
      )}

      {/* 2. ARTS HISTORICAL ERA & TIMELINE EXPLORER */}
      {activeTool === 'arts_timeline' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                2. Arts & Humanities History Era Timeline & Quick Quiz
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                High-yield History milestones for Class 6–12 CBSE, JAC, Bihar, UP & ICSE Boards.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {ARTS_ERAS.map((e, i) => (
              <button
                key={e.era}
                type="button"
                onClick={() => {
                  setEraIdx(i);
                  setEraChoice(null);
                  setEraScoreClaimed(false);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  eraIdx === i
                    ? `${classTheme.accentBg} text-white`
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {e.era.split(' (')[0]}
              </button>
            ))}
          </div>
          <div className="p-4 rounded-2xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/60 dark:bg-rose-950/25 space-y-2">
            <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">{ARTS_ERAS[eraIdx].era}</p>
            <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">{ARTS_ERAS[eraIdx].period}</p>
            <ul className="list-disc pl-5 text-xs text-slate-700 dark:text-slate-300 space-y-1">
              {ARTS_ERAS[eraIdx].highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
              Quick Check: {ARTS_ERAS[eraIdx].question}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ARTS_ERAS[eraIdx].options.map((opt, idx) => {
                const picked = eraChoice === idx;
                const isRight = idx === ARTS_ERAS[eraIdx].answer;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setEraChoice(idx);
                      if (idx === ARTS_ERAS[eraIdx].answer && !eraScoreClaimed) {
                        setEraScoreClaimed(true);
                        onEarnCoins(15);
                      }
                    }}
                    className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold cursor-pointer ${
                      eraChoice === null
                        ? 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                        : isRight
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                        : picked
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                        : 'border-slate-200 dark:border-slate-800 opacity-60'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 3. ECONOMICS ELASTICITY & MULTIPLIER LAB */}
      {activeTool === 'economics_elasticity' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              3. Economics Price Elasticity (Ed) & Keynesian Multiplier (K) Lab
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              For Commerce & Arts Economics (Class 11–12): compute Ed = |%ΔQ / %ΔP| and Multiplier K = 1 / (1 − MPC).
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {[
              { label: 'Old Price (P₁)', val: oldP, set: setOldP },
              { label: 'New Price (P₂)', val: newP, set: setNewP },
              { label: 'Old Quantity (Q₁)', val: oldQ, set: setOldQ },
              { label: 'New Quantity (Q₂)', val: newQ, set: setNewQ },
            ].map((item) => (
              <label key={item.label} className="text-xs font-semibold text-slate-700 dark:text-slate-300 space-y-1">
                <span>{item.label}</span>
                <input
                  type="number"
                  value={item.val}
                  onChange={(e) => item.set(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono"
                />
              </label>
            ))}
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 space-y-1">
              <span>MPC (0.05 – 0.95)</span>
              <input
                type="number"
                step="0.05"
                min="0.05"
                max="0.95"
                value={mpc}
                onChange={(e) => setMpc(Number(e.target.value) || 0.5)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono"
              />
            </label>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800">
              <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300">Price Elasticity |Ed|</p>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{econStats.ed}</p>
              <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">{econStats.edType}</p>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
              <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">MPS (1 − MPC)</p>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{econStats.mps}</p>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
              <p className="text-xs font-bold text-amber-700 dark:text-amber-300">Investment Multiplier (K)</p>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{econStats.multiplier}×</p>
            </div>
          </div>
        </div>
      )}

      {/* 4. DAILY 5-MIN MORNING REVISION CAPSULE */}
      {activeTool === 'morning_capsule' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                4. Daily 5-Minute Morning Revision Capsule
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Bilingual exam gold-nuggets across Science, Maths, Commerce & Arts. Mark mastered for +10 Saathi Coins!
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {capsuleDoneIds.length}/{MORNING_CAPSULES.length} Mastered
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {MORNING_CAPSULES.map((c, idx) => (
              <button
                key={c.subject}
                type="button"
                onClick={() => setCapsuleIdx(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  capsuleIdx === idx
                    ? `${classTheme.accentBg} text-white`
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                #{idx + 1} · {c.subject}
              </button>
            ))}
          </div>
          <div className="p-5 rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/30 space-y-3">
            <p className="text-xs font-extrabold uppercase text-indigo-700 dark:text-indigo-300">
              {MORNING_CAPSULES[capsuleIdx].subject}
            </p>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {MORNING_CAPSULES[capsuleIdx].fact}
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              {MORNING_CAPSULES[capsuleIdx].factHi}
            </p>
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-white/80 dark:bg-slate-900/80 p-2.5 rounded-xl">
              Examiner Tip: {MORNING_CAPSULES[capsuleIdx].tip}
            </p>
            <button
              type="button"
              disabled={capsuleDoneIds.includes(capsuleIdx)}
              onClick={() => {
                setCapsuleDoneIds((prev) => [...prev, capsuleIdx]);
                onEarnCoins(10);
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-50 cursor-pointer"
            >
              {capsuleDoneIds.includes(capsuleIdx) ? 'Mastered (+10 Coins Added)' : 'Mark Capsule Mastered (+10 Coins)'}
            </button>
          </div>
        </div>
      )}

      {/* 5. EXAM HALL TIME & QUESTION SPLIT STRATEGY */}
      {activeTool === 'exam_time_split' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              5. Exam Hall Time & Section Split Strategy Calculator
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Never run out of time in Board Exams — auto-plan minutes per section plus a final revision buffer.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Total Exam Duration (mins)', val: examMinutes, set: setExamMinutes },
              { label: 'MCQs (1-Mark)', val: mcqCount, set: setMcqCount },
              { label: 'Short Answer Questions', val: shortCount, set: setShortCount },
              { label: 'Long Answer / Case Questions', val: longCount, set: setLongCount },
            ].map((item) => (
              <label key={item.label} className="text-xs font-semibold text-slate-700 dark:text-slate-300 space-y-1">
                <span>{item.label}</span>
                <input
                  type="number"
                  min={0}
                  value={item.val}
                  onChange={(e) => item.set(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono"
                />
              </label>
            ))}
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800">
              <p className="text-xs font-bold text-cyan-700 dark:text-cyan-300">MCQs Section</p>
              <p className="text-xl font-extrabold mt-1">{timePlan.mcqMins} mins</p>
            </div>
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800">
              <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300">Short Answers</p>
              <p className="text-xl font-extrabold mt-1">{timePlan.shortMins} mins</p>
            </div>
            <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800">
              <p className="text-xs font-bold text-purple-700 dark:text-purple-300">Long / Case Studies</p>
              <p className="text-xl font-extrabold mt-1">{timePlan.longMins} mins</p>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
              <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Final Revision Check</p>
              <p className="text-xl font-extrabold mt-1">{timePlan.revisionBuffer} mins</p>
            </div>
          </div>
        </div>
      )}

      {/* 6. NCERT EXACT KEYWORD HIGHLIGHTER */}
      {activeTool === 'ncert_keywords' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                6. NCERT Exact Board Keyword & Definition Bank
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Examiners check underlined NCERT keywords first — revise high-scoring terms across streams.
              </p>
            </div>
            <input
              type="text"
              value={kwSearch}
              onChange={(e) => setKwSearch(e.target.value)}
              placeholder="Search Physics, Goodwill, Federalism..."
              className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs w-full sm:w-64"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredKeywords.map((item) => (
              <div
                key={item.term}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-2"
              >
                <p className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">{item.subject}</p>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">{item.term}</h4>
                <div className="flex flex-wrap gap-1.5">
                  {item.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[11px] font-bold"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.sentence}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. PERCENTAGE, CGPA & GOAL MARKS CALCULATOR */}
      {activeTool === 'percentage_cgpa' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              7. Board Percentage, CGPA & Target Marks Calculator
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Enter marks out of 100 for 5 subjects to get instant Percentage, CBSE CGPA (÷ 9.5) & marks needed for your target.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
            {marks.map((m, idx) => (
              <label key={idx} className="text-xs font-semibold text-slate-700 dark:text-slate-300 space-y-1">
                <span>Subject {idx + 1}</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={m}
                  onChange={(e) => {
                    const v = Math.min(100, Math.max(0, Number(e.target.value) || 0));
                    setMarks((prev) => prev.map((x, i) => (i === idx ? v : x)));
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono"
                />
              </label>
            ))}
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 space-y-1">
              <span>Goal %</span>
              <input
                type="number"
                min={50}
                max={100}
                value={targetPct}
                onChange={(e) => setTargetPct(Math.min(100, Math.max(1, Number(e.target.value) || 90)))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono"
              />
            </label>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800">
              <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300">Total Score</p>
              <p className="text-xl font-extrabold mt-1">
                {marksSummary.total} / {marksSummary.maxTotal}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
              <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Percentage</p>
              <p className="text-xl font-extrabold mt-1">{marksSummary.pct}%</p>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
              <p className="text-xs font-bold text-amber-700 dark:text-amber-300">Approx CGPA</p>
              <p className="text-xl font-extrabold mt-1">{marksSummary.cgpa}</p>
            </div>
            <div className="p-4 rounded-2xl bg-violet-50 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-800">
              <p className="text-xs font-bold text-violet-700 dark:text-violet-300">{marksSummary.division}</p>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-1">
                {marksSummary.needed === 0
                  ? `Already above ${targetPct}% target!`
                  : `Need +${marksSummary.needed} more marks for ${targetPct}%`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 8. SMART WEAK-CHAPTER PRIORITY MATRIX */}
      {activeTool === 'priority_matrix' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              8. Smart Chapter Study Priority Matrix (Weightage vs Confidence)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Add your chapters with exam marks weightage and confidence (1–5) to auto-rank what to revise first.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <input
              type="text"
              value={newChapName}
              onChange={(e) => setNewChapName(e.target.value)}
              placeholder="Chapter name..."
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:col-span-2"
            />
            <input
              type="number"
              min={1}
              max={30}
              value={newChapWeight}
              onChange={(e) => setNewChapWeight(Number(e.target.value) || 5)}
              placeholder="Marks Weightage"
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <div className="flex gap-2">
              <select
                value={newChapConf}
                onChange={(e) => setNewChapConf(Number(e.target.value))}
                className="flex-1 px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              >
                {[1, 2, 3, 4, 5].map((c) => (
                  <option key={c} value={c}>
                    Confidence {c}/5
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  if (!newChapName.trim()) return;
                  setChapters((prev) => [
                    ...prev,
                    { name: newChapName.trim(), weightage: newChapWeight, confidence: newChapConf },
                  ]);
                  setNewChapName('');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
              >
                Add
              </button>
            </div>
          </div>
          <div className="space-y-2">
            {rankedChapters.map((c, idx) => (
              <div
                key={`${c.name}-${idx}`}
                className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-950/50"
              >
                <div>
                  <span className="text-[11px] font-extrabold text-rose-600 dark:text-rose-400">
                    Priority #{idx + 1} · Urgency {c.urgency}
                  </span>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{c.name}</p>
                </div>
                <div className="flex items-center gap-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>{c.weightage} Marks</span>
                  <span>Confidence {c.confidence}/5</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. ESSAY & PARAGRAPH WORD-LIMIT METER */}
      {activeTool === 'word_limit_meter' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                9. Bilingual Essay, Letter & Analytical Paragraph Word-Limit Meter
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Practice CBSE/State Board writing within official 80, 120, 150, or 200-word limits.
              </p>
            </div>
            <div className="flex gap-1.5">
              {[80, 120, 150, 200].map((lim) => (
                <button
                  key={lim}
                  type="button"
                  onClick={() => setTargetWords(lim)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    targetWords === lim
                      ? `${classTheme.accentBg} text-white`
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {lim}w
                </button>
              ))}
            </div>
          </div>
          <textarea
            rows={5}
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            placeholder="Write your Formal Letter, Notice, Analytical Paragraph, or Hindi Nibandh here..."
            className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-800 text-xs font-bold">
            <span>
              Words: {draftStats.words} / {targetWords} · Sentences: {draftStats.sentences}
            </span>
            <span className="text-indigo-700 dark:text-indigo-300">{draftStats.status}</span>
          </div>
        </div>
      )}

      {/* 10. BOARD PRACTICAL, PROJECT & VIVA CHECKLIST TRACKER */}
      {activeTool === 'practical_checklist' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                10. Board Practical File, Project & Internal Marks (20/30) Tracker
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Saved automatically — ensure 100% readiness before your external examiner viva!
              </p>
            </div>
            <span className="px-3 py-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
              {practicalDoneCount}/{practicalItems.length} Completed
            </span>
          </div>
          <div className="space-y-2.5">
            {practicalItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setPracticalItems((prev) =>
                    prev.map((x) => (x.id === item.id ? { ...x, done: !x.done } : x))
                  )
                }
                className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/70 cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <CheckCircle2
                    className={`w-5 h-5 shrink-0 ${
                      item.done ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'
                    }`}
                  />
                  <span
                    className={`text-xs sm:text-sm font-semibold ${
                      item.done ? 'line-through text-slate-400' : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {item.label}
                  </span>
                </span>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 shrink-0">
                  {item.marks}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
