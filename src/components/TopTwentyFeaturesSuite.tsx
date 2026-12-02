import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  FlaskConical,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  BLURTING_TOPICS,
  DISEASES_MATRIX,
  ENGLISH_ERROR_ARENA,
  EVERYDAY_SALTS_DATA,
  HINDI_DRILL_MCQS,
  HINDI_SCORING_BANK,
  OLYMPIAD_IQ_BANK,
  SMART_MNEMONICS,
  TOP_TWENTY_TOOLS,
  UNSEEN_PASSAGES,
  type TopTwentyCategory,
} from '../data/topTwentyData.ts';
import type { ClassTheme, FeatureDeepLink } from '../types.ts';

interface TopTwentyFeaturesSuiteProps {
  classTheme: ClassTheme;
  onEarnCoins: (amount: number) => void;
  deepLink?: FeatureDeepLink | null;
}

const CAT_LABELS: Array<{ id: TopTwentyCategory; label: string }> = [
  { id: 'all', label: 'All 20 Top Features' },
  { id: 'exam', label: 'Exam & Revision (1–5)' },
  { id: 'stem', label: 'Maths & Physics (6–10)' },
  { id: 'bio_tricks', label: 'Bio & Mnemonics (11–15)' },
  { id: 'lang_iq', label: 'Languages & IQ (16–20)' },
];

export const TopTwentyFeaturesSuite: React.FC<TopTwentyFeaturesSuiteProps> = ({
  classTheme,
  onEarnCoins,
  deepLink,
}) => {
  const [category, setCategory] = useState<TopTwentyCategory>('all');
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState<number>(1);

  useEffect(() => {
    if (deepLink?.numericId && TOP_TWENTY_TOOLS.some((t) => t.id === deepLink.numericId)) {
      setCategory('all');
      setSearch('');
      setActiveId(deepLink.numericId);
    }
  }, [deepLink]);

  const visibleTools = TOP_TWENTY_TOOLS.filter((t) => {
    const matchCat = category === 'all' || t.category === category;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q || t.title.toLowerCase().includes(q) || t.subtitle.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const activeTool = TOP_TWENTY_TOOLS.find((t) => t.id === activeId) || TOP_TWENTY_TOOLS[0];

  // Tool 1: Board Marks-Booster Answer Evaluator
  const [boardMarksTarget, setBoardMarksTarget] = useState<2 | 3 | 5>(5);
  const [answerDraft, setAnswerDraft] = useState(
    'According to Ohm’s Law, at constant temperature, the current (I) flowing through a metallic conductor is directly proportional to the potential difference (V) across its ends.\nFormula: V = I × R\nSI Unit of Resistance: Ohm (Ω)\nGraph: Straight line passing through origin (V vs I).'
  );
  const [hasDiagram, setHasDiagram] = useState(true);
  const [hasFormula, setHasFormula] = useState(true);
  const [hasSubheadings, setHasSubheadings] = useState(true);

  const wordCount = answerDraft.trim() ? answerDraft.trim().split(/\s+/).length : 0;
  const targetWordMin = boardMarksTarget === 5 ? 80 : boardMarksTarget === 3 ? 45 : 25;
  const lengthScore = Math.min(40, Math.round((wordCount / targetWordMin) * 40));
  const structScore = (hasDiagram ? 20 : 0) + (hasFormula ? 20 : 0) + (hasSubheadings ? 20 : 0);
  const examinerScorePct = Math.min(100, lengthScore + structScore);

  // Tool 2: Active Recall Blurting Method
  const [blurtIdx, setBlurtIdx] = useState(0);
  const [blurtHidden, setBlurtHidden] = useState(false);
  const [blurtInput, setBlurtInput] = useState('');
  const [blurtChecked, setBlurtChecked] = useState(false);
  const activeBlurt = BLURTING_TOPICS[blurtIdx] || BLURTING_TOPICS[0];
  const matchedKeywords = activeBlurt.keywords.filter((kw) =>
    blurtInput.toLowerCase().includes(kw.toLowerCase())
  );

  // Tool 3: Smart Revision Flash-Note Exporter
  const [noteCardTitle, setNoteCardTitle] = useState('Newton’s Second Law of Motion');
  const [noteCardFormula, setNoteCardFormula] = useState('F = dp/dt = m · a  (SI Unit: Newton, N)');
  const [noteCardBody, setNoteCardBody] = useState(
    'Rate of change of momentum is directly proportional to applied unbalanced force and takes place in the direction of force.'
  );
  const [noteCardStyle, setNoteCardStyle] = useState<'sky' | 'emerald' | 'amber' | 'rose'>('sky');

  // Tool 4: Exam Syllabus Pace & Buffer Planner
  const [chaptersLeft, setChaptersLeft] = useState(24);
  const [daysLeft, setDaysLeft] = useState(40);
  const [mockReserveDays, setMockReserveDays] = useState(8);
  const studyDaysAvailable = Math.max(1, daysLeft - mockReserveDays);
  const chaptersPerDay = (chaptersLeft / studyDaysAvailable).toFixed(2);

  // Tool 5: Negative Marking (+4/-1) Accuracy Sim
  const [totalAttempted, setTotalAttempted] = useState(60);
  const [accuracyPct, setAccuracyPct] = useState(75);
  const correctQ = Math.round((totalAttempted * accuracyPct) / 100);
  const wrongQ = totalAttempted - correctQ;
  const netScoreJee = correctQ * 4 - wrongQ * 1;
  const maxScoreJee = totalAttempted * 4;

  // Tool 6: Linear Equations 2-Variable Solver & SVG Line Plotter
  const [a1, setA1] = useState(2);
  const [b1, setB1] = useState(1);
  const [c1, setC1] = useState(5);
  const [a2, setA2] = useState(1);
  const [b2, setB2] = useState(-1);
  const [c2, setC2] = useState(1);
  const det = a1 * b2 - a2 * b1;
  const xSol = det !== 0 ? (c1 * b2 - c2 * b1) / det : null;
  const ySol = det !== 0 ? (a1 * c2 - a2 * c1) / det : null;
  const lineRelation =
    det !== 0
      ? 'Unique Intersecting Solution'
      : a1 * c2 === a2 * c1 && b1 * c2 === b2 * c1
      ? 'Coincident Lines (Infinite Solutions)'
      : 'Parallel Lines (No Solution)';

  // Tool 7: AP & GP Series Explorer
  const [seriesType, setSeriesType] = useState<'AP' | 'GP'>('AP');
  const [firstTerm, setFirstTerm] = useState(3);
  const [stepVal, setStepVal] = useState(4);
  const [nTerms, setNTerms] = useState(6);
  const seqTerms = Array.from({ length: nTerms }, (_, i) =>
    seriesType === 'AP' ? firstTerm + i * stepVal : firstTerm * Math.pow(stepVal, i)
  );
  const seqSum = seqTerms.reduce((acc, v) => acc + v, 0);

  // Tool 8: IUPAC Organic Nomenclature Builder
  const [carbonCount, setCarbonCount] = useState(3);
  const [bondType, setBondType] = useState<'ane' | 'ene' | 'yne'>('ane');
  const [funcGroup, setFuncGroup] = useState<'none' | 'ol' | 'al' | 'one' | 'oic acid'>('ol');
  const roots = ['Meth', 'Eth', 'Prop', 'But', 'Pent', 'Hex', 'Hept', 'Oct', 'Non', 'Dec'];
  const effectiveBond = carbonCount === 1 && bondType !== 'ane' ? 'ane' : bondType;
  const stem = `${roots[carbonCount - 1]}${funcGroup === 'none' ? effectiveBond : effectiveBond.slice(0, 2)}`;
  const iupacName =
    funcGroup === 'none'
      ? stem
      : funcGroup === 'one' && carbonCount < 3
      ? `${roots[carbonCount - 1]}ane (ketone requires ≥ 3 carbons)`
      : `${stem}-${funcGroup}`;

  // Tool 9: Circuit Equivalent Resistance Lab
  const [circuitMode, setCircuitMode] = useState<'series' | 'parallel' | 'mixed'>('parallel');
  const [r1, setR1] = useState(6);
  const [r2, setR2] = useState(3);
  const [r3, setR3] = useState(4);
  const [battV, setBattV] = useState(12);
  const rEq =
    circuitMode === 'series'
      ? r1 + r2 + r3
      : circuitMode === 'parallel'
      ? 1 / (1 / r1 + 1 / r2 + 1 / r3)
      : (r1 * r2) / (r1 + r2) + r3;
  const circuitCurrent = battV / Math.max(0.01, rEq);
  const circuitPower = battV * circuitCurrent;

  // Tool 10: Household Electric Bill (kWh) Calculator
  const [fanQty, setFanQty] = useState(2);
  const [fanHours, setFanHours] = useState(10);
  const [bulbQty, setBulbQty] = useState(4);
  const [bulbHours, setBulbHours] = useState(6);
  const [fridgeHours, setFridgeHours] = useState(12);
  const [tariff, setTariff] = useState(7);
  const dailyWh = fanQty * 75 * fanHours + bulbQty * 12 * bulbHours + 180 * fridgeHours;
  const monthlyKwh = (dailyWh / 1000) * 30;
  const monthlyBillInr = monthlyKwh * tariff;

  // Tool 12: ABO Blood Group Compatibility Lab
  const bloodGroups = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'] as const;
  const [donorBg, setDonorBg] = useState<(typeof bloodGroups)[number]>('O-');
  const [recipientBg, setRecipientBg] = useState<(typeof bloodGroups)[number]>('AB+');
  const canDonate = (donor: string, recipient: string) => {
    const dRh = donor.endsWith('+');
    const rRh = recipient.endsWith('+');
    if (dRh && !rRh) return false;
    const dAbo = donor.replace(/[+-]/, '');
    const rAbo = recipient.replace(/[+-]/, '');
    if (dAbo === 'O') return true;
    if (rAbo === 'AB') return true;
    return dAbo === rAbo;
  };
  const transfusionSafe = canDonate(donorBg, recipientBg);

  // Tool 13: Microbes & Deficiency Filter
  const [diseaseFilter, setDiseaseFilter] = useState('');

  // Tool 14: Ecology 10% Energy Pyramid Lab
  const [producerEnergyKj, setProducerEnergyKj] = useState(10000);

  // Tool 16: Unseen Passage WPM Speed Reader
  const [passageIdx, setPassageIdx] = useState(0);
  const [readingStart, setReadingStart] = useState<number | null>(null);
  const [readingWpm, setReadingWpm] = useState<number | null>(null);
  const [passageAnswers, setPassageAnswers] = useState<Record<number, number>>({});
  const activePassage = UNSEEN_PASSAGES[passageIdx] || UNSEEN_PASSAGES[0];

  // Tool 17: Hindi Drill Quiz
  const [hindiFilter, setHindiFilter] = useState('');
  const [hindiQuizIdx, setHindiQuizIdx] = useState(0);
  const [hindiPick, setHindiPick] = useState<number | null>(null);

  // Tool 18: English Error Spotting
  const [errPicks, setErrPicks] = useState<Record<string, number>>({});

  // Tool 19: ASCII / Binary / Hex Inspector
  const [asciiInput, setAsciiInput] = useState('Saathi2026');

  // Tool 20: 60s Olympiad Logical Reasoning Sprint
  const [iqRunning, setIqRunning] = useState(false);
  const [iqSecs, setIqSecs] = useState(60);
  const [iqIdx, setIqIdx] = useState(0);
  const [iqScore, setIqScore] = useState(0);
  const [iqPicked, setIqPicked] = useState<number | null>(null);

  useEffect(() => {
    if (!iqRunning) return;
    const timer = setInterval(() => {
      setIqSecs((prev) => {
        if (prev <= 1) {
          setIqRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [iqRunning]);

  const toXY = (val: number) => 120 + val * 14;
  const buildLineCoords = (a: number, b: number, c: number) => {
    if (Math.abs(b) > 0.01) {
      const yL = (c - a * -7) / b;
      const yR = (c - a * 7) / b;
      return { x1: toXY(-7), y1: 120 - yL * 14, x2: toXY(7), y2: 120 - yR * 14 };
    }
    const xConst = Math.abs(a) > 0.01 ? c / a : 0;
    return { x1: toXY(xConst), y1: 10, x2: toXY(xConst), y2: 230 };
  };
  const line1 = buildLineCoords(a1, b1, c1);
  const line2 = buildLineCoords(a2, b2, c2);

  const exportCardTxt = () => {
    const content = `${noteCardTitle}\n${'='.repeat(noteCardTitle.length)}\nFormula: ${noteCardFormula}\n\nSummary:\n${noteCardBody}\n\n-- Exported from Educations Saathi (DEVELOPED BY: ABHISHEK YADAV)`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${noteCardTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`p-6 rounded-3xl bg-gradient-to-r ${classTheme.heroGradient} text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4`}>
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-white/85 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>20 Top High-Impact Student Helpers</span>
          </p>
          <h2 className="text-2xl font-extrabold">20 Top Educational Boosters Lab</h2>
          <p className="text-xs text-white/90">
            Board Answer Evaluator, Blurting Recall, Equation Graphers, Circuit Workbench, Mnemonics, Blood Lab, Hindi/English & Olympiad Sprints.
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-white/75 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search any of 20 features..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/20 border border-white/30 text-xs font-semibold text-white placeholder:text-white/75 focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {CAT_LABELS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              category === cat.id
                ? `${classTheme.accentBg} text-white shadow-sm`
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar Selector */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1.5 max-h-[600px] overflow-y-auto">
          {visibleTools.map((tool) => {
            const active = tool.id === activeTool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setActiveId(tool.id)}
                className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? `bg-gradient-to-r ${classTheme.heroGradient} text-white border-transparent shadow-sm`
                    : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                }`}
              >
                <p className={`text-xs font-bold ${active ? 'text-white' : 'text-slate-900 dark:text-slate-100'}`}>
                  {tool.title}
                </p>
                <p className={`text-[11px] mt-0.5 ${active ? 'text-white/85' : 'text-slate-500 dark:text-slate-400'}`}>
                  {tool.subtitle}
                </p>
              </button>
            );
          })}
        </aside>

        {/* Interactive Stage */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              {activeTool.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {activeTool.subtitle}
            </p>
          </div>

          {/* 1: Board Marks-Booster Answer Evaluator */}
          {activeTool.id === 1 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Question Weightage:</span>
                {([2, 3, 5] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setBoardMarksTarget(m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      boardMarksTarget === m ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                  >
                    {m}-Mark Question (Target {m === 5 ? '80+' : m === 3 ? '45+' : '25+'} words)
                  </button>
                ))}
              </div>
              <textarea
                rows={5}
                value={answerDraft}
                onChange={(e) => setAnswerDraft(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs leading-relaxed"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                {[
                  { label: 'Labeled Diagram / Graph Included', checked: hasDiagram, set: setHasDiagram },
                  { label: 'Formula & SI Units Highlighted', checked: hasFormula, set: setHasFormula },
                  { label: 'Bullet Points & Keywords Underlined', checked: hasSubheadings, set: setHasSubheadings },
                ].map((c) => (
                  <label key={c.label} className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                    <input type="checkbox" checked={c.checked} onChange={(e) => c.set(e.target.checked)} className="accent-emerald-600" />
                    <span className="font-medium">{c.label}</span>
                  </label>
                ))}
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Word Count: <strong className="tabular-nums">{wordCount}</strong> / {targetWordMin} words target</p>
                  <p className="text-xl font-extrabold tabular-nums text-emerald-700 dark:text-emerald-300 mt-0.5">
                    Examiner Presentation Score: {examinerScorePct}%
                  </p>
                </div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {examinerScorePct >= 85 ? 'Topper Answer Ready!' : 'Add diagram, formula & clear bullets to hit 95%+'}
                </span>
              </div>
            </div>
          )}

          {/* 2: Active Recall Blurting Method */}
          {activeTool.id === 2 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {BLURTING_TOPICS.map((bt, idx) => (
                  <button
                    key={bt.id}
                    type="button"
                    onClick={() => {
                      setBlurtIdx(idx);
                      setBlurtHidden(false);
                      setBlurtInput('');
                      setBlurtChecked(false);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      blurtIdx === idx ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                  >
                    {bt.title}
                  </button>
                ))}
              </div>

              {!blurtHidden ? (
                <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 space-y-3">
                  <p className="text-xs font-bold text-sky-800 dark:text-sky-200">Step 1: Read & Memorize Key Concepts</p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{activeBlurt.notes}</p>
                  <button
                    type="button"
                    onClick={() => setBlurtHidden(true)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
                  >
                    Hide Notes & Start Blurting from Memory →
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Step 2: Write everything you recall without peeking</p>
                    <button type="button" onClick={() => setBlurtHidden(false)} className="text-xs text-indigo-600 font-semibold cursor-pointer">
                      Peek Original Notes
                    </button>
                  </div>
                  <textarea
                    rows={4}
                    value={blurtInput}
                    onChange={(e) => setBlurtInput(e.target.value)}
                    placeholder="Type all key terms, laws, equations, dates from memory..."
                    className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setBlurtChecked(true);
                      if (matchedKeywords.length >= 3) onEarnCoins(15);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white cursor-pointer"
                  >
                    Check Recall Score
                  </button>
                  {blurtChecked && (
                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                      <p className="font-bold text-emerald-600 tabular-nums">
                        Matched {matchedKeywords.length} / {activeBlurt.keywords.length} Core Keywords {matchedKeywords.length >= 3 ? '(+15 Saathi Coins!)' : ''}
                      </p>
                      <p className="text-slate-600 dark:text-slate-400">
                        All Target Keywords: {activeBlurt.keywords.join(' · ')}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 3: Smart Revision Flash-Note Exporter */}
          {activeTool.id === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input
                  type="text"
                  value={noteCardTitle}
                  onChange={(e) => setNoteCardTitle(e.target.value)}
                  placeholder="Card Title"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold"
                />
                <input
                  type="text"
                  value={noteCardFormula}
                  onChange={(e) => setNoteCardFormula(e.target.value)}
                  placeholder="Key Formula / Equation"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
                />
              </div>
              <textarea
                rows={3}
                value={noteCardBody}
                onChange={(e) => setNoteCardBody(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-2">
                  {(['sky', 'emerald', 'amber', 'rose'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setNoteCardStyle(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize cursor-pointer ${
                        noteCardStyle === st ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={exportCardTxt}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Revision Card (.txt)</span>
                </button>
              </div>
              <div
                className={`p-5 rounded-2xl border space-y-2 ${
                  noteCardStyle === 'emerald'
                    ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                    : noteCardStyle === 'amber'
                    ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800'
                    : noteCardStyle === 'rose'
                    ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
                    : 'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800'
                }`}
              >
                <p className="text-base font-extrabold text-slate-900 dark:text-slate-100">{noteCardTitle}</p>
                <p className="font-mono text-xs font-bold px-3 py-1.5 rounded-lg bg-white/80 dark:bg-slate-900/70 w-fit">{noteCardFormula}</p>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{noteCardBody}</p>
              </div>
            </div>
          )}

          {/* 4: Exam Syllabus Pace & Buffer Planner */}
          {activeTool.id === 4 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <label className="space-y-1">
                  <span className="font-bold">Chapters Left: {chaptersLeft}</span>
                  <input type="range" min={1} max={80} value={chaptersLeft} onChange={(e) => setChaptersLeft(Number(e.target.value))} className="w-full" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">Days to Exam: {daysLeft} d</span>
                  <input type="range" min={5} max={180} value={daysLeft} onChange={(e) => setDaysLeft(Number(e.target.value))} className="w-full" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">Mock & Buffer Reserve: {mockReserveDays} d</span>
                  <input type="range" min={0} max={Math.max(0, daysLeft - 1)} value={mockReserveDays} onChange={(e) => setMockReserveDays(Number(e.target.value))} className="w-full" />
                </label>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800">
                  <p className="text-xs text-slate-500">Active Study Days</p>
                  <p className="text-2xl font-extrabold tabular-nums text-indigo-700 dark:text-indigo-300">{studyDaysAvailable}d</p>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                  <p className="text-xs text-slate-500">Required Pace</p>
                  <p className="text-2xl font-extrabold tabular-nums text-emerald-700 dark:text-emerald-300">{chaptersPerDay}/day</p>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                  <p className="text-xs text-slate-500">Weekly Target</p>
                  <p className="text-2xl font-extrabold tabular-nums text-amber-700 dark:text-amber-300">{(Number(chaptersPerDay) * 7).toFixed(1)} ch</p>
                </div>
              </div>
            </div>
          )}

          {/* 5: Negative Marking Accuracy Sim */}
          {activeTool.id === 5 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <label className="space-y-1">
                  <span className="font-bold">Questions Attempted: {totalAttempted}</span>
                  <input type="range" min={10} max={90} value={totalAttempted} onChange={(e) => setTotalAttempted(Number(e.target.value))} className="w-full" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">Accuracy Rate: {accuracyPct}%</span>
                  <input type="range" min={20} max={100} value={accuracyPct} onChange={(e) => setAccuracyPct(Number(e.target.value))} className="w-full" />
                </label>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30">
                  <p className="text-[11px] text-slate-500">Correct (+4)</p>
                  <p className="text-xl font-extrabold tabular-nums text-emerald-600">{correctQ}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30">
                  <p className="text-[11px] text-slate-500">Wrong (-1)</p>
                  <p className="text-xl font-extrabold tabular-nums text-rose-600">{wrongQ}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/30">
                  <p className="text-[11px] text-slate-500">Net Score (+4/-1)</p>
                  <p className="text-xl font-extrabold tabular-nums text-indigo-700 dark:text-indigo-300">{netScoreJee} / {maxScoreJee}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30">
                  <p className="text-[11px] text-slate-500">Board (No Neg)</p>
                  <p className="text-xl font-extrabold tabular-nums text-amber-700 dark:text-amber-300">{accuracyPct}%</p>
                </div>
              </div>
            </div>
          )}

          {/* 6: Linear Equations 2-Variable Solver & Grapher */}
          {activeTool.id === 6 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-6 space-y-3 text-xs">
                <p className="font-bold text-slate-700 dark:text-slate-300">Line 1: a₁x + b₁y = c₁</p>
                <div className="grid grid-cols-3 gap-2">
                  <input type="number" value={a1} onChange={(e) => setA1(Number(e.target.value))} className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" />
                  <input type="number" value={b1} onChange={(e) => setB1(Number(e.target.value))} className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" />
                  <input type="number" value={c1} onChange={(e) => setC1(Number(e.target.value))} className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" />
                </div>
                <p className="font-bold text-slate-700 dark:text-slate-300">Line 2: a₂x + b₂y = c₂</p>
                <div className="grid grid-cols-3 gap-2">
                  <input type="number" value={a2} onChange={(e) => setA2(Number(e.target.value))} className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" />
                  <input type="number" value={b2} onChange={(e) => setB2(Number(e.target.value))} className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" />
                  <input type="number" value={c2} onChange={(e) => setC2(Number(e.target.value))} className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" />
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-1">
                  <p className="font-bold text-indigo-600 dark:text-indigo-400">{lineRelation}</p>
                  {xSol !== null && ySol !== null && (
                    <p className="font-mono font-bold tabular-nums">
                      Intersection: x = {xSol.toFixed(2)}, y = {ySol.toFixed(2)}
                    </p>
                  )}
                </div>
              </div>
              <div className="md:col-span-6 flex justify-center">
                <svg viewBox="0 0 240 240" className="w-full max-w-[240px] aspect-square rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                  <line x1="120" y1="0" x2="120" y2="240" stroke="#94a3b8" strokeWidth="1" />
                  <line x1="0" y1="120" x2="240" y2="120" stroke="#94a3b8" strokeWidth="1" />
                  <line x1={line1.x1} y1={line1.y1} x2={line1.x2} y2={line1.y2} stroke="#2563eb" strokeWidth="2.5" />
                  <line x1={line2.x1} y1={line2.y1} x2={line2.x2} y2={line2.y2} stroke="#e11d48" strokeWidth="2.5" />
                  {xSol !== null && ySol !== null && (
                    <circle cx={120 + xSol * 14} cy={120 - ySol * 14} r="5" fill="#10b981" />
                  )}
                </svg>
              </div>
            </div>
          )}

          {/* 7: AP & GP Sequence Explorer */}
          {activeTool.id === 7 && (
            <div className="space-y-4">
              <div className="flex gap-2">
                {(['AP', 'GP'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSeriesType(t)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                      seriesType === t ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                  >
                    {t === 'AP' ? 'Arithmetic Progression (AP)' : 'Geometric Progression (GP)'}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <label className="space-y-1">
                  <span className="font-bold">First Term (a)</span>
                  <input type="number" value={firstTerm} onChange={(e) => setFirstTerm(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">{seriesType === 'AP' ? 'Common Diff (d)' : 'Common Ratio (r)'}</span>
                  <input type="number" value={stepVal} onChange={(e) => setStepVal(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">Terms (n: 1–12)</span>
                  <input type="number" min={1} max={12} value={nTerms} onChange={(e) => setNTerms(Math.min(12, Math.max(1, Number(e.target.value) || 1)))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" />
                </label>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-2 text-xs">
                <p className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  Sequence: {seqTerms.map((v) => Number(v.toFixed(2))).join(', ')}
                </p>
                <p className="font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  nth Term (aₙ) = {seqTerms[seqTerms.length - 1]?.toFixed(2)} · Sum (Sₙ) = {seqSum.toFixed(2)}
                </p>
              </div>
            </div>
          )}

          {/* 8: IUPAC Organic Nomenclature Builder */}
          {activeTool.id === 8 && (
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="space-y-1">
                  <span className="font-bold">Carbons: C{carbonCount} ({roots[carbonCount - 1]}-)</span>
                  <input type="range" min={1} max={10} value={carbonCount} onChange={(e) => setCarbonCount(Number(e.target.value))} className="w-full" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">Carbon Bond</span>
                  <select value={bondType} onChange={(e) => setBondType(e.target.value as 'ane' | 'ene' | 'yne')} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                    <option value="ane">Single Bond (-ane · Alkane)</option>
                    <option value="ene">Double Bond (-ene · Alkene)</option>
                    <option value="yne">Triple Bond (-yne · Alkyne)</option>
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="font-bold">Functional Group</span>
                  <select value={funcGroup} onChange={(e) => setFuncGroup(e.target.value as 'none' | 'ol' | 'al' | 'one' | 'oic acid')} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                    <option value="none">Hydrocarbon Only</option>
                    <option value="ol">-OH Alcohol (-ol)</option>
                    <option value="al">-CHO Aldehyde (-al)</option>
                    <option value="one">-CO- Ketone (-one)</option>
                    <option value="oic acid">-COOH Carboxylic (-oic acid)</option>
                  </select>
                </label>
              </div>
              <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-1">
                <p className="text-slate-500">Generated IUPAC Name</p>
                <p className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">{iupacName}</p>
              </div>
            </div>
          )}

          {/* 9: Circuit Equivalent Resistance Lab */}
          {activeTool.id === 9 && (
            <div className="space-y-4 text-xs">
              <div className="flex flex-wrap gap-2">
                {(['series', 'parallel', 'mixed'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setCircuitMode(m)}
                    className={`px-3.5 py-2 rounded-xl font-bold capitalize cursor-pointer ${
                      circuitMode === m ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                  >
                    {m === 'mixed' ? 'Mixed (R1||R2) + R3' : `${m} Circuit`}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <label className="space-y-1">
                  <span className="font-bold">R₁: {r1} Ω</span>
                  <input type="range" min={1} max={30} value={r1} onChange={(e) => setR1(Number(e.target.value))} className="w-full" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">R₂: {r2} Ω</span>
                  <input type="range" min={1} max={30} value={r2} onChange={(e) => setR2(Number(e.target.value))} className="w-full" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">R₃: {r3} Ω</span>
                  <input type="range" min={1} max={30} value={r3} onChange={(e) => setR3(Number(e.target.value))} className="w-full" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">Battery V: {battV} V</span>
                  <input type="range" min={2} max={48} value={battV} onChange={(e) => setBattV(Number(e.target.value))} className="w-full" />
                </label>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3.5 rounded-xl bg-sky-50 dark:bg-sky-950/30">
                  <p className="text-slate-500">Equivalent R_eq</p>
                  <p className="text-xl font-extrabold tabular-nums text-sky-700 dark:text-sky-300">{rEq.toFixed(2)} Ω</p>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30">
                  <p className="text-slate-500">Total Current (I = V/R)</p>
                  <p className="text-xl font-extrabold tabular-nums text-emerald-700 dark:text-emerald-300">{circuitCurrent.toFixed(2)} A</p>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30">
                  <p className="text-slate-500">Total Power (P = VI)</p>
                  <p className="text-xl font-extrabold tabular-nums text-amber-700 dark:text-amber-300">{circuitPower.toFixed(1)} W</p>
                </div>
              </div>
            </div>
          )}

          {/* 10: Household Electric Bill (kWh) Calc */}
          {activeTool.id === 10 && (
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <label className="space-y-1">
                  <span className="font-bold">Fans (75W each): {fanQty}</span>
                  <input type="range" min={0} max={8} value={fanQty} onChange={(e) => setFanQty(Number(e.target.value))} className="w-full" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">Fan Hours/Day: {fanHours}h</span>
                  <input type="range" min={1} max={24} value={fanHours} onChange={(e) => setFanHours(Number(e.target.value))} className="w-full" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">LED Bulbs (12W): {bulbQty}</span>
                  <input type="range" min={0} max={15} value={bulbQty} onChange={(e) => setBulbQty(Number(e.target.value))} className="w-full" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">LED Hours/Day: {bulbHours}h</span>
                  <input type="range" min={1} max={16} value={bulbHours} onChange={(e) => setBulbHours(Number(e.target.value))} className="w-full" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">Fridge 180W Hours: {fridgeHours}h</span>
                  <input type="range" min={0} max={24} value={fridgeHours} onChange={(e) => setFridgeHours(Number(e.target.value))} className="w-full" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold">Tariff (₹/kWh): ₹{tariff}</span>
                  <input type="range" min={3} max={15} value={tariff} onChange={(e) => setTariff(Number(e.target.value))} className="w-full" />
                </label>
              </div>
              <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 flex flex-wrap justify-between items-center gap-3">
                <div>
                  <p className="text-slate-500">Monthly Consumption (30 Days)</p>
                  <p className="text-xl font-extrabold tabular-nums text-indigo-700 dark:text-indigo-300">{monthlyKwh.toFixed(1)} kWh (Units)</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-500">Estimated Monthly Electricity Bill</p>
                  <p className="text-2xl font-extrabold tabular-nums text-emerald-600">₹{monthlyBillInr.toFixed(0)}</p>
                </div>
              </div>
            </div>
          )}

          {/* 11: Science & SST Smart Mnemonics Vault */}
          {activeTool.id === 11 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {SMART_MNEMONICS.map((m) => (
                <div key={m.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-1.5">
                  <p className="font-bold text-indigo-600 dark:text-indigo-400">{m.subject} · {m.topic}</p>
                  <p className="font-extrabold text-slate-900 dark:text-slate-100">“{m.trick}”</p>
                  <p className="text-slate-600 dark:text-slate-400">{m.mapping}</p>
                </div>
              ))}
            </div>
          )}

          {/* 12: ABO Blood Group Transfusion Checker */}
          {activeTool.id === 12 && (
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1">
                  <span className="font-bold">Donor Blood Group</span>
                  <select value={donorBg} onChange={(e) => setDonorBg(e.target.value as (typeof bloodGroups)[number])} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold">
                    {bloodGroups.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="font-bold">Recipient Blood Group</span>
                  <select value={recipientBg} onChange={(e) => setRecipientBg(e.target.value as (typeof bloodGroups)[number])} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold">
                    {bloodGroups.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
                  </select>
                </label>
              </div>
              <div className={`p-5 rounded-2xl border ${transfusionSafe ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800' : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'}`}>
                <p className={`text-lg font-extrabold ${transfusionSafe ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
                  {transfusionSafe ? `Compatible: ${donorBg} can safely donate RBCs to ${recipientBg}` : `Incompatible: ${donorBg} triggers agglutination in ${recipientBg}`}
                </p>
                <p className="text-slate-600 dark:text-slate-400 mt-1">
                  Universal RBC Donor: O- (zero A, B, Rh antigens) · Universal Recipient: AB+ (zero anti-A, anti-B, anti-Rh antibodies).
                </p>
              </div>
            </div>
          )}

          {/* 13: Microbes & Deficiency Diseases Matrix */}
          {activeTool.id === 13 && (
            <div className="space-y-3 text-xs">
              <input
                type="text"
                value={diseaseFilter}
                onChange={(e) => setDiseaseFilter(e.target.value)}
                placeholder="Filter by disease, pathogen (Bacteria/Virus/Protozoa), or vaccine..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {DISEASES_MATRIX.filter((d) =>
                  !diseaseFilter.trim() ||
                  d.name.toLowerCase().includes(diseaseFilter.toLowerCase()) ||
                  d.agent.toLowerCase().includes(diseaseFilter.toLowerCase()) ||
                  d.prevention.toLowerCase().includes(diseaseFilter.toLowerCase())
                ).map((d) => (
                  <div key={d.name} className="py-2.5 flex flex-wrap justify-between gap-2">
                    <div>
                      <p className="font-bold text-slate-900 dark:text-slate-100">{d.name} <span className="font-normal text-indigo-600 dark:text-indigo-400">({d.agent})</span></p>
                      <p className="text-slate-500">Transmission: {d.vectorOrMode}</p>
                    </div>
                    <p className="font-semibold text-emerald-700 dark:text-emerald-400">{d.prevention}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 14: Ecology 10% Energy Pyramid Lab */}
          {activeTool.id === 14 && (
            <div className="space-y-4 text-xs">
              <label className="block space-y-1">
                <span className="font-bold">Sunlight Energy Captured by Producers: {producerEnergyKj.toLocaleString()} kJ</span>
                <input type="range" min={1000} max={50000} step={1000} value={producerEnergyKj} onChange={(e) => setProducerEnergyKj(Number(e.target.value))} className="w-full" />
              </label>
              <div className="space-y-2 max-w-md mx-auto">
                {[
                  { level: 'T4 · Tertiary Consumer (Eagle/Tiger)', val: producerEnergyKj * 0.001, width: 'w-2/5', bg: 'bg-rose-500' },
                  { level: 'T3 · Secondary Consumer (Frog/Snake)', val: producerEnergyKj * 0.01, width: 'w-3/5', bg: 'bg-amber-500' },
                  { level: 'T2 · Primary Consumer (Grasshopper/Deer)', val: producerEnergyKj * 0.1, width: 'w-4/5', bg: 'bg-sky-500' },
                  { level: 'T1 · Producers (Green Plants)', val: producerEnergyKj, width: 'w-full', bg: 'bg-emerald-600' },
                ].map((tier) => (
                  <div key={tier.level} className={`${tier.width} mx-auto ${tier.bg} text-white px-4 py-2.5 rounded-xl flex justify-between items-center font-bold`}>
                    <span>{tier.level}</span>
                    <span className="font-mono tabular-nums">{tier.val.toFixed(1)} kJ</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 15: Acid, Base & Everyday Salts Explorer */}
          {activeTool.id === 15 && (
            <div className="space-y-3 text-xs">
              {EVERYDAY_SALTS_DATA.map((salt) => (
                <div key={salt.name} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                      <FlaskConical className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{salt.name}</span>
                    </p>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{salt.formula} · {salt.ph}</span>
                  </div>
                  <p className="font-mono text-[11px] bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 rounded-lg">{salt.prep}</p>
                  <p className="text-slate-600 dark:text-slate-400">{salt.uses}</p>
                </div>
              ))}
            </div>
          )}

          {/* 16: Unseen Passage WPM Speed Reader */}
          {activeTool.id === 16 && (
            <div className="space-y-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-2">
                  {UNSEEN_PASSAGES.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setPassageIdx(idx);
                        setReadingStart(Date.now());
                        setReadingWpm(null);
                        setPassageAnswers({});
                      }}
                      className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer ${
                        passageIdx === idx ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'
                      }`}
                    >
                      {p.title}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const start = readingStart || Date.now() - 15000;
                    const secs = Math.max(3, (Date.now() - start) / 1000);
                    const words = activePassage.text.split(/\s+/).length;
                    setReadingWpm(Math.round((words / secs) * 60));
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold cursor-pointer"
                >
                  Finish Reading & Check WPM
                </button>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 leading-relaxed text-slate-800 dark:text-slate-200 flex gap-2">
                <BookOpen className="w-4 h-4 shrink-0 mt-0.5 text-indigo-600" />
                <p>{activePassage.text}</p>
              </div>
              {readingWpm !== null && (
                <p className="font-bold text-emerald-600 tabular-nums">
                  Your Reading Speed: {readingWpm} WPM (Words Per Minute)
                </p>
              )}
              <div className="space-y-3">
                {activePassage.questions.map((q, qi) => (
                  <div key={q.q} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                    <p className="font-bold">{qi + 1}. {q.q}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oi) => {
                        const picked = passageAnswers[qi];
                        const isChosen = picked === oi;
                        const isRight = oi === q.ans;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setPassageAnswers((prev) => ({ ...prev, [qi]: oi }));
                              if (picked === undefined && isRight) onEarnCoins(10);
                            }}
                            className={`text-left px-3 py-2 rounded-lg border cursor-pointer ${
                              picked !== undefined
                                ? isRight
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200 font-bold'
                                  : isChosen
                                  ? 'bg-rose-50 border-rose-400 text-rose-700'
                                  : 'border-slate-200 dark:border-slate-700'
                                : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 17: Hindi Muhavare, Paryayvachi & Vilom */}
          {activeTool.id === 17 && (
            <div className="space-y-4 text-xs">
              <input
                type="text"
                value={hindiFilter}
                onChange={(e) => setHindiFilter(e.target.value)}
                placeholder="Search मुहावरा, पर्यायवाची, या विलोम शब्द..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto">
                {HINDI_SCORING_BANK.filter((h) =>
                  !hindiFilter.trim() ||
                  h.item.toLowerCase().includes(hindiFilter.toLowerCase()) ||
                  h.meaning.toLowerCase().includes(hindiFilter.toLowerCase())
                ).map((h) => (
                  <div key={h.item} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                    <p className="font-bold text-orange-600">{h.type} · {h.item}</p>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{h.meaning}</p>
                    <p className="text-slate-500">{h.example}</p>
                  </div>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-2.5">
                <div className="flex justify-between items-center">
                  <p className="font-bold">Hindi Quick Quiz (+10 Coins)</p>
                  <button
                    type="button"
                    onClick={() => {
                      setHindiQuizIdx((i) => (i + 1) % HINDI_DRILL_MCQS.length);
                      setHindiPick(null);
                    }}
                    className="text-indigo-600 font-bold cursor-pointer"
                  >
                    Next Question →
                  </button>
                </div>
                <p className="font-bold text-sm">{HINDI_DRILL_MCQS[hindiQuizIdx].q}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {HINDI_DRILL_MCQS[hindiQuizIdx].options.map((opt, oi) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setHindiPick(oi);
                        if (hindiPick === null && oi === HINDI_DRILL_MCQS[hindiQuizIdx].ans) onEarnCoins(10);
                      }}
                      className={`text-left px-3 py-2 rounded-lg border cursor-pointer ${
                        hindiPick !== null && oi === HINDI_DRILL_MCQS[hindiQuizIdx].ans
                          ? 'bg-emerald-100 border-emerald-400 text-emerald-900 font-bold'
                          : hindiPick === oi
                          ? 'bg-rose-100 border-rose-400 text-rose-800'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 18: English Error Spotting Grammar Arena */}
          {activeTool.id === 18 && (
            <div className="space-y-3 text-xs">
              {ENGLISH_ERROR_ARENA.map((item) => {
                const picked = errPicks[item.id];
                return (
                  <div key={item.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                    <p className="font-bold text-slate-900 dark:text-slate-100">{item.sentence}</p>
                    <div className="flex gap-2">
                      {item.options.map((opt, oi) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setErrPicks((prev) => ({ ...prev, [item.id]: oi }));
                            if (picked === undefined && oi === item.ans) onEarnCoins(10);
                          }}
                          className={`px-3.5 py-1.5 rounded-lg border font-bold cursor-pointer ${
                            picked !== undefined && oi === item.ans
                              ? 'bg-emerald-600 text-white border-transparent'
                              : picked === oi
                              ? 'bg-rose-600 text-white border-transparent'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {picked !== undefined && (
                      <p className="text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.rule}</span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 19: ASCII, Binary & Hex Text Inspector */}
          {activeTool.id === 19 && (
            <div className="space-y-4 text-xs">
              <input
                type="text"
                maxLength={24}
                value={asciiInput}
                onChange={(e) => setAsciiInput(e.target.value)}
                placeholder="Type characters to inspect ASCII / Binary / Hex..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
              />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {Array.from(asciiInput).map((ch, idx) => {
                  const code = ch.charCodeAt(0);
                  return (
                    <div key={`${ch}-${idx}`} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 font-mono space-y-1">
                      <p className="text-base font-extrabold text-indigo-600 dark:text-indigo-400">‘{ch}’</p>
                      <p>Dec: {code}</p>
                      <p>Hex: 0x{code.toString(16).toUpperCase().padStart(2, '0')}</p>
                      <p>Bin: {code.toString(2).padStart(8, '0')}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 20: 60s Olympiad Logical Reasoning Sprint */}
          {activeTool.id === 20 && (
            <div className="space-y-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono tabular-nums text-base font-extrabold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                    {iqSecs}s left
                  </span>
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <Award className="w-4 h-4" />
                    <span>Score: {iqScore}</span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIqSecs(60);
                    setIqIdx(0);
                    setIqScore(0);
                    setIqPicked(null);
                    setIqRunning(true);
                  }}
                  className={`px-4 py-2 rounded-xl font-bold text-white cursor-pointer ${classTheme.accentBg}`}
                >
                  {iqRunning ? 'Restart 60s Sprint' : 'Start 60s IQ Sprint'}
                </button>
              </div>
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <p className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  Q{iqIdx + 1}. {OLYMPIAD_IQ_BANK[iqIdx].q}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {OLYMPIAD_IQ_BANK[iqIdx].options.map((opt, oi) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        if (!iqRunning) setIqRunning(true);
                        if (iqPicked !== null) return;
                        setIqPicked(oi);
                        if (oi === OLYMPIAD_IQ_BANK[iqIdx].ans) {
                          setIqScore((s) => s + 1);
                          onEarnCoins(15);
                        }
                      }}
                      className={`text-left px-3.5 py-2.5 rounded-xl border font-semibold cursor-pointer ${
                        iqPicked !== null && oi === OLYMPIAD_IQ_BANK[iqIdx].ans
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : iqPicked === oi
                          ? 'bg-rose-50 border-rose-400 text-rose-700'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {iqPicked !== null && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <p className="text-slate-600 dark:text-slate-400">{OLYMPIAD_IQ_BANK[iqIdx].exp}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setIqIdx((i) => (i + 1) % OLYMPIAD_IQ_BANK.length);
                        setIqPicked(null);
                      }}
                      className={`px-3.5 py-1.5 rounded-lg text-white font-bold cursor-pointer ${classTheme.accentBg}`}
                    >
                      Next Puzzle →
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
