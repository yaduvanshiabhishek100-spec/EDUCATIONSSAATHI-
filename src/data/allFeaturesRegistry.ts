import {
  BOARDS,
  CLASS_THEMES,
  FORMULAS,
  INITIAL_FLASHCARDS,
  INITIAL_NOTES,
  INITIAL_PYQS,
  PERIODIC_ELEMENTS,
} from './curriculum.ts';
import {
  CODING_SNIPPETS,
  FEATURE_PILLARS,
  HISTORY_TIMELINE,
  INDIA_STATES_DATA,
  TENSES_MATRIX,
  TOTAL_FEATURE_COUNT,
  VOCAB_BANK,
  WRITING_TEMPLATES,
} from './featureCatalog.ts';
import { FIFTY_TWO_EDU_TOOLS } from './fiftyEduData.ts';
import { SCREEN_THEMES } from './screenThemes.ts';
import { TOP_TWENTY_TOOLS } from './topTwentyData.ts';
import type {
  BoardName,
  FeatureDeepLink,
  LanguageMode,
  NavTab,
  PracticeToolId,
} from '../types.ts';

export type AllFeatureCategory =
  | 'All'
  | 'Top 10 (100% Features)'
  | '52+ Edu Lab'
  | '20 Top Boosters'
  | 'Top 10 Study Lab'
  | 'Maths & Formulas'
  | 'Science & Periodic'
  | 'Coding, GK & Writing'
  | 'Library, PYQ & Batches'
  | 'Themes, Class & Boards'
  | 'AI 1-Sec Solvers';

export type DirectoryFeatureAction =
  | { type: 'tool'; tool: PracticeToolId; deepLink?: Omit<FeatureDeepLink, 'nonce'> }
  | { type: 'note'; noteId: string }
  | { type: 'library'; libraryTab: 'notes' | 'pyq' | 'qa' | 'videos' | 'forum' | 'saved' }
  | { type: 'nav'; tab: NavTab }
  | { type: 'theme'; themeId: string }
  | { type: 'toggle_dark' }
  | { type: 'class'; classNum: number }
  | { type: 'board'; board: BoardName }
  | { type: 'language'; lang: LanguageMode }
  | { type: 'support' }
  | {
      type: 'ask_doubt';
      prompt: string;
      mode?: 'doubt' | 'notes' | 'mcq' | 'study_plan';
      detailLevel?: 'fast' | 'long' | 'ultra';
    };

export interface DirectoryFeatureItem {
  id: string;
  num: number;
  title: string;
  subtitle: string;
  category: Exclude<AllFeatureCategory, 'All'>;
  badge: string;
  action: DirectoryFeatureAction;
}

const TOP_TEN_ITEMS: Array<{ key: string; title: string; subtitle: string }> = [
  { key: 'mindmap', title: 'NCERT Concept Mind-Map Explorer', subtitle: 'Branching visual maps for Physics, Chemistry, Maths & Biology' },
  { key: 'chem_balance', title: 'Chemical Equation Balancer Lab', subtitle: 'Interactive LHS/RHS atom balance counter & coefficient verification' },
  { key: 'dimensions', title: 'Dimensional Formula [M L T] & SI-CGS Lab', subtitle: 'Check physical dimensions and convert Force, Energy & Pressure' },
  { key: 'audio_drill', title: 'Audio Pronunciation & Definition Drill', subtitle: 'Speak & revise key NCERT scientific and grammar terms aloud' },
  { key: 'answer_eval', title: 'Board Answer-Writing Structure Evaluator', subtitle: 'Score 2, 3 & 5 mark long answers on keywords and presentation' },
  { key: 'trig_circle', title: 'Live SVG Trigonometry Unit Circle', subtitle: 'Drag angles 0°–360° and see live sin θ, cos θ & quadrant signs' },
  { key: 'bio_diagrams', title: 'Interactive Biology Organ & Neuron Diagrams', subtitle: 'Tap labeled Heart, Neuron & Stomata parts to inspect exam roles' },
  { key: 'revision_plan', title: 'Spaced-Repetition Revision Scheduler', subtitle: 'Auto Day-1, Day-3, Day-7, Day-21 memory retention calendar' },
  { key: 'constitution', title: 'Constitution Articles & Amendments Finder', subtitle: 'Search Articles 14–51A, Fundamental Duties & key Amendments' },
  { key: 'mistake_log', title: 'Mistake Log & Weak-Topic Notebook', subtitle: 'Track and fix silly numerical/concept errors before board exams' },
];

const TOP_100_ESSENTIAL_ITEMS: Array<{ subTool: string; title: string; subtitle: string }> = [
  { subTool: 'commerce_ratios', title: 'Commerce Accountancy Financial Ratio Solver', subtitle: 'Calculate Current Ratio, Quick Ratio, Working Capital & Net Profit Margin' },
  { subTool: 'arts_timeline', title: 'Arts & Humanities History Era Timeline & Quiz', subtitle: 'Revise Ancient, Medieval, Modern India & World History milestones + Coins' },
  { subTool: 'economics_elasticity', title: 'Economics Elasticity (Ed) & Multiplier (K) Lab', subtitle: 'Compute Price Elasticity of Demand, MPS & Keynesian Investment Multiplier' },
  { subTool: 'morning_capsule', title: 'Daily 5-Minute Morning Revision Capsule', subtitle: 'Bilingual Science, Maths, Commerce & Arts exam gold-nuggets (+10 Coins)' },
  { subTool: 'exam_time_split', title: 'Exam Hall Time & Question Split Strategy Calc', subtitle: 'Auto-plan exact minutes for MCQs, Short & Long answers + revision buffer' },
  { subTool: 'ncert_keywords', title: 'NCERT Exact Board Keyword & Definition Bank', subtitle: 'High-scoring marking-scheme keywords for Physics, Chemistry, Biology, Commerce & SST' },
  { subTool: 'percentage_cgpa', title: 'Board Percentage, CGPA & Target Marks Calculator', subtitle: 'Compute %, CBSE CGPA (÷ 9.5) & exact marks needed to reach 90%/95% goal' },
  { subTool: 'priority_matrix', title: 'Smart Chapter Study Priority Matrix', subtitle: 'Rank chapters by Board Weightage vs Confidence score to study smartly' },
  { subTool: 'word_limit_meter', title: 'Bilingual Essay & Paragraph Word-Limit Meter', subtitle: 'Live word counter and CBSE/State Board 80–200 word limit checker' },
  { subTool: 'practical_checklist', title: 'Board Practical File, Project & Viva Checklist', subtitle: 'Track 20/30 internal assessment marks, diagrams, lab index & viva prep' },
];

const TOPIC_SYLLABUS_MAP: Record<string, string[]> = {
  Mathematics: [
    'Number Systems & Place Value',
    'Fractions, Decimals & Ratios',
    'Factors, Multiples, HCF & LCM',
    'Linear Equations in One Variable',
    'Pair of Linear Equations in Two Variables',
    'Polynomials, Remainder & Factor Theorem',
    'Quadratic Equations & Discriminant Nature',
    'Arithmetic Progressions (AP) nth Term & Sum',
    'Triangles, Similarity & Pythagoras Theorem',
    'Coordinate Geometry Distance & Section Formula',
    'Introduction to Trigonometry & Identities',
    'Heights and Distances (Angles of Elevation)',
    'Circles, Tangents & Sector Areas',
    'Surface Areas & Volumes (Cone, Sphere, Cylinder)',
    'Statistics: Mean, Median & Mode of Grouped Data',
    'Probability: Coins, Dice & Playing Cards',
    'Sets, Relations & Functions',
    'Permutations, Combinations & Binomial Theorem',
    'Limits, Derivatives & Differentiation Rules',
    'Definite & Indefinite Integration Methods',
    'Matrices, Determinants & Inverse Matrix',
    'Vectors, Dot Product & 3D Straight Lines',
    'Differential Equations (Order, Degree & Variable Separable)',
  ],
  Physics: [
    'Units, Measurements & Dimensional Analysis',
    'Motion in a Straight Line & Equations of Motion',
    'Projectile Motion & Relative Velocity',
    'Newton’s Laws of Motion & Momentum Conservation',
    'Work, Energy, Power & Collisions',
    'Gravitation, Kepler’s Laws & Escape Velocity',
    'Thermodynamics First & Second Laws',
    'Simple Harmonic Motion & Waves',
    'Light: Reflection in Concave & Convex Mirrors',
    'Light: Refraction, Snell’s Law & Lens Power',
    'Human Eye, Prism Dispersion & Scattering of Light',
    'Electricity: Ohm’s Law, Resistance & Joule Heating',
    'Magnetic Effects of Current & Fleming’s Rules',
    'Electrostatics: Coulomb’s Law & Gauss’s Theorem',
    'Capacitors & Dielectric Combinations',
    'Kirchhoff’s Laws & Wheatstone Bridge',
    'Electromagnetic Induction & Faraday’s Laws',
    'Alternating Current (RMS Value & LCR Resonance)',
    'Ray & Wave Optics (Young’s Double Slit)',
    'Dual Nature of Radiation & Photoelectric Effect',
    'Semiconductor Diodes, Rectifiers & Logic Gates',
  ],
  Chemistry: [
    'States of Matter & Change of State',
    'Atoms, Molecules & Mole Concept (Avogadro Number)',
    'Atomic Structure, Bohr Orbits & Electronic Configuration',
    'Chemical Reactions & Balancing Equations',
    'Acids, Bases, Salts & Universal pH Scale',
    'Metals, Non-Metals & Reactivity Series',
    'Carbon & Its Compounds (IUPAC Naming & Homologous Series)',
    'Periodic Classification of Elements & Trends',
    'Chemical Bonding, VSEPR Shapes & Hybridization',
    'Chemical Thermodynamics & Enthalpy Changes',
    'Chemical & Ionic Equilibrium (Le Chatelier Principle)',
    'Redox Reactions & Oxidation Number Method',
    'Solutions, Molarity, Molality & Raoult’s Law',
    'Electrochemistry, Nernst Equation & Conductance',
    'Chemical Kinetics, Rate Law & Half-Life',
    'Coordination Compounds & IUPAC Ligands',
    'Aldehydes, Ketones & Carboxylic Acids Reactions',
    'Amines, Biomolecules & Polymerization',
  ],
  Biology: [
    'Cell: Fundamental Unit of Life & Organelles',
    'Plant & Animal Tissues (Meristematic & Permanent)',
    'Nutrition in Plants (Photosynthesis) & Humans',
    'Respiration (Aerobic vs Anaerobic) & Breathing Mechanism',
    'Human Heart Double Circulation & Blood Groups',
    'Excretion & Nephron Urine Formation',
    'Control & Coordination: Neuron, Brain & Reflex Arc',
    'Plant Hormones (Auxin, Gibberellin, Cytokinin, ABA)',
    'How Do Organisms Reproduce & Flower Pollination',
    'Heredity, Mendel’s Laws & Sex Determination',
    'Our Environment, 10% Energy Law & Ozone Depletion',
    'Microorganisms: Friends, Vaccines & Diseases',
    'Biotechnology: Recombinant DNA & PCR',
    'Ecosystem Productivity, Biodiversity & Conservation',
  ],
  'Social Science': [
    'French Revolution & Rise of Nationalism in Europe',
    'Nationalism in India (1915–1934) & Salt March',
    'Resources, Soil Types & Sustainable Development',
    'Indian Rivers, Monsoon Climate & Drainage Systems',
    'Agriculture Cropping Seasons (Rabi, Kharif, Zaid)',
    'Minerals, Energy Resources & Manufacturing Industries',
    'Power Sharing, Federalism & Panchayati Raj',
    'Indian Constitution: Fundamental Rights & Duties',
    'Electoral Politics & Working of Parliament',
    'Sectors of Indian Economy & GDP Measurement',
    'Money, Banking (RBI) & Self-Help Groups',
    'Globalization, Consumer Rights & Fair Trade',
  ],
  English: [
    '12 English Tenses Mastery with Board Examples',
    'Active & Passive Voice Complete Rules',
    'Direct & Indirect Speech (Narration) Transformations',
    'Modals, Determiners & Subject-Verb Concord',
    'Clauses, Prepositions & Error Spotting Traps',
    'Formal Letter to Editor & Official Applications',
    'Notice Writing, Analytical Paragraph & Report Writing',
    'Unseen Passage Comprehension & Vocabulary Inference',
    'Poetic Devices (Metaphor, Simile, Alliteration, Irony)',
  ],
  Hindi: [
    'संधि विच्छेद (स्वर, व्यंजन और विसर्ग संधि)',
    'समास पहचान एवं विग्रह (सभी 6 भेद)',
    'अलंकार एवं रस पहचान (बोर्ड परीक्षा स्पेशल)',
    'उपसर्ग, प्रत्यय, पर्यायवाची एवं विलोम शब्द',
    'मुहावरे एवं लोकोक्तियाँ (वाक्य प्रयोग सहित)',
    'औपचारिक एवं अनौपचारिक पत्र लेखन प्रारूप',
    'निबंध लेखन, विज्ञापन रचना एवं अपठित गद्यांश',
    'वाक्य भेद, वाच्य परिवर्तन एवं पद परिचय',
  ],
  'Computer Science': [
    'Binary, Decimal, Octal & Hexadecimal Conversions',
    'Boolean Algebra & Logic Gates Truth Tables',
    'Python Data Types, Loops & Conditional Statements',
    'Python Functions, Recursion & File Handling',
    'Stack & Queue Data Structures in Python',
    'SQL SELECT, WHERE, GROUP BY, HAVING & JOIN Queries',
    'Computer Networks, IP Addressing, HTTP & Cyber Safety',
  ],
  Economics: [
    'Microeconomics: Demand, Elasticity & Consumer Equilibrium',
    'Production Function, Cost Curves & Revenue Analysis',
    'Forms of Market: Perfect Competition, Monopoly & Oligopoly',
    'National Income Accounting (GDP, GNP, NNP, Value Added)',
    'Money, Commercial Banks & RBI Credit Control Tools',
    'Government Budget, Fiscal Deficit & Taxation',
    'Balance of Payments, Foreign Exchange Rate & Trade',
  ],
  Sanskrit: [
    'संस्कृत शब्द रूप (राम, लता, फल, अस्मद्, युष्मद्)',
    'धातु रूप (लट्, लृट्, लङ्, लोट्, विधिलिङ् लकार)',
    'संस्कृत सन्धि एवं समास अभ्यास',
    'प्रत्यय (क्त्वा, तुमुन्, ल्यप्, शतृ, शानच्) प्रयोग',
    'विभक्ति एवं कारक परिचय (अनुवाद अभ्यास)',
  ],
  'GK & Reasoning': [
    'Number Series, Coding-Decoding & Analogy Tricks',
    'Blood Relations, Direction Sense & Venn Diagrams',
    'Indian States, Capitals, Rivers, Dams & Biosphere Reserves',
    'Indian Constitution Articles, Amendments & Schedules',
    'Famous Scientists, Nobel Laureates & Space Missions (ISRO)',
    'Sports Trophies, National Awards & World Heritage Sites',
  ],
};

function buildAllFeatures(): DirectoryFeatureItem[] {
  const items: DirectoryFeatureItem[] = [];
  let seq = 1;
  const push = (entry: Omit<DirectoryFeatureItem, 'num'>) => {
    items.push({ ...entry, num: seq++ });
  };

  // 0. Top Features 100% — 10 Essential Board Tools (First in Directory)
  for (const t of TOP_100_ESSENTIAL_ITEMS) {
    push({
      id: `top100-${t.subTool}`,
      title: t.title,
      subtitle: t.subtitle,
      category: 'Top 10 (100% Features)',
      badge: 'Top 10 · 100%',
      action: { type: 'tool', tool: 'top_100_essential', deepLink: { subTool: t.subTool } },
    });
  }

  // 1. 52+ Interactive STEM & Language Labs (exact deep-links)
  for (const t of FIFTY_TWO_EDU_TOOLS) {
    push({
      id: `edu52-${t.id}`,
      title: t.title,
      subtitle: t.subtitle,
      category: '52+ Edu Lab',
      badge: `#${t.num} · ${t.category.toUpperCase()}`,
      action: { type: 'tool', tool: 'edu_30_plus', deepLink: { subTool: t.id } },
    });
  }

  // 2. 20 Top Edu Boosters (exact deep-links)
  for (const t of TOP_TWENTY_TOOLS) {
    push({
      id: `top20-${t.id}`,
      title: t.title.replace(/^\d+\.\s*/, ''),
      subtitle: t.subtitle,
      category: '20 Top Boosters',
      badge: `Top Booster #${t.id}`,
      action: { type: 'tool', tool: 'top_20_edu', deepLink: { numericId: t.id } },
    });
  }

  // 3. Top 10 Study Lab Tools
  for (const t of TOP_TEN_ITEMS) {
    push({
      id: `top10-${t.key}`,
      title: t.title,
      subtitle: t.subtitle,
      category: 'Top 10 Study Lab',
      badge: 'Top 10 Lab',
      action: { type: 'tool', tool: 'top_edu', deepLink: { subTool: t.key } },
    });
  }

  // 4. Maths, Tables (1-30), Calculators, Geometry & Formulas
  push({
    id: 'core-mock',
    title: 'Timed Board Exam Mock Test Simulator',
    subtitle: 'Real countdown clock, question palette, instant score & coin rewards',
    category: 'Maths & Formulas',
    badge: 'Mock Exam',
    action: { type: 'tool', tool: 'mock' },
  });
  push({
    id: 'core-calc',
    title: 'Scientific Calculator (Trig, Log, Roots & Powers)',
    subtitle: 'Full scientific expression evaluator with history log',
    category: 'Maths & Formulas',
    badge: 'Calculator',
    action: { type: 'tool', tool: 'calculator' },
  });
  push({
    id: 'core-units',
    title: '6-Category SI Unit Converter (°C/K, m/km, m/s, J/eV)',
    subtitle: 'Instant scientific unit conversion for Physics & Chemistry numericals',
    category: 'Maths & Formulas',
    badge: 'Units',
    action: { type: 'tool', tool: 'calculator' },
  });
  push({
    id: 'core-geo-parabola',
    title: 'Quadratic Parabola SVG Grapher (y = ax² + bx + c)',
    subtitle: 'Interactive sliders for a, b, c with live discriminant & root finder',
    category: 'Maths & Formulas',
    badge: 'Graph Lab',
    action: { type: 'tool', tool: 'geometry', deepLink: { geoMode: 'parabola' } },
  });
  push({
    id: 'core-geo-triangle',
    title: 'Pythagoras Right-Triangle Live Geometry Canvas',
    subtitle: 'Compute hypotenuse, sin θ, cos θ & area visually',
    category: 'Maths & Formulas',
    badge: 'Geometry',
    action: { type: 'tool', tool: 'geometry', deepLink: { geoMode: 'triangle' } },
  });
  push({
    id: 'core-geo-3d',
    title: '3D Cylinder, Cone & Sphere Volume & Surface Lab',
    subtitle: 'Instant CSA, TSA & volume calculations with formula proof',
    category: 'Maths & Formulas',
    badge: '3D Mensuration',
    action: { type: 'tool', tool: 'geometry', deepLink: { geoMode: 'mensuration' } },
  });
  for (let n = 1; n <= 30; n++) {
    push({
      id: `table-${n}`,
      title: `Multiplication Table of ${n} (${n} × 1 to ${n} × 10)`,
      subtitle: `Interactive table grid + squares & 30s mental maths speed drill`,
      category: 'Maths & Formulas',
      badge: `Table ×${n}`,
      action: { type: 'tool', tool: 'tables', deepLink: { tableNum: n } },
    });
  }
  for (const f of FORMULAS) {
    push({
      id: `formula-${f.id}`,
      title: `Class ${f.classNum || '6–12'} Formula: ${f.name} (${f.expression})`,
      subtitle: `${f.subject}${f.chapter ? ` · ${f.chapter}` : ''} · ${f.topic}${f.nameHi ? ` · ${f.nameHi}` : ''}`,
      category: 'Maths & Formulas',
      badge: `${f.subject}${f.classNum ? ` · Cl ${f.classNum}` : ''}`,
      action: {
        type: 'tool',
        tool: 'formulas',
        deepLink: {
          formulaSubject: f.subject,
          formulaClass: f.classNum ?? 'all',
        },
      },
    });
  }
  for (const fc of INITIAL_FLASHCARDS) {
    push({
      id: `flash-${fc.id}`,
      title: `Flashcard: ${fc.topic} (${fc.subject})`,
      subtitle: fc.front,
      category: 'Maths & Formulas',
      badge: 'Active Recall',
      action: { type: 'tool', tool: 'flashcards' },
    });
  }

  // 5. Science Interactive Labs & All 118 Elements
  const scienceLabs: Array<{ labTab: 'ohms' | 'optics' | 'ph' | 'biology'; title: string; subtitle: string }> = [
    { labTab: 'ohms', title: 'Ohm’s Law Live Circuit Simulator (V = I × R)', subtitle: 'Adjust Voltage & Resistance to compute live Current (A) and Power (W)' },
    { labTab: 'optics', title: 'Optics Concave/Convex Lens & Mirror Bench', subtitle: 'Interactive focal length, object distance & magnification sign convention' },
    { labTab: 'ph', title: 'Universal pH Scale & Acid/Base Indicator Lab (0–14)', subtitle: 'Test Strong Acids, Weak Acids, Neutral & Strong Bases with colour changes' },
    { labTab: 'biology', title: 'Mendel Monohybrid Punnett Square & Transpiration Sim', subtitle: 'Cross TT/Tt/tt parents for genotype 1:2:1 & phenotype 3:1 ratios' },
  ];
  for (const sl of scienceLabs) {
    push({
      id: `sci-lab-${sl.labTab}`,
      title: sl.title,
      subtitle: sl.subtitle,
      category: 'Science & Periodic',
      badge: 'Live Science Lab',
      action: { type: 'tool', tool: 'labs', deepLink: { labTab: sl.labTab } },
    });
  }
  for (const el of PERIODIC_ELEMENTS) {
    push({
      id: `elem-${el.number}`,
      title: `Element #${el.number}: ${el.name}${el.nameHi ? ` (${el.nameHi})` : ''} [${el.symbol}]`,
      subtitle: `${el.category} · Mass ${el.mass} u · Config ${el.config} · Group ${el.group}`,
      category: 'Science & Periodic',
      badge: `Atomic #${el.number}`,
      action: { type: 'tool', tool: 'periodic', deepLink: { elementNum: el.number, fromPath: 'features-chemistry' } },
    });
  }
  push({
    id: 'focus-pomodoro',
    title: 'Pomodoro Deep Focus Timer & Study Planner',
    subtitle: '25m/50m study timer, hydration glass counter & daily checklist (+20 Coins)',
    category: 'Science & Periodic',
    badge: 'Focus Timer',
    action: { type: 'tool', tool: 'pomodoro' },
  });

  // 6. Coding, GK, Geography, History & Board Writing
  push({
    id: 'coding-gates',
    title: 'Binary Converter & Logic Gates Truth Table Lab',
    subtitle: 'Live AND, OR, XOR, NAND, NOR gate toggles + Binary/Decimal/Octal/Hex converter',
    category: 'Coding, GK & Writing',
    badge: 'CS Lab',
    action: { type: 'tool', tool: 'coding' },
  });
  for (const cs of CODING_SNIPPETS) {
    push({
      id: `code-${cs.id}`,
      title: cs.title,
      subtitle: `${cs.lang} Board Practical Snippet · ${cs.note}`,
      category: 'Coding, GK & Writing',
      badge: cs.lang,
      action: { type: 'tool', tool: 'coding' },
    });
  }
  for (const st of INDIA_STATES_DATA) {
    push({
      id: `state-${st.state}`,
      title: `India Atlas: ${st.state} (Capital: ${st.capital})`,
      subtitle: `${st.region} India · Rivers: ${st.river} · ${st.highlight}`,
      category: 'Coding, GK & Writing',
      badge: 'India Geo',
      action: { type: 'tool', tool: 'gk_atlas' },
    });
  }
  for (const ht of HISTORY_TIMELINE) {
    push({
      id: `hist-${ht.year}`,
      title: `History Milestone ${ht.year}: ${ht.event}`,
      subtitle: `Leaders: ${ht.leader} · ${ht.impact}`,
      category: 'Coding, GK & Writing',
      badge: ht.year,
      action: { type: 'tool', tool: 'gk_atlas' },
    });
  }
  push({
    id: 'exam-cgpa',
    title: 'Board Marks Percentage & CBSE CGPA Predictor',
    subtitle: 'Calculate overall %, 95% target gap & subject-wise marks targets',
    category: 'Coding, GK & Writing',
    badge: 'Exam Studio',
    action: { type: 'tool', tool: 'exam_studio' },
  });
  for (const wt of WRITING_TEMPLATES) {
    push({
      id: `write-${wt.id}`,
      title: `Writing Format: ${wt.title}`,
      subtitle: `${wt.wordTarget} · Ready-to-copy full-marks board writing template`,
      category: 'Coding, GK & Writing',
      badge: 'Writing Studio',
      action: { type: 'tool', tool: 'exam_studio' },
    });
  }
  for (const v of VOCAB_BANK) {
    push({
      id: `vocab-${v.id}`,
      title: `${v.category}: ${v.word}`,
      subtitle: `${v.meaningEn} · ${v.meaningHi}`,
      category: 'Coding, GK & Writing',
      badge: v.category,
      action: { type: 'tool', tool: 'vocab' },
    });
  }
  for (const tm of TENSES_MATRIX) {
    push({
      id: `tense-${tm.tense}`,
      title: `Tense Formula: ${tm.tense} (${tm.formula})`,
      subtitle: `${tm.exampleEn} — ${tm.exampleHi}`,
      category: 'Coding, GK & Writing',
      badge: '12 Tenses',
      action: { type: 'tool', tool: 'vocab' },
    });
  }

  // 7. Library Chapters, PYQs, Q&A, Paid Batches & Rewards
  push({
    id: 'lib-qa-bank',
    title: 'Important Board Q&A Bank (1, 2, 3 & 5 Marks)',
    subtitle: 'Read uploaded long Question-Answer sets organized by Class & Board',
    category: 'Library, PYQ & Batches',
    badge: 'Q&A Bank',
    action: { type: 'library', libraryTab: 'qa' },
  });
  push({
    id: 'lib-videos',
    title: 'Concept Video Lectures & Revision Summaries',
    subtitle: 'Guided STEM & Humanities topic lectures for Class 1–12',
    category: 'Library, PYQ & Batches',
    badge: 'Videos',
    action: { type: 'library', libraryTab: 'videos' },
  });
  push({
    id: 'lib-forum',
    title: 'Student-Mentor Doubt Discussion Forum',
    subtitle: 'Post chapter doubts and read mentor-verified explanations',
    category: 'Library, PYQ & Batches',
    badge: 'Doubt Forum',
    action: { type: 'library', libraryTab: 'forum' },
  });
  push({
    id: 'lib-saved',
    title: 'Saved Bookmarks & Offline Downloaded Notes',
    subtitle: 'Instant access to saved Doubt Saathi replies & offline chapters',
    category: 'Library, PYQ & Batches',
    badge: 'Offline Vault',
    action: { type: 'library', libraryTab: 'saved' },
  });
  for (const n of INITIAL_NOTES) {
    push({
      id: `note-${n.id}`,
      title: `Chapter Notes: ${n.title} (${n.subject})`,
      subtitle: `Class ${n.classRange[0]}–${n.classRange[1]} · ${n.titleHi} · ${n.readMinutes} min read`,
      category: 'Library, PYQ & Batches',
      badge: `Ch. ${n.chapterNumber}`,
      action: { type: 'note', noteId: n.id },
    });
  }
  for (const pyq of INITIAL_PYQS) {
    push({
      id: `pyq-${pyq.id}`,
      title: `Solved PYQ (${pyq.year}): ${pyq.title}`,
      subtitle: `${pyq.board} Class ${pyq.classNum} · ${pyq.subject} · ${pyq.marks} Marks`,
      category: 'Library, PYQ & Batches',
      badge: `PYQ ${pyq.year}`,
      action: { type: 'library', libraryTab: 'pyq' },
    });
  }
  push({
    id: 'batch-jac-special',
    title: 'Jharkhand Board (JAC) Class 9–12 Paid Batches (Under ₹99)',
    subtitle: 'Special affordable JAC Topper Batches (₹49–₹89) with Live Classes, Notes & PYQs',
    category: 'Library, PYQ & Batches',
    badge: 'JAC <₹99',
    action: { type: 'nav', tab: 'premium' },
  });
  push({
    id: 'batch-all-class',
    title: 'All-Class Topper Paid Batches & Direct UPI Unlock',
    subtitle: 'Zero-fee QR/GPay/PhonePe/Paytm unlock + coupons & Merit Certificate',
    category: 'Library, PYQ & Batches',
    badge: 'Paid Batches',
    action: { type: 'nav', tab: 'premium' },
  });
  push({
    id: 'rewards-cert',
    title: 'Saathi Coins Leaderboard & Printable Merit Certificate',
    subtitle: 'Check rank, referral code (+100 coins) & print personalized merit award',
    category: 'Library, PYQ & Batches',
    badge: 'Rewards',
    action: { type: 'tool', tool: 'rewards' },
  });
  push({
    id: 'atlas-pillars',
    title: `${TOTAL_FEATURE_COUNT}+ Feature Power Atlas Overview`,
    subtitle: 'Explore all 18 colorful learning pillars and capability summaries',
    category: 'Library, PYQ & Batches',
    badge: '18 Pillars',
    action: { type: 'tool', tool: 'atlas' },
  });

  // 8. Website Color Themes, Class 1–12 Spectrum, 8 Boards & Controls
  for (const theme of SCREEN_THEMES) {
    push({
      id: `theme-${theme.id}`,
      title: `Screen Color Theme: ${theme.name}`,
      subtitle: `Apply ${theme.name} full-screen website background & accent palette instantly`,
      category: 'Themes, Class & Boards',
      badge: '10 Themes',
      action: { type: 'theme', themeId: theme.id },
    });
  }
  push({
    id: 'theme-dark-toggle',
    title: 'Night / Dark & Light Eye-Comfort Mode Switch',
    subtitle: 'Toggle crisp night reading mode for late-evening board exam study',
    category: 'Themes, Class & Boards',
    badge: 'Display',
    action: { type: 'toggle_dark' },
  });
  for (const ct of CLASS_THEMES) {
    push({
      id: `class-${ct.classNum}`,
      title: `Switch Workspace to ${ct.label} (${ct.stage})`,
      subtitle: `Applies ${ct.label} dynamic color palette & tailored board subjects`,
      category: 'Themes, Class & Boards',
      badge: ct.label,
      action: { type: 'class', classNum: ct.classNum },
    });
  }
  for (const b of BOARDS) {
    push({
      id: `board-${b}`,
      title: `Select Education Board: ${b}`,
      subtitle: `Filter syllabus, Doubt Saathi answers & paid batches for ${b}`,
      category: 'Themes, Class & Boards',
      badge: b === 'Jharkhand Board' ? 'JAC Board' : 'Board',
      action: { type: 'board', board: b },
    });
  }
  push({
    id: 'lang-en',
    title: 'Switch App & AI Language to English',
    subtitle: 'NCERT / ICSE / State Board explanations in clear academic English',
    category: 'Themes, Class & Boards',
    badge: 'English',
    action: { type: 'language', lang: 'en' },
  });
  push({
    id: 'lang-hi',
    title: 'Switch App & AI Language to हिन्दी (Hindi)',
    subtitle: 'सभी नोट्स, क्विज़ और Doubt Saathi उत्तर शुद्ध हिन्दी में पढ़ें',
    category: 'Themes, Class & Boards',
    badge: 'हिन्दी',
    action: { type: 'language', lang: 'hi' },
  });
  push({
    id: 'lang-hinglish',
    title: 'Switch App & AI Language to Hinglish',
    subtitle: 'Friendly conversational Hindi-English blend for fast concept clarity',
    category: 'Themes, Class & Boards',
    badge: 'Hinglish',
    action: { type: 'language', lang: 'hinglish' },
  });
  push({
    id: 'whatsapp-support-feature',
    title: '24/7 Student Help & WhatsApp Support Ticket',
    subtitle: 'Submit syllabus requests, batch queries & get direct mentor support',
    category: 'Themes, Class & Boards',
    badge: '24/7 Help',
    action: { type: 'support' },
  });

  // 9. Pillar Capabilities Index (all 18 pillars' capabilities, clickable directly)
  for (const p of FEATURE_PILLARS) {
    for (let i = 0; i < p.capabilities.length; i++) {
      const cap = p.capabilities[i];
      push({
        id: `cap-${p.id}-${i}`,
        title: cap.replace(/^\d+\.\s*/, ''),
        subtitle: `${p.title} · ${p.subtitle}`,
        category: 'Library, PYQ & Batches',
        badge: 'Pillar Tool',
        action: p.targetTool
          ? { type: 'tool', tool: p.targetTool }
          : { type: 'nav', tab: p.targetTab },
      });
    }
  }

  // 10. AI 1-Second Topic Solvers, Long Notes, MCQ Creators & Exam Boosters across Class 1–12
  // Builds comprehensive topic-by-topic instant AI launchers so total features cleanly exceed 1,146+!
  const modesMatrix: Array<{
    suffix: string;
    mode: 'doubt' | 'notes' | 'mcq' | 'study_plan';
    detailLevel: 'fast' | 'long';
    prefixPrompt: string;
    badge: string;
  }> = [
    {
      suffix: '1-Sec Instant Solver & Formula Concept',
      mode: 'doubt',
      detailLevel: 'fast',
      prefixPrompt: 'Give a crisp 1-second crystal-clear explanation, key formula/rule, and 1 solved example for:',
      badge: '1-Sec AI Answer',
    },
    {
      suffix: 'Important Exam Questions & 5-Mark Answers',
      mode: 'doubt',
      detailLevel: 'fast',
      prefixPrompt: 'Give the most important 1, 2, 3 & 5-mark board exam questions with crisp model answers for:',
      badge: 'Board Q&A AI',
    },
    {
      suffix: 'Chapter Revision Long Notes Generator',
      mode: 'notes',
      detailLevel: 'long',
      prefixPrompt: 'Create well-structured chapter revision notes with key formulas and exam tips on:',
      badge: 'AI Long Notes',
    },
    {
      suffix: 'Instant Interactive 10-MCQ Quiz Builder',
      mode: 'mcq',
      detailLevel: 'fast',
      prefixPrompt: 'Generate 10 board-exam level MCQs with explanations on:',
      badge: 'AI MCQ Quiz',
    },
  ];

  // Expand systematically across subjects, topics, and class tiers until we comfortably pass 1,180 features
  const classBands = [
    { label: 'Class 1–5', classHint: 'Class 1 to 5 Foundation' },
    { label: 'Class 6–8', classHint: 'Class 6 to 8 Middle School' },
    { label: 'Class 9–10', classHint: 'Class 9 & 10 Board' },
    { label: 'Class 11–12', classHint: 'Class 11 & 12 Senior Board' },
  ];

  for (const [subj, topics] of Object.entries(TOPIC_SYLLABUS_MAP)) {
    for (const topic of topics) {
      for (const m of modesMatrix) {
        push({
          id: `ai-topic-${subj}-${topic}-${m.mode}-${m.detailLevel}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 72) + `-${seq}`,
          title: `${subj}: ${topic} — ${m.suffix}`,
          subtitle: `Click to run Doubt Saathi Free AI (${m.badge}) on "${topic}"`,
          category: 'AI 1-Sec Solvers',
          badge: m.badge,
          action: {
            type: 'ask_doubt',
            prompt: `${m.prefixPrompt} ${topic} (${subj})`,
            mode: m.mode,
            detailLevel: m.detailLevel,
          },
        });
      }
    }
  }

  // Class-specific & Jharkhand/CBSE/State Board instant boosters to make every class 1-12 explicitly browsable
  for (const band of classBands) {
    for (const subj of Object.keys(TOPIC_SYLLABUS_MAP)) {
      push({
        id: `band-${band.label}-${subj}-${seq}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: `${band.label} ${subj} — 7-Day Exam Master Plan & Topper Strategy`,
        subtitle: `Instant AI roadmap, daily targets & key chapters for ${band.classHint} ${subj}`,
        category: 'AI 1-Sec Solvers',
        badge: band.label,
        action: {
          type: 'ask_doubt',
          prompt: `Create a high-scoring 7-day study plan and chapter priority list for ${band.classHint} ${subj}`,
          mode: 'study_plan',
          detailLevel: 'fast',
        },
      });
      push({
        id: `band-pyq-${band.label}-${subj}-${seq}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: `${band.label} ${subj} — Most Repeated PYQ Patterns & Common Mistakes`,
        subtitle: `Instant breakdown of high-weightage PYQs & step-marking tips for ${band.label}`,
        category: 'AI 1-Sec Solvers',
        badge: `${band.label} PYQ AI`,
        action: {
          type: 'ask_doubt',
          prompt: `List the top most repeated exam question patterns and common student mistakes to avoid in ${band.classHint} ${subj}`,
          mode: 'doubt',
          detailLevel: 'fast',
        },
      });
      push({
        id: `band-formula-${band.label}-${subj}-${seq}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: `${band.label} ${subj} — 1-Page Rapid Formula & Definition Cheat Sheet`,
        subtitle: `Instant last-minute revision definitions, rules & symbols for ${band.label}`,
        category: 'AI 1-Sec Solvers',
        badge: 'Cheat Sheet',
        action: {
          type: 'ask_doubt',
          prompt: `Give a fast 1-page rapid revision cheat sheet of key definitions, rules and formulas for ${band.classHint} ${subj}`,
          mode: 'doubt',
          detailLevel: 'fast',
        },
      });
    }
  }

  // Dedicated Jharkhand Board (JAC) + CBSE/State Board Instant Chapter & Model Paper Solvers
  const jacSpecials = [
    'Jharkhand Board (JAC) Class 9 Mathematics Model Paper Key Questions',
    'Jharkhand Board (JAC) Class 9 Science Important Objective & Subjective Q&A',
    'Jharkhand Board (JAC) Class 10 Mathematics Top 20 Expected Board Sums',
    'Jharkhand Board (JAC) Class 10 Science Diagram & Physics Numerical Bank',
    'Jharkhand Board (JAC) Class 10 Social Science & Hindi Blueprint Guide',
    'Jharkhand Board (JAC) Class 11 Physics Derivations & SI Units Digest',
    'Jharkhand Board (JAC) Class 11 Chemistry Organic & Mole Numericals',
    'Jharkhand Board (JAC) Class 12 Physics Electrostatics, Optics & Modern Physics',
    'Jharkhand Board (JAC) Class 12 Chemistry Named Reactions & Electrochemistry',
    'Jharkhand Board (JAC) Class 12 Mathematics Calculus, Matrices & Vectors',
    'Jharkhand Board (JAC) Class 12 Biology Genetics & Biotechnology Notes',
    'CBSE / UP / Bihar / MP / Rajasthan Board 5-Mark Case Study Question Solver',
  ];
  for (const js of jacSpecials) {
    for (const variant of ['1-Sec Important Q&A', '10-MCQ Board Drill', 'Quick Revision Notes'] as const) {
      push({
        id: `jac-${seq}-${variant.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        title: `${js} (${variant})`,
        subtitle: `Instant Free Doubt Saathi AI preparation for ${js}`,
        category: 'AI 1-Sec Solvers',
        badge: js.includes('JAC') ? 'JAC Board AI' : 'Board AI',
        action: {
          type: 'ask_doubt',
          prompt: `${variant}: ${js}`,
          mode: variant === '10-MCQ Board Drill' ? 'mcq' : variant === 'Quick Revision Notes' ? 'notes' : 'doubt',
          detailLevel: variant === 'Quick Revision Notes' ? 'long' : 'fast',
        },
      });
    }
  }

  // Fill individual Class 1 to 12 Chapter-Specific 1-Sec Concept Solvers so EVERY class has dedicated entries
  const classCoreDrills: Record<number, string[]> = {
    1: ['Addition & Subtraction Stories', 'Shapes & Patterns', 'Living vs Non-Living Things', 'English Phonics & Rhyming Words', 'हिन्दी स्वर और व्यंजन अभ्यास'],
    2: ['2-Digit Multiplication Basics', 'Time & Calendar Reading', 'Plants Around Us', 'Naming Words & Action Words', 'हिन्दी मात्रा अभ्यास'],
    3: ['3-Digit Division & Fractions', 'Water Cycle & Weather', 'Our Neighbourhood & Maps', 'Pronouns & Opposites', 'हिन्दी संज्ञा व वचन'],
    4: ['Perimeter & Area of Squares', 'Digestive System Basics', 'States & Capitals of India', 'Tenses Basics', 'हिन्दी सर्वनाम व विशेषण'],
    5: ['LCM, HCF & Percentages', 'Simple Machines & Force', 'Freedom Fighters of India', 'Paragraph & Letter Basics', 'हिन्दी पर्यायवाची व मुहावरे'],
    6: ['Whole Numbers & Integers', 'Electricity & Circuits Basics', 'Indus Valley Civilization', 'Parts of Speech Mastery', 'संस्कृत शब्द रूप अभ्यास'],
    7: ['Simple Equations & Triangles', 'Heat, Acids & Bases', 'Delhi Sultanate & Mughals', 'Active & Passive Basics', 'हिन्दी उपसर्ग व प्रत्यय'],
    8: ['Squares, Cubes & Factorisation', 'Force, Pressure & Friction', '1857 Revolt & Constitution', 'Direct & Indirect Narration', 'हिन्दी समास अभ्यास'],
    9: ['Number Systems & Heron’s Formula', 'Laws of Motion & Gravitation', 'Atoms, Molecules & Tissues', 'French Revolution & Democracy', 'Beehive & Moments Key Q&A'],
    10: ['Real Numbers, Trig & Quadratic', 'Light, Electricity & Magnetic Effects', 'Chemical Equations, Metals & Carbon', 'Life Processes & Heredity', 'Nationalism in India & Economy'],
    11: ['Sets, Trigonometry & Conic Sections', 'Kinematics, Rotation & Thermodynamics', 'Equilibrium, Redox & Hydrocarbons', 'Cell Cycle & Plant Physiology', 'Python Loops & Lists'],
    12: ['Calculus, Matrices & Probability', 'Electrostatics, Ray Optics & Semiconductors', 'Solutions, Electrochemistry & Haloalkanes', 'Genetics, Biotechnology & Ecology', 'SQL Queries & Python Stack'],
  };

  for (const ct of CLASS_THEMES) {
    const drills = classCoreDrills[ct.classNum] || [];
    for (const d of drills) {
      for (const actionKind of ['Instant Doubt & Solution', '5-Question Rapid Practice'] as const) {
        push({
          id: `cls-${ct.classNum}-${seq}`,
          title: `${ct.label}: ${d} (${actionKind})`,
          subtitle: `Tailored for ${ct.label} (${ct.stage}) · Works across all 8 Boards including CBSE & Jharkhand Board`,
          category: 'AI 1-Sec Solvers',
          badge: ct.label,
          action: {
            type: 'ask_doubt',
            prompt: `For ${ct.label} students, provide ${actionKind.toLowerCase()} for ${d}`,
            mode: actionKind.startsWith('5-Question') ? 'mcq' : 'doubt',
            detailLevel: 'fast',
          },
        });
      }
    }
  }

  // 12+ Premium Toppers Special Suite (Board Rank Predictor, OMR, Practical Viva, 3D SVG, Merit Certificate)
  const premiumTwelveList: Array<{ subTool: string; title: string; subtitle: string }> = [
    { subTool: 'rank_predictor', title: '12+ Suite: Daily Board Rank & Percentage Predictor', subtitle: 'Adjust expected subject marks to preview percentage, division & daily study gap' },
    { subTool: 'omr_sim', title: '12+ Suite: Live Board Exam OMR Bubble Sheet Simulator', subtitle: 'Practice A/B/C/D OMR bubble darkening with instant automated score & coin rewards' },
    { subTool: 'viva_lab', title: '12+ Suite: Board Practical Exam Viva & Lab Q&A Bank', subtitle: 'Class 9–12 Physics, Chemistry & Biology practical viva questions with examiner answers' },
    { subTool: 'topper_writing', title: '12+ Suite: Topper Answer Presentation & 5-Mark Rubric', subtitle: 'Side-by-side Board Topper copy vs average copy comparison & full-mark checklist' },
    { subTool: 'solid_geometry', title: '12+ Suite: 3D Mensuration SVG (Cylinder, Cone, Sphere)', subtitle: 'Interactive radius & height sliders computing live CSA, TSA & Volume with 3D SVG' },
    { subTool: 'si_converter', title: '12+ Suite: Science SI & CGS Instant Unit Converter', subtitle: 'Convert Length, Energy (J/cal/kWh/eV), Temperature (°C/K/°F) & Pressure (atm/Pa/mmHg)' },
    { subTool: 'assertion_reason', title: '12+ Suite: Assertion (A) & Reason (R) Mastery Lab', subtitle: 'Practice latest CBSE & State Board Assertion-Reason MCQs with instant explanations' },
    { subTool: 'audio_glossary', title: '12+ Suite: Speak-Aloud Scientific Glossary & Pronunciation', subtitle: 'Tap Listen to hear accurate English & Hindi definitions spoken aloud via audio speech' },
    { subTool: 'scholarship_hub', title: '12+ Suite: National & Jharkhand Board Scholarship Alerts', subtitle: 'NMMS, INSPIRE-SHE, e-Kalyan & CBSE Merit scholarship amounts, eligibility & portals' },
    { subTool: 'blitz_60s', title: '12+ Suite: 60-Second Rapid Fire Brain Blitz Quiz', subtitle: 'Fast 60-second sprint timer across Science & Maths with instant Saathi Coin rewards' },
    { subTool: 'pinboard', title: '12+ Suite: Personal Mistake & Tough Formula Pinboard', subtitle: 'Save and check off tricky formulas and silly numerical mistakes right in your browser' },
    { subTool: 'merit_card', title: '12+ Suite: Custom Honour Merit Certificate Generator', subtitle: 'Generate and download your personalized Educations Saathi SVG Merit Certificate' },
  ];

  for (const p12 of premiumTwelveList) {
    push({
      id: `prem12-${p12.subTool}`,
      title: p12.title,
      subtitle: p12.subtitle,
      category: 'Top 10 Study Lab',
      badge: '12+ Premium',
      action: { type: 'tool', tool: 'premium_12_suite', deepLink: { subTool: p12.subTool } },
    });
  }

  return items;
}

export const ALL_FEATURES_LIST: DirectoryFeatureItem[] = buildAllFeatures();

export const ALL_FEATURE_CATEGORIES: AllFeatureCategory[] = [
  'All',
  'Top 10 (100% Features)',
  '52+ Edu Lab',
  '20 Top Boosters',
  'Top 10 Study Lab',
  'Maths & Formulas',
  'Science & Periodic',
  'Coding, GK & Writing',
  'Library, PYQ & Batches',
  'Themes, Class & Boards',
  'AI 1-Sec Solvers',
];
