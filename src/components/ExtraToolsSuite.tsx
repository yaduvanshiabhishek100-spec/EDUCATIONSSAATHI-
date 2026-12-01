import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookA,
  Calculator,
  CheckCircle2,
  Compass,
  Copy,
  Flame,
  FlaskConical,
  Grid3X3,
  Printer,
  Search,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  FEATURE_PILLARS,
  NEWLY_ADDED_FEATURE_COUNT,
  SAMPLE_LEADERBOARD,
  TENSES_MATRIX,
  TOTAL_FEATURE_COUNT,
  VOCAB_BANK,
} from '../data/featureCatalog.ts';
import type {
  ClassTheme,
  FeatureDeepLink,
  NavTab,
  PracticeToolId,
  StudentAccount,
} from '../types.ts';

interface ExtraToolsSuiteProps {
  activeTool: PracticeToolId;
  classTheme: ClassTheme;
  student: StudentAccount;
  onEarnCoins: (amount: number) => void;
  onNavigateTab: (tab: NavTab) => void;
  onSelectTool: (tool: PracticeToolId) => void;
  deepLink?: FeatureDeepLink | null;
}

// Safe recursive-descent mathematical evaluator (no eval / Function)
function safeEvalMath(rawExpr: string): number {
  const cleaned = rawExpr
    .replace(/π/g, String(Math.PI))
    .replace(/e/g, String(Math.E))
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/\s+/g, '');

  let pos = 0;

  function parseExpression(): number {
    let val = parseTerm();
    while (pos < cleaned.length && (cleaned[pos] === '+' || cleaned[pos] === '-')) {
      const op = cleaned[pos++];
      const rhs = parseTerm();
      val = op === '+' ? val + rhs : val - rhs;
    }
    return val;
  }

  function parseTerm(): number {
    let val = parsePower();
    while (pos < cleaned.length && (cleaned[pos] === '*' || cleaned[pos] === '/')) {
      const op = cleaned[pos++];
      const rhs = parsePower();
      if (op === '*') val *= rhs;
      else {
        if (rhs === 0) throw new Error('Division by zero');
        val /= rhs;
      }
    }
    return val;
  }

  function parsePower(): number {
    let base = parseUnary();
    if (pos < cleaned.length && cleaned[pos] === '^') {
      pos++;
      const exp = parsePower();
      base = Math.pow(base, exp);
    }
    return base;
  }

  function parseUnary(): number {
    if (cleaned[pos] === '-') {
      pos++;
      return -parseUnary();
    }
    if (cleaned[pos] === '+') {
      pos++;
      return parseUnary();
    }
    return parsePrimary();
  }

  function parsePrimary(): number {
    if (cleaned[pos] === '(') {
      pos++;
      const inner = parseExpression();
      if (cleaned[pos] === ')') pos++;
      return inner;
    }

    const funcMatch = /^(sin|cos|tan|sqrt|log|ln)\(/.exec(cleaned.slice(pos));
    if (funcMatch) {
      const fn = funcMatch[1];
      pos += fn.length + 1;
      const arg = parseExpression();
      if (cleaned[pos] === ')') pos++;
      if (fn === 'sin') return Math.sin((arg * Math.PI) / 180);
      if (fn === 'cos') return Math.cos((arg * Math.PI) / 180);
      if (fn === 'tan') return Math.tan((arg * Math.PI) / 180);
      if (fn === 'sqrt') return Math.sqrt(arg);
      if (fn === 'log') return Math.log10(arg);
      return Math.log(arg);
    }

    const numMatch = /^[0-9]+(\.[0-9]+)?/.exec(cleaned.slice(pos));
    if (!numMatch) throw new Error('Invalid token');
    pos += numMatch[0].length;
    return Number(numMatch[0]);
  }

  const result = parseExpression();
  if (pos !== cleaned.length || !Number.isFinite(result)) {
    throw new Error('Malformed expression');
  }
  return result;
}

export const ExtraToolsSuite: React.FC<ExtraToolsSuiteProps> = ({
  activeTool,
  classTheme,
  student,
  onEarnCoins,
  onNavigateTab,
  onSelectTool,
  deepLink,
}) => {
  // 1. Maths Tables & Mental Speed Trainer
  const [selectedTable, setSelectedTable] = useState(12);
  const [tableTab, setTableTab] = useState<'tables' | 'squares' | 'speed'>('tables');

  useEffect(() => {
    if (deepLink?.tableNum && deepLink.tableNum >= 1 && deepLink.tableNum <= 30) {
      setSelectedTable(deepLink.tableNum);
      setTableTab('tables');
    }
    if (deepLink?.labTab) {
      setLabChoice(deepLink.labTab);
    }
  }, [deepLink]);
  const [speedRunning, setSpeedRunning] = useState(false);
  const [speedTime, setSpeedTime] = useState(30);
  const [speedScore, setSpeedScore] = useState(0);
  const [speedPrompt, setSpeedPrompt] = useState<{ a: number; b: number; op: '+' | '×' }>({ a: 12, b: 8, op: '×' });
  const [speedInput, setSpeedInput] = useState('');

  useEffect(() => {
    if (!speedRunning) return;
    const id = setInterval(() => {
      setSpeedTime((prev) => {
        if (prev <= 1) {
          setSpeedRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [speedRunning]);

  const nextSpeedQuestion = () => {
    const useMul = Math.random() > 0.35;
    const a = useMul ? Math.floor(Math.random() * 14) + 3 : Math.floor(Math.random() * 45) + 12;
    const b = useMul ? Math.floor(Math.random() * 11) + 2 : Math.floor(Math.random() * 40) + 10;
    setSpeedPrompt({ a, b, op: useMul ? '×' : '+' });
    setSpeedInput('');
  };

  const submitSpeedAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    const expected = speedPrompt.op === '×' ? speedPrompt.a * speedPrompt.b : speedPrompt.a + speedPrompt.b;
    if (Number(speedInput.trim()) === expected) {
      setSpeedScore((s) => s + 1);
      onEarnCoins(5);
    }
    nextSpeedQuestion();
  };

  // 2. Scientific Calculator & Unit Converter
  const [calcExpr, setCalcExpr] = useState('sin(30) + sqrt(144)');
  const [calcResult, setCalcResult] = useState('12.5');
  const [calcHistory, setCalcHistory] = useState<string[]>(['sin(30) + sqrt(144) = 12.5']);
  const [unitCategory, setUnitCategory] = useState<'temp' | 'length' | 'speed' | 'energy'>('temp');
  const [unitValue, setUnitValue] = useState('100');

  const handleEvaluateCalc = () => {
    try {
      const val = safeEvalMath(calcExpr);
      const formatted = Number.isInteger(val) ? String(val) : val.toFixed(4).replace(/\.?0+$/, '');
      setCalcResult(formatted);
      setCalcHistory((prev) => [`${calcExpr} = ${formatted}`, ...prev].slice(0, 6));
    } catch {
      setCalcResult('Syntax Error');
    }
  };

  const unitConversions = useMemo(() => {
    const v = Number(unitValue) || 0;
    if (unitCategory === 'temp') {
      return [
        { label: 'Celsius (°C)', value: `${v} °C` },
        { label: 'Kelvin (K)', value: `${(v + 273.15).toFixed(2)} K` },
        { label: 'Fahrenheit (°F)', value: `${((v * 9) / 5 + 32).toFixed(2)} °F` },
      ];
    }
    if (unitCategory === 'length') {
      return [
        { label: 'Centimetres (cm)', value: `${v} cm` },
        { label: 'Metres (m)', value: `${(v / 100).toFixed(4)} m` },
        { label: 'Kilometres (km)', value: `${(v / 100000).toFixed(6)} km` },
      ];
    }
    if (unitCategory === 'speed') {
      return [
        { label: 'km/h', value: `${v} km/h` },
        { label: 'm/s (SI Unit)', value: `${((v * 5) / 18).toFixed(3)} m/s` },
        { label: 'cm/s', value: `${(((v * 5) / 18) * 100).toFixed(1)} cm/s` },
      ];
    }
    return [
      { label: 'Joules (J)', value: `${v} J` },
      { label: 'Calories (cal)', value: `${(v / 4.184).toFixed(3)} cal` },
      { label: 'Kilowatt-hour (kWh)', value: `${(v / 3600000).toExponential(3)} kWh` },
    ];
  }, [unitCategory, unitValue]);

  // 3. Vocabulary & Grammar Booster + Tenses Matrix
  const [vocabFilter, setVocabFilter] = useState<'All' | 'Board Vocab' | 'Idiom' | 'Grammar Rule' | 'Hindi Vyakaran' | 'Tenses Matrix'>('All');
  const [vocabQuery, setVocabQuery] = useState('');
  const filteredVocab = VOCAB_BANK.filter((v) => {
    const catOk = vocabFilter === 'All' || v.category === vocabFilter;
    const q = vocabQuery.trim().toLowerCase();
    const qOk = !q || v.word.toLowerCase().includes(q) || v.meaningEn.toLowerCase().includes(q) || v.meaningHi.toLowerCase().includes(q);
    return catOk && qOk;
  });

  // 4. Interactive Science Concept Labs
  const [labChoice, setLabChoice] = useState<'ohms' | 'optics' | 'ph' | 'biology'>('ohms');
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(6);
  const currentAmps = voltage / resistance;
  const powerWatts = voltage * currentAmps;

  const [focalLength, setFocalLength] = useState(15);
  const [objectDist, setObjectDist] = useState(30);
  const imageDist = objectDist === focalLength ? Infinity : (focalLength * -objectDist) / (-objectDist + focalLength);
  const magnification = Number.isFinite(imageDist) ? -imageDist / -objectDist : 0;

  const [phValue, setPhValue] = useState(7.0);
  const phMeta = useMemo(() => {
    if (phValue < 3) return { label: 'Strong Acid (▲ HIGH H⁺)', bg: 'bg-rose-600', example: 'Hydrochloric Acid / Lemon Juice' };
    if (phValue < 6.5) return { label: 'Weak Acid (Acidic)', bg: 'bg-orange-500', example: 'Vinegar / Milk / Acid Rain' };
    if (phValue <= 7.5) return { label: 'Neutral (● NOMINAL)', bg: 'bg-emerald-600', example: 'Pure Distilled Water / Human Blood (7.4)' };
    if (phValue <= 11) return { label: 'Weak Base (Alkaline)', bg: 'bg-cyan-600', example: 'Baking Soda / Milk of Magnesia' };
    return { label: 'Strong Base (▲ HIGH OH⁻)', bg: 'bg-indigo-600', example: 'Soap Solution / Caustic Soda (NaOH)' };
  }, [phValue]);

  const [parent1Gen, setParent1Gen] = useState<'TT' | 'Tt' | 'tt'>('Tt');
  const [parent2Gen, setParent2Gen] = useState<'TT' | 'Tt' | 'tt'>('Tt');
  const [sunlightPct, setSunlightPct] = useState(70);

  const punnettGrid = useMemo(() => {
    const a1 = [parent1Gen[0], parent1Gen[1]];
    const a2 = [parent2Gen[0], parent2Gen[1]];
    const cells = a1.flatMap((g1) =>
      a2.map((g2) => {
        const pair = [g1, g2].sort().join('');
        const tall = pair.includes('T');
        return { pair, tall };
      })
    );
    const tallCount = cells.filter((c) => c.tall).length;
    return { cells, tallPct: Math.round((tallCount / 4) * 100), dwarfPct: Math.round(((4 - tallCount) / 4) * 100) };
  }, [parent1Gen, parent2Gen]);

  // 5. Rewards, Referral & Certificate Studio
  const [copiedRef, setCopiedRef] = useState(false);

  // 6. 1064+ Features Explorer
  const [atlasQuery, setAtlasQuery] = useState('');
  const [atlasOnlyNew, setAtlasOnlyNew] = useState(false);

  if (activeTool === 'tables') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 text-white">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Grid3X3 className="w-5 h-5" />
              <span>Maths Tables (1–30), Squares & Speed Arena</span>
            </h2>
            <p className="text-xs text-blue-100 mt-1">
              Build lightning calculation speed for NCERT, Olympiad & Board exams
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/15">
            {[
              { id: 'tables', label: 'Tables 1–30' },
              { id: 'squares', label: 'Squares & Cubes' },
              { id: 'speed', label: '30s Speed Quiz' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTableTab(t.id as typeof tableTab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  tableTab === t.id ? 'bg-white text-blue-700' : 'text-white hover:bg-white/10'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {tableTab === 'tables' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 p-5 rounded-2xl border border-indigo-200 dark:border-indigo-800/70 bg-white dark:bg-slate-900 space-y-3">
              <p className="text-xs font-bold text-slate-600 dark:text-slate-400">Pick Any Table (1 to 30)</p>
              <div className="grid grid-cols-6 gap-2">
                {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setSelectedTable(n)}
                    className={`h-10 rounded-xl text-xs font-mono tabular-nums font-bold transition-colors cursor-pointer ${
                      selectedTable === n
                        ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white'
                        : 'bg-indigo-50/70 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-indigo-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 p-6 rounded-2xl border border-cyan-200 dark:border-cyan-800/70 bg-white dark:bg-slate-900 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Multiplication Table of {selectedTable}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
                {Array.from({ length: 10 }, (_, idx) => idx + 1).map((m) => (
                  <div
                    key={m}
                    className="px-4 py-3 rounded-xl bg-gradient-to-r from-sky-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800 border border-sky-100 dark:border-slate-700 flex items-center justify-between font-mono tabular-nums text-sm"
                  >
                    <span className="text-slate-600 dark:text-slate-300">
                      {selectedTable} × {m}
                    </span>
                    <span className="font-extrabold text-indigo-700 dark:text-cyan-300">
                      {selectedTable * m}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tableTab === 'squares' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
              <div
                key={n}
                className="p-4 rounded-2xl border border-violet-200 dark:border-violet-800/70 bg-gradient-to-br from-violet-50/80 to-fuchsia-50/70 dark:from-slate-900 dark:to-slate-900 space-y-1 font-mono tabular-nums"
              >
                <p className="text-xs font-bold text-violet-700 dark:text-violet-300">Base {n}</p>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{n}² = {n * n}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">{n}³ = {n * n * n}</p>
              </div>
            ))}
          </div>
        )}

        {tableTab === 'speed' && (
          <div className="max-w-lg mx-auto p-6 rounded-3xl border border-amber-200 dark:border-amber-800/70 bg-white dark:bg-slate-900 space-y-5 text-center">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-amber-600 dark:text-amber-400">Score: {speedScore} (+5 Coins/hit)</span>
              <span className="font-mono tabular-nums px-3 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-200">
                {speedTime}s left
              </span>
            </div>

            {!speedRunning ? (
              <div className="space-y-4 py-4">
                <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                  {speedTime === 0 ? `Time Up! Final Score: ${speedScore}` : '30-Second Rapid Fire Maths'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSpeedScore(0);
                    setSpeedTime(30);
                    setSpeedRunning(true);
                    nextSpeedQuestion();
                  }}
                  className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 cursor-pointer"
                >
                  {speedTime === 0 ? 'Play Again' : 'Start 30s Challenge'}
                </button>
              </div>
            ) : (
              <form onSubmit={submitSpeedAnswer} className="space-y-4">
                <p className="text-4xl font-extrabold font-mono tabular-nums text-slate-900 dark:text-slate-100 py-2">
                  {speedPrompt.a} {speedPrompt.op} {speedPrompt.b} = ?
                </p>
                <div className="flex gap-2">
                  <input
                    type="number"
                    autoFocus
                    value={speedInput}
                    onChange={(e) => setSpeedInput(e.target.value)}
                    placeholder="Type answer..."
                    className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-center font-mono text-lg text-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer"
                  >
                    Check
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    );
  }

  if (activeTool === 'calculator') {
    const keypad = ['7', '8', '9', '÷', 'sin(', '4', '5', '6', '×', 'cos(', '1', '2', '3', '-', 'sqrt(', '0', '.', '(', ')', '+', '^', 'π', 'log(', 'ln('];
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 p-6 rounded-3xl border border-cyan-200 dark:border-cyan-800/70 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-cyan-600" />
              <span>Scientific Calculator (Degree Mode)</span>
            </h2>
            <button
              type="button"
              onClick={() => {
                setCalcExpr('');
                setCalcResult('0');
              }}
              className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
            >
              Clear
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white space-y-1.5">
            <input
              type="text"
              value={calcExpr}
              onChange={(e) => setCalcExpr(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleEvaluateCalc();
              }}
              className="w-full bg-transparent text-right font-mono text-sm text-cyan-200 focus:outline-none"
              placeholder="Enter expression..."
            />
            <p className="text-right font-mono tabular-nums text-3xl font-extrabold text-white">
              = {calcResult}
            </p>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {keypad.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setCalcExpr((prev) => prev + key)}
                className="py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-cyan-50 dark:hover:bg-cyan-950/40 text-xs font-mono font-bold text-slate-800 dark:text-slate-100 cursor-pointer"
              >
                {key}
              </button>
            ))}
            <button
              type="button"
              onClick={handleEvaluateCalc}
              className="py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-extrabold cursor-pointer"
            >
              =
            </button>
          </div>

          {calcHistory.length > 0 && (
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1">
              <p className="text-xs font-semibold text-slate-500">Recent Tape</p>
              {calcHistory.map((h, i) => (
                <p key={i} className="text-xs font-mono text-slate-600 dark:text-slate-400">
                  {h}
                </p>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 p-6 rounded-3xl border border-emerald-200 dark:border-emerald-800/70 bg-white dark:bg-slate-900 space-y-5">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            SI Unit Converter
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'temp', label: 'Temperature' },
              { id: 'length', label: 'Length' },
              { id: 'speed', label: 'Speed' },
              { id: 'energy', label: 'Energy' },
            ].map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => setUnitCategory(u.id as typeof unitCategory)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  unitCategory === u.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>

          <input
            type="number"
            value={unitValue}
            onChange={(e) => setUnitValue(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-base text-slate-900 dark:text-slate-100"
          />

          <div className="space-y-2.5">
            {unitConversions.map((item) => (
              <div
                key={item.label}
                className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-800/60 flex items-center justify-between text-xs"
              >
                <span className="font-semibold text-slate-700 dark:text-slate-300">{item.label}</span>
                <span className="font-mono tabular-nums font-bold text-emerald-700 dark:text-emerald-300">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activeTool === 'vocab') {
    return (
      <div className="space-y-6">
        <div className="p-6 rounded-3xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <BookA className="w-5 h-5" />
              <span>Bilingual Vocabulary, Idioms & Grammar Lab</span>
            </h2>
            <p className="text-xs text-purple-100 mt-1">
              English Board Writing, Active-Passive Rules & Hindi Vyakaran (संधि / समास)
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-purple-200 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={vocabQuery}
              onChange={(e) => setVocabQuery(e.target.value)}
              placeholder="Search word, idiom, Hindi rule..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/15 border border-white/25 text-xs text-white placeholder:text-purple-200 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['All', 'Board Vocab', 'Idiom', 'Grammar Rule', 'Hindi Vyakaran', 'Tenses Matrix'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setVocabFilter(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                vocabFilter === cat
                  ? 'bg-violet-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {vocabFilter === 'Tenses Matrix' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TENSES_MATRIX.map((t) => (
              <div key={t.tense} className="p-5 rounded-2xl border border-indigo-200 dark:border-indigo-800/70 bg-white dark:bg-slate-900 space-y-2">
                <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{t.tense}</p>
                <p className="px-3 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                  {t.formula}
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300">{t.exampleEn}</p>
                <p className="text-xs font-semibold text-orange-700 dark:text-amber-300">{t.exampleHi}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredVocab.map((entry, idx) => {
              const cardColors = [
                'border-violet-200 dark:border-violet-800/70 bg-violet-50/50 dark:bg-slate-900',
                'border-pink-200 dark:border-pink-800/70 bg-pink-50/50 dark:bg-slate-900',
                'border-cyan-200 dark:border-cyan-800/70 bg-cyan-50/50 dark:bg-slate-900',
                'border-amber-200 dark:border-amber-800/70 bg-amber-50/50 dark:bg-slate-900',
              ];
              return (
                <div
                  key={entry.id}
                  className={`p-5 rounded-2xl border space-y-2.5 ${cardColors[idx % cardColors.length]}`}
                >
                  <p className="text-xs font-semibold text-violet-700 dark:text-violet-300">
                    {entry.category} · {entry.pos}
                  </p>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                    {entry.word}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{entry.meaningEn}</p>
                  <p className="text-xs font-semibold text-orange-700 dark:text-amber-300">
                    {entry.meaningHi}
                  </p>
                  <p className="text-xs italic text-slate-600 dark:text-slate-400">
                    “{entry.example}”
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Related: <span className="font-semibold">{entry.synonym}</span>
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (activeTool === 'labs') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 text-white">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <FlaskConical className="w-5 h-5" />
              <span>Interactive Science Concept Labs</span>
            </h2>
            <p className="text-xs text-amber-50 mt-1">
              Manipulate live sliders for Physics, Chemistry, Optics & Biology Genetics
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/20">
            {[
              { id: 'ohms', label: 'Ohm’s Law Circuit' },
              { id: 'optics', label: 'Optics Lens Bench' },
              { id: 'ph', label: 'pH Indicator Lab' },
              { id: 'biology', label: 'Biology Genetics' },
            ].map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLabChoice(l.id as typeof labChoice)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  labChoice === l.id ? 'bg-white text-orange-700' : 'text-white hover:bg-white/10'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {labChoice === 'ohms' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 p-6 rounded-2xl border border-sky-200 dark:border-sky-800/70 bg-white dark:bg-slate-900 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Live DC Circuit Loop (V = I · R)
                </p>
                <span className={`text-xs font-bold ${currentAmps > 4 ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {currentAmps > 4 ? '▲ HIGH CURRENT LOAD' : '● NOMINAL FLOW'}
                </span>
              </div>
              <svg viewBox="0 0 360 180" className="w-full h-44 rounded-xl bg-slate-950 p-3">
                <rect x="45" y="30" width="270" height="120" rx="16" fill="none" stroke="#0284c7" strokeWidth="4" />
                <rect x="22" y="68" width="46" height="44" rx="8" fill="#f59e0b" />
                <text x="45" y="95" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">
                  {voltage}V
                </text>
                <rect x="285" y="64" width="54" height="52" rx="8" fill="#10b981" />
                <text x="312" y="95" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">
                  {resistance}Ω
                </text>
                <circle cx="180" cy="30" r="9" fill={currentAmps > 4 ? '#f43f5e' : '#38bdf8'} />
                <text x="180" y="95" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="bold">
                  I = {currentAmps.toFixed(2)} A | P = {powerWatts.toFixed(1)} W
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span>Supply Voltage (V)</span>
                  <span className="font-mono tabular-nums">{voltage} V</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={24}
                  value={voltage}
                  onChange={(e) => setVoltage(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span>Load Resistance (R)</span>
                  <span className="font-mono tabular-nums">{resistance} Ω</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={20}
                  value={resistance}
                  onChange={(e) => setResistance(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/30 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                <p><span className="font-bold">Current (I = V/R):</span> {currentAmps.toFixed(2)} Amperes</p>
                <p><span className="font-bold">Power Dissipated (P = VI):</span> {powerWatts.toFixed(2)} Watts</p>
              </div>
            </div>
          </div>
        )}

        {labChoice === 'optics' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/70 bg-white dark:bg-slate-900 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Convex Lens Optical Bench (1/v - 1/u = 1/f)
                </p>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {Number.isFinite(imageDist) ? (imageDist > 0 ? '● REAL & INVERTED' : '▲ VIRTUAL & ERECT') : '● IMAGE AT INFINITY'}
                </span>
              </div>
              <svg viewBox="0 0 400 180" className="w-full h-44 rounded-xl bg-slate-950 p-3">
                <line x1="15" y1="90" x2="385" y2="90" stroke="#475569" strokeWidth="2" strokeDasharray="4 4" />
                <ellipse cx="200" cy="90" rx="10" ry="62" fill="#38bdf8" fillOpacity="0.35" stroke="#38bdf8" strokeWidth="2" />
                <circle cx={200 - focalLength * 3} cy="90" r="3" fill="#f59e0b" />
                <circle cx={200 + focalLength * 3} cy="90" r="3" fill="#f59e0b" />
                <line x1={200 - objectDist * 3} y1="90" x2={200 - objectDist * 3} y2="48" stroke="#f43f5e" strokeWidth="4" />
                {Number.isFinite(imageDist) && (
                  <line
                    x1={Math.min(380, Math.max(20, 200 + imageDist * 3))}
                    y1="90"
                    x2={Math.min(380, Math.max(20, 200 + imageDist * 3))}
                    y2={90 - magnification * 42}
                    stroke="#10b981"
                    strokeWidth="4"
                  />
                )}
              </svg>
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span>Focal Length (f)</span>
                  <span className="font-mono tabular-nums">+{focalLength} cm</span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={25}
                  value={focalLength}
                  onChange={(e) => setFocalLength(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span>Object Distance (|u|)</span>
                  <span className="font-mono tabular-nums">-{objectDist} cm</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={50}
                  value={objectDist}
                  onChange={(e) => setObjectDist(Number(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 text-xs space-y-1">
                <p><span className="font-bold">Image Distance (v):</span> {Number.isFinite(imageDist) ? `${imageDist.toFixed(1)} cm` : 'Infinity'}</p>
                <p><span className="font-bold">Magnification (m):</span> {Number.isFinite(imageDist) ? `${magnification.toFixed(2)}×` : 'Highly Magnified'}</p>
                <p><span className="font-bold">Lens Power (P):</span> +{(100 / focalLength).toFixed(2)} D</p>
              </div>
            </div>
          </div>
        )}

        {labChoice === 'ph' && (
          <div className="p-6 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-white dark:bg-slate-900 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">Universal Indicator pH Scale (0–14)</p>
                <h3 className="text-2xl font-extrabold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                  pH = {phValue.toFixed(1)}
                </h3>
              </div>
              <span className={`px-4 py-2 rounded-xl text-xs font-bold text-white ${phMeta.bg}`}>
                {phMeta.label}
              </span>
            </div>

            <div className="h-4 rounded-full bg-gradient-to-r from-rose-600 via-amber-400 via-emerald-500 to-indigo-700" />
            <input
              type="range"
              min={0}
              max={14}
              step={0.5}
              value={phValue}
              onChange={(e) => setPhValue(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                <p className="font-bold text-slate-900 dark:text-slate-100">Common Substance</p>
                <p className="text-slate-600 dark:text-slate-300 mt-1">{phMeta.example}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                <p className="font-bold text-slate-900 dark:text-slate-100">Litmus Paper Test</p>
                <p className="text-slate-600 dark:text-slate-300 mt-1">
                  {phValue < 7 ? 'Blue Litmus turns Red' : phValue > 7 ? 'Red Litmus turns Blue' : 'No colour change'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                <p className="font-bold text-slate-900 dark:text-slate-100">Phenolphthalein</p>
                <p className="text-slate-600 dark:text-slate-300 mt-1">
                  {phValue >= 8.2 ? 'Turns Pink / Magenta' : 'Remains Colourless'}
                </p>
              </div>
            </div>
          </div>
        )}
        {labChoice === 'biology' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 p-6 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-white dark:bg-slate-900 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Mendel Punnett Square Genetics Simulator (Tall T vs Dwarf t)
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-slate-600 dark:text-slate-400">Parent 1 Genotype</label>
                  <select
                    value={parent1Gen}
                    onChange={(e) => setParent1Gen(e.target.value as 'TT' | 'Tt' | 'tt')}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono font-bold"
                  >
                    <option value="TT">TT (Homozygous Tall)</option>
                    <option value="Tt">Tt (Hybrid Tall)</option>
                    <option value="tt">tt (Dwarf)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-600 dark:text-slate-400">Parent 2 Genotype</label>
                  <select
                    value={parent2Gen}
                    onChange={(e) => setParent2Gen(e.target.value as 'TT' | 'Tt' | 'tt')}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono font-bold"
                  >
                    <option value="TT">TT (Homozygous Tall)</option>
                    <option value="Tt">Tt (Hybrid Tall)</option>
                    <option value="tt">tt (Dwarf)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {punnettGrid.cells.map((cell, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl text-center font-mono ${
                      cell.tall
                        ? 'bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800'
                    }`}
                  >
                    <p className="text-xl font-extrabold text-slate-900 dark:text-slate-100">{cell.pair}</p>
                    <p className="text-xs font-semibold mt-0.5 text-slate-600 dark:text-slate-300">
                      {cell.tall ? 'Tall Plant' : 'Dwarf Plant'}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs font-mono flex justify-between">
                <span>Tall Offspring: {punnettGrid.tallPct}%</span>
                <span>Dwarf Offspring: {punnettGrid.dwarfPct}%</span>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 rounded-2xl border border-cyan-200 dark:border-cyan-800/70 bg-white dark:bg-slate-900 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Plant Xylem Water Transport & Transpiration Rate
              </h3>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span>Sunlight & Wind Intensity</span>
                  <span className="font-mono tabular-nums">{sunlightPct}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={sunlightPct}
                  onChange={(e) => setSunlightPct(Number(e.target.value))}
                  className="w-full accent-cyan-600 cursor-pointer"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/30">
                  <p className="text-slate-500">Xylem Pull (H₂O)</p>
                  <p className="text-lg font-extrabold text-sky-700 dark:text-sky-300 mt-1">
                    {(sunlightPct * 0.45).toFixed(1)} mL/hr
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30">
                  <p className="text-slate-500">Stomatal Opening</p>
                  <p className="text-lg font-extrabold text-amber-700 dark:text-amber-300 mt-1">
                    {sunlightPct > 65 ? 'Wide Open' : sunlightPct > 30 ? 'Moderate' : 'Partially Closed'}
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Transpiration pull through xylem vessels is unidirectional (roots → leaves), while phloem transports sucrose bidirectionally using ATP.
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (activeTool === 'rewards') {
    const badges = [
      { title: '7-Day Streak Flame', desc: 'Studied consecutively for 7 days', unlocked: student.streakDays >= 7, gradient: 'from-amber-500 to-orange-600' },
      { title: 'Coin Collector', desc: 'Earned 400+ Saathi Coins', unlocked: student.coins >= 400, gradient: 'from-emerald-500 to-teal-600' },
      { title: 'Board Scholar', desc: 'Active Class 1–12 Bilingual Profile', unlocked: true, gradient: 'from-blue-500 to-indigo-600' },
      { title: 'Saathi Pro Legend', desc: 'Direct UPI Premium unlocked', unlocked: student.isPremium, gradient: 'from-rose-500 to-pink-600' },
    ];

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 p-6 rounded-3xl border border-amber-200 dark:border-amber-800/70 bg-white dark:bg-slate-900 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span>All-India Student Leaderboard</span>
            </h2>
            <div className="space-y-2.5">
              {SAMPLE_LEADERBOARD.map((row) => (
                <div
                  key={row.rank}
                  className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-xl bg-gradient-to-br ${row.color} text-white text-xs font-extrabold flex items-center justify-center`}>
                      #{row.rank}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{row.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Class {row.classNum} · {row.board}
                      </p>
                    </div>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <p className="text-sm font-extrabold text-amber-600 dark:text-amber-400">{row.coins} Coins</p>
                    <p className="text-[11px] text-slate-500 flex items-center justify-end gap-1">
                      <Flame className="w-3 h-3 text-orange-500" />
                      <span>{row.streak}d</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 text-white space-y-3">
              <h3 className="text-base font-bold">Refer Friends & Earn +100 Coins</h3>
              <p className="text-xs text-purple-100 leading-relaxed">
                Share your invite code with classmates to unlock bonus Saathi Coins toward mock challenges.
              </p>
              <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/15 font-mono text-sm font-bold">
                <span>{student.referralCode}</span>
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(student.referralCode);
                    setCopiedRef(true);
                    setTimeout(() => setCopiedRef(false), 2000);
                  }}
                  className="text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedRef ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Achievement Badges</h3>
              <div className="grid grid-cols-2 gap-3">
                {badges.map((b) => (
                  <div
                    key={b.title}
                    className={`p-3.5 rounded-2xl border ${
                      b.unlocked
                        ? `bg-gradient-to-br ${b.gradient} text-white border-transparent`
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-500 opacity-70'
                    }`}
                  >
                    <Award className="w-4 h-4 mb-1.5" />
                    <p className="text-xs font-bold">{b.title}</p>
                    <p className="text-[11px] opacity-90 mt-0.5">{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Printable Achievement Certificate */}
        <div className="p-8 rounded-3xl border-2 border-amber-400/70 bg-gradient-to-br from-amber-50 via-white to-sky-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 text-center space-y-3">
          <p className="text-xs font-bold tracking-widest text-amber-600 dark:text-amber-400">
            EDUCATIONS SAATHI MERIT CERTIFICATE
          </p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            Awarded to {student.name}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
            For consistent bilingual study excellence in {classTheme.label} ({student.board}) with a {student.streakDays}-day study streak and {student.coins} Saathi Coins.
          </p>
          <button
            type="button"
            onClick={() => window.print()}
            className="mt-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600 inline-flex items-center gap-2 cursor-pointer no-print"
          >
            <Printer className="w-4 h-4" />
            <span>Print Merit Certificate</span>
          </button>
        </div>
      </div>
    );
  }

  // 6. 1064+ Features Atlas Explorer ('atlas')
  const q = atlasQuery.trim().toLowerCase();
  const filteredPillars = FEATURE_PILLARS.filter(
    (p) =>
      (!atlasOnlyNew || p.isNewBoost) &&
      (!q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.capabilities.some((c) => c.toLowerCase().includes(q)))
  );

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-3xl bg-gradient-to-r from-fuchsia-600 via-violet-600 to-cyan-600 text-white space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold flex items-center gap-2">
              <Sparkles className="w-6 h-6" />
              <span>{TOTAL_FEATURE_COUNT}+ Feature Power Atlas (+{NEWLY_ADDED_FEATURE_COUNT} New Added)</span>
            </h2>
            <p className="text-xs text-purple-100 mt-1">
              Tap any colorful learning pillar below to launch the interactive tool immediately
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-purple-200 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={atlasQuery}
              onChange={(e) => setAtlasQuery(e.target.value)}
              placeholder="Search feature (Parabola, Logic, GK, CGPA)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/15 border border-white/25 text-xs text-white placeholder:text-purple-200 focus:outline-none"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAtlasOnlyNew(false)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
              !atlasOnlyNew ? 'bg-white text-violet-700' : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            All {TOTAL_FEATURE_COUNT}+ Features (15 Pillars)
          </button>
          <button
            type="button"
            onClick={() => setAtlasOnlyNew(true)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
              atlasOnlyNew ? 'bg-white text-fuchsia-700' : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            Newly Added +{NEWLY_ADDED_FEATURE_COUNT} Features
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredPillars.map((pillar) => (
          <div
            key={pillar.id}
            className={`p-5 rounded-3xl border ${pillar.borderTint} ${pillar.surfaceTint} flex flex-col justify-between gap-4`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className={`px-3 py-1 rounded-xl text-xs font-bold text-white bg-gradient-to-r ${pillar.colorGradient}`}>
                  {pillar.count} Capabilities
                </div>
                <Zap className={`w-4 h-4 ${pillar.textTint}`} />
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                  {pillar.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {pillar.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                {pillar.capabilities.map((cap) => (
                  <div key={cap} className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${pillar.textTint}`} />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (pillar.targetTool) {
                  onSelectTool(pillar.targetTool);
                  onNavigateTab('practice');
                } else {
                  onNavigateTab(pillar.targetTab);
                }
              }}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r ${pillar.colorGradient} flex items-center justify-center gap-2 cursor-pointer`}
            >
              <Compass className="w-4 h-4" />
              <span>Open {pillar.title}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
