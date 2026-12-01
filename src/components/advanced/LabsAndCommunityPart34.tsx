import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Beaker,
  Calculator,
  CheckCircle2,
  Compass,
  Download,
  Flag,
  Globe2,
  History,
  Languages,
  MapPin,
  MessageSquare,
  Puzzle,
  RefreshCw,
  ThumbsUp,
  Users,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { apiUrl } from '../../lib/api.ts';
import { FORMULAS } from '../../data/curriculum.ts';
import type {
  AdvancedFeatureId,
  ChapterNote,
  ClassTheme,
  FeatureControlConfig,
  ForumPostRecord,
  LanguageMode,
  StudentAccount,
  StudyGroupRecord,
} from '../../types.ts';
import type { StudentTelemetryPayload } from './AiLearningPart1.tsx';

interface LabsAndCommunityPart34Props {
  activeTool: AdvancedFeatureId;
  onSelectTool: (id: AdvancedFeatureId) => void;
  language: LanguageMode;
  onChangeLanguage: (lang: LanguageMode) => void;
  classTheme: ClassTheme;
  student: StudentAccount;
  notes: ChapterNote[];
  offlineNoteIds: string[];
  onToggleOfflineNote: (id: string) => void;
  telemetry: StudentTelemetryPayload | null;
  featureControls: FeatureControlConfig;
  onEarnCoins: (coins: number) => void;
  pendingOfflineSyncCount: number;
  onFlushOfflineSync: () => Promise<void>;
}

const SCIENCE_EXPERIMENTS = [
  {
    id: 'exp-ohm',
    title: 'Ohm’s Law Circuit Verification (V = I × R)',
    classRange: 'Class 8–12 Physics',
    objective: 'Verify that electric current I is directly proportional to potential difference V at constant temperature.',
    materials: ['DC Cell Battery (2V–12V)', 'Resistor Wire (R)', 'Ammeter (Series)', 'Voltmeter (Parallel)', 'Rheostat & Key'],
    procedure: [
      '1. Connect the battery, plug key, ammeter, and resistor wire in series.',
      '2. Connect the voltmeter in parallel across the resistor.',
      '3. Vary voltage using the slider below and observe Ammeter reading I = V / R.',
    ],
    safety: 'Keep key open when not recording readings to avoid overheating the resistor wire.',
    result: 'V / I remains constant (equal to Resistance R), confirming Ohm’s Law.',
  },
  {
    id: 'exp-ph',
    title: 'Acid-Base pH Litmus & Universal Indicator Lab',
    classRange: 'Class 6–12 Chemistry',
    objective: 'Identify acidic, neutral, and basic solutions using pH scale (0–14).',
    materials: ['Lemon Juice (pH ~2.2)', 'Pure Water (pH 7)', 'Baking Soda (pH 8.5)', 'Soap Solution (pH 10)', 'pH Strip'],
    procedure: [
      '1. Dip a clean glass rod into the test solution.',
      '2. Place one drop on Universal Indicator pH paper.',
      '3. Match color against pH chart: <7 Acidic (Red/Orange), 7 Neutral (Green), >7 Basic (Blue/Violet).',
    ],
    safety: 'Wear gloves/goggles when testing concentrated lab acids or bases; never taste chemicals.',
    result: 'Hydrogen ion concentration [H+] determines acidity; lower pH means stronger acid.',
  },
  {
    id: 'exp-photo',
    title: 'Photosynthesis Light & Oxygen Evolution',
    classRange: 'Class 4–10 Biology',
    objective: 'Observe how sunlight intensity affects oxygen bubble release in aquatic Hydrilla plant.',
    materials: ['Hydrilla twig', 'Glass Funnel & Beaker', 'Water + Pinch of Baking Soda (CO2)', 'Light Lamp'],
    procedure: [
      '1. Submerge Hydrilla under an inverted funnel inside a water beaker.',
      '2. Adjust light intensity slider to simulate bright sunlight vs shade.',
      '3. Count oxygen bubbles released per minute at the funnel tip.',
    ],
    safety: 'Handle glass funnel gently and keep electric lamp dry away from water.',
    result: 'Higher sunlight intensity increases photosynthesis rate up to saturation limit.',
  },
];

const HISTORY_TIMELINE = [
  {
    year: '2500 BCE',
    era: 'Indus Valley Civilization',
    people: 'Harappan Town Planners & Artisans',
    context: 'Planned grid cities (Mohenjo-daro, Harappa), Great Bath, drainage & trade seals.',
    chapter: 'Class 6 & 12 History: Bricks, Beads and Bones',
  },
  {
    year: '321 BCE',
    era: 'Mauryan Empire & Ashoka Dhamma',
    people: 'Chandragupta Maurya, Chanakya, Emperor Ashoka',
    context: 'First pan-Indian empire, Arthashastra governance, Ashokan Pillar Edicts.',
    chapter: 'Class 6 & 12 History: Kings, Farmers and Towns',
  },
  {
    year: '1857 CE',
    era: 'First War of Indian Independence',
    people: 'Mangal Pandey, Rani Lakshmibai, Kunwar Singh (Bihar)',
    context: 'Nationwide uprising against East India Company policies starting from Meerut & Barrackpore.',
    chapter: 'Class 8 & 12 History: Rebels and the Raj',
  },
  {
    year: '1920–1930',
    era: 'Non-Cooperation & Salt Satyagraha (Dandi March)',
    people: 'Mahatma Gandhi, Subhas Chandra Bose, Sardar Patel',
    context: 'Mass non-violent civil disobedience against British salt monopoly and colonial rule.',
    chapter: 'Class 10 History: Nationalism in India',
  },
  {
    year: '1947–1950',
    era: 'Indian Independence & Republic Constitution',
    people: 'Dr. B. R. Ambedkar, Dr. Rajendra Prasad, Jawaharlal Nehru',
    context: 'India achieved freedom on 15 Aug 1947; Constitution enforced on 26 Jan 1950.',
    chapter: 'Class 8–12 Civics & History: Framing the Constitution',
  },
];

const MAP_LOCATIONS = [
  { id: 'jharkhand', category: 'States', name: 'Jharkhand (Capital: Ranchi · Deoghar Temple)', x: 255, y: 180, fact: 'Mineral-rich plateau state; Deoghar is famous for Baba Baidyanath Dham & educational hubs.' },
  { id: 'bihar', category: 'States', name: 'Bihar (Capital: Patna)', x: 258, y: 145, fact: 'Ancient home of Nalanda University, Magadha & River Ganga plains.' },
  { id: 'delhi', category: 'States', name: 'New Delhi (National Capital)', x: 168, y: 112, fact: 'Capital of India, Parliament House, Red Fort & Qutub Minar.' },
  { id: 'maharashtra', category: 'States', name: 'Maharashtra (Capital: Mumbai)', x: 140, y: 235, fact: 'Financial capital Mumbai, Western Ghats & Ajanta-Ellora Caves.' },
  { id: 'ganga', category: 'Rivers & Mountains', name: 'River Ganga & Himalayas', x: 215, y: 120, fact: 'Originates at Gangotri Glacier; flows through UP, Bihar & West Bengal to Bay of Bengal.' },
  { id: 'narmada', category: 'Rivers & Mountains', name: 'Narmada & Vindhya Range', x: 165, y: 205, fact: 'Major west-flowing rift-valley river emptying into the Arabian Sea.' },
  { id: 'world_asia', category: 'World & History', name: 'Indian Ocean & Global Trade Route', x: 205, y: 315, fact: 'Connects Asia, Africa, and Australia across ancient maritime silk routes.' },
];

const PUZZLE_BANK = [
  { id: 'pz-1', subject: 'Mathematics', prompt: 'Find the next number in sequence: 2, 6, 12, 20, 30, ?', hint: 'Pattern: 1×2, 2×3, 3×4, 4×5, 5×6...', answer: '42' },
  { id: 'pz-2', subject: 'Science', prompt: 'I am a metal liquid at room temperature used in thermometers. My symbol is Hg. Who am I?', hint: 'Starts with M...', answer: 'Mercury' },
  { id: 'pz-3', subject: 'English', prompt: 'Unscramble this board study habit: "I C P A C T E R"', hint: 'Makes a student perfect!', answer: 'PRACTICE' },
  { id: 'pz-4', subject: 'Hindi', prompt: 'मुहावरा पूरा करें: "अंधों में ___ राजा" (एक शब्द लिखें)', hint: 'Hindi Vyakaran classic', answer: 'काना' },
];

export const LabsAndCommunityPart34: React.FC<LabsAndCommunityPart34Props> = ({
  activeTool,
  onSelectTool,
  language,
  onChangeLanguage,
  classTheme,
  student,
  notes,
  offlineNoteIds,
  onToggleOfflineNote,
  telemetry,
  featureControls,
  onEarnCoins,
  pendingOfflineSyncCount,
  onFlushOfflineSync,
}) => {
  // #21 Science Experiments
  const [selectedExpId, setSelectedExpId] = useState(SCIENCE_EXPERIMENTS[0].id);
  const [voltage, setVoltage] = useState(6);
  const [resistance, setResistance] = useState(3);
  const [sunlight, setSunlight] = useState(70);
  const [phVal, setPhVal] = useState(7);

  // #22 Maths Lab
  const [mathMode, setMathMode] = useState<'fractions' | 'parabola' | 'cylinder'>(
    student.classNum <= 5 ? 'fractions' : 'parabola'
  );
  const [fracNum, setFracNum] = useState(3);
  const [fracDen, setFracDen] = useState(4);
  const [quadA, setQuadA] = useState(1);
  const [quadC, setQuadC] = useState(-4);
  const [cylR, setCylR] = useState(7);
  const [cylH, setCylH] = useState(10);

  // #24 Puzzles
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [puzzleInput, setPuzzleInput] = useState('');
  const [puzzleStatus, setPuzzleStatus] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  // #25 Map
  const [mapCat, setMapCat] = useState<'All' | 'States' | 'Rivers & Mountains' | 'World & History'>('All');
  const [selectedLocId, setSelectedLocId] = useState(MAP_LOCATIONS[0].id);
  const [mapQuizTarget, setMapQuizTarget] = useState<string | null>(null);
  const [mapQuizMsg, setMapQuizMsg] = useState<string | null>(null);

  // #26 & #27 Community Forum & Study Groups
  const [forumPosts, setForumPosts] = useState<ForumPostRecord[]>([]);
  const [forumQ, setForumQ] = useState('');
  const [forumSub, setForumSub] = useState('Science');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [studyGroups, setStudyGroups] = useState<StudyGroupRecord[]>([]);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupGoal, setNewGroupGoal] = useState('');
  const [groupPostText, setGroupPostText] = useState<Record<string, string>>({});
  const [commError, setCommError] = useState<string | null>(null);

  // #29 Offline Online indicator
  const [isOnline, setIsOnline] = useState<boolean>(typeof navigator !== 'undefined' ? navigator.onLine : true);
  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const loadCommunity = async () => {
    try {
      const [fResp, gResp] = await Promise.all([
        fetch(apiUrl('/api/forum')),
        fetch(apiUrl('/api/study-groups')),
      ]);
      if (fResp.ok) {
        const fData = (await fResp.json()) as { posts?: ForumPostRecord[] };
        setForumPosts(fData.posts || []);
      }
      if (gResp.ok) {
        const gData = (await gResp.json()) as { groups?: StudyGroupRecord[] };
        setStudyGroups(gData.groups || []);
      }
    } catch {
      // Offline graceful
    }
  };

  useEffect(() => {
    if (activeTool === 'doubt_forum' || activeTool === 'study_groups') {
      void loadCommunity();
    }
  }, [activeTool]);

  const PART34_TOOLS: Array<{ id: AdvancedFeatureId; num: number; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'science_experiments', num: 21, label: 'Science Lab', icon: Beaker },
    { id: 'maths_lab', num: 22, label: 'Virtual Maths Lab', icon: Calculator },
    { id: 'history_timeline', num: 23, label: 'History Timeline', icon: History },
    { id: 'puzzles', num: 24, label: 'Edu Puzzles', icon: Puzzle },
    { id: 'map_learning', num: 25, label: 'Map Learning', icon: Globe2 },
    { id: 'study_groups', num: 26, label: 'Study Groups', icon: Users },
    { id: 'doubt_forum', num: 27, label: 'Doubt Forum', icon: MessageSquare },
    { id: 'badges', num: 28, label: 'Rewards & Badges', icon: Award },
    { id: 'offline_sync', num: 29, label: 'Offline Mode', icon: WifiOff },
    { id: 'multilingual', num: 30, label: 'Multilingual', icon: Languages },
  ];

  const BADGE_CATALOG = [
    { id: 'FIRST_STEP', name: 'First Step', desc: 'Attempted your first quiz question' },
    { id: 'PRACTICE_10', name: 'Dedicated Learner', desc: 'Solved 10+ practice questions' },
    { id: 'ACCURACY_STAR', name: 'Accuracy Star', desc: 'Got 10+ correct answers' },
    { id: 'SPEED_SOLVER', name: 'Speed Solver', desc: 'Answered accurately within 15 seconds' },
    { id: 'SPACED_REVISER', name: 'Spaced Reviser', desc: 'Completed a smart spaced revision' },
    { id: 'CERTIFIED_SCHOLAR', name: 'Certified Scholar', desc: 'Earned a verified chapter certificate' },
  ];

  const currentExp = SCIENCE_EXPERIMENTS.find((e) => e.id === selectedExpId) || SCIENCE_EXPERIMENTS[0];
  const currentPuzzle = PUZZLE_BANK[puzzleIdx % PUZZLE_BANK.length];
  const filteredLocs = useMemo(
    () => (mapCat === 'All' ? MAP_LOCATIONS : MAP_LOCATIONS.filter((l) => l.category === mapCat)),
    [mapCat]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {PART34_TOOLS.map((t) => {
          const Icon = t.icon;
          const active = activeTool === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setCommError(null);
                onSelectTool(t.id);
              }}
              className={`p-2.5 rounded-xl border text-left text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? `${classTheme.accentBg} text-white border-transparent shadow-sm`
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">#{t.num} {t.label}</span>
            </button>
          );
        })}
      </div>

      {/* #21 INTERACTIVE SCIENCE EXPERIMENTS */}
      {activeTool === 'science_experiments' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold">21. Interactive Science Experiments (Guided Simulation)</h3>
              <p className="text-xs text-slate-500">Objective, materials, step-by-step procedure, live virtual observation & lab safety.</p>
            </div>
            <select value={selectedExpId} onChange={(e) => setSelectedExpId(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold">
              {SCIENCE_EXPERIMENTS.map((exp) => <option key={exp.id} value={exp.id}>{exp.title}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <p className="font-bold text-indigo-600 dark:text-indigo-400">{currentExp.classRange}</p>
              <p><strong>Objective:</strong> {currentExp.objective}</p>
              <p><strong>Materials Required:</strong> {currentExp.materials.join(', ')}</p>
              <div>
                <strong>Procedure:</strong>
                <ul className="list-disc pl-4 mt-1 space-y-1">{currentExp.procedure.map((p, i) => <li key={i}>{p}</li>)}</ul>
              </div>
              <p className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200">
                <strong>Safety Instruction:</strong> {currentExp.safety}
              </p>
            </div>
            <div className="p-4 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/20 space-y-4">
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">Interactive Observation Bench</p>
              {currentExp.id === 'exp-ohm' && (
                <div className="space-y-3">
                  <label className="block">Voltage (V): <strong>{voltage} V</strong>
                    <input type="range" min={1} max={24} value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="w-full" />
                  </label>
                  <label className="block">Resistance (R): <strong>{resistance} Ω</strong>
                    <input type="range" min={1} max={20} value={resistance} onChange={(e) => setResistance(Number(e.target.value))} className="w-full" />
                  </label>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 font-mono text-sm font-bold">
                    Current I = V / R = {(voltage / resistance).toFixed(2)} A · Power = {((voltage * voltage) / resistance).toFixed(1)} W
                  </div>
                </div>
              )}
              {currentExp.id === 'exp-ph' && (
                <div className="space-y-3">
                  <label className="block">Select Solution pH: <strong>pH {phVal}</strong>
                    <input type="range" min={1} max={14} value={phVal} onChange={(e) => setPhVal(Number(e.target.value))} className="w-full" />
                  </label>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 font-bold">
                    Nature: {phVal < 7 ? 'Acidic (Turns Blue Litmus Red)' : phVal === 7 ? 'Neutral (No color change)' : 'Basic / Alkaline (Turns Red Litmus Blue)'}
                  </div>
                </div>
              )}
              {currentExp.id === 'exp-photo' && (
                <div className="space-y-3">
                  <label className="block">Sunlight Intensity: <strong>{sunlight}%</strong>
                    <input type="range" min={10} max={100} value={sunlight} onChange={(e) => setSunlight(Number(e.target.value))} className="w-full" />
                  </label>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 font-bold">
                    Observed O₂ Bubbles / min: {Math.round(sunlight * 0.45)} bubbles/min
                  </div>
                </div>
              )}
              <p className="text-emerald-700 dark:text-emerald-300 font-semibold"><strong>Result:</strong> {currentExp.result}</p>
            </div>
          </div>
        </div>
      )}

      {/* #22 VIRTUAL MATHS LAB */}
      {activeTool === 'maths_lab' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-extrabold">22. Virtual Maths Lab (Class 1–12 Visual & Interactive Tools)</h3>
            <div className="flex gap-1.5 text-xs">
              {[
                { id: 'fractions', label: 'Class 1–5 Fractions' },
                { id: 'parabola', label: 'Parabola Graph' },
                { id: 'cylinder', label: '3D Mensuration' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMathMode(m.id as typeof mathMode)}
                  className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer ${
                    mathMode === m.id ? `${classTheme.accentBg} text-white` : 'border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {mathMode === 'fractions' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center text-xs">
              <div className="space-y-3">
                <label className="block">Numerator (shaded parts): <strong>{fracNum}</strong>
                  <input type="range" min={0} max={fracDen} value={Math.min(fracNum, fracDen)} onChange={(e) => setFracNum(Number(e.target.value))} className="w-full" />
                </label>
                <label className="block">Denominator (total equal parts): <strong>{fracDen}</strong>
                  <input type="range" min={2} max={12} value={fracDen} onChange={(e) => { const d = Number(e.target.value); setFracDen(d); if (fracNum > d) setFracNum(d); }} className="w-full" />
                </label>
                <p className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono text-sm font-bold">
                  Fraction = {Math.min(fracNum, fracDen)} / {fracDen} = {((Math.min(fracNum, fracDen) / fracDen) * 100).toFixed(1)}%
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800">
                {Array.from({ length: fracDen }, (_, i) => (
                  <div
                    key={i}
                    className={`h-12 flex-1 min-w-[28px] rounded-lg border ${
                      i < Math.min(fracNum, fracDen) ? 'bg-indigo-600 border-indigo-700' : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {mathMode === 'parabola' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center text-xs">
              <div className="space-y-3">
                <label className="block">Coefficient a (Curvature): <strong>{quadA}</strong>
                  <input type="range" min={-3} max={3} step={0.5} value={quadA} onChange={(e) => setQuadA(Number(e.target.value) || 0.5)} className="w-full" />
                </label>
                <label className="block">Constant c (y-intercept): <strong>{quadC}</strong>
                  <input type="range" min={-6} max={6} value={quadC} onChange={(e) => setQuadC(Number(e.target.value))} className="w-full" />
                </label>
                <p className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono font-bold">
                  y = {quadA}x² {quadC >= 0 ? `+ ${quadC}` : quadC} · Opens {quadA >= 0 ? 'Upward (Minimum)' : 'Downward (Maximum)'}
                </p>
              </div>
              <svg viewBox="-10 -10 20 20" className="w-full max-w-xs mx-auto h-48 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                <line x1="-10" y1="0" x2="10" y2="0" stroke="#94a3b8" strokeWidth="0.15" />
                <line x1="0" y1="-10" x2="0" y2="10" stroke="#94a3b8" strokeWidth="0.15" />
                <polyline
                  fill="none"
                  stroke="#4f46e5"
                  strokeWidth="0.35"
                  points={Array.from({ length: 41 }, (_, i) => {
                    const x = -5 + i * 0.25;
                    const y = -(quadA * x * x + quadC);
                    return `${x},${Math.max(-10, Math.min(10, y))}`;
                  }).join(' ')}
                />
              </svg>
            </div>
          )}

          {mathMode === 'cylinder' && (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">Radius r: <strong>{cylR} cm</strong>
                  <input type="range" min={1} max={20} value={cylR} onChange={(e) => setCylR(Number(e.target.value))} className="w-full" />
                </label>
                <label className="block">Height h: <strong>{cylH} cm</strong>
                  <input type="range" min={1} max={30} value={cylH} onChange={(e) => setCylH(Number(e.target.value))} className="w-full" />
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono font-bold">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">CSA = 2πrh = {(2 * Math.PI * cylR * cylH).toFixed(1)} cm²</div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">TSA = 2πr(r+h) = {(2 * Math.PI * cylR * (cylR + cylH)).toFixed(1)} cm²</div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">Volume = πr²h = {(Math.PI * cylR * cylR * cylH).toFixed(1)} cm³</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* #23 INTERACTIVE HISTORY TIMELINE */}
      {activeTool === 'history_timeline' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h3 className="text-lg font-extrabold">23. Interactive History Timeline (Events · Leaders · Chapters)</h3>
          <div className="space-y-3">
            {HISTORY_TIMELINE.map((item, i) => (
              <div key={i} className="p-4 rounded-xl border-l-4 border-indigo-600 bg-slate-50 dark:bg-slate-950/40 space-y-1 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono font-extrabold text-indigo-700 dark:text-indigo-300">{item.year}</span>
                  <span className="text-[11px] font-bold text-slate-500">{item.chapter}</span>
                </div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{item.era}</h4>
                <p><strong>Key Figures:</strong> {item.people}</p>
                <p className="text-slate-600 dark:text-slate-300">{item.context}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* #24 EDUCATIONAL PUZZLES */}
      {activeTool === 'puzzles' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold">24. Educational Brain Puzzles (Maths · Science · Hindi · English)</h3>
            <span className="text-xs font-bold text-indigo-600">{currentPuzzle.subject} Puzzle</span>
          </div>
          <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 space-y-3">
            <p className="text-base font-bold text-slate-900 dark:text-white">{currentPuzzle.prompt}</p>
            {showHint && <p className="text-xs text-amber-700 dark:text-amber-300 font-semibold">Hint: {currentPuzzle.hint}</p>}
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={puzzleInput}
                onChange={(e) => setPuzzleInput(e.target.value)}
                placeholder="Type your answer..."
                className="flex-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  const ok = puzzleInput.trim().toLowerCase() === currentPuzzle.answer.toLowerCase();
                  setPuzzleStatus(ok ? 'Correct! +15 Saathi Coins awarded.' : `Try again! (Answer: ${currentPuzzle.answer})`);
                  if (ok) onEarnCoins(15);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
              >
                Check Answer
              </button>
              <button type="button" onClick={() => setShowHint((h) => !h)} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer">
                Hint
              </button>
              <button
                type="button"
                onClick={() => {
                  setPuzzleIdx((i) => i + 1);
                  setPuzzleInput('');
                  setPuzzleStatus(null);
                  setShowHint(false);
                }}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer"
              >
                Next Puzzle →
              </button>
            </div>
            {puzzleStatus && <p className="text-xs font-bold text-emerald-600">{puzzleStatus}</p>}
          </div>
        </div>
      )}

      {/* #25 INTERACTIVE MAP LEARNING */}
      {activeTool === 'map_learning' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold">25. Interactive Map Learning (India States · Rivers · History · Quiz)</h3>
              <p className="text-xs text-slate-500">Click any pin on the map or start a Pin-Identification Quiz.</p>
            </div>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {(['All', 'States', 'Rivers & Mountains', 'World & History'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setMapCat(c)}
                  className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer ${
                    mapCat === c ? `${classTheme.accentBg} text-white` : 'border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {c}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  const pick = MAP_LOCATIONS[Math.floor(Math.random() * MAP_LOCATIONS.length)];
                  setMapQuizTarget(pick.id);
                  setMapQuizMsg(`Quiz: Click the pin for "${pick.name.split('(')[0].trim()}" on the map!`);
                }}
                className="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 inline mr-1" />Map Quiz
              </button>
            </div>
          </div>
          {mapQuizMsg && <p className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-xs font-bold text-amber-900 dark:text-amber-200">{mapQuizMsg}</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <svg viewBox="0 0 380 350" className="w-full max-w-md mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-sky-50 dark:bg-slate-950">
              <path d="M165,35 L210,55 L220,95 L275,130 L315,145 L295,180 L265,210 L225,255 L195,315 L165,295 L130,245 L105,185 L125,120 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
              {filteredLocs.map((loc) => (
                <g
                  key={loc.id}
                  onClick={() => {
                    setSelectedLocId(loc.id);
                    if (mapQuizTarget) {
                      if (mapQuizTarget === loc.id) {
                        setMapQuizMsg(`Correct! You found ${loc.name}. +10 Coins!`);
                        onEarnCoins(10);
                        setMapQuizTarget(null);
                      } else {
                        setMapQuizMsg(`That pin is ${loc.name.split('(')[0].trim()}. Keep looking!`);
                      }
                    }
                  }}
                  className="cursor-pointer"
                >
                  <circle cx={loc.x} cy={loc.y} r={selectedLocId === loc.id ? 9 : 6.5} fill={selectedLocId === loc.id ? '#4f46e5' : '#e11d48'} stroke="#fff" strokeWidth="2" />
                </g>
              ))}
            </svg>
            {(() => {
              const cur = MAP_LOCATIONS.find((l) => l.id === selectedLocId) || MAP_LOCATIONS[0];
              return (
                <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 space-y-2 text-xs">
                  <div className="flex items-center gap-1.5 text-indigo-600 font-bold">
                    <MapPin className="w-4 h-4" />
                    <span>{cur.category}</span>
                  </div>
                  <h4 className="text-base font-extrabold text-slate-900 dark:text-white">{cur.name}</h4>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{cur.fact}</p>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* #26 STUDY GROUPS & PEER LEARNING */}
      {activeTool === 'study_groups' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold">26. Study Group & Peer Learning (Moderated · PII Protected)</h3>
            <p className="text-xs text-slate-500">Join CBSE, Bihar Board & Jharkhand Board study groups or create a focused revision group.</p>
          </div>
          {commError && <p className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold">{commError}</p>}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setCommError(null);
              const resp = await fetch(apiUrl('/api/study-groups'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  name: newGroupName,
                  goal: newGroupGoal,
                  classNum: student.classNum,
                  board: student.board,
                  creatorId: student.id,
                }),
              });
              const d = (await resp.json()) as { group?: StudyGroupRecord; error?: string };
              if (!resp.ok) {
                setCommError(d.error || 'Could not create group.');
                return;
              }
              setNewGroupName('');
              setNewGroupGoal('');
              await loadCommunity();
            }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs"
          >
            <input type="text" required value={newGroupName} onChange={(e) => setNewGroupName(e.target.value)} placeholder="New Group Name..." className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <input type="text" value={newGroupGoal} onChange={(e) => setNewGroupGoal(e.target.value)} placeholder="Group Target (e.g. Daily 20 MCQs)" className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <button type="submit" className={`px-4 py-2 rounded-xl font-bold text-white cursor-pointer ${classTheme.accentBg}`}>Create Study Group</button>
          </form>

          <div className="space-y-4">
            {studyGroups.map((g) => {
              const joined = g.memberIds.includes(student.id);
              return (
                <div key={g.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-extrabold text-slate-900 dark:text-white">{g.name}</p>
                      <p className="text-slate-500">Class {g.classNum} · {g.board} · {g.memberIds.length} member(s) · Goal: {g.goal}</p>
                    </div>
                    {!joined ? (
                      <button
                        type="button"
                        onClick={async () => {
                          await fetch(apiUrl(`/api/study-groups/${encodeURIComponent(g.id)}/join`), {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ studentId: student.id }),
                          });
                          await loadCommunity();
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold cursor-pointer"
                      >
                        Join Group
                      </button>
                    ) : (
                      <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-700 font-bold">Joined</span>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    {g.posts.slice(-3).map((p) => (
                      <div key={p.id} className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <span className="font-bold">{p.authorName}:</span> {p.text}
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={groupPostText[g.id] || ''}
                      onChange={(e) => setGroupPostText((prev) => ({ ...prev, [g.id]: e.target.value }))}
                      placeholder="Share a study tip or ask group peers (no phone numbers/links)..."
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        setCommError(null);
                        const txt = groupPostText[g.id] || '';
                        const resp = await fetch(apiUrl(`/api/study-groups/${encodeURIComponent(g.id)}/post`), {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ authorId: student.id, authorName: student.name, text: txt }),
                        });
                        const d = (await resp.json()) as { error?: string };
                        if (!resp.ok) {
                          setCommError(d.error || 'Could not post.');
                          return;
                        }
                        setGroupPostText((prev) => ({ ...prev, [g.id]: '' }));
                        await loadCommunity();
                      }}
                      className={`px-4 py-2 rounded-lg font-bold text-white cursor-pointer ${classTheme.accentBg}`}
                    >
                      Post
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* #27 STUDENT DOUBT DISCUSSION FORUM */}
      {activeTool === 'doubt_forum' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold">27. Student Doubt Discussion Forum (Persistent · Upvote · Report)</h3>
            <p className="text-xs text-slate-500">Phone numbers, emails, and external WhatsApp/Telegram links are automatically blocked for student safety.</p>
          </div>
          {commError && <p className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold">{commError}</p>}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setCommError(null);
              const resp = await fetch(apiUrl('/api/forum'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  authorId: student.id,
                  authorName: student.name,
                  classNum: student.classNum,
                  board: student.board,
                  subject: forumSub,
                  question: forumQ,
                }),
              });
              const d = (await resp.json()) as { error?: string };
              if (!resp.ok) {
                setCommError(d.error || 'Unable to post doubt.');
                return;
              }
              setForumQ('');
              await loadCommunity();
            }}
            className="flex flex-col sm:flex-row gap-2.5 text-xs"
          >
            <select value={forumSub} onChange={(e) => setForumSub(e.target.value)} className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">
              {['Science', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Social Science', 'English', 'Hindi'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <input type="text" required value={forumQ} onChange={(e) => setForumQ(e.target.value)} placeholder={`Post a Class ${student.classNum} (${student.board}) doubt...`} className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <button type="submit" className={`px-5 py-2.5 rounded-xl font-bold text-white cursor-pointer ${classTheme.accentBg}`}>Post Doubt</button>
          </form>

          <div className="space-y-3">
            {forumPosts.map((post) => (
              <div key={post.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 text-slate-500">
                  <span className="font-bold">{post.authorName} · Class {post.classNum} ({post.board} · {post.subject})</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(apiUrl(`/api/forum/${encodeURIComponent(post.id)}/helpful`), { method: 'POST' });
                        await loadCommunity();
                      }}
                      className="inline-flex items-center gap-1 font-bold hover:text-indigo-600 cursor-pointer"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{post.helpfulVotes}</span>
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(apiUrl(`/api/forum/${encodeURIComponent(post.id)}/report`), { method: 'POST' });
                        setCommError('Thank you — this thread was flagged for Admin review.');
                      }}
                      className="inline-flex items-center gap-1 text-rose-600 font-semibold cursor-pointer"
                    >
                      <Flag className="w-3 h-3" />
                      <span>Report</span>
                    </button>
                  </div>
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{post.question}</p>
                {post.replies.map((r) => (
                  <div key={r.id} className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">{r.authorName}: </span>
                    <span>{r.text}</span>
                  </div>
                ))}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={replyDrafts[post.id] || ''}
                    onChange={(e) => setReplyDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))}
                    placeholder="Write a helpful reply..."
                    className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      setCommError(null);
                      const resp = await fetch(apiUrl(`/api/forum/${encodeURIComponent(post.id)}/reply`), {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ authorId: student.id, authorName: student.name, text: replyDrafts[post.id] || '' }),
                      });
                      const d = (await resp.json()) as { error?: string };
                      if (!resp.ok) {
                        setCommError(d.error || 'Could not reply.');
                        return;
                      }
                      setReplyDrafts((prev) => ({ ...prev, [post.id]: '' }));
                      await loadCommunity();
                    }}
                    className="px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-bold cursor-pointer"
                  >
                    Reply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* #28 LEARNING REWARDS & BADGES */}
      {activeTool === 'badges' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold">28. Learning Rewards, Study Streak & Achievement Badges</h3>
              <p className="text-xs text-slate-500">Saathi Coins: <strong>{student.coins}</strong> · Daily Streak: <strong>{student.streakDays} Days</strong></p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
            {BADGE_CATALOG.map((b) => {
              const unlocked = (telemetry?.badges || []).includes(b.id);
              return (
                <div
                  key={b.id}
                  className={`p-4 rounded-xl border space-y-1 ${
                    unlocked
                      ? 'border-amber-400 bg-amber-50/60 dark:bg-amber-950/20'
                      : 'border-slate-200 dark:border-slate-800 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-slate-900 dark:text-white">{b.name}</span>
                    {unlocked ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <span className="text-[11px]">Locked</span>}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* #29 OFFLINE STUDY MODE & SYNC QUEUE */}
      {activeTool === 'offline_sync' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold">29. Offline Study Mode & Automatic Sync</h3>
              <p className="text-xs text-slate-500">
                Download notes & Class 1–12 Formula Pack offline. Quiz attempts queued offline sync automatically on reconnect.
              </p>
            </div>
            <span className={`px-3 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 ${
              isOnline ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
            }`}>
              {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
              <span>{isOnline ? 'Online · Auto-Sync Active' : 'Offline Mode Active'}</span>
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div>
              <p className="font-bold">Cached Offline Chapters: {offlineNoteIds.length} / {featureControls.platformControls.offlinePackLimit || 25}</p>
              <p className="text-slate-500">Pending Offline Sync Items: <strong>{pendingOfflineSyncCount}</strong> · Formula Vault cached: {FORMULAS.length} formulas</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.setItem('saathi_offline_formulas_pack', JSON.stringify(FORMULAS.slice(0, 120)));
                  } catch {
                    // ignore storage quota
                  }
                }}
                className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Cache Formula Pack</span>
              </button>
              <button
                type="button"
                onClick={() => void onFlushOfflineSync()}
                className={`px-3.5 py-2 rounded-xl font-bold text-white inline-flex items-center gap-1.5 cursor-pointer ${classTheme.accentBg}`}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Sync Now</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {notes.slice(0, 8).map((n) => {
              const saved = offlineNoteIds.includes(n.id);
              return (
                <div key={n.id} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">{n.title}</p>
                    <p className="text-slate-500">{n.subject} · Class {n.classRange[0]}–{n.classRange[1]}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleOfflineNote(n.id)}
                    className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer ${
                      saved ? 'bg-emerald-600 text-white' : 'border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {saved ? 'Saved Offline' : 'Download'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* #30 MULTILINGUAL LEARNING SUPPORT */}
      {activeTool === 'multilingual' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold">30. Multilingual Learning Support (English · हिन्दी · Hinglish)</h3>
            <p className="text-xs text-slate-500">Switch language instantly while preserving exact scientific formulas & Board terminology.</p>
          </div>
          <div className="flex gap-2">
            {([
              { id: 'en', label: 'English Medium' },
              { id: 'hi', label: 'हिन्दी माध्यम (Hindi)' },
              { id: 'hinglish', label: 'Hinglish (Bilingual)' },
            ] as const).map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => onChangeLanguage(l.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                  language === l.id ? `${classTheme.accentBg} text-white` : 'border border-slate-200 dark:border-slate-700'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {[
              { en: 'Reflection of Light', hi: 'प्रकाश का परावर्तन', formula: '∠i = ∠r' },
              { en: 'Quadratic Formula', hi: 'द्विघात सूत्र (श्रीधराचार्य)', formula: 'x = (-b ± √(b² - 4ac)) / 2a' },
              { en: 'Newton’s Second Law', hi: 'न्यूटन का द्वितीय नियम', formula: 'F = m × a' },
              { en: 'Simple Interest', hi: 'साधारण ब्याज', formula: 'SI = (P × R × T) / 100' },
            ].map((row, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 space-y-1">
                <p className="font-bold text-slate-900 dark:text-white">{row.en} / {row.hi}</p>
                <p className="font-mono text-indigo-700 dark:text-indigo-300">{row.formula}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
