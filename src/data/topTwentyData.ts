export type TopTwentyCategory = 'all' | 'exam' | 'stem' | 'bio_tricks' | 'lang_iq';

export interface TopTwentyToolMeta {
  id: number;
  title: string;
  category: Exclude<TopTwentyCategory, 'all'>;
  subtitle: string;
}

export const TOP_TWENTY_TOOLS: TopTwentyToolMeta[] = [
  { id: 1, title: '1. Board Marks-Booster Answer Evaluator', category: 'exam', subtitle: 'Check 2/3/5-mark answer structure, keywords & SI units' },
  { id: 2, title: '2. Active Recall Blurting Method Sheet', category: 'exam', subtitle: 'Study key points → Hide → Write from memory & score' },
  { id: 3, title: '3. Smart Revision Flash-Note Exporter', category: 'exam', subtitle: 'Create color-coded cheat cards & download .txt notes' },
  { id: 4, title: '4. Exam Syllabus Pace & Buffer Planner', category: 'exam', subtitle: 'Daily chapter targets, mock reserve & revision days' },
  { id: 5, title: '5. Negative Marking (+4/-1) Accuracy Sim', category: 'exam', subtitle: 'Calculate net exam score & guess break-even accuracy' },

  { id: 6, title: '6. Linear Equations 2-Var Graph & Solver', category: 'stem', subtitle: 'a₁x+b₁y=c₁ & a₂x+b₂y=c₂ intersection + SVG graph' },
  { id: 7, title: '7. AP & GP Series Nth Term & Sum Lab', category: 'stem', subtitle: 'Generate sequence terms, common diff/ratio & Sₙ' },
  { id: 8, title: '8. IUPAC Organic Nomenclature Builder', category: 'stem', subtitle: 'Combine carbon chains, bonds & functional groups live' },
  { id: 9, title: '9. Circuit Series / Parallel / Mixed Lab', category: 'stem', subtitle: 'Compute R_eq, current I, power P & SVG schematic' },
  { id: 10, title: '10. Household Electric Bill (kWh) Calc', category: 'stem', subtitle: 'Calculate monthly units & ₹ electricity tariff' },

  { id: 11, title: '11. Science & SST Smart Mnemonics Vault', category: 'bio_tricks', subtitle: 'Unforgettable tricks for Reactivity, Planets & Taxa' },
  { id: 12, title: '12. ABO Blood Group Transfusion Checker', category: 'bio_tricks', subtitle: 'Antigens, antibodies & donor-recipient compatibility' },
  { id: 13, title: '13. Microbes & Deficiency Diseases Matrix', category: 'bio_tricks', subtitle: 'Bacteria, Virus, Protozoa, Vitamins & Vaccines' },
  { id: 14, title: '14. Ecology 10% Energy Pyramid Lab', category: 'bio_tricks', subtitle: 'Interactive trophic level energy cascade (kJ)' },
  { id: 15, title: '15. Acid, Base & Everyday Salts Explorer', category: 'bio_tricks', subtitle: 'Baking soda, POP, bleaching powder & pH reactions' },

  { id: 16, title: '16. Unseen Passage WPM Speed Reader', category: 'lang_iq', subtitle: 'Measure reading WPM + comprehension MCQ drill' },
  { id: 17, title: '17. Hindi Muhavare, Paryayvachi & Vilom', category: 'lang_iq', subtitle: 'Board Hindi scoring bank + interactive MCQ (+Coins)' },
  { id: 18, title: '18. English Error Spotting Grammar Arena', category: 'lang_iq', subtitle: 'Fix board grammar traps with crisp rule explanations' },
  { id: 19, title: '19. ASCII, Binary & Hex Text Inspector', category: 'lang_iq', subtitle: 'Inspect 8-bit ASCII & hex encoding for Class 11–12 CS' },
  { id: 20, title: '20. 60s Olympiad Logical Reasoning Sprint', category: 'lang_iq', subtitle: 'Series, coding-decoding, directions & blood relations' },
];

export const BLURTING_TOPICS = [
  {
    id: 'blur-1',
    title: 'Ohm’s Law & Resistance Factors (Class 10–12 Physics)',
    notes:
      'At constant temperature, current I flowing through a metallic conductor is directly proportional to potential difference V across its ends (V = IR). SI unit of resistance R is Ohm (Ω). Resistance depends directly on length (l), inversely on cross-sectional area (A), and on material resistivity (ρ): R = ρl/A. Resistivity depends only on material nature and temperature.',
    keywords: ['constant temperature', 'potential difference', 'V = IR', 'Ohm', 'length', 'area', 'resistivity'],
  },
  {
    id: 'blur-2',
    title: 'Photosynthesis Light & Dark Reactions (Class 10 Biology)',
    notes:
      'Green plants convert CO2 and H2O into glucose (C6H12O6) and O2 using sunlight and chlorophyll: 6CO2 + 6H2O → C6H12O6 + 6O2. Light reaction occurs in thylakoid grana producing ATP and NADPH and splitting water (photolysis). Dark reaction (Calvin cycle) occurs in stroma reducing CO2 to carbohydrates.',
    keywords: ['chlorophyll', 'sunlight', 'glucose', '6CO2', 'thylakoid', 'ATP', 'stroma', 'Calvin'],
  },
  {
    id: 'blur-3',
    title: 'Non-Cooperation Movement 1920–22 (Class 10 History)',
    notes:
      'Launched by Mahatma Gandhi after Jallianwala Bagh and Khilafat issue (Nagpur session Dec 1920). Involved surrender of British titles, boycott of schools, courts, legislative councils, and foreign cloth. Swadeshi Khadi promoted. Called off in Feb 1922 after Chauri Chaura incident in Gorakhpur where a police station was burnt.',
    keywords: ['Gandhi', 'Khilafat', '1920', 'boycott', 'Swadeshi', 'Chauri Chaura', '1922'],
  },
];

export const SMART_MNEMONICS = [
  {
    id: 'mn-1',
    subject: 'Chemistry',
    topic: 'Metal Reactivity Series (Most → Least)',
    trick: 'Please Stop Calling Me A Careless Zebra Instead Try Learning How Copper Saves Gold',
    mapping: 'K (Potassium) > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au',
  },
  {
    id: 'mn-2',
    subject: 'Geography / Physics',
    topic: '8 Planets Order from the Sun',
    trick: 'My Very Educated Mother Just Served Us Noodles',
    mapping: 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune',
  },
  {
    id: 'mn-3',
    subject: 'Biology',
    topic: 'Taxonomic Hierarchy (Highest → Lowest)',
    trick: 'Keep Pots Clean Or Family Gets Sick',
    mapping: 'Kingdom → Phylum → Class → Order → Family → Genus → Species',
  },
  {
    id: 'mn-4',
    subject: 'Physics / Maths',
    topic: 'Metric Unit Prefixes (10³ down to 10⁻³)',
    trick: 'King Henry Died By Drinking Chocolate Milk',
    mapping: 'Kilo (10³) · Hecto (10²) · Deca (10¹) · Base (10⁰) · Deci (10⁻¹) · Centi (10⁻²) · Milli (10⁻³)',
  },
  {
    id: 'mn-5',
    subject: 'Physics',
    topic: 'Electromagnetic Spectrum (Long λ → Short λ)',
    trick: 'Raging Martians Invaded Venus Using X-ray Guns',
    mapping: 'Radio → Microwave → Infrared → Visible → Ultraviolet → X-ray → Gamma ray',
  },
  {
    id: 'mn-6',
    subject: 'History',
    topic: 'Mughal Emperors Chronological Order',
    trick: 'BHAJSA (भाजसा)',
    mapping: 'Babur (1526) → Humayun → Akbar → Jahangir → Shah Jahan → Aurangzeb (1707)',
  },
  {
    id: 'mn-7',
    subject: 'Biology',
    topic: 'Cell Cycle Stages',
    trick: 'I Prefer Milk And Tea (IPMAT)',
    mapping: 'Interphase → Prophase → Metaphase → Anaphase → Telophase',
  },
  {
    id: 'mn-8',
    subject: 'Maths',
    topic: 'Trigonometry Ratios (SOH CAH TOA / पंडित बद्री प्रसाद)',
    trick: 'Pandit Badri Prasad / Har Har Bole · Sona Chandi Tole',
    mapping: 'sin = P/H · cos = B/H · tan = P/B (cosec = H/P, sec = H/B, cot = B/P)',
  },
];

export const DISEASES_MATRIX = [
  { name: 'Tuberculosis (TB)', agent: 'Bacteria (Mycobacterium tuberculosis)', vectorOrMode: 'Airborne droplets', prevention: 'BCG Vaccine & DOTS therapy' },
  { name: 'Typhoid', agent: 'Bacteria (Salmonella typhi)', vectorOrMode: 'Contaminated water/food', prevention: 'Widal test confirmation & safe water' },
  { name: 'Malaria', agent: 'Protozoa (Plasmodium)', vectorOrMode: 'Female Anopheles mosquito', prevention: 'Mosquito nets & stagnant water control' },
  { name: 'Dengue', agent: 'Virus (Flavivirus)', vectorOrMode: 'Aedes aegypti mosquito', prevention: 'Prevent clean standing water' },
  { name: 'Polio', agent: 'Poliovirus', vectorOrMode: 'Fecal-oral route', prevention: 'OPV / IPV Pulse Polio Drops' },
  { name: 'Ringworm', agent: 'Fungus (Microsporum / Trichophyton)', vectorOrMode: 'Direct skin/towel contact', prevention: 'Personal hygiene & antifungal cream' },
  { name: 'Scurvy', agent: 'Vitamin C Deficiency (Non-infectious)', vectorOrMode: 'Lack of citrus/amla', prevention: 'Citrus fruits, lemon, amla' },
  { name: 'Goitre', agent: 'Iodine Deficiency (Thyroid)', vectorOrMode: 'Low dietary iodine', prevention: 'Iodized salt (Thyroxine synthesis)' },
  { name: 'Anaemia', agent: 'Iron / Vitamin B12 Deficiency', vectorOrMode: 'Low haemoglobin synthesis', prevention: 'Spinach, jaggery, dates, legumes' },
];

export const EVERYDAY_SALTS_DATA = [
  {
    name: 'Baking Soda (Sodium Hydrogen Carbonate)',
    formula: 'NaHCO₃',
    ph: '~8.3 (Mild Base)',
    prep: 'NaCl + H₂O + CO₂ + NH₃ → NH₄Cl + NaHCO₃',
    uses: 'Antacid for stomach acidity, baking powder (with tartaric acid), soda-acid fire extinguisher.',
  },
  {
    name: 'Washing Soda (Sodium Carbonate Decahydrate)',
    formula: 'Na₂CO₃·10H₂O',
    ph: '~11.5 (Basic Salt)',
    prep: '2NaHCO₃ --(heat)--> Na₂CO₃ + H₂O + CO₂; then recrystallization with 10H₂O',
    uses: 'Removing permanent hardness of water, glass, soap, and paper industries.',
  },
  {
    name: 'Bleaching Powder (Calcium Oxychloride)',
    formula: 'CaOCl₂',
    ph: 'Basic Oxidizing Agent',
    prep: 'Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O',
    uses: 'Disinfecting drinking water, bleaching cotton/linen in textile industry.',
  },
  {
    name: 'Plaster of Paris (Calcium Sulphate Hemihydrate)',
    formula: 'CaSO₄·½H₂O',
    ph: 'Neutral Setting Plaster',
    prep: 'CaSO₄·2H₂O (Gypsum) --(373 K)--> CaSO₄·½H₂O + 1½H₂O',
    uses: 'Setting fractured bones in right position, making toys, statues, smooth ceilings.',
  },
  {
    name: 'Chlor-Alkali Process (Caustic Soda)',
    formula: 'NaOH (aq)',
    ph: '~13–14 (Strong Base)',
    prep: '2NaCl(aq) + 2H₂O(l) --(Electricity)--> 2NaOH(aq) + Cl₂(g) + H₂(g)',
    uses: 'Soaps/detergents, paper making; H₂ used for ammonia/fuel, Cl₂ for PVC & water treatment.',
  },
];

export const UNSEEN_PASSAGES = [
  {
    id: 'up-1',
    title: 'Solar Microgrids in Rural India',
    text: 'Over the past decade, decentralized solar microgrids have transformed evening education across hundreds of Indian villages. Previously, unreliable grid supply forced students to study under smoky kerosene lamps, harming eyesight and respiratory health. Today, rooftop photovoltaic panels coupled with lithium-iron-phosphate battery banks deliver steady clean light and power digital smart-classrooms. Importantly, village youth trained as solar technicians maintain these installations locally, turning clean energy into sustainable rural employment.',
    questions: [
      {
        q: 'What problem did rural students face before solar microgrids?',
        options: ['Excessive grid voltage', 'Smoky kerosene lamps due to unreliable grid power', 'Lack of textbooks only', 'High internet speed'],
        ans: 1,
      },
      {
        q: 'How are local youth contributing to the microgrid ecosystem?',
        options: ['By exporting coal', 'By serving as trained solar technicians maintaining the units', 'By shutting down smart classes', 'By manufacturing kerosene'],
        ans: 1,
      },
    ],
  },
  {
    id: 'up-2',
    title: 'The Science of Deep Work & Memory Consolidation',
    text: 'Cognitive neuroscientists have shown that multitasking with frequent phone notifications fragments attention and weakens the hippocampus from encoding long-term memories. Even a brief two-second notification chime creates "attention residue," lowering problem-solving speed for up to fifteen minutes afterward. Conversely, focused 25-to-45-minute study blocks followed by a short screen-free walk allow newly formed neural synapses to stabilize, dramatically improving exam recall.',
    questions: [
      {
        q: 'What happens when students check phone notifications during study?',
        options: ['Memory encoding accelerates', 'Attention residue lowers problem-solving efficiency', 'The hippocampus shuts down permanently', 'Sleep quality doubles'],
        ans: 1,
      },
      {
        q: 'Which habit helps stabilize newly formed neural synapses?',
        options: ['Multitasking with 5 apps', 'Focused 25–45 min blocks with screen-free breaks', 'All-night cramming without water', 'Skipping revision entirely'],
        ans: 1,
      },
    ],
  },
];

export const HINDI_SCORING_BANK = [
  {
    type: 'मुहावरा',
    item: 'अंधे की लकड़ी',
    meaning: 'एकमात्र सहारा',
    example: 'श्रवण कुमार अपने माता-पिता के लिए अंधे की लकड़ी थे।',
  },
  {
    type: 'मुहावरा',
    item: 'गागर में सागर भरना',
    meaning: 'थोड़े शब्दों में बहुत गहरी बात कहना',
    example: 'कविवर बिहारी ने अपने दोहों में गागर में सागर भर दिया है।',
  },
  {
    type: 'मुहावरा',
    item: 'आँख का तारा',
    meaning: 'अत्यंत प्रिय होना',
    example: 'परिश्रमी छात्र अपने गुरुजनों की आँख का तारा होता है।',
  },
  {
    type: 'पर्यायवाची',
    item: 'सूर्य (Sun)',
    meaning: 'दिनकर, दिवाकर, भास्कर, रवि, आदित्य',
    example: 'सूर्य पूर्व दिशा से उदित होता है।',
  },
  {
    type: 'पर्यायवाची',
    item: 'कमल (Lotus)',
    meaning: 'पंकज, नीरज, जलज, सरोज, अरविंद',
    example: 'सरोवर में पंकज खिले हुए हैं।',
  },
  {
    type: 'पर्यायवाची',
    item: 'नदी (River)',
    meaning: 'सरिता, तटिनी, तरंगिणी, निर्झरिणी',
    example: 'गंगा भारत की सबसे पवित्र सरिता है।',
  },
  {
    type: 'विलोम',
    item: 'आदान ↔ प्रदान',
    meaning: 'लेना ↔ देना (Exchange)',
    example: 'ज्ञान का आदान-प्रदान कक्षा को जीवंत बनाता है।',
  },
  {
    type: 'विलोम',
    item: 'अनुराग ↔ विराग',
    meaning: 'प्रेम/आसक्ति ↔ विरक्ति',
    example: 'संगीत के प्रति उनका अनुराग प्रसिद्ध है।',
  },
  {
    type: 'विलोम',
    item: 'अल्पायु ↔ दीर्घायु',
    meaning: 'कम उम्र ↔ लंबी उम्र',
    example: 'संतुलित आहार मनुष्य को दीर्घायु बनाता है।',
  },
];

export const HINDI_DRILL_MCQS = [
  {
    q: '"ऊँट के मुँह में जीरा" लोकोक्ति का सही अर्थ क्या है?',
    options: ['बहुत अधिक भोजन मिलना', 'अधिक आवश्यकता वाले को बहुत कम वस्तु मिलना', 'ऊँट को मसाला खिलाना', 'असंभव कार्य होना'],
    ans: 1,
  },
  {
    q: 'इनमें से कौन-सा शब्द "जल" का पर्यायवाची नहीं है?',
    options: ['नीर', 'सलिल', 'तोय', 'पावक'],
    ans: 3,
  },
  {
    q: '"साक्षर" शब्द का सही विलोम शब्द चुनिए:',
    options: ['अक्षर', 'निरक्षर', 'सुकुमार', 'सुशिक्षित'],
    ans: 1,
  },
  {
    q: '"ईद का चाँद होना" मुहावरे का अर्थ है:',
    options: ['त्योहार मनाना', 'बहुत दिनों बाद दिखाई देना', 'रात में जागना', 'अत्यंत सुंदर होना'],
    ans: 1,
  },
];

export const ENGLISH_ERROR_ARENA = [
  {
    id: 'err-1',
    sentence: 'Neither the teacher nor the students (was / were) present in the lab.',
    options: ['was', 'were'],
    ans: 1,
    rule: 'Rule of Proximity: With "Neither...nor", the verb agrees with the nearer subject ("students" is plural → "were").',
  },
  {
    id: 'err-2',
    sentence: 'Mathematics (is / are) my favourite scoring subject.',
    options: ['is', 'are'],
    ans: 0,
    rule: 'Academic subjects ending in -ics (Mathematics, Physics, Economics) take a singular verb ("is").',
  },
  {
    id: 'err-3',
    sentence: 'Each of the ten chapters (contain / contains) board-level PYQs.',
    options: ['contain', 'contains'],
    ans: 1,
    rule: '"Each / Every / Either / Neither + of + plural noun" always takes a singular verb ("contains").',
  },
  {
    id: 'err-4',
    sentence: 'She has been preparing for boards (since / for) five months.',
    options: ['since', 'for'],
    ans: 1,
    rule: 'Use "for" with a duration/period of time ("five months"); use "since" with a starting point ("January", "2024").',
  },
  {
    id: 'err-5',
    sentence: 'He is (senior than / senior to) me by two classes.',
    options: ['senior than', 'senior to'],
    ans: 1,
    rule: 'Latin comparatives (senior, junior, superior, inferior, prefer) take "to", never "than".',
  },
];

export const OLYMPIAD_IQ_BANK = [
  {
    q: 'Find the next number in the series: 3, 7, 15, 31, 63, ?',
    options: ['95', '127', '125', '131'],
    ans: 1,
    exp: 'Pattern is ×2 + 1: 63 × 2 + 1 = 127.',
  },
  {
    q: 'If SAATHI is coded as TBBUJI, how is BOARD coded?',
    options: ['CPBSE', 'CPBTE', 'CPASE', 'DQBSE'],
    ans: 0,
    exp: 'Each letter shifts +1 forward: B→C, O→P, A→B, R→S, D→E = CPBSE.',
  },
  {
    q: 'Rohan walks 6 km North, turns right and walks 8 km East. Shortest distance from start?',
    options: ['14 km', '10 km', '12 km', '8 km'],
    ans: 1,
    exp: 'By Pythagoras theorem: √(6² + 8²) = √(36 + 64) = √100 = 10 km.',
  },
  {
    q: 'Pointing to a boy, Meera says, "He is the only son of my father’s father." How is the boy related to Meera?',
    options: ['Brother', 'Uncle', 'Father', 'Cousin'],
    ans: 2,
    exp: 'Only son of Meera’s grandfather (father’s father) is Meera’s Father.',
  },
  {
    q: 'Clock shows 3:00. What is the angle between the hour hand and minute hand?',
    options: ['60°', '75°', '90°', '120°'],
    ans: 2,
    exp: '3 hours × 30°/hour = 90°.',
  },
];
