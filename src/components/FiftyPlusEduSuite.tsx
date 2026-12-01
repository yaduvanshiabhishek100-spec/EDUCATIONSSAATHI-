import React, { useEffect, useState } from 'react';
import {
  Atom,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  Compass,
  Copy,
  FlaskConical,
  HeartPulse,
  Languages,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  CHEM_ORES_COMPOUNDS,
  CONSTITUTION_ARTICLES,
  DIGESTIVE_MAP,
  FIFTY_TWO_EDU_TOOLS,
  HEART_STAGES,
  HINDI_GRAMMAR_QUIZ,
  HINDI_MUHAVARE,
  INDIA_DAMS_RIVERS,
  IUPAC_SERIES,
  ONE_WORD_SUBS,
  ORGANELLES_DATA,
  PHYSICS_CONSTANTS,
  PLANT_HORMONES,
  RAPID_CHALLENGE_BANK,
  REACTIVITY_ORDER,
  SCIENTISTS_LIST,
  VITAMINS_DATA,
  type EduCategory,
} from '../data/fiftyEduData.ts';
import type { ClassTheme, FeatureDeepLink } from '../types.ts';

interface FiftyPlusEduSuiteProps {
  classTheme: ClassTheme;
  onEarnCoins: (amount: number) => void;
  deepLink?: FeatureDeepLink | null;
}

const CAT_BADGE: Record<Exclude<EduCategory, 'all'>, { label: string; grad: string }> = {
  physics: { label: 'Physics Lab', grad: 'from-sky-500 to-blue-600' },
  chemistry: { label: 'Chemistry Lab', grad: 'from-emerald-500 to-teal-600' },
  maths: { label: 'Maths & Graph', grad: 'from-indigo-500 to-purple-600' },
  biology: { label: 'Biology Explorer', grad: 'from-rose-500 to-pink-600' },
  languages: { label: 'Languages & Grammar', grad: 'from-violet-500 to-fuchsia-600' },
  strategy_gk: { label: 'Strategy, CS & GK', grad: 'from-amber-500 to-orange-600' },
};

const BOHR_SHELLS: Array<{ z: number; sym: string; name: string; shells: number[] }> = [
  { z: 1, sym: 'H', name: 'Hydrogen', shells: [1] },
  { z: 2, sym: 'He', name: 'Helium', shells: [2] },
  { z: 3, sym: 'Li', name: 'Lithium', shells: [2, 1] },
  { z: 4, sym: 'Be', name: 'Beryllium', shells: [2, 2] },
  { z: 5, sym: 'B', name: 'Boron', shells: [2, 3] },
  { z: 6, sym: 'C', name: 'Carbon', shells: [2, 4] },
  { z: 7, sym: 'N', name: 'Nitrogen', shells: [2, 5] },
  { z: 8, sym: 'O', name: 'Oxygen', shells: [2, 6] },
  { z: 9, sym: 'F', name: 'Fluorine', shells: [2, 7] },
  { z: 10, sym: 'Ne', name: 'Neon', shells: [2, 8] },
  { z: 11, sym: 'Na', name: 'Sodium', shells: [2, 8, 1] },
  { z: 12, sym: 'Mg', name: 'Magnesium', shells: [2, 8, 2] },
  { z: 13, sym: 'Al', name: 'Aluminium', shells: [2, 8, 3] },
  { z: 14, sym: 'Si', name: 'Silicon', shells: [2, 8, 4] },
  { z: 15, sym: 'P', name: 'Phosphorus', shells: [2, 8, 5] },
  { z: 16, sym: 'S', name: 'Sulphur', shells: [2, 8, 6] },
  { z: 17, sym: 'Cl', name: 'Chlorine', shells: [2, 8, 7] },
  { z: 18, sym: 'Ar', name: 'Argon', shells: [2, 8, 8] },
  { z: 19, sym: 'K', name: 'Potassium', shells: [2, 8, 8, 1] },
  { z: 20, sym: 'Ca', name: 'Calcium', shells: [2, 8, 8, 2] },
];

const BLOOD_COMPAT: Record<string, string[]> = {
  'O-': ['O-'],
  'O+': ['O-', 'O+'],
  'A-': ['O-', 'A-'],
  'A+': ['O-', 'O+', 'A-', 'A+'],
  'B-': ['O-', 'B-'],
  'B+': ['O-', 'O+', 'B-', 'B+'],
  'AB-': ['O-', 'A-', 'B-', 'AB-'],
  'AB+': ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
};

const TRIG_DATA: Record<number, { sin: string; cos: string; tan: string }> = {
  0: { sin: '0', cos: '1', tan: '0' },
  30: { sin: '1/2', cos: '√3/2', tan: '1/√3' },
  45: { sin: '1/√2', cos: '1/√2', tan: '1' },
  60: { sin: '√3/2', cos: '1/2', tan: '√3' },
  90: { sin: '1', cos: '0', tan: 'Undefined (∞)' },
};

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function primeFactors(n: number): number[] {
  let num = Math.max(2, Math.floor(n));
  const res: number[] = [];
  for (let d = 2; d * d <= num; d++) {
    while (num % d === 0) {
      res.push(d);
      num = Math.floor(num / d);
    }
  }
  if (num > 1) res.push(num);
  return res;
}

export const FiftyPlusEduSuite: React.FC<FiftyPlusEduSuiteProps> = ({
  classTheme,
  onEarnCoins,
  deepLink,
}) => {
  const [cat, setCat] = useState<EduCategory>('all');
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState<string>('proj_motion');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (deepLink?.subTool && FIFTY_TWO_EDU_TOOLS.some((t) => t.id === deepLink.subTool)) {
      setCat('all');
      setSearch('');
      setActiveId(deepLink.subTool);
    }
  }, [deepLink]);

  // 1. Projectile state
  const [projU, setProjU] = useState(25);
  const [projDeg, setProjDeg] = useState(45);

  // 2. Pendulum
  const [pendLen, setPendLen] = useState(1.0);
  const [planetG, setPlanetG] = useState(9.81);

  // 3. Resistors
  const [r1, setR1] = useState(10);
  const [r2, setR2] = useState(20);
  const [r3, setR3] = useState(30);
  const [volt, setVolt] = useState(12);

  // 4. Optics
  const [optType, setOptType] = useState<'mirror' | 'lens'>('lens');
  const [optF, setOptF] = useState(15);
  const [optU, setOptU] = useState(-30);

  // 5. Gas Law
  const [gasN, setGasN] = useState(2);
  const [gasT, setGasT] = useState(300);
  const [gasV, setGasV] = useState(24.6);

  // 6. Energy
  const [massKg, setMassKg] = useState(5);
  const [heightM, setHeightM] = useState(10);
  const [speedMs, setSpeedMs] = useState(8);

  // 7. Sound wave
  const [waveFreq, setWaveFreq] = useState(440);
  const [waveSpeed, setWaveSpeed] = useState(343);

  // 8. Buoyancy
  const [objDensity, setObjDensity] = useState(800);
  const [fluidDensity, setFluidDensity] = useState(1000);
  const [volLitre, setVolLitre] = useState(4);

  // 9. Transformer
  const [txVp, setTxVp] = useState(220);
  const [txNp, setTxNp] = useState(500);
  const [txNs, setTxNs] = useState(100);

  // 11-12. Chem Moles & Molarity
  const [chemWeight, setChemWeight] = useState(36);
  const [chemMolarMass, setChemMolarMass] = useState(18);
  const [solMoles, setSolMoles] = useState(0.5);
  const [solVolMl, setSolVolMl] = useState(250);

  // 13. Bohr
  const [bohrZ, setBohrZ] = useState(6);

  // 14. IUPAC
  const [iupacIdx, setIupacIdx] = useState(3);

  // 15-17. pH, STP, Reactivity
  const [hExp, setHExp] = useState(3);
  const [stpMoles, setStpMoles] = useState(2);
  const [metalA, setMetalA] = useState('Zn');
  const [metalB, setMetalB] = useState('Cu');

  // 19-28. Maths labs
  const [qa, setQa] = useState(1);
  const [qb, setQb] = useState(-4);
  const [qc, setQc] = useState(3);
  const [progType, setProgType] = useState<'AP' | 'GP'>('AP');
  const [progA, setProgA] = useState(3);
  const [progStep, setProgStep] = useState(4);
  const [progN, setProgN] = useState(10);
  const [shape3d, setShape3d] = useState<'cylinder' | 'cone' | 'sphere' | 'cube'>('cylinder');
  const [dimR, setDimR] = useState(7);
  const [dimH, setDimH] = useState(10);
  const [x1, setX1] = useState(1);
  const [y1, setY1] = useState(2);
  const [x2, setX2] = useState(5);
  const [y2, setY2] = useState(6);
  const [probTrials, setProbTrials] = useState<{ heads: number; tails: number; sixes: number; rolls: number }>({
    heads: 0,
    tails: 0,
    sixes: 0,
    rolls: 0,
  });
  const [numA, setNumA] = useState(24);
  const [numB, setNumB] = useState(36);
  const [finP, setFinP] = useState(10000);
  const [finR, setFinR] = useState(8);
  const [finT, setFinT] = useState(2);
  const [matA, setMatA] = useState(4);
  const [matB, setMatB] = useState(7);
  const [matC, setMatC] = useState(2);
  const [matD, setMatD] = useState(6);
  const [trigDeg, setTrigDeg] = useState<number>(30);
  const [linA1, setLinA1] = useState(2);
  const [linB1, setLinB1] = useState(3);
  const [linC1, setLinC1] = useState(13);
  const [linA2, setLinA2] = useState(4);
  const [linB2, setLinB2] = useState(-1);
  const [linC2, setLinC2] = useState(5);

  // 29-36. Biology
  const [donorBg, setDonorBg] = useState('O-');
  const [recipientBg, setRecipientBg] = useState('A+');
  const [prodKcal, setProdKcal] = useState(10000);
  const [heartStep, setHeartStep] = useState(0);

  // 37-44. Languages & Writing
  const [voiceActiveIdx, setVoiceActiveIdx] = useState(0);
  const [narrationIdx, setNarrationIdx] = useState(0);
  const [hindiQIdx, setHindiQIdx] = useState(0);
  const [hindiPick, setHindiPick] = useState<number | null>(null);
  const [wbPrefix, setWbPrefix] = useState('re');
  const [wbRoot, setWbRoot] = useState('construct');
  const [wbSuffix, setWbSuffix] = useState('ion');
  const [essayDraft, setEssayDraft] = useState(
    'Education empowers students across India with scientific temper, discipline, and confidence to build a brighter future.'
  );
  const [prepPick, setPrepPick] = useState<string | null>(null);
  const [langSearch, setLangSearch] = useState('');

  // 45-52. Strategy, CS & GK
  const [totalStudyHrs, setTotalStudyHrs] = useState(28);
  const [weakSubjPct, setWeakSubjPct] = useState(50);
  const [geoSearch, setGeoSearch] = useState('');
  const [sprintActive, setSprintActive] = useState(false);
  const [sprintSec, setSprintSec] = useState(45);
  const [sprintScore, setSprintScore] = useState(0);
  const [sprintAns, setSprintAns] = useState('');
  const [sprintQ, setSprintQ] = useState<{ text: string; ans: number }>({ text: '14 × 6', ans: 84 });
  const [baseDec, setBaseDec] = useState(42);
  const [asciiChar, setAsciiChar] = useState('A');
  const [rapidIdx, setRapidIdx] = useState(0);
  const [rapidPick, setRapidPick] = useState<number | null>(null);
  const [mnemonics, setMnemonics] = useState<Array<{ id: string; title: string; trick: string }>>(() => {
    try {
      const saved = localStorage.getItem('saathi_mnemonics');
      return saved
        ? (JSON.parse(saved) as Array<{ id: string; title: string; trick: string }>)
        : [
            {
              id: 'mn-1',
              title: 'Electrochemical Reactivity Series',
              trick: 'Please Stop Calling Me A Zebra Instead Try Learning How Copper Saves Gold (K Na Ca Mg Al Zn Fe Pb H Cu Ag Au)',
            },
            {
              id: 'mn-2',
              title: 'Trigonometry SOH-CAH-TOA',
              trick: 'Pandit Badri Prasad / Har Har Bole → Sin = P/H, Cos = B/H, Tan = P/B',
            },
          ];
    } catch {
      return [];
    }
  });
  const [newMnTitle, setNewMnTitle] = useState('');
  const [newMnTrick, setNewMnTrick] = useState('');

  useEffect(() => {
    if (!sprintActive) return;
    const t = setInterval(() => {
      setSprintSec((s) => {
        if (s <= 1) {
          setSprintActive(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [sprintActive]);

  useEffect(() => {
    try {
      localStorage.setItem('saathi_mnemonics', JSON.stringify(mnemonics));
    } catch {
      // Ignore quota errors
    }
  }, [mnemonics]);

  const copyText = (key: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1400);
  };

  const nextSprintQuestion = () => {
    const a = Math.floor(Math.random() * 18) + 7;
    const b = Math.floor(Math.random() * 14) + 3;
    const mode = Math.floor(Math.random() * 3);
    if (mode === 0) setSprintQ({ text: `${a} × ${b}`, ans: a * b });
    else if (mode === 1) setSprintQ({ text: `${a * 5} + ${b * 7}`, ans: a * 5 + b * 7 });
    else setSprintQ({ text: `${a}²`, ans: a * a });
    setSprintAns('');
  };

  const filteredTools = FIFTY_TWO_EDU_TOOLS.filter((t) => {
    const matchCat = cat === 'all' || t.category === cat;
    const matchQ =
      !search.trim() ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.subtitle.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQ;
  });

  const activeTool =
    FIFTY_TWO_EDU_TOOLS.find((t) => t.id === activeId) || FIFTY_TWO_EDU_TOOLS[0];

  const VOICE_EXAMPLES = [
    { tense: 'Simple Present', active: 'Aarav solves the mathematics sum.', passive: 'The mathematics sum is solved by Aarav.' },
    { tense: 'Simple Past', active: 'Newton discovered universal gravitation.', passive: 'Universal gravitation was discovered by Newton.' },
    { tense: 'Present Continuous', active: 'Students are revising Science notes.', passive: 'Science notes are being revised by students.' },
    { tense: 'Modal (Can)', active: 'Daily practice can boost your board score.', passive: 'Your board score can be boosted by daily practice.' },
  ];

  const NARRATION_EXAMPLES = [
    { rule: 'Universal Truth (No tense change)', direct: 'Teacher said, "Water boils at 100°C."', indirect: 'Teacher said that water boils at 100°C.' },
    { rule: 'Simple Present → Simple Past', direct: 'Riya said, "I revise formulas daily."', indirect: 'Riya said that she revised formulas daily.' },
    { rule: 'Interrogative (if/whether)', direct: 'He asked me, "Do you like Physics?"', indirect: 'He asked me if I liked Physics.' },
  ];

  const renderActiveStage = () => {
    switch (activeTool.id) {
      case 'proj_motion': {
        const g = 9.81;
        const rad = (projDeg * Math.PI) / 180;
        const tFlight = (2 * projU * Math.sin(rad)) / g;
        const hMax = (projU * projU * Math.sin(rad) * Math.sin(rad)) / (2 * g);
        const range = (projU * projU * Math.sin(2 * rad)) / g;
        const pts: string[] = [];
        const scaleX = 240 / Math.max(range, 10);
        const scaleY = 100 / Math.max(hMax, 5);
        for (let i = 0; i <= 24; i++) {
          const frac = i / 24;
          const x = range * frac;
          const t = tFlight * frac;
          const y = projU * Math.sin(rad) * t - 0.5 * g * t * t;
          pts.push(`${(20 + x * scaleX).toFixed(1)},${(130 - Math.max(0, y) * scaleY).toFixed(1)}`);
        }
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1 text-xs font-semibold">
                <span>Launch Speed u: {projU} m/s</span>
                <input type="range" min={5} max={50} value={projU} onChange={(e) => setProjU(Number(e.target.value))} className="w-full" />
              </label>
              <label className="space-y-1 text-xs font-semibold">
                <span>Launch Angle θ: {projDeg}°</span>
                <input type="range" min={10} max={85} value={projDeg} onChange={(e) => setProjDeg(Number(e.target.value))} className="w-full" />
              </label>
            </div>
            <svg viewBox="0 0 280 150" className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <line x1="20" y1="130" x2="265" y2="130" stroke="#94a3b8" strokeWidth="1.5" />
              <polyline fill="none" stroke="#0284c7" strokeWidth="2.5" points={pts.join(' ')} />
            </svg>
            <div className="grid grid-cols-3 gap-3 text-xs font-mono tabular-nums">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <p className="text-slate-500">Range (R)</p>
                <p className="text-base font-bold">{range.toFixed(2)} m</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <p className="text-slate-500">Max Height (H)</p>
                <p className="text-base font-bold">{hMax.toFixed(2)} m</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <p className="text-slate-500">Time (T)</p>
                <p className="text-base font-bold">{tFlight.toFixed(2)} s</p>
              </div>
            </div>
          </div>
        );
      }

      case 'pendulum_lab': {
        const period = 2 * Math.PI * Math.sqrt(pendLen / planetG);
        const freq = 1 / period;
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
              <label className="space-y-1">
                <span>String Length L: {pendLen.toFixed(2)} m</span>
                <input type="range" min={0.2} max={4} step={0.1} value={pendLen} onChange={(e) => setPendLen(Number(e.target.value))} className="w-full" />
              </label>
              <label className="space-y-1">
                <span>Gravity Environment</span>
                <select value={planetG} onChange={(e) => setPlanetG(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value={9.81}>Earth (9.81 m/s²)</option>
                  <option value={1.62}>Moon (1.62 m/s²)</option>
                  <option value={3.72}>Mars (3.72 m/s²)</option>
                  <option value={24.79}>Jupiter (24.79 m/s²)</option>
                </select>
              </label>
            </div>
            <div className="grid grid-cols-3 gap-3 text-xs font-mono tabular-nums">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <p className="text-slate-500">Time Period (T)</p>
                <p className="text-base font-bold">{period.toFixed(3)} s</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <p className="text-slate-500">Frequency (f)</p>
                <p className="text-base font-bold">{freq.toFixed(3)} Hz</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <p className="text-slate-500">Formula</p>
                <p className="text-sm font-bold">2π√(L/g)</p>
              </div>
            </div>
          </div>
        );
      }

      case 'resistor_net': {
        const rs = r1 + r2 + r3;
        const rp = 1 / (1 / r1 + 1 / r2 + 1 / r3);
        const iSeries = volt / rs;
        const iParallel = volt / rp;
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold">
              <label>R₁ (Ω): <input type="number" min={1} value={r1} onChange={(e) => setR1(Math.max(1, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>R₂ (Ω): <input type="number" min={1} value={r2} onChange={(e) => setR2(Math.max(1, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>R₃ (Ω): <input type="number" min={1} value={r3} onChange={(e) => setR3(Math.max(1, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Voltage V: <input type="number" min={1} value={volt} onChange={(e) => setVolt(Math.max(1, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs font-mono tabular-nums">
              <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800">
                <p className="font-bold text-sky-700 dark:text-sky-300">Series Circuit</p>
                <p className="mt-1">R_eq = {rs.toFixed(2)} Ω · I = {iSeries.toFixed(3)} A</p>
                <p>Power = {(volt * iSeries).toFixed(2)} W</p>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                <p className="font-bold text-emerald-700 dark:text-emerald-300">Parallel Circuit</p>
                <p className="mt-1">R_eq = {rp.toFixed(2)} Ω · I = {iParallel.toFixed(3)} A</p>
                <p>Power = {(volt * iParallel).toFixed(2)} W</p>
              </div>
            </div>
          </div>
        );
      }

      case 'optics_mag': {
        const invV = optType === 'mirror' ? 1 / optF - 1 / optU : 1 / optF + 1 / optU;
        const v = invV === 0 ? Infinity : 1 / invV;
        const m = !Number.isFinite(v) ? Infinity : optType === 'mirror' ? -v / optU : v / optU;
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-3 gap-3 font-semibold">
              <label>Type
                <select value={optType} onChange={(e) => setOptType(e.target.value as 'mirror' | 'lens')} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="lens">Lens (1/f = 1/v - 1/u)</option>
                  <option value="mirror">Mirror (1/f = 1/v + 1/u)</option>
                </select>
              </label>
              <label>Focal f (cm): <input type="number" value={optF} onChange={(e) => setOptF(Number(e.target.value) || 10)} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Object u (cm): <input type="number" value={optU} onChange={(e) => setOptU(Number(e.target.value) || -20)} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
            </div>
            <div className="grid grid-cols-3 gap-3 font-mono tabular-nums">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800"><p className="text-slate-500">Image v</p><p className="font-bold text-base">{Number.isFinite(v) ? `${v.toFixed(2)} cm` : 'Infinity'}</p></div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800"><p className="text-slate-500">Magnification m</p><p className="font-bold text-base">{Number.isFinite(m) ? `${m.toFixed(2)}×` : '∞'}</p></div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800"><p className="text-slate-500">Nature</p><p className="font-bold">{Number.isFinite(m) ? (m < 0 ? 'Real & Inverted' : 'Virtual & Erect') : 'At Focus'}</p></div>
            </div>
          </div>
        );
      }

      case 'ideal_gas': {
        const P = (gasN * 0.0821 * gasT) / Math.max(0.5, gasV);
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-semibold">
              <label>Moles n: {gasN} mol <input type="range" min={1} max={10} value={gasN} onChange={(e) => setGasN(Number(e.target.value))} className="w-full" /></label>
              <label>Temp T: {gasT} K <input type="range" min={100} max={800} step={10} value={gasT} onChange={(e) => setGasT(Number(e.target.value))} className="w-full" /></label>
              <label>Volume V: {gasV} L <input type="range" min={2} max={50} step={0.5} value={gasV} onChange={(e) => setGasV(Number(e.target.value))} className="w-full" /></label>
            </div>
            <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 font-mono tabular-nums flex items-center justify-between">
              <span className="font-semibold">Pressure P = nRT / V</span>
              <span className="text-xl font-extrabold text-indigo-700 dark:text-indigo-300">{P.toFixed(2)} atm ({(P * 101.325).toFixed(1)} kPa)</span>
            </div>
          </div>
        );
      }

      case 'mech_energy': {
        const ke = 0.5 * massKg * speedMs * speedMs;
        const pe = massKg * 9.81 * heightM;
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-3 gap-3 font-semibold">
              <label>Mass m (kg): <input type="number" min={1} value={massKg} onChange={(e) => setMassKg(Math.max(1, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Height h (m): <input type="number" min={0} value={heightM} onChange={(e) => setHeightM(Math.max(0, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Speed v (m/s): <input type="number" min={0} value={speedMs} onChange={(e) => setSpeedMs(Math.max(0, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
            </div>
            <div className="grid grid-cols-3 gap-3 font-mono tabular-nums">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800"><p className="text-slate-500">Kinetic (½mv²)</p><p className="font-bold text-base">{ke.toFixed(1)} J</p></div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800"><p className="text-slate-500">Potential (mgh)</p><p className="font-bold text-base">{pe.toFixed(1)} J</p></div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800"><p className="text-slate-500">Total Energy</p><p className="font-bold text-base">{(ke + pe).toFixed(1)} J</p></div>
            </div>
          </div>
        );
      }

      case 'sound_wave': {
        const lambda = waveSpeed / Math.max(1, waveFreq);
        const wavePts: string[] = [];
        const cycles = Math.max(1, Math.min(8, waveFreq / 220));
        for (let i = 0; i <= 80; i++) {
          const x = (i / 80) * 260 + 10;
          const y = 55 + Math.sin((i / 80) * Math.PI * 2 * cycles) * 32;
          wavePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
        }
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-4 font-semibold">
              <label>Frequency f: {waveFreq} Hz <input type="range" min={20} max={2000} step={20} value={waveFreq} onChange={(e) => setWaveFreq(Number(e.target.value))} className="w-full" /></label>
              <label>Medium Speed v: {waveSpeed} m/s <input type="range" min={300} max={1500} step={10} value={waveSpeed} onChange={(e) => setWaveSpeed(Number(e.target.value))} className="w-full" /></label>
            </div>
            <svg viewBox="0 0 280 110" className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <line x1="10" y1="55" x2="270" y2="55" stroke="#94a3b8" strokeDasharray="3 3" />
              <polyline fill="none" stroke="#8b5cf6" strokeWidth="2.5" points={wavePts.join(' ')} />
            </svg>
            <p className="font-mono tabular-nums font-bold">Wavelength λ = v / f = {lambda.toFixed(3)} m · Audible Range (20 Hz – 20 kHz)</p>
          </div>
        );
      }

      case 'buoyancy_lab': {
        const volM3 = volLitre / 1000;
        const upthrust = fluidDensity * volM3 * 9.81;
        const weight = objDensity * volM3 * 9.81;
        const floats = objDensity <= fluidDensity;
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-3 gap-3 font-semibold">
              <label>Object Density (kg/m³): <input type="number" value={objDensity} onChange={(e) => setObjDensity(Math.max(100, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Fluid Density (kg/m³): <input type="number" value={fluidDensity} onChange={(e) => setFluidDensity(Math.max(100, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Volume (Litres): <input type="number" value={volLitre} onChange={(e) => setVolLitre(Math.max(1, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono tabular-nums flex flex-wrap justify-between gap-2">
              <span>Upthrust F_b = {upthrust.toFixed(2)} N · Weight = {weight.toFixed(2)} N</span>
              <span className={floats ? 'font-bold text-emerald-600' : 'font-bold text-rose-600'}>
                {floats ? 'FLOATS (ρ_obj ≤ ρ_fluid)' : 'SINKS (ρ_obj > ρ_fluid)'}
              </span>
            </div>
          </div>
        );
      }

      case 'transformer_lab': {
        const vs = (txVp * txNs) / Math.max(1, txNp);
        const typeLabel = txNs > txNp ? 'Step-Up Transformer' : txNs < txNp ? 'Step-Down Transformer' : 'Isolation (1:1)';
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-3 gap-3 font-semibold">
              <label>Primary Vₚ (V): <input type="number" value={txVp} onChange={(e) => setTxVp(Math.max(1, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Primary Turns Nₚ: <input type="number" value={txNp} onChange={(e) => setTxNp(Math.max(1, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Secondary Turns Nₛ: <input type="number" value={txNs} onChange={(e) => setTxNs(Math.max(1, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
            </div>
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 font-mono tabular-nums flex justify-between">
              <span>Secondary Voltage Vₛ = {vs.toFixed(2)} V</span>
              <span className="font-bold">{typeLabel}</span>
            </div>
          </div>
        );
      }

      case 'phys_constants':
        return (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {PHYSICS_CONSTANTS.map((c) => (
              <div key={c.sym} className="py-2.5 flex items-center justify-between gap-3">
                <div>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-2">{c.sym}</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">{c.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <code className="font-mono font-bold">{c.val}</code>
                  <button type="button" onClick={() => copyText(c.sym, `${c.sym} = ${c.val}`)} className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  {copiedKey === c.sym && <span className="text-emerald-600 font-semibold">Copied</span>}
                </div>
              </div>
            ))}
          </div>
        );

      case 'mole_calc': {
        const moles = chemWeight / Math.max(0.1, chemMolarMass);
        const moleculesExp = moles * 6.022;
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 font-semibold">
              <label>Given Mass w (g): <input type="number" value={chemWeight} onChange={(e) => setChemWeight(Math.max(0, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Molar Mass M (g/mol): <input type="number" value={chemMolarMass} onChange={(e) => setChemMolarMass(Math.max(1, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
            </div>
            <div className="grid grid-cols-2 gap-3 font-mono tabular-nums">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800"><p className="text-slate-500">Moles (n = w/M)</p><p className="font-bold text-base">{moles.toFixed(3)} mol</p></div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800"><p className="text-slate-500">Molecules (n × Nₐ)</p><p className="font-bold text-base">{moleculesExp.toFixed(2)} × 10²³</p></div>
            </div>
          </div>
        );
      }

      case 'molarity_lab': {
        const molarity = solMoles / Math.max(0.001, solVolMl / 1000);
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 font-semibold">
              <label>Solute Moles (n): <input type="number" step={0.1} value={solMoles} onChange={(e) => setSolMoles(Math.max(0, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Solution Volume (mL): <input type="number" min={10} value={solVolMl} onChange={(e) => setSolVolMl(Math.max(10, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 font-mono tabular-nums">
              Molarity M = n / V(L) = <strong>{molarity.toFixed(3)} mol/L (M)</strong>
            </div>
          </div>
        );
      }

      case 'bohr_shells': {
        const el = BOHR_SHELLS[bohrZ - 1] || BOHR_SHELLS[5];
        const outer = el.shells[el.shells.length - 1];
        const valency = outer <= 4 ? outer : 8 - outer;
        return (
          <div className="space-y-4 text-xs">
            <label className="block font-semibold">
              Atomic Number Z = {el.z} ({el.name} · {el.sym})
              <input type="range" min={1} max={20} value={bohrZ} onChange={(e) => setBohrZ(Number(e.target.value))} className="w-full mt-1" />
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <svg viewBox="0 0 180 180" className="w-40 h-40 shrink-0 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <circle cx="90" cy="90" r="14" fill="#4f46e5" />
                <text x="90" y="94" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">{el.sym}</text>
                {el.shells.map((count, sIdx) => {
                  const r = 28 + sIdx * 18;
                  return (
                    <g key={sIdx}>
                      <circle cx="90" cy="90" r={r} fill="none" stroke="#94a3b8" strokeDasharray="3 2" />
                      {Array.from({ length: count }, (_, eIdx) => {
                        const ang = (eIdx / count) * Math.PI * 2;
                        return (
                          <circle
                            key={eIdx}
                            cx={90 + r * Math.cos(ang)}
                            cy={90 + r * Math.sin(ang)}
                            r="3.2"
                            fill="#06b6d4"
                          />
                        );
                      })}
                    </g>
                  );
                })}
              </svg>
              <div className="space-y-2 font-mono">
                <p>Shell Config (K,L,M,N): <strong>{el.shells.join(', ')}</strong></p>
                <p>Valence Electrons: <strong>{outer}</strong></p>
                <p>Valency: <strong>{el.z === 2 ? 0 : valency}</strong></p>
              </div>
            </div>
          </div>
        );
      }

      case 'iupac_groups': {
        const item = IUPAC_SERIES[iupacIdx] || IUPAC_SERIES[0];
        return (
          <div className="space-y-4 text-xs">
            <div className="flex flex-wrap gap-1.5">
              {IUPAC_SERIES.map((s, idx) => (
                <button key={s.name} type="button" onClick={() => setIupacIdx(idx)} className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${iupacIdx === idx ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'}`}>
                  {s.name}
                </button>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-1.5 font-mono">
              <p>Functional Group: <strong>{item.group}</strong></p>
              <p>General Formula: <strong>{item.general}</strong></p>
              <p>IUPAC Suffix/Prefix: <strong>{item.suffix}</strong></p>
              <p>Example: <strong>{item.example}</strong></p>
            </div>
          </div>
        );
      }

      case 'ph_log_calc': {
        const poh = 14 - hExp;
        return (
          <div className="space-y-4 text-xs">
            <label className="block font-semibold">
              [H⁺] Concentration = 10⁻ˣ M (x = pH = {hExp})
              <input type="range" min={0} max={14} step={0.5} value={hExp} onChange={(e) => setHExp(Number(e.target.value))} className="w-full mt-1" />
            </label>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono tabular-nums flex justify-between">
              <span>pH = {hExp} · pOH = {poh}</span>
              <span className="font-bold">{hExp < 7 ? 'ACIDIC' : hExp === 7 ? 'NEUTRAL' : 'BASIC / ALKALINE'}</span>
            </div>
          </div>
        );
      }

      case 'stp_gas':
        return (
          <div className="space-y-4 text-xs">
            <label className="block font-semibold">
              Gas Moles n at STP (0°C, 1 atm): {stpMoles} mol
              <input type="range" min={0.5} max={15} step={0.5} value={stpMoles} onChange={(e) => setStpMoles(Number(e.target.value))} className="w-full mt-1" />
            </label>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono tabular-nums">
              Volume at STP = n × 22.4 L = <strong>{(stpMoles * 22.4).toFixed(2)} Litres</strong>
            </div>
          </div>
        );

      case 'reactivity_series': {
        const idxA = REACTIVITY_ORDER.indexOf(metalA);
        const idxB = REACTIVITY_ORDER.indexOf(metalB);
        const reacts = idxA < idxB;
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 font-semibold">
              <label>Added Solid Metal:
                <select value={metalA} onChange={(e) => setMetalA(e.target.value)} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  {REACTIVITY_ORDER.filter((m) => m !== 'H').map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>
              <label>Metal in Salt Solution:
                <select value={metalB} onChange={(e) => setMetalB(e.target.value)} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  {REACTIVITY_ORDER.filter((m) => m !== 'H').map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>
            </div>
            <div className={`p-4 rounded-xl font-semibold ${reacts ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200' : 'bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200'}`}>
              {metalA === metalB
                ? 'Same metal — no net displacement.'
                : reacts
                ? `YES: ${metalA} is MORE reactive than ${metalB}, so ${metalA} displaces ${metalB} from its salt!`
                : `NO REACTION: ${metalA} is LESS reactive than ${metalB} and cannot displace it.`}
            </div>
          </div>
        );
      }

      case 'chem_ores':
        return (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {CHEM_ORES_COMPOUNDS.map((c) => (
              <div key={c.name} className="py-2.5 space-y-0.5">
                <p className="font-bold text-slate-900 dark:text-slate-100">{c.name} — <code className="font-mono text-emerald-600 dark:text-emerald-400">{c.formula}</code> ({c.iupac})</p>
                <p className="text-slate-600 dark:text-slate-400">{c.use}</p>
              </div>
            ))}
          </div>
        );

      case 'quad_graph': {
        const disc = qb * qb - 4 * qa * qc;
        const pts: string[] = [];
        for (let i = -20; i <= 20; i++) {
          const x = i * 0.4;
          const y = qa * x * x + qb * x + qc;
          const sx = 140 + x * 14;
          const sy = 90 - y * 5;
          if (sy >= 5 && sy <= 175) pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
        }
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-3 gap-3 font-semibold">
              <label>a: <input type="number" value={qa} onChange={(e) => setQa(Number(e.target.value) || 1)} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>b: <input type="number" value={qb} onChange={(e) => setQb(Number(e.target.value))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>c: <input type="number" value={qc} onChange={(e) => setQc(Number(e.target.value))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
            </div>
            <svg viewBox="0 0 280 180" className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <line x1="0" y1="90" x2="280" y2="90" stroke="#94a3b8" />
              <line x1="140" y1="0" x2="140" y2="180" stroke="#94a3b8" />
              <polyline fill="none" stroke="#6366f1" strokeWidth="2.5" points={pts.join(' ')} />
            </svg>
            <p className="font-mono tabular-nums font-bold">
              D = b² - 4ac = {disc} · {disc > 0 ? `Roots: ${((-qb + Math.sqrt(disc)) / (2 * qa)).toFixed(2)}, ${((-qb - Math.sqrt(disc)) / (2 * qa)).toFixed(2)}` : disc === 0 ? `Equal root: ${(-qb / (2 * qa)).toFixed(2)}` : 'No real roots (Complex)'}
            </p>
          </div>
        );
      }

      case 'ap_gp_lab': {
        const tn = progType === 'AP' ? progA + (progN - 1) * progStep : progA * Math.pow(progStep, progN - 1);
        const sn =
          progType === 'AP'
            ? (progN / 2) * (2 * progA + (progN - 1) * progStep)
            : progStep === 1
            ? progA * progN
            : (progA * (Math.pow(progStep, progN) - 1)) / (progStep - 1);
        const preview = Array.from({ length: 6 }, (_, i) =>
          progType === 'AP' ? progA + i * progStep : progA * Math.pow(progStep, i)
        ).join(', ');
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-semibold">
              <label>Type
                <select value={progType} onChange={(e) => setProgType(e.target.value as 'AP' | 'GP')} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="AP">Arithmetic (AP)</option>
                  <option value="GP">Geometric (GP)</option>
                </select>
              </label>
              <label>First Term a: <input type="number" value={progA} onChange={(e) => setProgA(Number(e.target.value))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>{progType === 'AP' ? 'Diff d:' : 'Ratio r:'} <input type="number" value={progStep} onChange={(e) => setProgStep(Number(e.target.value))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Terms n: <input type="number" min={1} max={30} value={progN} onChange={(e) => setProgN(Math.max(1, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono tabular-nums space-y-1">
              <p>Sequence: {preview}, ...</p>
              <p>Tₙ = <strong>{tn.toLocaleString()}</strong> · Sum Sₙ = <strong>{sn.toLocaleString()}</strong></p>
            </div>
          </div>
        );
      }

      case 'mensuration_3d': {
        const pi = Math.PI;
        let vol = 0;
        let tsa = 0;
        if (shape3d === 'cube') {
          vol = dimR ** 3;
          tsa = 6 * dimR ** 2;
        } else if (shape3d === 'cylinder') {
          vol = pi * dimR * dimR * dimH;
          tsa = 2 * pi * dimR * (dimR + dimH);
        } else if (shape3d === 'cone') {
          const l = Math.sqrt(dimR * dimR + dimH * dimH);
          vol = (pi * dimR * dimR * dimH) / 3;
          tsa = pi * dimR * (dimR + l);
        } else {
          vol = (4 / 3) * pi * dimR ** 3;
          tsa = 4 * pi * dimR ** 2;
        }
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-3 gap-3 font-semibold">
              <label>Solid Shape
                <select value={shape3d} onChange={(e) => setShape3d(e.target.value as typeof shape3d)} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="cylinder">Cylinder</option>
                  <option value="cone">Cone</option>
                  <option value="sphere">Sphere</option>
                  <option value="cube">Cube (side = r)</option>
                </select>
              </label>
              <label>Radius / Side r: <input type="number" min={1} value={dimR} onChange={(e) => setDimR(Math.max(1, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Height h: <input type="number" min={1} value={dimH} onChange={(e) => setDimH(Math.max(1, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
            </div>
            <div className="grid grid-cols-2 gap-3 font-mono tabular-nums">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800"><p className="text-slate-500">Volume</p><p className="font-bold text-base">{vol.toFixed(2)} cm³</p></div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800"><p className="text-slate-500">Total Surface Area</p><p className="font-bold text-base">{tsa.toFixed(2)} cm²</p></div>
            </div>
          </div>
        );
      }

      case 'coord_plot': {
        const dist = Math.hypot(x2 - x1, y2 - y1);
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const slope = x2 === x1 ? 'Undefined (Vertical)' : ((y2 - y1) / (x2 - x1)).toFixed(2);
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-4 gap-2 font-semibold">
              <label>x₁: <input type="number" value={x1} onChange={(e) => setX1(Number(e.target.value))} className="w-full mt-1 px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>y₁: <input type="number" value={y1} onChange={(e) => setY1(Number(e.target.value))} className="w-full mt-1 px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>x₂: <input type="number" value={x2} onChange={(e) => setX2(Number(e.target.value))} className="w-full mt-1 px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>y₂: <input type="number" value={y2} onChange={(e) => setY2(Number(e.target.value))} className="w-full mt-1 px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
            </div>
            <p className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono tabular-nums font-bold">
              Distance = {dist.toFixed(3)} · Midpoint = ({mx}, {my}) · Slope m = {slope}
            </p>
          </div>
        );
      }

      case 'prob_sim':
        return (
          <div className="space-y-4 text-xs">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const isHead = Math.random() < 0.5;
                  setProbTrials((p) => ({ ...p, heads: p.heads + (isHead ? 1 : 0), tails: p.tails + (isHead ? 0 : 1) }));
                }}
                className={`px-4 py-2 rounded-xl text-white font-bold cursor-pointer ${classTheme.accentBg}`}
              >
                Flip Coin
              </button>
              <button
                type="button"
                onClick={() => {
                  const face = Math.floor(Math.random() * 6) + 1;
                  setProbTrials((p) => ({ ...p, rolls: p.rolls + 1, sixes: p.sixes + (face === 6 ? 1 : 0) }));
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold cursor-pointer"
              >
                Roll 6-Sided Die
              </button>
              <button
                type="button"
                onClick={() => setProbTrials({ heads: 0, tails: 0, sixes: 0, rolls: 0 })}
                className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold cursor-pointer"
              >
                Reset Trials
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 font-mono tabular-nums">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                Coin Trials: {probTrials.heads + probTrials.tails} · Heads: {probTrials.heads} ({probTrials.heads + probTrials.tails > 0 ? Math.round((probTrials.heads / (probTrials.heads + probTrials.tails)) * 100) : 50}% vs 50% theory)
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                Dice Rolls: {probTrials.rolls} · Sixes: {probTrials.sixes} ({probTrials.rolls > 0 ? Math.round((probTrials.sixes / probTrials.rolls) * 100) : 17}% vs 16.7% theory)
              </div>
            </div>
          </div>
        );

      case 'hcf_lcm': {
        const hcf = gcd(numA, numB);
        const lcm = Math.round((numA * numB) / hcf);
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 font-semibold">
              <label>Number A: <input type="number" min={2} value={numA} onChange={(e) => setNumA(Math.max(2, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Number B: <input type="number" min={2} value={numB} onChange={(e) => setNumB(Math.max(2, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono tabular-nums space-y-1">
              <p>{numA} = {primeFactors(numA).join(' × ')}</p>
              <p>{numB} = {primeFactors(numB).join(' × ')}</p>
              <p className="font-bold">HCF = {hcf} · LCM = {lcm} · Check: HCF × LCM = {hcf * lcm}</p>
            </div>
          </div>
        );
      }

      case 'finance_calc': {
        const si = (finP * finR * finT) / 100;
        const ciAmount = finP * Math.pow(1 + finR / 100, finT);
        const ci = ciAmount - finP;
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-3 gap-3 font-semibold">
              <label>Principal ₹: <input type="number" value={finP} onChange={(e) => setFinP(Math.max(0, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Rate % p.a.: <input type="number" value={finR} onChange={(e) => setFinR(Math.max(0, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
              <label>Years T: <input type="number" value={finT} onChange={(e) => setFinT(Math.max(0, Number(e.target.value)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" /></label>
            </div>
            <div className="grid grid-cols-2 gap-3 font-mono tabular-nums">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">Simple Interest: <strong>₹{si.toFixed(2)}</strong> · Total: ₹{(finP + si).toFixed(2)}</div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">Compound Interest: <strong>₹{ci.toFixed(2)}</strong> · Total: ₹{ciAmount.toFixed(2)}</div>
            </div>
          </div>
        );
      }

      case 'matrix_2x2': {
        const det = matA * matD - matB * matC;
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-2 max-w-[200px]">
              <input type="number" value={matA} onChange={(e) => setMatA(Number(e.target.value))} className="px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-center" />
              <input type="number" value={matB} onChange={(e) => setMatB(Number(e.target.value))} className="px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-center" />
              <input type="number" value={matC} onChange={(e) => setMatC(Number(e.target.value))} className="px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-center" />
              <input type="number" value={matD} onChange={(e) => setMatD(Number(e.target.value))} className="px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-center" />
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono tabular-nums space-y-1">
              <p>det(A) = ({matA}×{matD}) - ({matB}×{matC}) = <strong>{det}</strong> · Trace = {matA + matD}</p>
              <p>{det === 0 ? 'Singular Matrix (No Inverse exists)' : `Inverse A⁻¹ = (1/${det}) × [[${matD}, ${-matB}], [${-matC}, ${matA}]]`}</p>
            </div>
          </div>
        );
      }

      case 'trig_table': {
        const val = TRIG_DATA[trigDeg] || TRIG_DATA[30];
        return (
          <div className="space-y-4 text-xs">
            <div className="flex flex-wrap gap-2">
              {[0, 30, 45, 60, 90].map((d) => (
                <button key={d} type="button" onClick={() => setTrigDeg(d)} className={`px-3.5 py-2 rounded-xl font-mono font-bold cursor-pointer ${trigDeg === d ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'}`}>
                  {d}°
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3 font-mono font-bold">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">sin {trigDeg}° = {val.sin}</div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">cos {trigDeg}° = {val.cos}</div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">tan {trigDeg}° = {val.tan}</div>
            </div>
          </div>
        );
      }

      case 'linear_2var': {
        const det = linA1 * linB2 - linA2 * linB1;
        const x = det !== 0 ? (linC1 * linB2 - linC2 * linB1) / det : NaN;
        const y = det !== 0 ? (linA1 * linC2 - linA2 * linC1) / det : NaN;
        return (
          <div className="space-y-3 text-xs font-mono">
            <div className="grid grid-cols-3 gap-2">
              <input type="number" value={linA1} onChange={(e) => setLinA1(Number(e.target.value))} className="px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
              <input type="number" value={linB1} onChange={(e) => setLinB1(Number(e.target.value))} className="px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
              <input type="number" value={linC1} onChange={(e) => setLinC1(Number(e.target.value))} className="px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
              <input type="number" value={linA2} onChange={(e) => setLinA2(Number(e.target.value))} className="px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
              <input type="number" value={linB2} onChange={(e) => setLinB2(Number(e.target.value))} className="px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
              <input type="number" value={linC2} onChange={(e) => setLinC2(Number(e.target.value))} className="px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-bold">
              {det !== 0 ? `Unique Solution (Intersecting Lines): x = ${x.toFixed(2)}, y = ${y.toFixed(2)}` : 'Lines are Parallel or Coincident (det = 0)'}
            </div>
          </div>
        );
      }

      case 'blood_compat': {
        const safe = (BLOOD_COMPAT[recipientBg] || []).includes(donorBg);
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 font-semibold">
              <label>Donor Group:
                <select value={donorBg} onChange={(e) => setDonorBg(e.target.value)} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  {Object.keys(BLOOD_COMPAT).map((bg) => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </label>
              <label>Recipient Group:
                <select value={recipientBg} onChange={(e) => setRecipientBg(e.target.value)} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  {Object.keys(BLOOD_COMPAT).map((bg) => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </label>
            </div>
            <div className={`p-4 rounded-xl font-bold ${safe ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300' : 'bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300'}`}>
              {safe ? `COMPATIBLE: ${donorBg} can safely donate RBCs to ${recipientBg}.` : `INCOMPATIBLE: ${donorBg} causes agglutination in ${recipientBg}.`} (O- Universal Donor · AB+ Universal Recipient)
            </div>
          </div>
        );
      }

      case 'energy_pyramid':
        return (
          <div className="space-y-4 text-xs">
            <label className="block font-semibold">
              Producer Solar Energy Stored: {prodKcal.toLocaleString()} kcal
              <input type="range" min={1000} max={100000} step={1000} value={prodKcal} onChange={(e) => setProdKcal(Number(e.target.value))} className="w-full mt-1" />
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono tabular-nums font-bold">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30">Producers: {prodKcal} kcal</div>
              <div className="p-3 rounded-xl bg-lime-50 dark:bg-lime-950/30">Herbivores (10%): {prodKcal * 0.1} kcal</div>
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30">Secondary: {prodKcal * 0.01} kcal</div>
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30">Apex Predator: {prodKcal * 0.001} kcal</div>
            </div>
          </div>
        );

      case 'digestive_map':
        return (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {DIGESTIVE_MAP.map((d) => (
              <div key={d.organ} className="py-2.5 space-y-0.5">
                <p className="font-bold text-slate-900 dark:text-slate-100">{d.organ} · pH {d.ph}</p>
                <p className="text-rose-600 dark:text-rose-400 font-semibold">{d.enzyme}</p>
                <p className="text-slate-600 dark:text-slate-400">{d.action}</p>
              </div>
            ))}
          </div>
        );

      case 'heart_flow': {
        const st = HEART_STAGES[heartStep];
        return (
          <div className="space-y-4 text-xs">
            <div className="flex flex-wrap gap-2">
              {HEART_STAGES.map((h, i) => (
                <button key={h.step} type="button" onClick={() => setHeartStep(i)} className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer ${heartStep === i ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'}`}>
                  Stage {h.step}: {h.title}
                </button>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 space-y-1">
              <p className="font-bold text-rose-700 dark:text-rose-300">{st.chamber}</p>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{st.desc}</p>
            </div>
          </div>
        );
      }

      case 'vitamins_finder':
        return (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {VITAMINS_DATA.map((v) => (
              <div key={v.vit} className="py-2.5">
                <p className="font-bold text-slate-900 dark:text-slate-100">{v.vit} → Deficiency: <span className="text-rose-600 dark:text-rose-400">{v.disease}</span></p>
                <p className="text-slate-500">Sources: {v.source} · {v.symptom}</p>
              </div>
            ))}
          </div>
        );

      case 'cell_organelles':
        return (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {ORGANELLES_DATA.map((o) => (
              <div key={o.name} className="py-2.5">
                <p className="font-bold text-slate-900 dark:text-slate-100">{o.name} <span className="text-emerald-600 dark:text-emerald-400">({o.nick})</span></p>
                <p className="text-slate-600 dark:text-slate-400">{o.role}</p>
              </div>
            ))}
          </div>
        );

      case 'brain_nerves':
        return (
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800"><strong>Cerebrum (Forebrain):</strong> Memory, reasoning, sight, hearing & voluntary actions.</div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800"><strong>Cerebellum (Hindbrain):</strong> Body posture, balance & riding a bicycle smoothly.</div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800"><strong>Medulla Oblongata:</strong> Involuntary actions — heartbeat, blood pressure, sneezing & breathing.</div>
            <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30"><strong>Reflex Arc:</strong> Receptor → Sensory Neuron → Spinal Cord Relay → Motor Neuron → Effector Muscle.</div>
          </div>
        );

      case 'plant_hormones':
        return (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {PLANT_HORMONES.map((p) => (
              <div key={p.name} className="py-2.5">
                <p className="font-bold text-emerald-700 dark:text-emerald-300">{p.name}</p>
                <p className="text-slate-600 dark:text-slate-400">{p.role}</p>
              </div>
            ))}
          </div>
        );

      case 'active_passive': {
        const ex = VOICE_EXAMPLES[voiceActiveIdx];
        return (
          <div className="space-y-3 text-xs">
            <div className="flex flex-wrap gap-1.5">
              {VOICE_EXAMPLES.map((v, i) => (
                <button key={v.tense} type="button" onClick={() => setVoiceActiveIdx(i)} className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${voiceActiveIdx === i ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'}`}>
                  {v.tense}
                </button>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-1.5">
              <p><strong>Active:</strong> {ex.active}</p>
              <p className="text-indigo-600 dark:text-indigo-400 font-semibold"><strong>Passive:</strong> {ex.passive}</p>
            </div>
          </div>
        );
      }

      case 'direct_indirect': {
        const nr = NARRATION_EXAMPLES[narrationIdx];
        return (
          <div className="space-y-3 text-xs">
            <div className="flex flex-wrap gap-1.5">
              {NARRATION_EXAMPLES.map((n, i) => (
                <button key={n.rule} type="button" onClick={() => setNarrationIdx(i)} className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${narrationIdx === i ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'}`}>
                  {n.rule}
                </button>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-1.5">
              <p><strong>Direct:</strong> {nr.direct}</p>
              <p className="text-emerald-600 dark:text-emerald-400 font-semibold"><strong>Indirect:</strong> {nr.indirect}</p>
            </div>
          </div>
        );
      }

      case 'hindi_vyakaran': {
        const hq = HINDI_GRAMMAR_QUIZ[hindiQIdx];
        return (
          <div className="space-y-3 text-xs">
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{hq.q}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {hq.opts.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setHindiPick(idx);
                    if (idx === hq.ans) onEarnCoins(10);
                  }}
                  className={`p-3 rounded-xl border text-left font-semibold cursor-pointer ${
                    hindiPick === idx
                      ? idx === hq.ans
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
                        : 'border-rose-500 bg-rose-50 dark:bg-rose-950/30'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {hindiPick !== null && <p className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-medium">{hq.exp}</p>}
            <button
              type="button"
              onClick={() => {
                setHindiPick(null);
                setHindiQIdx((i) => (i + 1) % HINDI_GRAMMAR_QUIZ.length);
              }}
              className={`px-4 py-2 rounded-xl text-white font-bold cursor-pointer ${classTheme.accentBg}`}
            >
              अगला प्रश्न
            </button>
          </div>
        );
      }

      case 'word_builder':
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-3 gap-3 font-semibold">
              <label>Prefix
                <select value={wbPrefix} onChange={(e) => setWbPrefix(e.target.value)} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="re">re- (again)</option>
                  <option value="un">un- (not)</option>
                  <option value="pre">pre- (before)</option>
                  <option value="dis">dis- (opposite)</option>
                </select>
              </label>
              <label>Root Word
                <select value={wbRoot} onChange={(e) => setWbRoot(e.target.value)} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="construct">construct (build)</option>
                  <option value="connect">connect (join)</option>
                  <option value="form">form (shape)</option>
                  <option value="act">act (do)</option>
                </select>
              </label>
              <label>Suffix
                <select value={wbSuffix} onChange={(e) => setWbSuffix(e.target.value)} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="ion">-ion (noun)</option>
                  <option value="ive">-ive (adj)</option>
                  <option value="able">-able (capable)</option>
                </select>
              </label>
            </div>
            <div className="p-4 rounded-xl bg-violet-50 dark:bg-violet-950/30 font-mono text-base font-extrabold text-violet-700 dark:text-violet-300">
              Built Morpheme Word: {wbPrefix} + {wbRoot} + {wbSuffix} → {(wbPrefix + wbRoot + wbSuffix).replace('tione', 'tion')}
            </div>
          </div>
        );

      case 'writing_eval': {
        const words = essayDraft.trim().split(/\s+/).filter(Boolean).length;
        const sentences = essayDraft.split(/[.!?]+/).filter((s) => s.trim().length > 2).length;
        return (
          <div className="space-y-3 text-xs">
            <textarea rows={4} value={essayDraft} onChange={(e) => setEssayDraft(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <div className="grid grid-cols-3 gap-3 font-mono tabular-nums font-bold">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">Words: {words}</div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">Sentences: {sentences}</div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">Target Fit: {words >= 50 && words <= 180 ? 'Board Format Fit' : 'Adjust Length'}</div>
            </div>
          </div>
        );
      }

      case 'preposition_drill':
        return (
          <div className="space-y-3 text-xs">
            <p className="text-sm font-bold">Fill in the blank: &ldquo;Ananya has been revising Science ____ two hours.&rdquo;</p>
            <div className="flex flex-wrap gap-2">
              {['since', 'for', 'from', 'by'].map((op) => (
                <button
                  key={op}
                  type="button"
                  onClick={() => {
                    setPrepPick(op);
                    if (op === 'for') onEarnCoins(10);
                  }}
                  className={`px-4 py-2 rounded-xl border font-bold cursor-pointer ${prepPick === op ? (op === 'for' ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30' : 'border-rose-500 bg-rose-50 dark:bg-rose-950/30') : 'border-slate-200 dark:border-slate-700'}`}
                >
                  {op}
                </button>
              ))}
            </div>
            {prepPick && (
              <p className="font-semibold">
                {prepPick === 'for' ? 'Correct! "for" is used for a duration of time (two hours); "since" is for a point of time.' : 'Hint: "two hours" is a duration, not a fixed starting point.'}
              </p>
            )}
          </div>
        );

      case 'hindi_muhavare':
        return (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {HINDI_MUHAVARE.map((m) => (
              <div key={m.phrase} className="py-2.5 space-y-0.5">
                <p className="font-bold text-slate-900 dark:text-slate-100">{m.phrase} — <span className="text-indigo-600 dark:text-indigo-400">{m.meaning}</span></p>
                <p className="text-slate-600 dark:text-slate-400">{m.usage}</p>
              </div>
            ))}
          </div>
        );

      case 'one_word_sub':
        return (
          <div className="space-y-3 text-xs">
            <input type="text" value={langSearch} onChange={(e) => setLangSearch(e.target.value)} placeholder="Search word or phrase..." className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {ONE_WORD_SUBS.filter((o) => !langSearch.trim() || o.word.toLowerCase().includes(langSearch.toLowerCase()) || o.phrase.toLowerCase().includes(langSearch.toLowerCase())).map((o) => (
                <div key={o.word} className="py-2.5 flex justify-between gap-2">
                  <span>{o.phrase}</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{o.word} ({o.syn})</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'study_allocator': {
        const weakHrs = ((totalStudyHrs * weakSubjPct) / 100).toFixed(1);
        const modHrs = ((totalStudyHrs * (100 - weakSubjPct) * 0.6) / 100).toFixed(1);
        const strongHrs = ((totalStudyHrs * (100 - weakSubjPct) * 0.4) / 100).toFixed(1);
        return (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-4 font-semibold">
              <label>Weekly Study Hours: {totalStudyHrs}h <input type="range" min={10} max={60} value={totalStudyHrs} onChange={(e) => setTotalStudyHrs(Number(e.target.value))} className="w-full" /></label>
              <label>Priority to Weak Subjects: {weakSubjPct}% <input type="range" min={30} max={70} value={weakSubjPct} onChange={(e) => setWeakSubjPct(Number(e.target.value))} className="w-full" /></label>
            </div>
            <div className="grid grid-cols-3 gap-3 font-mono tabular-nums font-bold">
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30">Weak Subjects: {weakHrs} hrs/wk</div>
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30">Core Revision: {modHrs} hrs/wk</div>
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30">Mock Tests & PYQs: {strongHrs} hrs/wk</div>
            </div>
          </div>
        );
      }

      case 'india_geo':
        return (
          <div className="space-y-3 text-xs">
            <input type="text" value={geoSearch} onChange={(e) => setGeoSearch(e.target.value)} placeholder="Search dam, river or state..." className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {INDIA_DAMS_RIVERS.filter((d) => !geoSearch.trim() || `${d.project} ${d.river} ${d.state}`.toLowerCase().includes(geoSearch.toLowerCase())).map((d) => (
                <div key={d.project} className="py-2.5">
                  <p className="font-bold text-slate-900 dark:text-slate-100">{d.project} · {d.river} River ({d.state})</p>
                  <p className="text-slate-600 dark:text-slate-400">{d.note}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'scientists_bank':
        return (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {SCIENTISTS_LIST.map((s) => (
              <div key={s.name} className="py-2.5">
                <p className="font-bold text-slate-900 dark:text-slate-100">{s.name} <span className="text-amber-600 dark:text-amber-400">({s.year})</span></p>
                <p className="text-slate-600 dark:text-slate-400">{s.work}</p>
              </div>
            ))}
          </div>
        );

      case 'mental_sprint':
        return (
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between font-mono tabular-nums">
              <span className="text-lg font-extrabold">Time: {sprintSec}s · Score: {sprintScore}</span>
              <button
                type="button"
                onClick={() => {
                  setSprintScore(0);
                  setSprintSec(45);
                  setSprintActive(true);
                  nextSprintQuestion();
                }}
                className={`px-4 py-2 rounded-xl text-white font-bold flex items-center gap-1.5 cursor-pointer ${classTheme.accentBg}`}
              >
                {sprintActive ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{sprintActive ? 'Restart' : 'Start 45s Sprint'}</span>
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!sprintActive) setSprintActive(true);
                if (Number(sprintAns.trim()) === sprintQ.ans) {
                  setSprintScore((s) => s + 1);
                  onEarnCoins(5);
                }
                nextSprintQuestion();
              }}
              className="flex items-center gap-3"
            >
              <span className="text-xl font-mono font-extrabold">{sprintQ.text} = ?</span>
              <input type="number" value={sprintAns} onChange={(e) => setSprintAns(e.target.value)} placeholder="Ans" className="w-28 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-sm" />
              <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold cursor-pointer">Check</button>
            </form>
          </div>
        );

      case 'ascii_base':
        return (
          <div className="space-y-4 text-xs font-mono">
            <div className="grid grid-cols-2 gap-3">
              <label>Decimal Integer (0–4095): <input type="number" min={0} max={4095} value={baseDec} onChange={(e) => setBaseDec(Math.min(4095, Math.max(0, Number(e.target.value) || 0)))} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" /></label>
              <label>Single Character ASCII: <input type="text" maxLength={1} value={asciiChar} onChange={(e) => setAsciiChar(e.target.value || 'A')} className="w-full mt-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" /></label>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-1">
              <p>Binary: <strong>{baseDec.toString(2)}₂</strong> · Octal: <strong>{baseDec.toString(8)}₈</strong> · Hex: <strong>{baseDec.toString(16).toUpperCase()}₁₆</strong></p>
              <p>ASCII of &ldquo;{asciiChar}&rdquo; = Decimal <strong>{asciiChar.charCodeAt(0)}</strong> · Binary <strong>{asciiChar.charCodeAt(0).toString(2)}</strong></p>
            </div>
          </div>
        );

      case 'constitution_hub':
        return (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {CONSTITUTION_ARTICLES.map((a) => (
              <div key={a.art} className="py-2.5">
                <p className="font-bold text-indigo-600 dark:text-indigo-400">{a.art} — {a.title}</p>
                <p className="text-slate-600 dark:text-slate-400">{a.detail}</p>
              </div>
            ))}
          </div>
        );

      case 'rapid_challenge': {
        const rq = RAPID_CHALLENGE_BANK[rapidIdx];
        return (
          <div className="space-y-3 text-xs">
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{rq.q}</p>
            <div className="grid grid-cols-2 gap-2">
              {rq.opts.map((o, i) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => {
                    setRapidPick(i);
                    if (i === rq.ans) onEarnCoins(15);
                  }}
                  className={`p-3 rounded-xl border text-left font-semibold cursor-pointer ${
                    rapidPick === i
                      ? i === rq.ans
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
                        : 'border-rose-500 bg-rose-50 dark:bg-rose-950/30'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
            {rapidPick !== null && <p className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-medium">{rq.exp}</p>}
            <button
              type="button"
              onClick={() => {
                setRapidPick(null);
                setRapidIdx((i) => (i + 1) % RAPID_CHALLENGE_BANK.length);
              }}
              className={`px-4 py-2 rounded-xl text-white font-bold cursor-pointer ${classTheme.accentBg}`}
            >
              Next Rapid Question
            </button>
          </div>
        );
      }

      case 'mnemonic_vault':
        return (
          <div className="space-y-4 text-xs">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newMnTitle.trim() || !newMnTrick.trim()) return;
                setMnemonics((prev) => [{ id: `mn-${Date.now()}`, title: newMnTitle.trim(), trick: newMnTrick.trim() }, ...prev]);
                setNewMnTitle('');
                setNewMnTrick('');
              }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-2"
            >
              <input type="text" required value={newMnTitle} onChange={(e) => setNewMnTitle(e.target.value)} placeholder="Topic Title" className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
              <input type="text" required value={newMnTrick} onChange={(e) => setNewMnTrick(e.target.value)} placeholder="Memory Trick / Formula" className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
              <button type="submit" className={`px-4 py-2 rounded-xl text-white font-bold cursor-pointer ${classTheme.accentBg}`}>Save Trick</button>
            </form>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {mnemonics.map((m) => (
                <div key={m.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">{m.title}</p>
                    <p className="text-slate-600 dark:text-slate-400">{m.trick}</p>
                  </div>
                  <button type="button" onClick={() => setMnemonics((prev) => prev.filter((x) => x.id !== m.id))} className="p-1.5 text-rose-500 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-white/85">
            Complete Interactive Learning Hub · Class 1–12 All Subjects
          </p>
          <h2 className="text-2xl font-extrabold flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            <span>52+ Best Interactive Educational Features Lab</span>
          </h2>
          <p className="text-xs text-white/90">
            Virtual Physics & Chemistry Labs, Live SVG Maths Graphers, Biology Explorers, Grammar Drills, Mental Sprints & Study Planners.
          </p>
        </div>
        <div className="text-right font-mono tabular-nums shrink-0">
          <p className="text-3xl font-extrabold">52</p>
          <p className="text-[11px] text-white/85">Live Interactive Tools</p>
        </div>
      </div>

      {/* Category Filter Bar & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 text-xs font-semibold">
          {[
            { id: 'all', label: 'All (52)', icon: Sparkles },
            { id: 'physics', label: 'Physics (10)', icon: Atom },
            { id: 'chemistry', label: 'Chemistry (8)', icon: FlaskConical },
            { id: 'maths', label: 'Maths (10)', icon: Calculator },
            { id: 'biology', label: 'Biology (8)', icon: HeartPulse },
            { id: 'languages', label: 'Languages (8)', icon: Languages },
            { id: 'strategy_gk', label: 'Strategy & GK (8)', icon: Compass },
          ].map((c) => {
            const Icon = c.icon;
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id as EduCategory)}
                className={`px-3 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors ${
                  active
                    ? `${classTheme.accentBg} text-white`
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search any of 52 features..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs"
          />
        </div>
      </div>

      {/* Interactive Stage + 52-Feature Directory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Directory (52 Tools) */}
        <div className="lg:col-span-5 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 max-h-[600px] overflow-y-auto space-y-1.5">
          {filteredTools.map((t) => {
            const active = t.id === activeTool.id;
            const badge = CAT_BADGE[t.category];
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveId(t.id)}
                className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                  active
                    ? `bg-gradient-to-r ${badge.grad} text-white border-transparent shadow-sm`
                    : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <span className={`font-mono text-xs font-extrabold tabular-nums mt-0.5 ${active ? 'text-white/90' : 'text-slate-400'}`}>
                  {String(t.num).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <p className={`text-xs font-bold truncate ${active ? 'text-white' : 'text-slate-900 dark:text-slate-100'}`}>
                    {t.title}
                  </p>
                  <p className={`text-[11px] truncate ${active ? 'text-white/85' : 'text-slate-500 dark:text-slate-400'}`}>
                    {t.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Interactive Sandbox Stage */}
        <div className="lg:col-span-7 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Feature #{String(activeTool.num).padStart(2, '0')} · {CAT_BADGE[activeTool.category].label}
              </p>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                {activeTool.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{activeTool.subtitle}</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>Interactive Mode</span>
            </div>
          </div>

          {renderActiveStage()}

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
            <span className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>All 52 interactive tools work offline-ready for Class 1–12</span>
            </span>
            <span className="flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
              <Award className="w-3.5 h-3.5" />
              <span>Quizzes reward +Coins</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
