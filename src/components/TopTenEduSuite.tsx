import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Brain,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FlaskConical,
  Landmark,
  NotebookPen,
  Plus,
  Ruler,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import type { ClassTheme, FeatureDeepLink } from '../types.ts';

interface TopTenEduSuiteProps {
  classTheme: ClassTheme;
  onEarnCoins: (amount: number) => void;
  deepLink?: FeatureDeepLink | null;
}

type EduToolKey =
  | 'mindmap'
  | 'chem_balance'
  | 'dimensions'
  | 'audio_drill'
  | 'answer_eval'
  | 'trig_circle'
  | 'bio_diagrams'
  | 'revision_plan'
  | 'constitution'
  | 'mistake_log';

// 1. MIND-MAP DATA
const MIND_MAPS = [
  {
    id: 'mm-physics',
    subject: 'Physics',
    title: 'Electricity & Circuits (Class 10–12)',
    center: 'Electric Current (I = Q/t)',
    branches: [
      {
        node: 'Ohm’s Law',
        detail: 'V = I · R (at constant temperature). Slope of V-I graph gives resistance R (Ohm, Ω).',
      },
      {
        node: 'Series Combination',
        detail: 'Current I stays same; total R = R₁ + R₂ + R₃; voltage divides across resistors.',
      },
      {
        node: 'Parallel Combination',
        detail: 'Voltage V stays same; 1/Rₚ = 1/R₁ + 1/R₂; household appliances use parallel circuits.',
      },
      {
        node: 'Joule’s Heating & Power',
        detail: 'H = I²Rt (Joules) and P = V·I = I²R = V²/R (Watts); 1 kWh = 3.6 × 10⁶ J.',
      },
    ],
  },
  {
    id: 'mm-chem',
    subject: 'Chemistry',
    title: 'Carbon & Its Compounds',
    center: 'Catenation & Tetravalency (C = 4)',
    branches: [
      {
        node: 'Alkanes (CₙH₂ₙ₊₂)',
        detail: 'Saturated single-bond hydrocarbons (Methane CH₄, Ethane C₂H₆); undergo substitution.',
      },
      {
        node: 'Alkenes (CₙH₂ₙ)',
        detail: 'Unsaturated double bond (C=C), e.g., Ethene C₂H₄; decolorizes bromine water.',
      },
      {
        node: 'Functional Groups',
        detail: 'Alcohol (-OH), Aldehyde (-CHO), Ketone (-CO-), Carboxylic Acid (-COOH).',
      },
      {
        node: 'Esterification & Saponification',
        detail: 'Acid + Alcohol → Ester (sweet smell) + H₂O; Ester + NaOH → Soap + Glycerol.',
      },
    ],
  },
  {
    id: 'mm-bio',
    subject: 'Biology',
    title: 'Life Processes (NCERT Core)',
    center: 'Maintenance of Living Organism',
    branches: [
      {
        node: 'Photosynthesis Nutrition',
        detail: '6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O inside chloroplast (light & dark reactions).',
      },
      {
        node: 'Aerobic vs Anaerobic',
        detail: 'Mitochondria aerobic gives 38 ATP (CO₂ + H₂O); muscle anaerobic gives Lactic Acid + 2 ATP.',
      },
      {
        node: 'Double Circulation',
        detail: 'Blood passes twice through human heart per cycle: Pulmonary + Systemic circuits.',
      },
      {
        node: 'Nephron Excretion',
        detail: 'Ultrafiltration at Bowman’s capsule, selective reabsorption in PCT/Loop of Henle.',
      },
    ],
  },
  {
    id: 'mm-math',
    subject: 'Mathematics',
    title: 'Quadratic Equations & Roots',
    center: 'ax² + bx + c = 0 (a ≠ 0)',
    branches: [
      {
        node: 'Discriminant (D = b² − 4ac)',
        detail: 'D > 0: 2 distinct real roots; D = 0: 2 equal real roots; D < 0: no real roots.',
      },
      {
        node: 'Quadratic Formula',
        detail: 'x = (−b ± √(b² − 4ac)) / (2a) — works cleanly even when splitting middle term is hard.',
      },
      {
        node: 'Sum & Product of Roots',
        detail: 'α + β = −b/a and α·β = c/a; Polynomial: k[x² − (α+β)x + αβ].',
      },
      {
        node: 'Word Problem Setup',
        detail: 'Speed/Time: Δt = d/v₁ − d/v₂; Area: Length × Breadth = Area leading to ax² + bx + c = 0.',
      },
    ],
  },
];

// 2. CHEMICAL EQUATION BALANCER DATA
interface ChemEqChallenge {
  id: string;
  title: string;
  reactants: Array<{ formula: string; atoms: Record<string, number> }>;
  products: Array<{ formula: string; atoms: Record<string, number> }>;
  hint: string;
}

const CHEM_EQUATIONS: ChemEqChallenge[] = [
  {
    id: 'eq-fe',
    title: 'Iron + Steam Reaction',
    reactants: [
      { formula: 'Fe', atoms: { Fe: 1 } },
      { formula: 'H₂O', atoms: { H: 2, O: 1 } },
    ],
    products: [
      { formula: 'Fe₃O₄', atoms: { Fe: 3, O: 4 } },
      { formula: 'H₂', atoms: { H: 2 } },
    ],
    hint: 'Start by balancing Oxygen (4 atoms in Fe₃O₄) using 4 H₂O.',
  },
  {
    id: 'eq-ch4',
    title: 'Methane Combustion',
    reactants: [
      { formula: 'CH₄', atoms: { C: 1, H: 4 } },
      { formula: 'O₂', atoms: { O: 2 } },
    ],
    products: [
      { formula: 'CO₂', atoms: { C: 1, O: 2 } },
      { formula: 'H₂O', atoms: { H: 2, O: 1 } },
    ],
    hint: 'Balance Hydrogen first (4 on left → 2 H₂O on right), then count Oxygen.',
  },
  {
    id: 'eq-nh3',
    title: 'Haber Process (Ammonia Synthesis)',
    reactants: [
      { formula: 'N₂', atoms: { N: 2 } },
      { formula: 'H₂', atoms: { H: 2 } },
    ],
    products: [{ formula: 'NH₃', atoms: { N: 1, H: 3 } }],
    hint: '2 Nitrogen atoms require 2 NH₃ on the right, making 6 Hydrogen atoms total.',
  },
  {
    id: 'eq-al',
    title: 'Aluminium Oxidation',
    reactants: [
      { formula: 'Al', atoms: { Al: 1 } },
      { formula: 'O₂', atoms: { O: 2 } },
    ],
    products: [{ formula: 'Al₂O₃', atoms: { Al: 2, O: 3 } }],
    hint: 'LCM of 2 and 3 Oxygen atoms is 6 → try 3 O₂ and 2 Al₂O₃.',
  },
];

// 3. DIMENSIONAL ANALYSIS & UNIT LAB DATA
const DIMENSIONS_DATA = [
  { name: 'Force', symbol: 'F', formula: 'm × a', dim: '[M¹ L¹ T⁻²]', si: 'Newton (N)', cgs: 'Dyne (1 N = 10⁵ dyne)' },
  { name: 'Work / Energy', symbol: 'W / E', formula: 'F · d', dim: '[M¹ L² T⁻²]', si: 'Joule (J)', cgs: 'Erg (1 J = 10⁷ erg)' },
  { name: 'Power', symbol: 'P', formula: 'W / t', dim: '[M¹ L² T⁻³]', si: 'Watt (W)', cgs: 'erg/s (1 W = 10⁷ erg/s)' },
  { name: 'Pressure / Stress', symbol: 'P', formula: 'F / A', dim: '[M¹ L⁻¹ T⁻²]', si: 'Pascal (N/m²)', cgs: 'dyne/cm² (1 Pa = 10 dyne/cm²)' },
  { name: 'Linear Momentum', symbol: 'p', formula: 'm · v', dim: '[M¹ L¹ T⁻¹]', si: 'kg·m/s', cgs: 'g·cm/s (1 SI = 10⁵ CGS)' },
  { name: 'Universal Gravitational Constant', symbol: 'G', formula: 'F·r² / (m₁m₂)', dim: '[M⁻¹ L³ T⁻²]', si: 'N·m²/kg²', cgs: 'dyne·cm²/g²' },
  { name: 'Electric Charge', symbol: 'Q', formula: 'I · t', dim: '[M⁰ L⁰ T¹ A¹]', si: 'Coulomb (C)', cgs: 'statC' },
  { name: 'Electric Potential', symbol: 'V', formula: 'W / Q', dim: '[M¹ L² T⁻³ A⁻¹]', si: 'Volt (V)', cgs: 'statV' },
  { name: 'Electrical Resistance', symbol: 'R', formula: 'V / I', dim: '[M¹ L² T⁻³ A⁻²]', si: 'Ohm (Ω)', cgs: 'statΩ' },
  { name: 'Surface Tension', symbol: 'T', formula: 'F / L', dim: '[M¹ L⁰ T⁻²]', si: 'N/m', cgs: 'dyne/cm (1 N/m = 10³ dyne/cm)' },
];

const CONVERSION_PRESETS = [
  { id: 'force', label: 'Newton (N) → Dyne', factor: 1e5, fromUnit: 'N', toUnit: 'dyne' },
  { id: 'energy', label: 'Joule (J) → Erg', factor: 1e7, fromUnit: 'J', toUnit: 'erg' },
  { id: 'speed', label: 'km/h → m/s', factor: 5 / 18, fromUnit: 'km/h', toUnit: 'm/s' },
  { id: 'pressure', label: 'atm → Pascal (Pa)', factor: 101325, fromUnit: 'atm', toUnit: 'Pa' },
  { id: 'ev', label: 'eV → Joule (×10⁻¹⁹ J)', factor: 1.602, fromUnit: 'eV', toUnit: '×10⁻¹⁹ J' },
];

// 4. AUDIO PRONUNCIATION DECK
const AUDIO_DRILL_TERMS = [
  {
    id: 'aud-1',
    term: 'Photosynthesis',
    subject: 'Biology',
    phonetic: 'foh-toh-SIN-thuh-sis',
    meaningEn: 'Process by which green plants convert CO₂ and water into glucose using sunlight.',
    meaningHi: 'प्रकाश संश्लेषण — सूर्य के प्रकाश में पौधों द्वारा भोजन बनाने की प्रक्रिया।',
  },
  {
    id: 'aud-2',
    term: 'Stoichiometry',
    subject: 'Chemistry',
    phonetic: 'stoy-kee-OM-i-tree',
    meaningEn: 'Quantitative calculation of reactants and products in a balanced chemical reaction.',
    meaningHi: 'रससमीकरणमिति — संतुलित रासायनिक अभिक्रिया में अभिकारक व उत्पाद की मात्रा गणना।',
  },
  {
    id: 'aud-3',
    term: 'Electromagnetism',
    subject: 'Physics',
    phonetic: 'ih-lek-troh-MAG-nuh-tiz-um',
    meaningEn: 'Interaction between electric currents and magnetic fields discovered by Oersted & Faraday.',
    meaningHi: 'विद्युतचुंबकत्व — विद्युत धारा और चुंबकीय क्षेत्र का पारस्परिक संबंध।',
  },
  {
    id: 'aud-4',
    term: 'Perseverance',
    subject: 'English Vocab',
    phonetic: 'pur-suh-VEER-uhns',
    meaningEn: 'Steady persistence in a course of study or effort despite challenges.',
    meaningHi: 'दृढ़ता / लगातार प्रयास करते रहने की क्षमता।',
  },
  {
    id: 'aud-5',
    term: 'Trigonometry',
    subject: 'Mathematics',
    phonetic: 'trig-uh-NOM-i-tree',
    meaningEn: 'Branch of math studying relationships between triangle side lengths and angles.',
    meaningHi: 'त्रिकोणमिति — त्रिभुज की भुजाओं और कोणों के बीच संबंधों का अध्ययन।',
  },
];

// 5. ANSWER WRITING RUBRICS
const ANSWER_PROMPTS = [
  {
    id: 'aw-1',
    type: '5-Mark Science Long Answer',
    prompt: 'Explain Ohm’s Law, draw/describe the V-I graph, and state two factors affecting resistance.',
    targetMin: 75,
    targetMax: 160,
    keywords: ['potential', 'current', 'constant', 'temperature', 'length', 'area', 'resistance', 'proportional'],
  },
  {
    id: 'aw-2',
    type: '3-Mark Social Science Answer',
    prompt: 'State three key impacts of the Non-Cooperation Movement (1920) on Indian towns and economy.',
    targetMin: 55,
    targetMax: 110,
    keywords: ['boycott', 'khadi', 'foreign', 'schools', 'courts', 'council', 'merchants', 'gandhi'],
  },
  {
    id: 'aw-3',
    type: '5-Mark Formal Letter Summary',
    prompt: 'Draft a concise body & closing for a Letter to the Editor on improving local public libraries.',
    targetMin: 80,
    targetMax: 150,
    keywords: ['editor', 'subject', 'attention', 'library', 'students', 'books', 'yours', 'sincerely'],
  },
];

// 7. BIOLOGY ORGAN DIAGRAMS
const BIO_DIAGRAMS = [
  {
    id: 'bio-heart',
    name: 'Human Heart (Double Circulation)',
    parts: [
      { id: 'ra', label: 'Right Atrium', x: 105, y: 110, role: 'Receives deoxygenated blood from body via Vena Cava.' },
      { id: 'rv', label: 'Right Ventricle', x: 110, y: 175, role: 'Pumps deoxygenated blood to lungs via Pulmonary Artery for oxygenation.' },
      { id: 'la', label: 'Left Atrium', x: 195, y: 110, role: 'Receives oxygen-rich blood from lungs via Pulmonary Vein.' },
      { id: 'lv', label: 'Left Ventricle', x: 190, y: 175, role: 'Thickest muscular wall; pumps oxygenated blood to whole body via Aorta.' },
      { id: 'aorta', label: 'Aorta', x: 155, y: 55, role: 'Largest systemic artery carrying oxygenated blood from Left Ventricle.' },
    ],
  },
  {
    id: 'bio-neuron',
    name: 'Neuron (Nerve Cell)',
    parts: [
      { id: 'den', label: 'Dendrites', x: 55, y: 75, role: 'Branched projections receiving electrical/chemical nerve impulses from receptors.' },
      { id: 'soma', label: 'Cell Body (Cyton)', x: 110, y: 115, role: 'Contains nucleus & cytoplasm; converts input into an electrical impulse.' },
      { id: 'axon', label: 'Axon', x: 190, y: 115, role: 'Long nerve fiber transmitting electrical impulse away from cell body.' },
      { id: 'myelin', label: 'Myelin Sheath', x: 220, y: 92, role: 'Fatty insulating layer increasing impulse conduction speed.' },
      { id: 'synapse', label: 'Nerve Ending / Synapse', x: 268, y: 115, role: 'Converts electrical signal into neurotransmitters across synaptic cleft.' },
    ],
  },
  {
    id: 'bio-stomata',
    name: 'Leaf Stomata (Gas Exchange)',
    parts: [
      { id: 'pore', label: 'Stomatal Pore', x: 150, y: 120, role: 'Microscopic opening allowing CO₂ intake, O₂ release & transpiration.' },
      { id: 'guard', label: 'Guard Cells', x: 105, y: 120, role: 'Bean-shaped cells that swell (turgid) to open pore & shrink (flaccid) to close it.' },
      { id: 'chloro', label: 'Chloroplasts', x: 192, y: 100, role: 'Site of photosynthesis inside guard cells producing sugar to regulate water influx.' },
      { id: 'epi', label: 'Epidermal Cells', x: 60, y: 65, role: 'Protective outer layer surrounding the stomatal apparatus.' },
    ],
  },
];

// 9. INDIAN CONSTITUTION & CIVICS DATA
const CONSTITUTION_ARTICLES = [
  { art: 'Article 14', cat: 'Fundamental Rights', title: 'Equality Before Law', detail: 'State shall not deny equality before law or equal protection of laws within India.' },
  { art: 'Article 17', cat: 'Fundamental Rights', title: 'Abolition of Untouchability', detail: 'Untouchability is abolished and its practice in any form is a punishable offence.' },
  { art: 'Article 19', cat: 'Fundamental Rights', title: 'Six Freedoms (Speech, Assembly, Movement)', detail: 'Guarantees freedom of speech & expression, peaceful assembly, association, movement, residence & profession.' },
  { art: 'Article 21A', cat: 'Fundamental Rights', title: 'Right to Elementary Education', detail: '86th Amendment (2002): Free & compulsory education for all children aged 6 to 14 years.' },
  { art: 'Article 32', cat: 'Fundamental Rights', title: 'Right to Constitutional Remedies', detail: 'Called "Heart and Soul of the Constitution" by Dr. B.R. Ambedkar; empowers Supreme Court writs.' },
  { art: 'Article 51A', cat: 'Fundamental Duties', title: '11 Fundamental Duties of Citizens', detail: 'Added by 42nd Amendment (1976) on Swaran Singh Committee recommendation.' },
  { art: '73rd Amendment', cat: 'Amendments', title: 'Panchayati Raj Institutions (1992)', detail: 'Added 11th Schedule & Part IX, giving constitutional status to 3-tier village local self-government.' },
  { art: '101st Amendment', cat: 'Amendments', title: 'Goods & Services Tax (GST, 2016)', detail: 'Created unified One Nation One Tax framework via GST Council (Article 279A).' },
];

export const TopTenEduSuite: React.FC<TopTenEduSuiteProps> = ({ classTheme, onEarnCoins, deepLink }) => {
  const [activeFeature, setActiveFeature] = useState<EduToolKey>('mindmap');

  useEffect(() => {
    if (deepLink?.subTool) {
      setActiveFeature(deepLink.subTool as EduToolKey);
    }
  }, [deepLink]);

  // 1. Mindmap state
  const [mapIdx, setMapIdx] = useState(0);
  const [selectedBranchIdx, setSelectedBranchIdx] = useState(0);
  const currentMap = MIND_MAPS[mapIdx];

  // 2. Chem equation state
  const [eqIdx, setEqIdx] = useState(0);
  const currentEq = CHEM_EQUATIONS[eqIdx];
  const [reactCoeff, setReactCoeff] = useState<number[]>([1, 1, 1]);
  const [prodCoeff, setProdCoeff] = useState<number[]>([1, 1, 1]);
  const [eqVerifiedMsg, setEqVerifiedMsg] = useState<string | null>(null);

  const eqAtomCounts = useMemo(() => {
    const left: Record<string, number> = {};
    const right: Record<string, number> = {};
    currentEq.reactants.forEach((r, idx) => {
      const c = reactCoeff[idx] || 1;
      Object.entries(r.atoms).forEach(([el, cnt]) => {
        left[el] = (left[el] || 0) + cnt * c;
      });
    });
    currentEq.products.forEach((p, idx) => {
      const c = prodCoeff[idx] || 1;
      Object.entries(p.atoms).forEach(([el, cnt]) => {
        right[el] = (right[el] || 0) + cnt * c;
      });
    });
    const allElements = Array.from(new Set([...Object.keys(left), ...Object.keys(right)]));
    const isBalanced = allElements.every((el) => (left[el] || 0) === (right[el] || 0));
    return { left, right, allElements, isBalanced };
  }, [currentEq, reactCoeff, prodCoeff]);

  // 3. Dimensions & converter state
  const [dimQuery, setDimQuery] = useState('');
  const [convId, setConvId] = useState(CONVERSION_PRESETS[0].id);
  const [convVal, setConvVal] = useState('1');
  const activePreset = CONVERSION_PRESETS.find((c) => c.id === convId) || CONVERSION_PRESETS[0];

  // 4. Audio drill state
  const [audioIdx, setAudioIdx] = useState(0);
  const [showAudioMeaning, setShowAudioMeaning] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const currentAudioTerm = AUDIO_DRILL_TERMS[audioIdx];

  useEffect(() => {
    setSpeechSupported(typeof window !== 'undefined' && 'speechSynthesis' in window);
  }, []);

  const speakTerm = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-IN';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  };

  // 5. Answer evaluator state
  const [answerPromptIdx, setAnswerPromptIdx] = useState(0);
  const [studentAnswerText, setStudentAnswerText] = useState('');
  const activePrompt = ANSWER_PROMPTS[answerPromptIdx];

  const answerEval = useMemo(() => {
    const words = studentAnswerText.trim().split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const paragraphs = studentAnswerText.split(/\n+/).filter((p) => p.trim().length > 0).length;
    const lower = studentAnswerText.toLowerCase();
    const matchedKeywords = activePrompt.keywords.filter((k) => lower.includes(k));
    const wordScore =
      wordCount === 0
        ? 0
        : wordCount >= activePrompt.targetMin && wordCount <= activePrompt.targetMax
        ? 40
        : wordCount >= Math.floor(activePrompt.targetMin * 0.6)
        ? 25
        : 10;
    const kwScore = Math.round((matchedKeywords.length / activePrompt.keywords.length) * 40);
    const structScore = paragraphs >= 2 ? 20 : paragraphs === 1 ? 10 : 0;
    return {
      wordCount,
      paragraphs,
      matchedKeywords,
      totalScore: wordScore + kwScore + structScore,
    };
  }, [studentAnswerText, activePrompt]);

  // 6. Trigonometry unit circle state
  const [trigDeg, setTrigDeg] = useState(45);
  const trigRad = (trigDeg * Math.PI) / 180;
  const sinVal = Math.sin(trigRad);
  const cosVal = Math.cos(trigRad);
  const tanVal = Math.abs(cosVal) < 1e-6 ? null : sinVal / cosVal;
  const quadrantLabel =
    trigDeg === 0 || trigDeg === 90 || trigDeg === 180 || trigDeg === 270 || trigDeg === 360
      ? 'Axis Boundary'
      : trigDeg < 90
      ? 'Quadrant I (All Positive)'
      : trigDeg < 180
      ? 'Quadrant II (Sin / Cosec +)'
      : trigDeg < 270
      ? 'Quadrant III (Tan / Cot +)'
      : 'Quadrant IV (Cos / Sec +)';

  // 7. Biology diagram explorer state
  const [bioIdx, setBioIdx] = useState(0);
  const activeBio = BIO_DIAGRAMS[bioIdx];
  const [selectedBioPartId, setSelectedBioPartId] = useState(activeBio.parts[0].id);
  const activeBioPart = activeBio.parts.find((p) => p.id === selectedBioPartId) || activeBio.parts[0];

  // 8. Spaced-Repetition Scheduler state
  interface RevisionPlanItem {
    id: string;
    subject: string;
    topic: string;
    startDate: string;
    doneDays: number[];
  }
  const [revisionItems, setRevisionItems] = useState<RevisionPlanItem[]>(() => {
    try {
      const saved = localStorage.getItem('saathi_spaced_revision');
      return saved
        ? (JSON.parse(saved) as RevisionPlanItem[])
        : [
            {
              id: 'rev-1',
              subject: 'Physics',
              topic: 'Light: Reflection & Refraction',
              startDate: new Date().toISOString().slice(0, 10),
              doneDays: [1],
            },
          ];
    } catch {
      return [];
    }
  });
  const [revSubject, setRevSubject] = useState('Mathematics');
  const [revTopic, setRevTopic] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('saathi_spaced_revision', JSON.stringify(revisionItems));
    } catch {
      // Ignore storage quota
    }
  }, [revisionItems]);

  // 9. Constitution finder state
  const [civicsCat, setCivicsCat] = useState<string>('All');
  const [civicsQuery, setCivicsQuery] = useState('');

  // 10. Mistake Log Notebook state
  interface MistakeItem {
    id: string;
    subject: string;
    mistake: string;
    correction: string;
    mastered: boolean;
  }
  const [mistakes, setMistakes] = useState<MistakeItem[]>(() => {
    try {
      const saved = localStorage.getItem('saathi_mistake_notebook');
      return saved
        ? (JSON.parse(saved) as MistakeItem[])
        : [
            {
              id: 'mk-1',
              subject: 'Physics',
              mistake: 'Forgot sign convention for concave mirror focal length (f is negative).',
              correction: 'Always take u < 0 and concave mirror f < 0 per New Cartesian Sign Convention.',
              mastered: false,
            },
          ];
    } catch {
      return [];
    }
  });
  const [mkSubject, setMkSubject] = useState('Mathematics');
  const [mkMistake, setMkMistake] = useState('');
  const [mkCorrection, setMkCorrection] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('saathi_mistake_notebook', JSON.stringify(mistakes));
    } catch {
      // Ignore storage quota
    }
  }, [mistakes]);

  const featureTabs: Array<{ id: EduToolKey; num: number; label: string; icon: typeof Brain }> = [
    { id: 'mindmap', num: 1, label: 'Concept Mind-Maps', icon: Brain },
    { id: 'chem_balance', num: 2, label: 'Equation Balancer', icon: FlaskConical },
    { id: 'dimensions', num: 3, label: 'Dimensions & Units', icon: Ruler },
    { id: 'audio_drill', num: 4, label: 'Audio Pronunciation', icon: Volume2 },
    { id: 'answer_eval', num: 5, label: 'Answer Rubric Lab', icon: ClipboardCheck },
    { id: 'trig_circle', num: 6, label: 'Trig Unit Circle', icon: Compass },
    { id: 'bio_diagrams', num: 7, label: 'Bio Organ Diagrams', icon: Activity },
    { id: 'revision_plan', num: 8, label: 'Spaced Revision', icon: CalendarClock },
    { id: 'constitution', num: 9, label: 'Constitution Finder', icon: Landmark },
    { id: 'mistake_log', num: 10, label: 'Mistake Notebook', icon: NotebookPen },
  ];

  return (
    <div className="space-y-6">
      <div className={`p-5 rounded-3xl border border-slate-200 dark:border-slate-800 ${classTheme.softSurface} flex flex-col md:flex-row md:items-center justify-between gap-4`}>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>Top 10 Best Educational Features</span>
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
            Smart Study Labs, Simulators & Board Exam Planners
          </h2>
        </div>
        <span className="text-xs font-bold px-3.5 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 whitespace-nowrap">
          10 Interactive Educational Modules
        </span>
      </div>

      {/* 10 Feature Selector Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {featureTabs.map((t) => {
          const Icon = t.icon;
          const active = activeFeature === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveFeature(t.id)}
              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                active
                  ? `bg-gradient-to-r ${classTheme.heroGradient} text-white border-transparent shadow-sm`
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-extrabold ${active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>
                <Icon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className={`text-[10px] font-bold uppercase ${active ? 'text-white/80' : 'text-slate-400'}`}>
                  Feature #{t.num}
                </p>
                <p className="text-xs font-bold truncate">{t.label}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* 1. VISUAL CONCEPT MIND-MAP EXPLORER */}
      {activeFeature === 'mindmap' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                1. NCERT Chapter Concept Mind-Map Explorer
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tap any concept branch to inspect exam-ready NCERT explanations.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {MIND_MAPS.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setMapIdx(idx);
                    setSelectedBranchIdx(0);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    mapIdx === idx
                      ? `${classTheme.accentBg} text-white`
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {m.subject}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-5 text-center">
              <div className={`inline-block px-5 py-3 rounded-2xl bg-gradient-to-r ${classTheme.heroGradient} text-white font-extrabold text-sm shadow-md`}>
                {currentMap.title}
                <span className="block text-[11px] font-medium text-white/90 mt-0.5">
                  Core Anchor: {currentMap.center}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {currentMap.branches.map((br, idx) => {
                  const selected = selectedBranchIdx === idx;
                  return (
                    <button
                      key={br.node}
                      type="button"
                      onClick={() => setSelectedBranchIdx(idx)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        selected
                          ? `${classTheme.accentBorder} bg-white dark:bg-slate-900 shadow-sm`
                          : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-900'
                      }`}
                    >
                      <p className="text-[11px] font-bold text-slate-400">Branch {idx + 1}</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">{br.node}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/60 dark:bg-indigo-950/30 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                Selected Branch Concept Note
              </p>
              <h4 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {currentMap.branches[selectedBranchIdx].node}
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {currentMap.branches[selectedBranchIdx].detail}
              </p>
              <button
                type="button"
                onClick={() => onEarnCoins(10)}
                className={`px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
              >
                Mark Concept Revised (+10 Coins)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. CHEMICAL EQUATION BALANCER */}
      {activeFeature === 'chem_balance' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                2. Interactive Chemical Equation Balancer Lab
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Adjust stoichiometric coefficients until Left (Reactants) = Right (Products) atoms.
              </p>
            </div>
            <select
              value={eqIdx}
              onChange={(e) => {
                setEqIdx(Number(e.target.value));
                setReactCoeff([1, 1, 1]);
                setProdCoeff([1, 1, 1]);
                setEqVerifiedMsg(null);
              }}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
            >
              {CHEM_EQUATIONS.map((eq, i) => (
                <option key={eq.id} value={i}>
                  {eq.title}
                </option>
              ))}
            </select>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-center gap-3 text-base font-bold">
            {currentEq.reactants.map((r, i) => (
              <React.Fragment key={r.formula}>
                {i > 0 && <span className="text-slate-400">+</span>}
                <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setReactCoeff((c) => c.map((v, idx) => (idx === i ? Math.max(1, v - 1) : v)))}
                    className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-800 text-xs cursor-pointer"
                  >
                    −
                  </button>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400 px-1">{reactCoeff[i]}</span>
                  <button
                    type="button"
                    onClick={() => setReactCoeff((c) => c.map((v, idx) => (idx === i ? Math.min(9, v + 1) : v)))}
                    className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-800 text-xs cursor-pointer"
                  >
                    +
                  </button>
                  <span className="ml-1 font-mono">{r.formula}</span>
                </div>
              </React.Fragment>
            ))}

            <span className="px-2 text-xl text-emerald-600">→</span>

            {currentEq.products.map((p, i) => (
              <React.Fragment key={p.formula}>
                {i > 0 && <span className="text-slate-400">+</span>}
                <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setProdCoeff((c) => c.map((v, idx) => (idx === i ? Math.max(1, v - 1) : v)))}
                    className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-800 text-xs cursor-pointer"
                  >
                    −
                  </button>
                  <span className="font-mono text-rose-600 dark:text-rose-400 px-1">{prodCoeff[i]}</span>
                  <button
                    type="button"
                    onClick={() => setProdCoeff((c) => c.map((v, idx) => (idx === i ? Math.min(9, v + 1) : v)))}
                    className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-800 text-xs cursor-pointer"
                  >
                    +
                  </button>
                  <span className="ml-1 font-mono">{p.formula}</span>
                </div>
              </React.Fragment>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/70">
                  <tr>
                    <th className="p-2.5">Element</th>
                    <th className="p-2.5">Reactants (LHS)</th>
                    <th className="p-2.5">Products (RHS)</th>
                    <th className="p-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {eqAtomCounts.allElements.map((el) => {
                    const l = eqAtomCounts.left[el] || 0;
                    const r = eqAtomCounts.right[el] || 0;
                    const match = l === r;
                    return (
                      <tr key={el}>
                        <td className="p-2.5 font-mono font-bold">{el}</td>
                        <td className="p-2.5 font-mono">{l}</td>
                        <td className="p-2.5 font-mono">{r}</td>
                        <td className={`p-2.5 font-bold ${match ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {match ? '● BALANCED' : '▲ UNEQUAL'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-slate-600 dark:text-slate-300">
                <strong>Board Tip:</strong> {currentEq.hint}
              </p>
              <button
                type="button"
                onClick={() => {
                  if (eqAtomCounts.isBalanced) {
                    setEqVerifiedMsg('Perfect! Law of Conservation of Mass verified (+15 Coins earned).');
                    onEarnCoins(15);
                  } else {
                    setEqVerifiedMsg('Not balanced yet — check the unequal atom rows on the left.');
                  }
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer ${
                  eqAtomCounts.isBalanced ? 'bg-emerald-600 hover:bg-emerald-700' : classTheme.accentBg
                }`}
              >
                Verify Balanced Equation
              </button>
              {eqVerifiedMsg && (
                <p className={`text-xs font-bold ${eqAtomCounts.isBalanced ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {eqVerifiedMsg}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. DIMENSIONAL FORMULA & SI-CGS LAB */}
      {activeFeature === 'dimensions' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                3. Dimensional Analysis [M L T A] & SI–CGS Converter
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Essential Class 11–12 & JEE/NEET formula check with live SI↔CGS calculator.
              </p>
            </div>
            <input
              type="text"
              value={dimQuery}
              onChange={(e) => setDimQuery(e.target.value)}
              placeholder="Search Force, Pressure, Resistance..."
              className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs w-64"
            />
          </div>

          <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/70 grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                Conversion Pair
              </label>
              <select
                value={convId}
                onChange={(e) => setConvId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold"
              >
                {CONVERSION_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                Input Value ({activePreset.fromUnit})
              </label>
              <input
                type="number"
                value={convVal}
                onChange={(e) => setConvVal(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono"
              />
            </div>
            <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold text-sky-700 dark:text-sky-300">
              = {((Number(convVal) || 0) * activePreset.factor).toLocaleString(undefined, { maximumFractionDigits: 4 })} {activePreset.toUnit}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {DIMENSIONS_DATA.filter(
              (d) =>
                !dimQuery.trim() ||
                d.name.toLowerCase().includes(dimQuery.toLowerCase()) ||
                d.si.toLowerCase().includes(dimQuery.toLowerCase())
            ).map((item) => (
              <div
                key={item.name}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {item.name} ({item.symbol})
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.formula} · SI: {item.si}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.cgs}</p>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-xs font-extrabold text-indigo-600 dark:text-indigo-400 shrink-0">
                  {item.dim}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. AUDIO PRONUNCIATION & SPEED DEFINITION DRILL */}
      {activeFeature === 'audio_drill' && (
        <div className="max-w-2xl mx-auto p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5 text-center">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>4. Spoken Terminology & Speed Definition Lab</span>
            <span>Term {audioIdx + 1} of {AUDIO_DRILL_TERMS.length}</span>
          </div>

          <div className="p-7 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              {currentAudioTerm.subject}
            </p>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">
              {currentAudioTerm.term}
            </h3>
            <p className="font-mono text-xs text-slate-500">{currentAudioTerm.phonetic}</p>

            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                disabled={!speechSupported}
                onClick={() => speakTerm(`${currentAudioTerm.term}. ${currentAudioTerm.meaningEn}`)}
                className={`px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer disabled:opacity-50 ${classTheme.accentBg}`}
              >
                <Volume2 className="w-4 h-4" />
                <span>{speechSupported ? 'Listen Pronunciation' : 'Audio Unsupported'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowAudioMeaning((s) => !s)}
                className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 cursor-pointer"
              >
                {showAudioMeaning ? 'Hide Definition' : 'Reveal Bilingual Meaning'}
              </button>
            </div>

            {showAudioMeaning && (
              <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 space-y-1.5 text-sm">
                <p className="font-medium text-slate-800 dark:text-slate-200">{currentAudioTerm.meaningEn}</p>
                <p className="text-xs text-emerald-700 dark:text-emerald-300 font-semibold">{currentAudioTerm.meaningHi}</p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setShowAudioMeaning(false);
                setAudioIdx((i) => (i - 1 + AUDIO_DRILL_TERMS.length) % AUDIO_DRILL_TERMS.length);
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => {
                onEarnCoins(10);
                setShowAudioMeaning(false);
                setAudioIdx((i) => (i + 1) % AUDIO_DRILL_TERMS.length);
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white cursor-pointer"
            >
              Mastered & Next (+10 Coins)
            </button>
          </div>
        </div>
      )}

      {/* 5. BOARD ANSWER WRITING STRUCTURE EVALUATOR */}
      {activeFeature === 'answer_eval' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                5. Board Answer-Writing Structure Evaluator
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Practice concise board answers with real-time word target & essential keyword rubric checks.
              </p>
            </div>
            <select
              value={answerPromptIdx}
              onChange={(e) => {
                setAnswerPromptIdx(Number(e.target.value));
                setStudentAnswerText('');
              }}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
            >
              {ANSWER_PROMPTS.map((p, i) => (
                <option key={p.id} value={i}>
                  {p.type}
                </option>
              ))}
            </select>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 text-sm font-semibold text-slate-900 dark:text-slate-100">
            Prompt: {activePrompt.prompt}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 space-y-3">
              <textarea
                rows={7}
                value={studentAnswerText}
                onChange={(e) => setStudentAnswerText(e.target.value)}
                placeholder="Write your board exam answer in structured paragraphs..."
                className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="lg:col-span-4 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3 text-xs">
              <div className="flex items-center justify-between font-bold">
                <span>Presentation Check</span>
                <span className="text-base font-extrabold text-indigo-600 dark:text-indigo-400 tabular-nums">
                  {answerEval.totalScore}/100
                </span>
              </div>
              <div className="space-y-1.5 text-slate-600 dark:text-slate-300">
                <p>
                  Words: <strong className="font-mono">{answerEval.wordCount}</strong> (Target: {activePrompt.targetMin}–{activePrompt.targetMax})
                </p>
                <p>Paragraphs: <strong className="font-mono">{answerEval.paragraphs}</strong> (Recommended: ≥ 2)</p>
                <p>
                  Keywords Found: <strong className="font-mono">{answerEval.matchedKeywords.length}/{activePrompt.keywords.length}</strong>
                </p>
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <p className="font-bold text-slate-500 mb-1">Key Exam Terms to Include:</p>
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {activePrompt.keywords.join(', ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. TRIGONOMETRY UNIT CIRCLE & ANGLE EXPLORER */}
      {activeFeature === 'trig_circle' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 flex flex-col items-center space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 self-start">
              6. Trigonometry Unit Circle & ASTC Visualizer
            </h3>
            <svg viewBox="0 0 240 240" className="w-full max-w-[256px] aspect-square bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
              <line x1="20" y1="120" x2="220" y2="120" stroke="#94a3b8" strokeWidth="1" />
              <line x1="120" y1="20" x2="120" y2="220" stroke="#94a3b8" strokeWidth="1" />
              <circle cx="120" cy="120" r="80" fill="none" stroke="#6366f1" strokeWidth="2" />
              {/* cos horizontal leg */}
              <line
                x1="120"
                y1="120"
                x2={120 + cosVal * 80}
                y2="120"
                stroke="#0284c7"
                strokeWidth="3"
              />
              {/* sin vertical leg */}
              <line
                x1={120 + cosVal * 80}
                y1="120"
                x2={120 + cosVal * 80}
                y2={120 - sinVal * 80}
                stroke="#059669"
                strokeWidth="3"
              />
              {/* Radius vector */}
              <line
                x1="120"
                y1="120"
                x2={120 + cosVal * 80}
                y2={120 - sinVal * 80}
                stroke="#e11d48"
                strokeWidth="2.5"
              />
              <circle cx={120 + cosVal * 80} cy={120 - sinVal * 80} r="5" fill="#e11d48" />
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span>Angle θ: {trigDeg}° ({((trigDeg * Math.PI) / 180).toFixed(2)} rad)</span>
                <span className="text-indigo-600 dark:text-indigo-400">{quadrantLabel}</span>
              </div>
              <input
                type="range"
                min={0}
                max={360}
                step={5}
                value={trigDeg}
                onChange={(e) => setTrigDeg(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex flex-wrap gap-1.5">
                {[0, 30, 45, 60, 90, 120, 150, 180, 270, 360].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setTrigDeg(d)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                      trigDeg === d ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                  >
                    {d}°
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">sin θ</p>
                <p className="font-mono text-base font-extrabold">{sinVal.toFixed(3)}</p>
              </div>
              <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800">
                <p className="text-[11px] font-bold text-sky-700 dark:text-sky-300">cos θ</p>
                <p className="font-mono text-base font-extrabold">{cosVal.toFixed(3)}</p>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800">
                <p className="text-[11px] font-bold text-rose-700 dark:text-rose-300">tan θ</p>
                <p className="font-mono text-base font-extrabold">
                  {tanVal === null ? 'Undefined' : tanVal.toFixed(3)}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-mono">
              Identity check: sin²θ + cos²θ = {(sinVal * sinVal + cosVal * cosVal).toFixed(4)}
            </p>
          </div>
        </div>
      )}

      {/* 7. INTERACTIVE BIOLOGY ORGAN DIAGRAM EXPLORER */}
      {activeFeature === 'bio_diagrams' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                7. Interactive Biology Organ & Cell Diagram Lab
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Click any labeled biological node on the interactive SVG stage to view its board exam function.
              </p>
            </div>
            <div className="flex gap-2">
              {BIO_DIAGRAMS.map((d, idx) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setBioIdx(idx);
                    setSelectedBioPartId(d.parts[0].id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    bioIdx === idx ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'
                  }`}
                >
                  {d.name.split(' ')[0]} {d.name.split(' ')[1]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 flex justify-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <svg viewBox="0 0 300 230" className="w-full max-w-sm h-56">
                {activeBio.id === 'bio-heart' && (
                  <path
                    d="M150 45 C195 25, 245 75, 225 140 C210 185, 165 205, 150 212 C135 205, 90 185, 75 140 C55 75, 105 25, 150 45 Z"
                    fill="#fecdd3"
                    stroke="#e11d48"
                    strokeWidth="2.5"
                  />
                )}
                {activeBio.id === 'bio-neuron' && (
                  <>
                    <circle cx="110" cy="115" r="32" fill="#ddd6fe" stroke="#7c3aed" strokeWidth="2.5" />
                    <line x1="142" y1="115" x2="265" y2="115" stroke="#7c3aed" strokeWidth="6" />
                    <line x1="55" y1="75" x2="88" y2="95" stroke="#7c3aed" strokeWidth="2.5" />
                    <line x1="50" y1="145" x2="88" y2="132" stroke="#7c3aed" strokeWidth="2.5" />
                  </>
                )}
                {activeBio.id === 'bio-stomata' && (
                  <>
                    <ellipse cx="115" cy="120" rx="34" ry="62" fill="#bbf7d0" stroke="#059669" strokeWidth="2.5" />
                    <ellipse cx="185" cy="120" rx="34" ry="62" fill="#bbf7d0" stroke="#059669" strokeWidth="2.5" />
                    <ellipse cx="150" cy="120" rx="14" ry="38" fill="#0f172a" opacity="0.25" />
                  </>
                )}

                {activeBio.parts.map((part) => {
                  const selected = part.id === activeBioPart.id;
                  return (
                    <g
                      key={part.id}
                      onClick={() => setSelectedBioPartId(part.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={part.x}
                        cy={part.y}
                        r={selected ? 11 : 8}
                        fill={selected ? '#4f46e5' : '#ffffff'}
                        stroke="#4f46e5"
                        strokeWidth="2.5"
                      />
                      <text
                        x={part.x}
                        y={part.y - 14}
                        textAnchor="middle"
                        className="text-[10px] font-bold fill-slate-900 dark:fill-slate-100"
                      >
                        {part.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30 space-y-2">
                <p className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-300">
                  Selected Biological Structure
                </p>
                <h4 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                  {activeBioPart.label}
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {activeBioPart.role}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeBio.parts.map((pt) => (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setSelectedBioPartId(pt.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      pt.id === activeBioPart.id
                        ? `${classTheme.accentBg} text-white`
                        : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                  >
                    {pt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 8. SPACED-REPETITION EXAM REVISION SCHEDULER */}
      {activeFeature === 'revision_plan' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              8. Spaced-Repetition Revision Scheduler (Day 1 · 3 · 7 · 14 Rule)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Never forget a chapter before board exams — track scientifically spaced revision rounds.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!revTopic.trim()) return;
              setRevisionItems((prev) => [
                {
                  id: `rev-${Date.now()}`,
                  subject: revSubject,
                  topic: revTopic.trim(),
                  startDate: new Date().toISOString().slice(0, 10),
                  doneDays: [1],
                },
                ...prev,
              ]);
              setRevTopic('');
            }}
            className="flex flex-wrap gap-2"
          >
            <select
              value={revSubject}
              onChange={(e) => setRevSubject(e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
            >
              {['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Social Science'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <input
              type="text"
              required
              value={revTopic}
              onChange={(e) => setRevTopic(e.target.value)}
              placeholder="Enter chapter/topic name..."
              className="w-full sm:w-auto sm:flex-1 sm:min-w-[200px] min-w-0 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <button
              type="submit"
              className={`px-4 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer ${classTheme.accentBg}`}
            >
              <Plus className="w-4 h-4" />
              <span>Add Schedule</span>
            </button>
          </form>

          <div className="space-y-3">
            {revisionItems.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    {item.subject} · Started {item.startDate}
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{item.topic}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {[1, 3, 7, 14].map((day) => {
                    const done = item.doneDays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => {
                          if (!done) onEarnCoins(10);
                          setRevisionItems((prev) =>
                            prev.map((r) =>
                              r.id === item.id
                                ? {
                                    ...r,
                                    doneDays: done
                                      ? r.doneDays.filter((d) => d !== day)
                                      : [...r.doneDays, day],
                                  }
                                : r
                            )
                          );
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1 ${
                          done
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Day {day}</span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setRevisionItems((prev) => prev.filter((r) => r.id !== item.id))}
                    className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg cursor-pointer"
                    aria-label="Remove schedule"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. CONSTITUTION ARTICLES & CIVICS FINDER */}
      {activeFeature === 'constitution' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                9. Indian Constitution Articles & Key Amendments Finder
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Quick civics reference for CBSE/State Boards, NTSE & Competitive Exams.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Fundamental Rights', 'Fundamental Duties', 'Amendments'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCivicsCat(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    civicsCat === cat ? `${classTheme.accentBg} text-white` : 'bg-slate-100 dark:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <input
            type="text"
            value={civicsQuery}
            onChange={(e) => setCivicsQuery(e.target.value)}
            placeholder="Search Article 21A, GST, Panchayati Raj, Ambedkar..."
            className="w-full max-w-md px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CONSTITUTION_ARTICLES.filter(
              (a) =>
                (civicsCat === 'All' || a.cat === civicsCat) &&
                (!civicsQuery.trim() ||
                  a.art.toLowerCase().includes(civicsQuery.toLowerCase()) ||
                  a.title.toLowerCase().includes(civicsQuery.toLowerCase()) ||
                  a.detail.toLowerCase().includes(civicsQuery.toLowerCase()))
            ).map((a) => (
              <div
                key={a.art}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-indigo-600 dark:text-indigo-400">{a.art}</span>
                  <span className="text-slate-400 font-semibold">{a.cat}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{a.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 10. MISTAKE LOG & WEAK-TOPIC NOTEBOOK */}
      {activeFeature === 'mistake_log' && (
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              10. Error-Log & Weak-Topic Revision Notebook
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Toppers log every test mistake and turn weak spots into strength (+15 Coins on mastering each fix).
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!mkMistake.trim() || !mkCorrection.trim()) return;
              setMistakes((prev) => [
                {
                  id: `mk-${Date.now()}`,
                  subject: mkSubject,
                  mistake: mkMistake.trim(),
                  correction: mkCorrection.trim(),
                  mastered: false,
                },
                ...prev,
              ]);
              setMkMistake('');
              setMkCorrection('');
            }}
            className="grid grid-cols-1 md:grid-cols-12 gap-2.5"
          >
            <select
              value={mkSubject}
              onChange={(e) => setMkSubject(e.target.value)}
              className="md:col-span-2 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
            >
              {['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Social Science'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <input
              type="text"
              required
              value={mkMistake}
              onChange={(e) => setMkMistake(e.target.value)}
              placeholder="Mistake made in test/homework..."
              className="md:col-span-4 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <input
              type="text"
              required
              value={mkCorrection}
              onChange={(e) => setMkCorrection(e.target.value)}
              placeholder="Correct concept / formula fix..."
              className="md:col-span-4 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <button
              type="submit"
              className={`md:col-span-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              Save Mistake
            </button>
          </form>

          <div className="space-y-3">
            {mistakes.map((m) => (
              <div
                key={m.id}
                className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  m.mastered
                    ? 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/40 dark:bg-emerald-950/20'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50'
                }`}
              >
                <div className="space-y-1">
                  <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
                    {m.subject} · {m.mastered ? 'Mastered' : 'Needs Review'}
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{m.mistake}</p>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                    Fix: {m.correction}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      if (!m.mastered) onEarnCoins(15);
                      setMistakes((prev) =>
                        prev.map((x) => (x.id === m.id ? { ...x, mastered: !x.mastered } : x))
                      );
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                      m.mastered
                        ? 'bg-emerald-600 text-white'
                        : 'border border-emerald-500 text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    {m.mastered ? 'Mastered ✓' : 'Mark Mastered (+15)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMistakes((prev) => prev.filter((x) => x.id !== m.id))}
                    className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg cursor-pointer"
                    aria-label="Delete entry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
