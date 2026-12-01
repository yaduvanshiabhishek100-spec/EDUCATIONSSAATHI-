import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  Copy,
  FileText,
  Globe2,
  Search,
  Shapes,
  Sparkles,
  Terminal,
  XCircle,
} from 'lucide-react';
import {
  CODING_SNIPPETS,
  GK_QUIZ_BANK,
  HISTORY_TIMELINE,
  INDIA_STATES_DATA,
  WRITING_TEMPLATES,
} from '../data/featureCatalog.ts';
import type { ClassTheme, FeatureDeepLink, LanguageMode, PracticeToolId, StudentAccount } from '../types.ts';

interface MegaFeatureSuiteProps {
  activeTool: PracticeToolId;
  classTheme: ClassTheme;
  student: StudentAccount;
  language?: LanguageMode;
  onChangeLanguage?: (lang: LanguageMode) => void;
  onEarnCoins: (amount: number) => void;
  deepLink?: FeatureDeepLink | null;
}

export const MegaFeatureSuite: React.FC<MegaFeatureSuiteProps> = ({
  activeTool,
  classTheme,
  student,
  language = 'en',
  onChangeLanguage,
  onEarnCoins,
  deepLink,
}) => {
  const [atlasLang, setAtlasLang] = useState<'en' | 'hi'>(language === 'hi' ? 'hi' : 'en');
  useEffect(() => {
    setAtlasLang(language === 'hi' ? 'hi' : 'en');
  }, [language]);
  const handleSetAtlasLang = (lng: 'en' | 'hi') => {
    setAtlasLang(lng);
    onChangeLanguage?.(lng);
  };
  // 1. GEOMETRY & GRAPH LAB STATE
  const [geoMode, setGeoMode] = useState<'parabola' | 'triangle' | 'mensuration'>('parabola');

  useEffect(() => {
    if (deepLink?.geoMode) {
      setGeoMode(deepLink.geoMode);
    }
  }, [deepLink]);
  const [coeffA, setCoeffA] = useState(1);
  const [coeffB, setCoeffB] = useState(-2);
  const [coeffC, setCoeffC] = useState(-3);
  const [triA, setTriA] = useState(6);
  const [triB, setTriB] = useState(8);
  const [solidType, setSolidType] = useState<'cylinder' | 'cone' | 'sphere'>('cylinder');
  const [solidR, setSolidR] = useState(7);
  const [solidH, setSolidH] = useState(10);

  const parabolaMeta = useMemo(() => {
    const D = coeffB * coeffB - 4 * coeffA * coeffC;
    const vx = coeffA !== 0 ? -coeffB / (2 * coeffA) : 0;
    const vy = coeffA * vx * vx + coeffB * vx + coeffC;
    let rootsText = 'No real roots (D < 0)';
    if (coeffA === 0) {
      rootsText = coeffB !== 0 ? `Linear root x = ${(-coeffC / coeffB).toFixed(2)}` : 'Constant line';
    } else if (D === 0) {
      rootsText = `Equal roots x = ${vx.toFixed(2)}`;
    } else if (D > 0) {
      const r1 = ((-coeffB + Math.sqrt(D)) / (2 * coeffA)).toFixed(2);
      const r2 = ((-coeffB - Math.sqrt(D)) / (2 * coeffA)).toFixed(2);
      rootsText = `x₁ = ${r1}, x₂ = ${r2}`;
    }

    const pts: string[] = [];
    for (let x = -6; x <= 6; x += 0.3) {
      const y = coeffA * x * x + coeffB * x + coeffC;
      const sx = 180 + x * 24;
      const sy = 100 - y * 10;
      if (sy >= 5 && sy <= 195) {
        pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
      }
    }
    return { D, vx, vy, rootsText, polyline: pts.join(' ') };
  }, [coeffA, coeffB, coeffC]);

  const mensurationResult = useMemo(() => {
    const pi = Math.PI;
    if (solidType === 'sphere') {
      const vol = (4 / 3) * pi * Math.pow(solidR, 3);
      const tsa = 4 * pi * solidR * solidR;
      return { vol: vol.toFixed(2), csa: tsa.toFixed(2), tsa: tsa.toFixed(2), formula: 'V = (4/3)πr³, SA = 4πr²' };
    }
    if (solidType === 'cone') {
      const l = Math.sqrt(solidR * solidR + solidH * solidH);
      const vol = (1 / 3) * pi * solidR * solidR * solidH;
      const csa = pi * solidR * l;
      const tsa = pi * solidR * (l + solidR);
      return { vol: vol.toFixed(2), csa: csa.toFixed(2), tsa: tsa.toFixed(2), formula: 'V = (1/3)πr²h, CSA = πrl' };
    }
    const vol = pi * solidR * solidR * solidH;
    const csa = 2 * pi * solidR * solidH;
    const tsa = 2 * pi * solidR * (solidR + solidH);
    return { vol: vol.toFixed(2), csa: csa.toFixed(2), tsa: tsa.toFixed(2), formula: 'V = πr²h, TSA = 2πr(r+h)' };
  }, [solidType, solidR, solidH]);

  // 2. CODING, BINARY & LOGIC GATES STATE
  const [decInput, setDecInput] = useState('42');
  const [gateType, setGateType] = useState<'AND' | 'OR' | 'XOR' | 'NAND' | 'NOR'>('AND');
  const [gateA, setGateA] = useState<0 | 1>(1);
  const [gateB, setGateB] = useState<0 | 1>(0);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  const parsedDec = Math.max(0, Math.min(65535, Math.floor(Number(decInput) || 0)));
  const evalGate = (type: typeof gateType, a: 0 | 1, b: 0 | 1): 0 | 1 => {
    if (type === 'AND') return a === 1 && b === 1 ? 1 : 0;
    if (type === 'OR') return a === 1 || b === 1 ? 1 : 0;
    if (type === 'XOR') return a !== b ? 1 : 0;
    if (type === 'NAND') return !(a === 1 && b === 1) ? 1 : 0;
    return !(a === 1 || b === 1) ? 1 : 0;
  };
  const gateOut = evalGate(gateType, gateA, gateB);

  // 3. INDIA ATLAS, HISTORY & GK QUIZ STATE
  const [gkTab, setGkTab] = useState<'states' | 'history' | 'quiz'>('states');
  const [regionFilter, setRegionFilter] = useState('All');
  const [stateSearch, setStateSearch] = useState('');
  const [gkIndex, setGkIndex] = useState(0);
  const [gkPick, setGkPick] = useState<number | null>(null);

  const filteredStates = INDIA_STATES_DATA.filter((s) => {
    const regOk = regionFilter === 'All' || s.region === regionFilter;
    const q = stateSearch.trim().toLowerCase();
    const qOk =
      !q ||
      s.state.toLowerCase().includes(q) ||
      s.stateHi.toLowerCase().includes(q) ||
      s.capital.toLowerCase().includes(q) ||
      s.capitalHi.toLowerCase().includes(q) ||
      s.river.toLowerCase().includes(q) ||
      s.riverHi.toLowerCase().includes(q);
    return regOk && qOk;
  });

  // 4. BOARD MARKS PREDICTOR & WRITING STUDIO STATE
  const [subjectMarks, setSubjectMarks] = useState<Record<string, number>>({
    Mathematics: 92,
    Science: 89,
    English: 91,
    Hindi: 88,
    'Social Science': 90,
  });
  const [selectedTemplateId, setSelectedTemplateId] = useState(WRITING_TEMPLATES[0].id);
  const [draftText, setDraftText] = useState(WRITING_TEMPLATES[0].template);
  const [copiedTpl, setCopiedTpl] = useState(false);

  const marksSummary = useMemo(() => {
    const vals = Object.values(subjectMarks);
    const total = vals.reduce((a, b) => a + b, 0);
    const pct = total / vals.length;
    const cgpa = Math.min(10, pct / 9.5);
    const targetTotal = 95 * vals.length;
    const gapTo95 = Math.max(0, targetTotal - total);
    const grade =
      pct >= 91 ? 'A1 (Merit)' : pct >= 81 ? 'A2 (Distinction)' : pct >= 71 ? 'B1' : pct >= 61 ? 'B2' : 'C1';
    return { total, maxTotal: vals.length * 100, pct, cgpa, gapTo95, grade };
  }, [subjectMarks]);

  const draftWords = draftText.trim() ? draftText.trim().split(/\s+/).length : 0;

  // VIEW 1: GEOMETRY & GRAPH LAB
  if (activeTool === 'geometry') {
    const hyp = Math.sqrt(triA * triA + triB * triB);
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 text-white">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Shapes className="w-5 h-5" />
              <span>Geometry, Parabola Graph & 3D Mensuration Lab</span>
            </h2>
            <p className="text-xs text-cyan-50 mt-1">
              Explore live graphs, Pythagoras triangles, and 3D solid formulas interactively
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/15">
            {[
              { id: 'parabola', label: 'Quadratic Graph' },
              { id: 'triangle', label: 'Pythagoras Lab' },
              { id: 'mensuration', label: '3D Mensuration' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setGeoMode(m.id as typeof geoMode)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  geoMode === m.id ? 'bg-white text-blue-700' : 'text-white hover:bg-white/10'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {geoMode === 'parabola' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 p-6 rounded-2xl border border-cyan-200 dark:border-cyan-800/70 bg-white dark:bg-slate-900 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold font-mono text-slate-900 dark:text-slate-100">
                  y = ({coeffA})x² + ({coeffB})x + ({coeffC})
                </p>
                <span className={`text-xs font-bold ${parabolaMeta.D >= 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {parabolaMeta.D >= 0 ? '● REAL ROOTS' : '▲ COMPLEX ROOTS'}
                </span>
              </div>
              <svg viewBox="0 0 360 200" className="w-full h-56 rounded-xl bg-slate-950 p-2">
                <line x1="15" y1="100" x2="345" y2="100" stroke="#475569" strokeWidth="1.5" />
                <line x1="180" y1="10" x2="180" y2="190" stroke="#475569" strokeWidth="1.5" />
                {parabolaMeta.polyline && (
                  <polyline
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="3"
                    points={parabolaMeta.polyline}
                  />
                )}
                <circle
                  cx={180 + parabolaMeta.vx * 24}
                  cy={Math.min(188, Math.max(12, 100 - parabolaMeta.vy * 10))}
                  r="5"
                  fill="#f59e0b"
                />
              </svg>
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              {[
                { label: 'Coefficient a', val: coeffA, min: -3, max: 3, set: setCoeffA, accent: 'accent-blue-600' },
                { label: 'Coefficient b', val: coeffB, min: -6, max: 6, set: setCoeffB, accent: 'accent-cyan-600' },
                { label: 'Constant c', val: coeffC, min: -6, max: 6, set: setCoeffC, accent: 'accent-emerald-600' },
              ].map((ctrl) => (
                <div key={ctrl.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span>{ctrl.label}</span>
                    <span className="font-mono tabular-nums">{ctrl.val}</span>
                  </div>
                  <input
                    type="range"
                    min={ctrl.min}
                    max={ctrl.max}
                    step={0.5}
                    value={ctrl.val}
                    onChange={(e) => ctrl.set(Number(e.target.value))}
                    className={`w-full cursor-pointer ${ctrl.accent}`}
                  />
                </div>
              ))}
              <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/30 text-xs space-y-1 font-mono tabular-nums">
                <p><span className="font-bold">Discriminant (D):</span> {parabolaMeta.D.toFixed(2)}</p>
                <p><span className="font-bold">Vertex:</span> ({parabolaMeta.vx.toFixed(2)}, {parabolaMeta.vy.toFixed(2)})</p>
                <p><span className="font-bold">Roots:</span> {parabolaMeta.rootsText}</p>
              </div>
            </div>
          </div>
        )}

        {geoMode === 'triangle' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 p-6 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-white dark:bg-slate-900 flex items-center justify-center">
              <svg viewBox="0 0 320 200" className="w-full h-52 rounded-xl bg-slate-950 p-3">
                <polygon
                  points={`60,165 ${60 + triA * 14},165 60,${165 - triB * 10}`}
                  fill="#10b981"
                  fillOpacity="0.22"
                  stroke="#34d399"
                  strokeWidth="3"
                />
                <text x={60 + triA * 7} y="183" textAnchor="middle" fill="#e2e8f0" fontSize="12">
                  Base a = {triA} cm
                </text>
                <text x="30" y={165 - triB * 5} textAnchor="middle" fill="#e2e8f0" fontSize="12">
                  b = {triB}
                </text>
                <text x={75 + triA * 7} y={160 - triB * 5} fill="#fbbf24" fontSize="12" fontWeight="bold">
                  c = {hyp.toFixed(2)} cm
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span>Base (a)</span>
                  <span className="font-mono tabular-nums">{triA} cm</span>
                </div>
                <input type="range" min={3} max={14} value={triA} onChange={(e) => setTriA(Number(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span>Perpendicular Height (b)</span>
                  <span className="font-mono tabular-nums">{triB} cm</span>
                </div>
                <input type="range" min={3} max={12} value={triB} onChange={(e) => setTriB(Number(e.target.value))} className="w-full accent-cyan-600 cursor-pointer" />
              </div>
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-xs space-y-1.5 font-mono tabular-nums">
                <p><span className="font-bold">Hypotenuse √(a²+b²):</span> {hyp.toFixed(2)} cm</p>
                <p><span className="font-bold">Area (½ × a × b):</span> {(0.5 * triA * triB).toFixed(1)} cm²</p>
                <p><span className="font-bold">Perimeter:</span> {(triA + triB + hyp).toFixed(2)} cm</p>
              </div>
            </div>
          </div>
        )}

        {geoMode === 'mensuration' && (
          <div className="p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/70 bg-white dark:bg-slate-900 space-y-5">
            <div className="flex flex-wrap gap-2">
              {(['cylinder', 'cone', 'sphere'] as const).map((shape) => (
                <button
                  key={shape}
                  type="button"
                  onClick={() => setSolidType(shape)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold capitalize cursor-pointer ${
                    solidType === shape
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {shape}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span>Radius (r)</span>
                  <span className="font-mono tabular-nums">{solidR} cm</span>
                </div>
                <input type="range" min={1} max={25} value={solidR} onChange={(e) => setSolidR(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
              </div>
              {solidType !== 'sphere' && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span>Height (h)</span>
                    <span className="font-mono tabular-nums">{solidH} cm</span>
                  </div>
                  <input type="range" min={1} max={30} value={solidH} onChange={(e) => setSolidH(Number(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono tabular-nums text-xs">
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30">
                <p className="text-slate-500">Volume</p>
                <p className="text-xl font-extrabold text-blue-700 dark:text-blue-300 mt-1">{mensurationResult.vol} cm³</p>
              </div>
              <div className="p-4 rounded-xl bg-cyan-50 dark:bg-cyan-950/30">
                <p className="text-slate-500">Curved Surface Area</p>
                <p className="text-xl font-extrabold text-cyan-700 dark:text-cyan-300 mt-1">{mensurationResult.csa} cm²</p>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30">
                <p className="text-slate-500">Total Surface Area</p>
                <p className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 mt-1">{mensurationResult.tsa} cm²</p>
              </div>
            </div>
            <p className="text-xs font-mono text-slate-600 dark:text-slate-400">Formula: {mensurationResult.formula}</p>
          </div>
        )}
      </div>
    );
  }

  // VIEW 2: CODING, BINARY, LOGIC GATES & SQL LAB
  if (activeTool === 'coding') {
    const truthRows: Array<[0 | 1, 0 | 1]> = [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ];
    return (
      <div className="space-y-6">
        <div className="p-6 rounded-3xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 text-white">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Code2 className="w-5 h-5" />
            <span>Coding, Number Systems & Digital Logic Lab</span>
          </h2>
          <p className="text-xs text-purple-100 mt-1">
            Binary/Hex converter, interactive Boolean logic gates & Class 9–12 Python/SQL Board practicals
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Number System Converter */}
          <div className="lg:col-span-5 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/70 bg-white dark:bg-slate-900 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Decimal ↔ Binary ↔ Octal ↔ Hex
            </h3>
            <input
              type="number"
              min={0}
              max={65535}
              value={decInput}
              onChange={(e) => setDecInput(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-base"
            />
            <div className="space-y-2 text-xs font-mono tabular-nums">
              <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 flex justify-between">
                <span>Binary (Base 2)</span>
                <span className="font-bold text-indigo-700 dark:text-indigo-300">{parsedDec.toString(2)}</span>
              </div>
              <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/30 flex justify-between">
                <span>Octal (Base 8)</span>
                <span className="font-bold text-purple-700 dark:text-purple-300">{parsedDec.toString(8)}</span>
              </div>
              <div className="p-3 rounded-xl bg-fuchsia-50 dark:bg-fuchsia-950/30 flex justify-between">
                <span>Hexadecimal (Base 16)</span>
                <span className="font-bold text-fuchsia-700 dark:text-fuchsia-300">{parsedDec.toString(16).toUpperCase()}</span>
              </div>
            </div>
          </div>

          {/* Interactive Logic Gate Bench */}
          <div className="lg:col-span-7 p-6 rounded-2xl border border-fuchsia-200 dark:border-fuchsia-800/70 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Boolean Logic Gate Simulator
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {(['AND', 'OR', 'XOR', 'NAND', 'NOR'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGateType(g)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                      gateType === g ? 'bg-fuchsia-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-950 text-white">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setGateA(gateA === 1 ? 0 : 1)}
                  className={`px-4 py-2 rounded-xl font-mono text-xs font-bold cursor-pointer ${
                    gateA === 1 ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Input A = {gateA}
                </button>
                <button
                  type="button"
                  onClick={() => setGateB(gateB === 1 ? 0 : 1)}
                  className={`px-4 py-2 rounded-xl font-mono text-xs font-bold cursor-pointer ${
                    gateB === 1 ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Input B = {gateB}
                </button>
              </div>
              <div className={`px-4 py-2 rounded-xl font-mono text-sm font-extrabold ${gateOut === 1 ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                OUTPUT Y = {gateOut} ({gateOut === 1 ? 'HIGH' : 'LOW'})
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center font-mono tabular-nums text-xs">
              {truthRows.map(([a, b]) => {
                const activeRow = a === gateA && b === gateB;
                const out = evalGate(gateType, a, b);
                return (
                  <div
                    key={`${a}${b}`}
                    className={`p-2.5 rounded-xl border ${
                      activeRow
                        ? 'border-fuchsia-500 bg-fuchsia-50 dark:bg-fuchsia-950/40 font-bold'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    A:{a} · B:{b} → Y:{out}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Python & SQL Practical Snippets */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {CODING_SNIPPETS.map((snip) => (
            <div key={snip.id} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>{snip.lang}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard.writeText(snip.code);
                      setCopiedCodeId(snip.id);
                      setTimeout(() => setCopiedCodeId(null), 1500);
                    }}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedCodeId === snip.id ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{snip.title}</h4>
                <pre className="p-3 rounded-xl bg-slate-950 text-cyan-200 font-mono text-[11px] overflow-x-auto">
                  {snip.code}
                </pre>
              </div>
              <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                <p className="font-mono text-emerald-700 dark:text-emerald-300">Output: {snip.output}</p>
                <p className="text-slate-600 dark:text-slate-400">{snip.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // VIEW 3: INDIA ATLAS, HISTORY TIMELINE & OLYMPIAD GK
  if (activeTool === 'gk_atlas') {
    const activeGk = GK_QUIZ_BANK[gkIndex];
    const isHi = atlasLang === 'hi';
    const regionLabelsHi: Record<string, string> = {
      All: 'सभी',
      North: 'उत्तर',
      South: 'दक्षिण',
      East: 'पूर्व',
      West: 'पश्चिम',
      Central: 'मध्य',
      'North-East': 'पूर्वोत्तर',
    };
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 text-white">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Globe2 className="w-5 h-5" />
              <span>
                {isHi
                  ? 'भारत राज्य एटलस, इतिहास समयरेखा एवं ओलंपियाड GK'
                  : 'India States Atlas, History Timeline & Olympiad GK'}
              </span>
            </h2>
            <p className="text-xs text-amber-50 mt-1">
              {isHi
                ? 'भारतीय राज्य, राजधानी, नदियाँ, स्वतंत्रता संग्राम और संविधान GK प्रश्नोत्तरी (हिन्दी एवं अंग्रेज़ी)'
                : 'Explore Indian Geography, Freedom Struggle milestones & earn coins with Constitution GK'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {/* Language Switcher: English / हिन्दी */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-black/20">
              {([
                { id: 'en', label: 'English' },
                { id: 'hi', label: 'हिन्दी' },
              ] as const).map((lng) => (
                <button
                  key={lng.id}
                  type="button"
                  onClick={() => handleSetAtlasLang(lng.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
                    atlasLang === lng.id ? 'bg-yellow-300 text-slate-950' : 'text-white hover:bg-white/15'
                  }`}
                >
                  {lng.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-white/15">
              {[
                { id: 'states', label: isHi ? 'भारत के राज्य' : 'India States' },
                { id: 'history', label: isHi ? 'इतिहास समयरेखा' : 'History Timeline' },
                { id: 'quiz', label: isHi ? 'GK क्विज़' : 'GK Rapid Quiz' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setGkTab(t.id as typeof gkTab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    gkTab === t.id ? 'bg-white text-orange-700' : 'text-white hover:bg-white/10'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {gkTab === 'states' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {['All', 'North', 'South', 'East', 'West', 'Central', 'North-East'].map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => setRegionFilter(reg)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                      regionFilter === reg
                        ? 'bg-orange-600 text-white'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {isHi ? regionLabelsHi[reg] || reg : reg}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={stateSearch}
                  onChange={(e) => setStateSearch(e.target.value)}
                  placeholder={isHi ? 'राज्य, राजधानी या नदी खोजें...' : 'Search state, capital, river...'}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredStates.map((st) => (
                <div
                  key={st.state}
                  className="p-5 rounded-2xl border border-orange-200 dark:border-orange-800/70 bg-white dark:bg-slate-900 space-y-2"
                >
                  <p className="text-xs font-bold text-orange-600 dark:text-orange-400">
                    {isHi
                      ? `${st.regionHi} भारत · नदी: ${st.riverHi}`
                      : `${st.region} India · River: ${st.river}`}
                  </p>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                    {isHi ? `${st.stateHi} — ${st.capitalHi}` : `${st.state} — ${st.capital}`}
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {isHi ? `${st.state} (${st.capital})` : `${st.stateHi} (${st.capitalHi})`}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {isHi ? st.highlightHi : st.highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {gkTab === 'history' && (
          <div className="space-y-3">
            {HISTORY_TIMELINE.map((item) => (
              <div
                key={item.year}
                className="p-5 rounded-2xl border border-amber-200 dark:border-amber-800/70 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <span className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-mono font-extrabold text-sm shrink-0 text-center">
                  {item.year}
                </span>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {isHi ? item.eventHi : item.event}
                  </h3>
                  <p className="text-xs font-semibold text-orange-700 dark:text-amber-300">
                    {isHi ? `प्रमुख नायक: ${item.leaderHi}` : `Key Leaders: ${item.leader}`}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {isHi ? item.impactHi : item.impact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {gkTab === 'quiz' && activeGk && (
          <div className="max-w-2xl mx-auto p-6 rounded-3xl border border-rose-200 dark:border-rose-800/70 bg-white dark:bg-slate-900 space-y-5">
            <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
              {isHi
                ? `प्रश्न ${gkIndex + 1} / ${GK_QUIZ_BANK.length} (सही उत्तर पर +5 कॉइन्स)`
                : `Question ${gkIndex + 1} of ${GK_QUIZ_BANK.length} (+5 Coins per right answer)`}
            </p>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {isHi ? activeGk.qHi : activeGk.q}
            </h3>
            <div className="space-y-2.5">
              {(isHi ? activeGk.optionsHi : activeGk.options).map((opt, idx) => {
                const isPicked = gkPick === idx;
                const isCorrect = idx === activeGk.ans;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={gkPick !== null}
                    onClick={() => {
                      setGkPick(idx);
                      if (idx === activeGk.ans) onEarnCoins(5);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between cursor-pointer ${
                      gkPick !== null && isCorrect
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                        : isPicked
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{opt}</span>
                    {gkPick !== null && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                    {gkPick !== null && isPicked && !isCorrect && <XCircle className="w-4 h-4 text-rose-600" />}
                  </button>
                );
              })}
            </div>
            {gkPick !== null && (
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-xs text-slate-700 dark:text-slate-300 space-y-3">
                <p>{isHi ? activeGk.expHi : activeGk.exp}</p>
                <button
                  type="button"
                  onClick={() => {
                    setGkPick(null);
                    setGkIndex((i) => (i + 1) % GK_QUIZ_BANK.length);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-orange-500 to-rose-600 cursor-pointer"
                >
                  {isHi ? 'अगला GK प्रश्न →' : 'Next GK Question →'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // VIEW 4: BOARD MARKS PREDICTOR, CGPA & WRITING STUDIO ('exam_studio')
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 text-white flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Award className="w-5 h-5" />
            <span>Board Marks & CGPA Predictor + Writing Format Studio</span>
          </h2>
          <p className="text-xs text-emerald-50 mt-1">
            Calculate Class {student.classNum} percentage, CBSE CGPA, 95% target gap & ready-to-score letter/notice templates
          </p>
        </div>
        <span className="px-4 py-2 rounded-xl bg-white/20 text-xs font-extrabold">
          Grade: {marksSummary.grade}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Marks & CGPA Calculator */}
        <div className="lg:col-span-5 p-6 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-white dark:bg-slate-900 space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Compass className="w-4 h-4 text-emerald-600" />
            <span>5-Subject Percentage & CGPA Predictor</span>
          </h3>

          <div className="space-y-3">
            {Object.entries(subjectMarks).map(([subj, score]) => (
              <div key={subj} className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{subj}</span>
                  <span className="font-mono tabular-nums">{score} / 100</span>
                </div>
                <input
                  type="range"
                  min={33}
                  max={100}
                  value={score}
                  onChange={(e) =>
                    setSubjectMarks((prev) => ({ ...prev, [subj]: Number(e.target.value) }))
                  }
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 font-mono tabular-nums text-xs">
            <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30">
              <p className="text-slate-500">Overall Score</p>
              <p className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">
                {marksSummary.pct.toFixed(1)}%
              </p>
              <p className="text-[11px] text-slate-500">
                {marksSummary.total}/{marksSummary.maxTotal}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-cyan-50 dark:bg-cyan-950/30">
              <p className="text-slate-500">CBSE CGPA</p>
              <p className="text-xl font-extrabold text-cyan-700 dark:text-cyan-300 mt-0.5">
                {marksSummary.cgpa.toFixed(2)}
              </p>
              <p className="text-[11px] text-slate-500">
                {marksSummary.gapTo95 === 0 ? '95%+ Merit Target Met!' : `${marksSummary.gapTo95} marks to 95%`}
              </p>
            </div>
          </div>
        </div>

        {/* Board Answer & Letter/Notice Writing Studio */}
        <div className="lg:col-span-7 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/70 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              <span>English & Hindi Board Writing Formats</span>
            </h3>
            <span className="text-xs font-mono tabular-nums text-slate-500">
              {draftWords} words · {draftText.length} chars
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {WRITING_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => {
                  setSelectedTemplateId(tpl.id);
                  setDraftText(tpl.template);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                  selectedTemplateId === tpl.id
                    ? `bg-gradient-to-r ${classTheme.heroGradient} text-white`
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {tpl.title.split('(')[0].trim()}
              </button>
            ))}
          </div>

          <textarea
            rows={12}
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs leading-relaxed text-slate-900 dark:text-slate-100"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                Target: {WRITING_TEMPLATES.find((t) => t.id === selectedTemplateId)?.wordTarget}
              </span>
            </p>
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard.writeText(draftText);
                setCopiedTpl(true);
                setTimeout(() => setCopiedTpl(false), 1800);
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{copiedTpl ? 'Copied to Clipboard!' : 'Copy Writing Format'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
