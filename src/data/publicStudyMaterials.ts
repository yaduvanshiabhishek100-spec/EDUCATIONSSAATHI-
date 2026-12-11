import { CLASS_1_TO_5_AND_EXTRA_FORMULAS } from './allClassFormulas.ts';
import {
  CAREER_GUIDES,
  FORMULAS,
  INITIAL_MCQS,
  INITIAL_NOTES,
  INITIAL_PYQS,
} from './curriculum.ts';
import { PUBLIC_SAMPLE_MCQS } from './publicEducationalCatalog.ts';
import type { ChapterNote, FormulaEntry, McqQuestion, PyqPaper } from '../types.ts';

// Core bilingual non-premium notes (first 16 handcrafted bilingual chapters, filtering out isPremium)
export const PUBLIC_CHAPTER_NOTES: ChapterNote[] = INITIAL_NOTES.slice(0, 16).filter(
  (n) => !n.isPremium
);

// Public non-premium Class 1-12 A-Z Formulas (95 bilingual formulas)
export const PUBLIC_FORMULAS_LIST: FormulaEntry[] =
  FORMULAS.length > 0 ? FORMULAS : CLASS_1_TO_5_AND_EXTRA_FORMULAS;

// Core bilingual non-premium PYQs (excluding isPremium papers)
export const PUBLIC_PYQS_LIST: PyqPaper[] = INITIAL_PYQS.slice(0, 6).filter(
  (p) => !p.isPremium
);

// Curated public bilingual MCQs (14 core INITIAL_MCQS + competitive/foundation MCQs)
export const PUBLIC_CURATED_MCQS: McqQuestion[] = [
  ...INITIAL_MCQS.slice(0, 14),
  {
    id: 'pub-comp-navodaya-1',
    classNum: 6,
    subject: 'GK & Reasoning',
    topic: 'Navodaya / Sainik School Reasoning',
    difficulty: 'Easy',
    question: 'Find the odd one out among these four numbers: 16, 25, 36, 48',
    questionHi: 'निम्नलिखित चार संख्याओं में से असंगत (Odd one out) चुनिए: 16, 25, 36, 48',
    options: ['16', '25', '36', '48'],
    optionsHi: ['16', '25', '36', '48'],
    correctIndex: 3,
    explanation: '16 = 4², 25 = 5², and 36 = 6² are perfect squares, whereas 48 is not a perfect square.',
    explanationHi: '16 (4²), 25 (5²) और 36 (6²) पूर्ण वर्ग संख्याएँ हैं, जबकि 48 पूर्ण वर्ग नहीं है।',
  },
  {
    id: 'pub-comp-sainik-2',
    classNum: 6,
    subject: 'Mathematics',
    topic: 'Sainik School / Speed-Distance',
    difficulty: 'Medium',
    question: 'A bus covers 180 km in 3 hours. What is its speed in metres per second?',
    questionHi: 'एक बस 3 घंटे में 180 किमी की दूरी तय करती है। मीटर प्रति सेकंड (m/s) में इसकी चाल क्या होगी?',
    options: ['15 m/s', '16.67 m/s', '20 m/s', '60 m/s'],
    optionsHi: ['15 मी/से', '16.67 मी/से', '20 मी/से', '60 मी/से'],
    correctIndex: 1,
    explanation: 'Speed = 180 / 3 = 60 km/h. Multiply by 5/18 to get m/s: 60 × 5 / 18 = 50 / 3 ≈ 16.67 m/s.',
    explanationHi: 'चाल = 180 / 3 = 60 किमी/घंटा। मी/से में बदलने के लिए 5/18 से गुणा करें: 60 × 5 / 18 = 50 / 3 ≈ 16.67 मी/से।',
  },
  {
    id: 'pub-comp-ntse-3',
    classNum: 9,
    subject: 'Science',
    topic: 'NTSE / Force & Laws of Motion',
    difficulty: 'Medium',
    question: 'A force of 20 N acts on a 4 kg block initially at rest. What acceleration is produced?',
    questionHi: 'विरामावस्था में रखे 4 किग्रा के गुटके पर 20 N का बल लगाने पर कितना त्वरण उत्पन्न होगा?',
    options: ['4 m/s²', '5 m/s²', '16 m/s²', '80 m/s²'],
    optionsHi: ['4 मी/से²', '5 मी/से²', '16 मी/से²', '80 मी/से²'],
    correctIndex: 1,
    explanation: 'By Newton’s Second Law, F = m × a ⇒ a = F / m = 20 / 4 = 5 m/s².',
    explanationHi: 'न्यूटन के द्वितीय नियम से, F = m × a ⇒ a = F / m = 20 / 4 = 5 मी/से²।',
  },
  {
    id: 'pub-comp-poly-4',
    classNum: 10,
    subject: 'Science',
    topic: 'Polytechnic Entrance / Electricity',
    difficulty: 'Medium',
    question: 'Two resistors of 4 Ω and 12 Ω are connected in parallel. Their equivalent resistance is:',
    questionHi: '4 Ω और 12 Ω के दो प्रतिरोधक समानांतर क्रम (Parallel) में जुड़े हैं। तुल्य प्रतिरोध कितना होगा?',
    options: ['16 Ω', '8 Ω', '3 Ω', '4 Ω'],
    optionsHi: ['16 Ω', '8 Ω', '3 Ω', '4 Ω'],
    correctIndex: 2,
    explanation: '1/R = 1/4 + 1/12 = (3 + 1)/12 = 4/12 = 1/3 ⇒ R = 3 Ω.',
    explanationHi: '1/R = 1/4 + 1/12 = (3 + 1)/12 = 4/12 = 1/3 ⇒ R = 3 Ω।',
  },
  {
    id: 'pub-comp-jee-5',
    classNum: 11,
    subject: 'Physics',
    topic: 'JEE / NEET Kinematics',
    difficulty: 'Hard',
    question: 'A ball is thrown vertically upwards with speed 20 m/s (g = 10 m/s²). Maximum height reached is:',
    questionHi: 'एक गेंद 20 मी/से के वेग से ऊपर फेंकी जाती है (g = 10 मी/से²)। अधिकतम ऊँचाई कितनी होगी?',
    options: ['10 m', '20 m', '40 m', '200 m'],
    optionsHi: ['10 मीटर', '20 मीटर', '40 मीटर', '200 मीटर'],
    correctIndex: 1,
    explanation: 'At highest point v = 0. Using v² = u² - 2gh: h = u² / (2g) = 400 / 20 = 20 m.',
    explanationHi: 'उच्चतम बिंदु पर v = 0 होता है। v² = u² - 2gh से h = u² / (2g) = 400 / 20 = 20 मीटर।',
  },
  {
    id: 'pub-comp-neet-6',
    classNum: 11,
    subject: 'Biology',
    topic: 'NEET / CUET Cell Biology',
    difficulty: 'Easy',
    question: 'Which cell organelle contains its own circular DNA and 70S ribosomes and produces ATP?',
    questionHi: 'किस कोशिकांग में अपना वृत्ताकार DNA तथा 70S राइबोसोम होता है और जो ATP बनाता है?',
    options: ['Golgi Apparatus', 'Lysosome', 'Mitochondrion', 'Centrosome'],
    optionsHi: ['गॉल्जीकाय', 'लाइसोसोम', 'माइटोकॉन्ड्रिया', 'तारककाय'],
    correctIndex: 2,
    explanation: 'Mitochondria are semi-autonomous organelles with circular DNA, 70S ribosomes, and ATP synthase.',
    explanationHi: 'माइटोकॉन्ड्रिया अर्ध-स्वायत्त कोशिकांग है जिसमें अपना DNA, 70S राइबोसोम और ATP निर्माण क्षमता होती है।',
  },
];

export interface PublicQuizSet {
  id: string;
  title: string;
  titleHi: string;
  levelLabel: string;
  recommendedMinutes: number;
  description: string;
  questions: Array<{
    id: string;
    subject: string;
    question: string;
    questionHi?: string;
    options: string[];
    optionsHi?: string[];
    correctIndex: number;
    explanation: string;
    explanationHi?: string;
  }>;
}

function parseClassNumFromLabel(classLabel: string): number {
  const m = classLabel.match(/\d+/);
  return m ? Number(m[0]) : 10;
}

export const PUBLIC_QUIZ_SETS: PublicQuizSet[] = [
  {
    id: 'quiz-primary-1-5',
    title: 'Primary Foundation Quiz (Classes 1–5)',
    titleHi: 'प्राथमिक आधार क्विज़ (कक्षा 1–5)',
    levelLabel: 'Classes 1–5 · Maths, English, Science & Reasoning',
    recommendedMinutes: 5,
    description: 'Practice number sense, fractions, units, and primary reasoning with instant score and explanations.',
    questions: [
      ...PUBLIC_SAMPLE_MCQS.filter((q) => parseClassNumFromLabel(q.classLabel) <= 5).map((q) => ({
        id: `qz-${q.id}`,
        subject: q.subject,
        question: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      })),
      ...PUBLIC_CURATED_MCQS.filter((q) => q.classNum <= 6).map((q) => ({
        id: `qz-${q.id}`,
        subject: q.subject,
        question: q.question,
        questionHi: q.questionHi,
        options: q.options,
        optionsHi: q.optionsHi,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        explanationHi: q.explanationHi,
      })),
    ],
  },
  {
    id: 'quiz-middle-6-8',
    title: 'Middle School Concept Quiz (Classes 6–8)',
    titleHi: 'मिडिल स्कूल अभ्यास क्विज़ (कक्षा 6–8)',
    levelLabel: 'Classes 6–8 · NCERT Maths, Science & Reasoning',
    recommendedMinutes: 6,
    description: 'Test integers, exponents, mensuration, force-pressure, and Olympiad reasoning skills.',
    questions: [
      ...PUBLIC_SAMPLE_MCQS.filter((q) => {
        const cls = parseClassNumFromLabel(q.classLabel);
        return cls >= 6 && cls <= 8;
      }).map((q) => ({
        id: `qz-${q.id}`,
        subject: q.subject,
        question: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      })),
      ...PUBLIC_CURATED_MCQS.filter((q) => q.classNum >= 6 && q.classNum <= 8).map((q) => ({
        id: `qz-${q.id}`,
        subject: q.subject,
        question: q.question,
        questionHi: q.questionHi,
        options: q.options,
        optionsHi: q.optionsHi,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        explanationHi: q.explanationHi,
      })),
    ],
  },
  {
    id: 'quiz-board-9-10',
    title: 'Class 9 & 10 Board Exam Readiness Quiz',
    titleHi: 'कक्षा 9 एवं 10 बोर्ड परीक्षा अभ्यास क्विज़',
    levelLabel: 'Classes 9–10 · Science, Maths & Social Science',
    recommendedMinutes: 8,
    description: 'Board-pattern competency questions covering Optics, Trigonometry, Acids-Bases, and Civics.',
    questions: [
      ...PUBLIC_CURATED_MCQS.filter((q) => q.classNum >= 9 && q.classNum <= 10).map((q) => ({
        id: `qz-${q.id}`,
        subject: q.subject,
        question: q.question,
        questionHi: q.questionHi,
        options: q.options,
        optionsHi: q.optionsHi,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        explanationHi: q.explanationHi,
      })),
      ...PUBLIC_SAMPLE_MCQS.filter((q) => {
        const cls = parseClassNumFromLabel(q.classLabel);
        return cls >= 9 && cls <= 10;
      }).map((q) => ({
        id: `qz-${q.id}`,
        subject: q.subject,
        question: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      })),
    ],
  },
  {
    id: 'quiz-senior-competitive',
    title: 'Class 11–12 Streams & Competitive Entrance Quiz',
    titleHi: 'कक्षा 11–12 एवं प्रतियोगी परीक्षा क्विज़',
    levelLabel: 'Classes 11–12 · Science, Commerce, Arts & JEE/NEET',
    recommendedMinutes: 10,
    description: 'Mixed stream assessment across Physics, Chemistry, Biology, Accountancy, Business Studies, Economics, History & Polity.',
    questions: PUBLIC_CURATED_MCQS.filter((q) => q.classNum >= 11).map((q) => ({
      id: `qz-${q.id}`,
      subject: q.subject,
      question: q.question,
      questionHi: q.questionHi,
      options: q.options,
      optionsHi: q.optionsHi,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      explanationHi: q.explanationHi,
    })),
  },
];

export interface PublicImportantQa {
  id: string;
  classLabel: string;
  subject: string;
  marks: number;
  question: string;
  questionHi: string;
  answer: string;
  answerHi: string;
}

export const PUBLIC_IMPORTANT_QAS: PublicImportantQa[] = [
  {
    id: 'pub-qa-1',
    classLabel: 'Class 10',
    subject: 'Science (Physics)',
    marks: 3,
    question: 'Why do stars twinkle while planets do not twinkle?',
    questionHi: 'तारे क्यों टिमटिमाते हैं जबकि ग्रह नहीं टिमटिमाते?',
    answer:
      'Stars behave like distant point sources of light. Atmospheric refraction continuously alters the apparent star position and light intensity entering the eye. Planets are much closer and act as extended collections of many point sources, so average intensity variations cancel out.',
    answerHi:
      'तारे बहुत दूर होने के कारण प्रकाश के बिंदु-स्रोत (Point source) जैसे कार्य करते हैं। वायुमंडलीय अपवर्तन से उनकी आभासी स्थिति व चमक लगातार बदलती है। ग्रह पृथ्वी के पास होने से विस्तृत स्रोत की तरह हैं, अतः कुल चमक का परिवर्तन शून्य हो जाता है।',
  },
  {
    id: 'pub-qa-2',
    classLabel: 'Class 10',
    subject: 'Mathematics',
    marks: 3,
    question: 'State the Basic Proportionality Theorem (Thales Theorem) with its ratio equation.',
    questionHi: 'आधारभूत आनुपातिकता प्रमेय (थेल्स प्रमेय) का कथन और अनुपात सूत्र लिखिए।',
    answer:
      'If a line is drawn parallel to one side of a triangle intersecting the other two sides in distinct points, the other two sides are divided in the same ratio: AD/DB = AE/EC.',
    answerHi:
      'यदि किसी त्रिभुज की एक भुजा के समानांतर अन्य दो भुजाओं को भिन्न बिंदुओं पर प्रतिच्छेद करती हुई एक रेखा खींची जाए, तो यह दोनों भुजाओं को समान अनुपात में विभाजित करती है: AD/DB = AE/EC।',
  },
  {
    id: 'pub-qa-3',
    classLabel: 'Class 9',
    subject: 'Science (Biology)',
    marks: 2,
    question: 'Why are lysosomes known as suicide bags of the cell?',
    questionHi: 'लाइसोसोम को कोशिका की आत्मघाती थैली क्यों कहा जाता है?',
    answer:
      'When a cell gets damaged beyond repair or cellular metabolism breaks down, lysosomes may burst and release powerful hydrolytic digestive enzymes that digest their own cell.',
    answerHi:
      'जब कोई कोशिका अत्यधिक क्षतिग्रस्त हो जाती है या कोशिकीय उपापचय रुक जाता है, तो लाइसोसोम फटकर अपने शक्तिशाली पाचक एंजाइमों द्वारा स्वयं की कोशिका को ही पचा लेते हैं।',
  },
  {
    id: 'pub-qa-4',
    classLabel: 'Class 8',
    subject: 'Mathematics',
    marks: 2,
    question: 'What is Euler’s Formula for polyhedra like cubes and pyramids?',
    questionHi: 'घन और पिरामिड जैसे बहुफलकों के लिए ऑयलर का सूत्र (Euler’s Formula) क्या है?',
    answer: 'F + V - E = 2, where F = number of faces, V = number of vertices, and E = number of edges.',
    answerHi: 'F + V - E = 2, जहाँ F = फलक (Faces), V = शीर्ष (Vertices) और E = किनारे (Edges) हैं।',
  },
  {
    id: 'pub-qa-5',
    classLabel: 'Class 12',
    subject: 'Chemistry',
    marks: 3,
    question: 'State Kohlrausch’s Law of independent migration of ions and give one application.',
    questionHi: 'आयन के स्वतंत्र अभिगमन का कोलराउश नियम लिखिए तथा इसका एक अनुप्रयोग बताइए।',
    answer:
      'At infinite dilution, each ion makes a definite contribution to the limiting molar conductivity of an electrolyte regardless of its co-ion: Λ°m = ν⁺λ°⁺ + ν⁻λ°⁻. Application: calculating Λ°m and degree of dissociation of weak electrolytes like CH₃COOH.',
    answerHi:
      'अनंत तनुता पर किसी वैद्युत-अपघट्य की सीमांत मोलर चालकता उसके धनायन और ऋणायन की चालकता के योग के बराबर होती है। अनुप्रयोग: CH₃COOH जैसे दुर्बल वैद्युत-अपघट्य की सीमांत मोलर चालकता एवं वियोजन की मात्रा ज्ञात करने में।',
  },
  {
    id: 'pub-qa-6',
    classLabel: 'Class 12',
    subject: 'Accountancy (Commerce)',
    marks: 3,
    question: 'Write two key differences between Equity Shares and Preference Shares.',
    questionHi: 'समता अंश (Equity Shares) और पूर्वाधिकार अंश (Preference Shares) में दो मुख्य अंतर लिखिए।',
    answer:
      '1) Equity shareholders carry voting rights; Preference shareholders normally do not. 2) Preference shareholders receive fixed-rate dividend and capital repayment priority before equity shareholders.',
    answerHi:
      '1) समता अंशधारकों को मतदान का अधिकार होता है, जबकि पूर्वाधिकार अंशधारकों को सामान्यतः नहीं। 2) लाभांश और पूंजी वापसी में पूर्वाधिकार अंशधारकों को पहले प्राथमिकता मिलती है।',
  },
  {
    id: 'pub-qa-7',
    classLabel: 'Class 12',
    subject: 'Political Science (Arts)',
    marks: 4,
    question: 'Write two differences between Fundamental Rights (Part III) and Directive Principles (Part IV).',
    questionHi: 'मौलिक अधिकार (भाग III) और राज्य के नीति निदेशक तत्वों (भाग IV) में दो अंतर लिखिए।',
    answer:
      'Fundamental Rights (Art. 12–35) are legally justiciable and enforceable by courts under Art. 32/226; Directive Principles of State Policy (Art. 36–51) are non-justiciable socio-economic guidelines for governance.',
    answerHi:
      'मौलिक अधिकार (अनुच्छेद 12–35) न्यायालय द्वारा प्रवर्तनीय (Justiciable) हैं; नीति निदेशक तत्व (अनुच्छेद 36–51) कल्याणकारी राज्य की स्थापना हेतु गैर-वादयोग्य दिशानिर्देश हैं।',
  },
  {
    id: 'pub-qa-8',
    classLabel: 'Class 7',
    subject: 'Science',
    marks: 2,
    question: 'Explain neutralisation reaction with an everyday example.',
    questionHi: 'उदासीनीकरण (Neutralisation) अभिक्रिया को एक दैनिक उदाहरण सहित समझाइए।',
    answer:
      'Reaction between an acid and a base forming salt and water with release of heat: HCl + NaOH → NaCl + H₂O. Example: Milk of Magnesia (weak base) neutralises excess stomach acid during indigestion.',
    answerHi:
      'अम्ल और क्षार की क्रिया से लवण और जल बनने की प्रक्रिया उदासीनीकरण कहलाती है: HCl + NaOH → NaCl + H₂O। उदाहरण: अम्लता (Acidity) होने पर मिल्क ऑफ मैग्नीशिया लेना।',
  },
];

export interface PublicCompetitiveTrack {
  id: string;
  examName: string;
  examNameHi: string;
  eligibility: string;
  keySubjects: string[];
  strategyPoints: string[];
  strategyPointsHi: string[];
  sampleFormulaOrRule: string;
}

export const PUBLIC_COMPETITIVE_TRACKS: PublicCompetitiveTrack[] = [
  {
    id: 'comp-jnv-sainik',
    examName: 'Navodaya Vidyalaya (JNVST) & Sainik School (AISSEE)',
    examNameHi: 'जवाहर नवोदय विद्यालय (JNVST) एवं सैनिक स्कूल प्रवेश परीक्षा',
    eligibility: 'Class 5 & Class 6 / Class 8 Students',
    keySubjects: ['Mental Ability & Reasoning', 'Arithmetic (Fractions, Percentage, Mensuration)', 'Language Passage (Hindi/English)'],
    strategyPoints: [
      'Master mirror images, paper folding, embedded figures, and number pattern series daily.',
      'Build 100% accuracy in unitary method, LCM/HCF, decimals, profit-loss, and time-distance calculations.',
    ],
    strategyPointsHi: [
      'मानसिक योग्यता में दर्पण प्रतिबिंब, कागज मोड़ना व संख्या श्रृंखला का प्रतिदिन अभ्यास करें।',
      'ऐकिक नियम, ल.स./म.स., दशमलव, लाभ-हानि और समय-दूरी के प्रश्नों पर पूरी पकड़ बनाएँ।',
    ],
    sampleFormulaOrRule: 'Speed = Distance / Time | 1 km/h = 5/18 m/s | Profit% = (Profit / CP) × 100',
  },
  {
    id: 'comp-ntse-olympiad',
    examName: 'NMMS Scholarship, NTSE Stage-1 & School Olympiads',
    examNameHi: 'NMMS छात्रवृत्ति, NTSE एवं विज्ञान-गणित ओलंपियाड',
    eligibility: 'Class 8, Class 9 & Class 10 Students',
    keySubjects: ['MAT (Coding-Decoding, Syllogism, Blood Relations)', 'SAT (NCERT Science, Mathematics & Social Science)'],
    strategyPoints: [
      'Complete Class 7–10 NCERT textbooks line by line—especially Science boxes, activities, and History timelines.',
      'Practice solving 90 MAT questions in 90 minutes using elimination and pattern recognition.',
    ],
    strategyPointsHi: [
      'कक्षा 7–10 की NCERT पुस्तकों के बॉक्स, प्रयोग और इतिहास की तिथियाँ ध्यानपूर्वक पढ़ें।',
      'MAT में कोडिंग-डिकोडिंग, रक्त संबंध और वेन आरेख के प्रश्नों को समय-सीमा में हल करें।',
    ],
    sampleFormulaOrRule: 'Discriminant D = b² - 4ac | Equivalent Parallel Resistance: 1/R = 1/R₁ + 1/R₂',
  },
  {
    id: 'comp-polytechnic-ssc',
    examName: 'Polytechnic Diploma Entrance & SSC Foundation Basics',
    examNameHi: 'पॉलिटेक्निक डिप्लोमा प्रवेश परीक्षा एवं SSC आधारभूत तैयारी',
    eligibility: 'Class 10 Appearing / Passed & Class 11–12',
    keySubjects: ['Physics (Optics, Electricity, Motion)', 'Chemistry (Periodic Classification, Equations, Hydrocarbons)', 'Mathematics (Trigonometry, Mensuration, Algebra)'],
    strategyPoints: [
      'Revise SI units, dimensional shortcuts, Ohm’s law networks, and trigonometric ratios for rapid numerical solving.',
      'Memorize common chemical formulas (Plaster of Paris, Bleaching Powder, Washing Soda, pH ranges).',
    ],
    strategyPointsHi: [
      'SI मात्रक, ओम का नियम, दर्पण-लेंस सूत्र और त्रिकोणमितीय अनुपात के त्वरित शॉर्टकट याद रखें।',
      'प्रमुख रासायनिक सूत्र (प्लास्टर ऑफ पेरिस, विरंजक चूर्ण, धावन सोडा) और pH मान दोहराएँ।',
    ],
    sampleFormulaOrRule: 'sin²θ + cos²θ = 1 | P = V²/R = I²R | Plaster of Paris: CaSO₄·½H₂O',
  },
  {
    id: 'comp-jee-neet-cuet',
    examName: 'JEE Main, NEET UG, CUET UG & CA Foundation Readiness',
    examNameHi: 'JEE Main, NEET UG, CUET UG एवं CA फाउंडेशन मार्गदर्शन',
    eligibility: 'Class 11 & Class 12 (Science, Commerce & Arts Streams)',
    keySubjects: ['NCERT Class 11 & 12 Core Concepts', 'Mock Speed Drills', 'Previous Year Topic Weightage'],
    strategyPoints: [
      'NCERT Biology & Inorganic/Organic Chemistry are essential directly for NEET UG and CUET Domain papers.',
      'For Commerce & Arts CUET/CA: focus on Accounting Ratios, Partnership adjustments, Macroeconomics multipliers, and Indian Polity Articles.',
    ],
    strategyPointsHi: [
      'NEET UG और CUET के लिए कक्षा 11 व 12 की NCERT जीव विज्ञान व रसायन विज्ञान की प्रत्येक पंक्ति महत्वपूर्ण है।',
      'कॉमर्स व आर्ट्स के छात्र लेखांकन अनुपात, राष्ट्रीय आय सूत्र व संविधान के प्रमुख अनुच्छेदों का नियमित अभ्यास करें।',
    ],
    sampleFormulaOrRule: 'h = u²/(2g) | ΔTb = i·Kb·m | NNP_FC = GDP_MP - Dep + NFIA - NIT',
  },
];

export { CAREER_GUIDES };
