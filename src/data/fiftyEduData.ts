export type EduCategory =
  | 'all'
  | 'physics'
  | 'chemistry'
  | 'maths'
  | 'biology'
  | 'languages'
  | 'strategy_gk';

export interface EduToolMeta {
  id: string;
  num: number;
  title: string;
  subtitle: string;
  category: Exclude<EduCategory, 'all'>;
}

export const FIFTY_TWO_EDU_TOOLS: EduToolMeta[] = [
  // Physics (1-10)
  { id: 'proj_motion', num: 1, title: 'Projectile Motion Simulator', subtitle: 'SVG trajectory, Range, Max Height & Time of Flight', category: 'physics' },
  { id: 'pendulum_lab', num: 2, title: 'Pendulum & Planet Gravity Lab', subtitle: 'T = 2π√(L/g) across Earth, Moon, Mars & Jupiter', category: 'physics' },
  { id: 'resistor_net', num: 3, title: 'Series & Parallel Resistor Bench', subtitle: 'Total resistance, branch current & Joule power', category: 'physics' },
  { id: 'optics_mag', num: 4, title: 'Mirror & Lens Magnification Lab', subtitle: 'Image distance v, nature & sign convention', category: 'physics' },
  { id: 'ideal_gas', num: 5, title: 'Ideal Gas Law (PV = nRT) Lab', subtitle: 'Live chamber pressure gauge from n, T & V', category: 'physics' },
  { id: 'mech_energy', num: 6, title: 'Kinetic & Potential Energy Meter', subtitle: 'Instant KE = ½mv² and PE = mgh conservation', category: 'physics' },
  { id: 'sound_wave', num: 7, title: 'Sound Wave & Frequency SVG Lab', subtitle: 'Wavelength λ = v/f and live wave visualization', category: 'physics' },
  { id: 'buoyancy_lab', num: 8, title: 'Archimedes Buoyancy Simulator', subtitle: 'Upthrust force & float vs sink predictor', category: 'physics' },
  { id: 'transformer_lab', num: 9, title: 'Transformer Turns & AC Voltage', subtitle: 'Step-up / Step-down voltage converter', category: 'physics' },
  { id: 'phys_constants', num: 10, title: 'Physics Constants & SI Units', subtitle: 'Searchable G, h, c, kB, e & one-tap copy', category: 'physics' },

  // Chemistry (11-18)
  { id: 'mole_calc', num: 11, title: 'Mole & Avogadro Particle Lab', subtitle: 'Convert grams ↔ moles ↔ molecules (Nₐ)', category: 'chemistry' },
  { id: 'molarity_lab', num: 12, title: 'Molarity & Dilution (M₁V₁ = M₂V₂)', subtitle: 'Solution concentration & lab dilution solver', category: 'chemistry' },
  { id: 'bohr_shells', num: 13, title: 'Bohr Electron Shell SVG (Z=1–20)', subtitle: 'Interactive K-L-M-N rings & valency finder', category: 'chemistry' },
  { id: 'iupac_groups', num: 14, title: 'IUPAC Functional Group Explorer', subtitle: 'Alkane to Carboxylic Acid suffix & formulas', category: 'chemistry' },
  { id: 'ph_log_calc', num: 15, title: 'pH, pOH & [H⁺] Log Lab', subtitle: 'Acid/Base strength scale from [H⁺] exponent', category: 'chemistry' },
  { id: 'stp_gas', num: 16, title: 'STP Molar Volume Calculator', subtitle: 'Gas volume at STP (22.4 L/mol) & mass', category: 'chemistry' },
  { id: 'reactivity_series', num: 17, title: 'Metal Reactivity Displacement Lab', subtitle: 'Predict single-displacement reactions live', category: 'chemistry' },
  { id: 'chem_ores', num: 18, title: 'Board Common Compounds & Ores', subtitle: 'POP, Baking Soda, Bleaching Powder & Ores', category: 'chemistry' },

  // Maths (19-28)
  { id: 'quad_graph', num: 19, title: 'Quadratic Parabola SVG Grapher', subtitle: 'Live y = ax²+bx+c curve, vertex & roots', category: 'maths' },
  { id: 'ap_gp_lab', num: 20, title: 'AP & GP Sequence Term/Sum Lab', subtitle: 'Find n-th term & sum of progressions', category: 'maths' },
  { id: 'mensuration_3d', num: 21, title: '2D & 3D Mensuration Solver', subtitle: 'Cube, Cylinder, Cone, Sphere TSA & Volume', category: 'maths' },
  { id: 'coord_plot', num: 22, title: 'Coordinate Distance & Slope SVG', subtitle: 'Plot two points with distance, midpoint & slope', category: 'maths' },
  { id: 'prob_sim', num: 23, title: 'Probability Coin, Dice & Card Lab', subtitle: 'Live random trials vs theoretical probability', category: 'maths' },
  { id: 'hcf_lcm', num: 24, title: 'Prime Factors, HCF & LCM Finder', subtitle: 'Instant prime decomposition & product check', category: 'maths' },
  { id: 'finance_calc', num: 25, title: 'SI, CI & Profit-Loss Calculator', subtitle: 'Compound interest & board commercial maths', category: 'maths' },
  { id: 'matrix_2x2', num: 26, title: '2×2 Matrix Determinant & Inverse', subtitle: 'Check singularity, det(A) and A⁻¹ matrix', category: 'maths' },
  { id: 'trig_table', num: 27, title: 'Trigonometry Angles & Identities', subtitle: 'Exact surds for 0°–90° & key identities', category: 'maths' },
  { id: 'linear_2var', num: 28, title: 'Linear 2-Variable Equation Solver', subtitle: 'Solve a₁x+b₁y=c₁ and check line intersection', category: 'maths' },

  // Biology (29-36)
  { id: 'blood_compat', num: 29, title: 'Blood Group ABO/Rh Compatibility', subtitle: 'Safe donor-recipient transfusion checker', category: 'biology' },
  { id: 'energy_pyramid', num: 30, title: '10% Law Ecological Energy Pyramid', subtitle: 'Trophic level kcal transfer calculator', category: 'biology' },
  { id: 'digestive_map', num: 31, title: 'Digestive Enzymes & pH Map', subtitle: 'Organ-wise enzymes, substrates & products', category: 'biology' },
  { id: 'heart_flow', num: 32, title: 'Double Circulation Heart Explorer', subtitle: '4 chambers, valves & oxygen flow stages', category: 'biology' },
  { id: 'vitamins_finder', num: 33, title: 'Vitamins & Deficiency Disease Bank', subtitle: 'Sources, diseases & diagnostic symptoms', category: 'biology' },
  { id: 'cell_organelles', num: 34, title: 'Cell Organelles Explorer', subtitle: 'Plant vs Animal structure & key roles', category: 'biology' },
  { id: 'brain_nerves', num: 35, title: 'Human Brain & Reflex Arc Guide', subtitle: 'Cerebrum, cerebellum, medulla & reflex loop', category: 'biology' },
  { id: 'plant_hormones', num: 36, title: 'Plant Growth Hormones Lab', subtitle: 'Auxin, Gibberellin, Cytokinin, ABA & Ethylene', category: 'biology' },

  // Languages (37-44)
  { id: 'active_passive', num: 37, title: 'Active ↔ Passive Voice Drill', subtitle: 'Rule matrix + interactive board practice', category: 'languages' },
  { id: 'direct_indirect', num: 38, title: 'Direct ↔ Indirect Narration Lab', subtitle: 'Tense shifts, modals & universal truths', category: 'languages' },
  { id: 'hindi_vyakaran', num: 39, title: 'Hindi Samas, Sandhi & Ras Quiz', subtitle: 'Interactive Hindi grammar + Coin rewards', category: 'languages' },
  { id: 'word_builder', num: 40, title: 'Root Words, Prefix & Suffix Lab', subtitle: 'Construct academic words interactively', category: 'languages' },
  { id: 'writing_eval', num: 41, title: 'Essay & Notice Format Scorer', subtitle: 'Draft word count & board rubric checklist', category: 'languages' },
  { id: 'preposition_drill', num: 42, title: 'Prepositions & Phrasal Verbs Quiz', subtitle: 'Board gap-fill mastery test', category: 'languages' },
  { id: 'hindi_muhavare', num: 43, title: 'Hindi Muhavare & Lokoktiyan', subtitle: 'Meaning & exam sentence examples', category: 'languages' },
  { id: 'one_word_sub', num: 44, title: 'One-Word Substitutions & Synonyms', subtitle: 'Searchable English writing enhancer', category: 'languages' },

  // Strategy, Coding & GK (45-52)
  { id: 'study_allocator', num: 45, title: 'Weekly Study Hours Allocator', subtitle: 'Balance weak vs strong subjects smartly', category: 'strategy_gk' },
  { id: 'india_geo', num: 46, title: 'India Capitals, Rivers & Dams', subtitle: 'Searchable states, rivers & hydro projects', category: 'strategy_gk' },
  { id: 'scientists_bank', num: 47, title: 'Great Scientists & Discoveries', subtitle: 'Indian & global Nobel breakthroughs', category: 'strategy_gk' },
  { id: 'mental_sprint', num: 48, title: '45-Second Mental Math Sprint', subtitle: 'Live speed drill with streak Coins', category: 'strategy_gk' },
  { id: 'ascii_base', num: 49, title: 'Binary, Hex & ASCII Converter', subtitle: 'CS base conversions & character codes', category: 'strategy_gk' },
  { id: 'constitution_hub', num: 50, title: 'Constitution Articles & Rights', subtitle: 'Articles 14–32, Preamble & Duties guide', category: 'strategy_gk' },
  { id: 'rapid_challenge', num: 51, title: 'Cross-Subject Rapid Quiz (+Coins)', subtitle: '5-question mixed Science/Maths/GK sprint', category: 'strategy_gk' },
  { id: 'mnemonic_vault', num: 52, title: 'Custom Mnemonic & Formula Vault', subtitle: 'Save personal memory tricks locally', category: 'strategy_gk' },
];

export const PHYSICS_CONSTANTS = [
  { sym: 'c', name: 'Speed of Light in Vacuum', val: '3.00 × 10⁸ m/s' },
  { sym: 'G', name: 'Universal Gravitational Constant', val: '6.674 × 10⁻¹¹ N·m²/kg²' },
  { sym: 'g', name: 'Standard Acceleration due to Gravity', val: '9.81 m/s²' },
  { sym: 'h', name: 'Planck’s Constant', val: '6.626 × 10⁻³⁴ J·s' },
  { sym: 'e', name: 'Elementary Charge', val: '1.602 × 10⁻¹⁹ C' },
  { sym: 'Nₐ', name: 'Avogadro Number', val: '6.022 × 10²³ mol⁻¹' },
  { sym: 'R', name: 'Universal Gas Constant', val: '8.314 J/(mol·K) or 0.0821 L·atm/(mol·K)' },
  { sym: 'k', name: 'Coulomb Electrostatic Constant', val: '8.99 × 10⁹ N·m²/C²' },
];

export const IUPAC_SERIES = [
  { name: 'Alkane (Single Bond)', group: 'C–C', general: 'CₙH₂ₙ₊₂', suffix: '-ane', example: 'Ethane (C₂H₆)' },
  { name: 'Alkene (Double Bond)', group: 'C=C', general: 'CₙH₂ₙ', suffix: '-ene', example: 'Ethene (C₂H₄)' },
  { name: 'Alkyne (Triple Bond)', group: 'C≡C', general: 'CₙH₂ₙ₋₂', suffix: '-yne', example: 'Ethyne (C₂H₂)' },
  { name: 'Alcohol', group: '–OH', general: 'CₙH₂ₙ₊₁OH', suffix: '-ol', example: 'Ethanol (CH₃CH₂OH)' },
  { name: 'Aldehyde', group: '–CHO', general: 'R–CHO', suffix: '-al', example: 'Ethanal (CH₃CHO)' },
  { name: 'Ketone', group: '>C=O', general: 'R–CO–R′', suffix: '-one', example: 'Propanone (CH₃COCH₃)' },
  { name: 'Carboxylic Acid', group: '–COOH', general: 'R–COOH', suffix: '-oic acid', example: 'Ethanoic Acid (CH₃COOH)' },
  { name: 'Haloalkane', group: '–Cl / –Br', general: 'R–X', suffix: 'Prefix: Chloro-/Bromo-', example: 'Chloromethane (CH₃Cl)' },
];

export const REACTIVITY_ORDER = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Hg', 'Ag', 'Au'];

export const CHEM_ORES_COMPOUNDS = [
  { name: 'Baking Soda', formula: 'NaHCO₃', iupac: 'Sodium Hydrogen Carbonate', use: 'Antacid, baking powder, soda-acid fire extinguisher' },
  { name: 'Washing Soda', formula: 'Na₂CO₃·10H₂O', iupac: 'Sodium Carbonate Decahydrate', use: 'Removing permanent hardness of water, glass & paper industry' },
  { name: 'Bleaching Powder', formula: 'CaOCl₂', iupac: 'Calcium Oxychloride', use: 'Disinfecting drinking water, bleaching cotton/linen' },
  { name: 'Plaster of Paris (POP)', formula: 'CaSO₄·½H₂O', iupac: 'Calcium Sulphate Hemihydrate', use: 'Fractured bone casts, false ceilings & statues' },
  { name: 'Gypsum', formula: 'CaSO₄·2H₂O', iupac: 'Calcium Sulphate Dihydrate', use: 'Heated at 373K to make POP; cement setting regulator' },
  { name: 'Bauxite (Ore)', formula: 'Al₂O₃·2H₂O', iupac: 'Aluminium Ore', use: 'Primary industrial ore for Aluminium extraction' },
  { name: 'Haematite (Ore)', formula: 'Fe₂O₃', iupac: 'Iron(III) Oxide', use: 'Major ore of Iron reduced in blast furnace' },
  { name: 'Cinnabar (Ore)', formula: 'HgS', iupac: 'Mercury(II) Sulphide', use: 'Roasted in air to extract liquid Mercury' },
];

export const DIGESTIVE_MAP = [
  { organ: 'Mouth (Salivary Glands)', enzyme: 'Salivary Amylase (Ptyalin)', ph: '6.8 (Slightly Acidic)', action: 'Starch → Maltose (Sugar)' },
  { organ: 'Stomach (Gastric Glands)', enzyme: 'Pepsin (+ HCl Acid)', ph: '1.5–2.5 (Strongly Acidic)', action: 'Proteins → Peptones & Proteoses' },
  { organ: 'Liver (Gall Bladder)', enzyme: 'Bile Juice (No enzyme)', ph: '7.8 (Alkaline)', action: 'Emulsifies large fat globules into tiny droplets' },
  { organ: 'Pancreas', enzyme: 'Trypsin, Amylase, Lipase', ph: '8.0 (Alkaline)', action: 'Digests proteins, remaining starch & emulsified fats' },
  { organ: 'Small Intestine', enzyme: 'Intestinal Enzymes (Succus Entericus)', ph: '7.5–8.0 (Alkaline)', action: 'Carbs → Glucose, Proteins → Amino Acids, Fats → Fatty Acids + Glycerol' },
];

export const HEART_STAGES = [
  { step: 1, title: 'Deoxygenated Blood Inflow', chamber: 'Right Atrium → Right Ventricle', desc: 'Superior & Inferior Vena Cava bring CO₂-rich blood from body into Right Atrium, then through Tricuspid Valve into Right Ventricle.' },
  { step: 2, title: 'Pulmonary Oxygenation', chamber: 'Right Ventricle → Lungs', desc: 'Pulmonary Artery pumps deoxygenated blood to the lungs where alveoli exchange CO₂ for fresh O₂.' },
  { step: 3, title: 'Oxygenated Return', chamber: 'Lungs → Left Atrium → Left Ventricle', desc: 'Pulmonary Veins carry O₂-rich blood into Left Atrium, passing through Mitral (Bicuspid) Valve into thick-walled Left Ventricle.' },
  { step: 4, title: 'Systemic Aorta Pump', chamber: 'Left Ventricle → Whole Body', desc: 'Left Ventricle contracts powerfully to pump oxygenated blood through the Aorta to every organ without mixing.' },
];

export const VITAMINS_DATA = [
  { vit: 'Vitamin A (Retinol)', source: 'Carrot, Spinach, Papaya, Milk', disease: 'Night Blindness (Nyctalopia)', symptom: 'Poor vision in dim light or darkness' },
  { vit: 'Vitamin B₁ (Thiamine)', source: 'Whole grains, Pulses, Peanuts', disease: 'Beriberi', symptom: 'Weak muscles and very low energy' },
  { vit: 'Vitamin C (Ascorbic Acid)', source: 'Amla, Lemon, Orange, Tomato', disease: 'Scurvy', symptom: 'Bleeding gums & slow wound healing' },
  { vit: 'Vitamin D (Calciferol)', source: 'Sunlight, Milk, Egg yolk', disease: 'Rickets', symptom: 'Soft, bent or brittle bones in children' },
  { vit: 'Iron (Mineral)', source: 'Spinach, Jaggery, Pomegranate', disease: 'Anaemia', symptom: 'Low haemoglobin, fatigue & pale skin' },
  { vit: 'Iodine (Mineral)', source: 'Iodised salt, Seaweed', disease: 'Goitre', symptom: 'Swollen thyroid gland in the neck' },
];

export const ORGANELLES_DATA = [
  { name: 'Mitochondria', nick: 'Powerhouse of the Cell', role: 'Generates ATP via aerobic cellular respiration; has its own DNA & 70S ribosomes.' },
  { name: 'Chloroplast (Plants only)', nick: 'Kitchen of the Plant Cell', role: 'Contains chlorophyll pigment to synthesize glucose via photosynthesis.' },
  { name: 'Ribosome', nick: 'Protein Factory', role: 'Tiny membraneless granules (70S/80S) synthesizing proteins from mRNA.' },
  { name: 'Golgi Apparatus', nick: 'Packaging & Dispatch Center', role: 'Modifies, packages and dispatches lipids/proteins; forms lysosomes.' },
  { name: 'Lysosome', nick: 'Suicidal Bags', role: 'Contains hydrolytic digestive enzymes to clean worn-out organelles or damaged cells.' },
  { name: 'Nucleus', nick: 'Control Brain of Cell', role: 'Stores chromosomes/DNA and regulates gene expression & cell division.' },
];

export const PLANT_HORMONES = [
  { name: 'Auxin', role: 'Promotes cell elongation at shoot tips & phototropism (bending toward sunlight).' },
  { name: 'Gibberellin', role: 'Helps stem elongation, breaks seed dormancy & enlarges fruits.' },
  { name: 'Cytokinin', role: 'Stimulates rapid cell division in fruits & seeds; delays leaf ageing.' },
  { name: 'Abscisic Acid (ABA)', role: 'Growth inhibitor hormone causing wilting of leaves & stomatal closure during stress.' },
  { name: 'Ethylene (Gaseous)', role: 'Speeds up uniform ripening of fruits like banana & mango.' },
];

export const HINDI_GRAMMAR_QUIZ = [
  { q: '‘नीलकंठ’ शब्द में कौन-सा समास है?', opts: ['द्वंद्व समास', 'बहुव्रीहि समास', 'अव्ययीभाव समास', 'द्विगु समास'], ans: 1, exp: 'नीला है कंठ जिसका अर्थात् शिवजी — यहाँ दोनों पद मिलकर तीसरा विशेष अर्थ देते हैं, अतः बहुव्रीहि समास है।' },
  { q: '‘हिमालय’ (हिम + आलय) किस संधि का उदाहरण है?', opts: ['गुण संधि', 'दीर्घ स्वर संधि', 'यण संधि', 'अयादि संधि'], ans: 1, exp: 'अ + आ = आ बनने के कारण यह दीर्घ स्वर संधि है।' },
  { q: '‘चौराहा’ (चार राहों का समूह) में कौन-सा समास है?', opts: ['द्विगु समास', 'तत्पुरुष समास', 'कर्मधारय समास', 'द्वंद्व समास'], ans: 0, exp: 'पहला पद संख्यावाचक (‘चार’) होने के कारण द्विगु समास है।' },
  { q: '‘करुण रस’ का स्थायी भाव क्या होता है?', opts: ['हास', 'उत्साह', 'शोक', 'रति'], ans: 2, exp: 'करुण रस का स्थायी भाव ‘शोक’ है।' },
];

export const HINDI_MUHAVARE = [
  { phrase: 'आँखों का तारा होना', meaning: 'बहुत अधिक प्यारा होना', usage: 'मेहनती और आज्ञाकारी विद्यार्थी हर शिक्षक की आँखों का तारा होता है।' },
  { phrase: 'गागर में सागर भरना', meaning: 'थोड़े शब्दों में बहुत बड़ी बात कह देना', usage: 'कवि बिहारी ने अपने दोहों में गागर में सागर भर दिया है।' },
  { phrase: 'ईद का चाँद होना', meaning: 'बहुत दिनों बाद दिखाई देना', usage: 'बोर्ड परीक्षा की तैयारी के कारण रोहन आजकल ईद का चाँद हो गया है।' },
  { phrase: 'नौ दो ग्यारह होना', meaning: 'तुरंत भाग जाना', usage: 'पुलिस के आते ही अपराधी घटनास्थल से नौ दो ग्यारह हो गए।' },
  { phrase: 'लोहे के चने चबाना', meaning: 'बहुत कठिन कार्य करना', usage: 'प्रतियोगी परीक्षाओं में शीर्ष रैंक पाना लोहे के चने चबाने जैसा परिश्रम माँगता है।' },
];

export const ONE_WORD_SUBS = [
  { phrase: 'One who knows everything', word: 'Omniscient', syn: 'All-knowing' },
  { phrase: 'Present everywhere at the same time', word: 'Omnipresent', syn: 'Ubiquitous' },
  { phrase: 'Life history written by oneself', word: 'Autobiography', syn: 'Memoir' },
  { phrase: 'Government by the people', word: 'Democracy', syn: 'Republic' },
  { phrase: 'Unable to be corrected or reformed', word: 'Incorrigible', syn: 'Irredeemable' },
  { phrase: 'Study of ancient societies through artifacts', word: 'Archaeology', syn: 'Antiquities study' },
];

export const SCIENTISTS_LIST = [
  { name: 'Sir C.V. Raman', year: '1930 Nobel', work: 'Raman Effect (Inelastic Scattering of Light) — Celebrated on 28 Feb National Science Day' },
  { name: 'Dr. A.P.J. Abdul Kalam', year: 'Missile Man', work: 'Integrated Guided Missile Program (Agni, Prithvi) & SLV-III Satellite Launch Vehicle' },
  { name: 'Dr. Homi J. Bhabha', year: 'Nuclear Physics', work: 'Founder of India’s Three-Stage Nuclear Power Programme & TIFR' },
  { name: 'Srinivasa Ramanujan', year: 'Mathematics', work: 'Infinite Series, Number Theory, Partition Function & 1729 Hardy-Ramanujan Number' },
  { name: 'Marie Curie', year: '1903 & 1911 Nobel', work: 'Discovered Polonium & Radium; pioneered radioactivity research' },
  { name: 'Isaac Newton', year: '1687 Principia', work: 'Three Laws of Motion, Universal Gravitation, Calculus & Optics Prism' },
];

export const INDIA_DAMS_RIVERS = [
  { project: 'Bhakra Nangal Dam', river: 'Sutlej', state: 'Himachal Pradesh / Punjab', note: 'One of India’s highest gravity dams (Gobind Sagar reservoir)' },
  { project: 'Tehri Dam', river: 'Bhagirathi', state: 'Uttarakhand', note: 'Tallest dam in India (~260.5 m)' },
  { project: 'Hirakud Dam', river: 'Mahanadi', state: 'Odisha', note: 'Longest major earthen dam in the world' },
  { project: 'Sardar Sarovar Dam', river: 'Narmada', state: 'Gujarat', note: 'Major western river multipurpose project' },
  { project: 'Nagarjuna Sagar Dam', river: 'Krishna', state: 'Telangana / Andhra Pradesh', note: 'World’s largest masonry dam' },
];

export const CONSTITUTION_ARTICLES = [
  { art: 'Article 14', title: 'Equality Before Law', detail: 'State shall not deny to any person equality before the law or equal protection of laws.' },
  { art: 'Article 19', title: 'Six Democratic Freedoms', detail: 'Speech & expression, peaceful assembly, associations, free movement, residence & profession.' },
  { art: 'Article 21A', title: 'Right to Free & Compulsory Education', detail: 'Inserted by 86th Amendment (2002) guaranteeing education for all children aged 6–14 years.' },
  { art: 'Article 32', title: 'Right to Constitutional Remedies', detail: 'Called the "Heart and Soul of the Constitution" by Dr. B.R. Ambedkar (5 Supreme Court Writs).' },
  { art: 'Article 51A', title: '11 Fundamental Duties', detail: 'Respect Constitution, protect environment, develop scientific temper & safeguard public property.' },
];

export const RAPID_CHALLENGE_BANK = [
  { q: 'SI unit of Electric Power is:', opts: ['Joule', 'Watt', 'Coulomb', 'Volt'], ans: 1, exp: 'Power P = V × I = W / t, measured in Watt (J/s).' },
  { q: 'Which gas is flushed into potato chip packets to prevent rancidity?', opts: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'], ans: 1, exp: 'Inert Nitrogen gas prevents oxidation of oils and fats.' },
  { q: 'What is the value of sin² 30° + cos² 30°?', opts: ['0', '0.5', '1', '√3/2'], ans: 2, exp: 'Pythagorean trigonometric identity: sin²θ + cos²θ = 1 for all θ.' },
  { q: 'Powerhouse of a eukaryotic cell is:', opts: ['Ribosome', 'Mitochondria', 'Golgi Body', 'Vacuole'], ans: 1, exp: 'Mitochondria generate ATP energy currency via aerobic respiration.' },
  { q: 'Decimal 25 converted to Binary equals:', opts: ['11001₂', '10101₂', '11011₂', '10011₂'], ans: 0, exp: '16 + 8 + 0 + 0 + 1 = 25 → 11001₂.' },
];
