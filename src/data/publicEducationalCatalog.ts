import { CLASS_9_TO_12_PACKS } from './class9to12StudyPack.ts';
import { CLASS_THEMES, getSubjectsForClass, INITIAL_NOTES } from './curriculum.ts';
import { CLASS_1_TO_5_AND_EXTRA_FORMULAS } from './allClassFormulas.ts';

export interface PublicSampleMcq {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface PublicChapterPreview {
  id: string;
  classNum: number;
  subject: string;
  chapterNumber: number;
  title: string;
  titleHi: string;
  introSummary: string;
  sampleNotes: string[];
  sampleFormulas: string[];
  sampleMcqs: PublicSampleMcq[];
  sampleQa: {
    question: string;
    answer: string;
  };
  lockedFullResourceLabel: string;
}

export interface PublicClassOverview {
  classNum: number;
  slug: string;
  label: string;
  stage: string;
  accentBg: string;
  heroGradient: string;
  accentText: string;
  headline: string;
  description: string;
  subjects: string[];
  streams?: Array<{ name: string; subjects: string[] }>;
  learningOutcomes: string[];
  studyTips: string[];
  chapters: PublicChapterPreview[];
}

export interface PublicEducationalArticle {
  id: string;
  slug: string;
  category: string;
  targetClasses: string;
  readMinutes: number;
  title: string;
  summary: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
}

const CLASS_1_TO_8_CHAPTERS: Record<number, PublicChapterPreview[]> = {
  1: [
    {
      id: 'pub-c1-math-add',
      classNum: 1,
      subject: 'Mathematics',
      chapterNumber: 3,
      title: 'Addition & Number Bonds (1 to 20)',
      titleHi: 'जोड़ एवं संख्या बंधन (1 से 20)',
      introSummary:
        'Class 1 students learn to combine two small groups of everyday objects using counting forward and the zero addition property.',
      sampleNotes: [
        'Putting two groups together gives a bigger total called the Sum: Part 1 + Part 2 = Total.',
        'Adding zero (0) to any number keeps the same number unchanged (a + 0 = a).',
        'Order of numbers does not change the total: 4 + 3 = 3 + 4 = 7.',
      ],
      sampleFormulas: ['Part 1 + Part 2 = Total (Sum)', 'a + 0 = a', 'a + b = b + a'],
      sampleMcqs: [
        {
          id: 'pub-c1-m1',
          question: 'Riya has 5 pencils and gets 4 more pencils. How many pencils does she have in total?',
          options: ['8', '9', '10', '7'],
          correctIndex: 1,
          explanation: 'Counting 4 steps forward from 5 gives 6, 7, 8, 9. So 5 + 4 = 9.',
        },
        {
          id: 'pub-c1-m2',
          question: 'What is 8 + 0?',
          options: ['0', '1', '8', '9'],
          correctIndex: 2,
          explanation: 'Adding zero to any number leaves the number unchanged, so 8 + 0 = 8.',
        },
      ],
      sampleQa: {
        question: 'How do you expand a two-digit number like 36 into Tens and Ones?',
        answer: '36 has 3 Tens (30) and 6 Ones (6), so 36 = 30 + 6.',
      },
      lockedFullResourceLabel: 'Sign in to access full Class 1 worksheets, interactive counting drills & practice quizzes.',
    },
    {
      id: 'pub-c1-eng-phonics',
      classNum: 1,
      subject: 'English',
      chapterNumber: 1,
      title: 'Vowels, Consonants & Naming Words',
      titleHi: 'स्वर, व्यंजन और संज्ञा परिचय',
      introSummary:
        'Builds early reading confidence with the 5 English vowels (a, e, i, o, u), simple three-letter CVC words, and naming words (nouns).',
      sampleNotes: [
        'There are 26 letters in the English alphabet: 5 vowels (a, e, i, o, u) and 21 consonants.',
        'Naming words tell the names of people, places, animals, and things (e.g., book, school, dog, teacher).',
      ],
      sampleFormulas: ['5 Vowels: a, e, i, o, u', 'Articles: a + consonant sound, an + vowel sound'],
      sampleMcqs: [
        {
          id: 'pub-c1-e1',
          question: 'Which of these is a vowel in English?',
          options: ['b', 'e', 'k', 'm'],
          correctIndex: 1,
          explanation: 'The five vowels are a, e, i, o, and u.',
        },
      ],
      sampleQa: {
        question: 'When do we use "an" before a naming word?',
        answer: 'We use "an" before singular words beginning with a vowel sound, such as "an apple" or "an umbrella".',
      },
      lockedFullResourceLabel: 'Full Class 1 bilingual English reading & grammar practice unlocks after student sign-in.',
    },
  ],
  2: [
    {
      id: 'pub-c2-math-place',
      classNum: 2,
      subject: 'Mathematics',
      chapterNumber: 2,
      title: 'Three-Digit Place Value, Even & Odd Numbers',
      titleHi: 'तीन अंकों का स्थानीय मान एवं सम-विषम संख्याएँ',
      introSummary:
        'Explains Hundreds, Tens, and Ones up to 999 along with simple rules to check whether a number is even or odd.',
      sampleNotes: [
        'Every 3-digit number equals (Hundreds × 100) + (Tens × 10) + Ones.',
        'Even numbers end in 0, 2, 4, 6, or 8; Odd numbers end in 1, 3, 5, 7, or 9.',
        '10 Tens make 1 Hundred (100), and 1 metre equals 100 centimetres.',
      ],
      sampleFormulas: ['N = (H × 100) + (T × 10) + O', '1 m = 100 cm', '1 kg = 1000 g'],
      sampleMcqs: [
        {
          id: 'pub-c2-m1',
          question: 'In the number 458, what is the place value of 5?',
          options: ['5', '50', '500', '58'],
          correctIndex: 1,
          explanation: '5 is in the Tens place, so its place value is 5 × 10 = 50.',
        },
        {
          id: 'pub-c2-m2',
          question: 'Which number below is an Even number?',
          options: ['123', '247', '364', '519'],
          correctIndex: 2,
          explanation: '364 ends with 4 in the ones place, so it is an Even number.',
        },
      ],
      sampleQa: {
        question: 'How many centimetres are in 3 metres?',
        answer: 'Since 1 m = 100 cm, 3 m = 3 × 100 = 300 cm.',
      },
      lockedFullResourceLabel: 'Sign in for complete Class 2 chapter worksheets, mental math timers & Hindi/English notes.',
    },
    {
      id: 'pub-c2-sci-plants',
      classNum: 2,
      subject: 'Science',
      chapterNumber: 4,
      title: 'Types of Plants & Everyday Uses',
      titleHi: 'पौधों के प्रकार और दैनिक उपयोग',
      introSummary:
        'Introduces trees, shrubs, herbs, climbers, and creepers along with the parts of a plant we eat.',
      sampleNotes: [
        'Big and tall plants with thick woody trunks are called Trees (e.g., Mango, Banyan).',
        'Weak-stemmed plants that need support to grow upward are Climbers (e.g., Money plant, Pea).',
      ],
      sampleFormulas: ['Root → absorbs water', 'Stem → supports & carries water', 'Leaf → prepares food'],
      sampleMcqs: [
        {
          id: 'pub-c2-s1',
          question: 'Which part of the plant absorbs water and minerals from the soil?',
          options: ['Flower', 'Leaf', 'Root', 'Fruit'],
          correctIndex: 2,
          explanation: 'Roots fix the plant in soil and absorb water and dissolved minerals.',
        },
      ],
      sampleQa: {
        question: 'Give one difference between a shrub and a herb.',
        answer: 'Shrubs have thin, woody stems (like Rose), whereas herbs have soft, green stems (like Mint or Coriander).',
      },
      lockedFullResourceLabel: 'Unlock full Class 2 Science & EVS chapter banks after signing in.',
    },
  ],
  3: [
    {
      id: 'pub-c3-math-mult',
      classNum: 3,
      subject: 'Mathematics',
      chapterNumber: 9,
      title: 'Multiplication as Repeated Addition & Division Facts',
      titleHi: 'गुणा (बार-बार जोड़) और भाग के नियम',
      introSummary:
        'Connects repeated addition to multiplication tables and introduces the division verification formula used throughout primary school.',
      sampleNotes: [
        'Multiplication is fast repeated addition: 4 + 4 + 4 = 3 × 4 = 12.',
        'Any number multiplied by 0 equals 0; any number multiplied by 1 equals itself.',
        'To check division answers: Dividend = (Divisor × Quotient) + Remainder.',
      ],
      sampleFormulas: ['a × 0 = 0', 'a × 1 = a', 'Dividend = (Divisor × Quotient) + Remainder'],
      sampleMcqs: [
        {
          id: 'pub-c3-m1',
          question: 'If 48 sweets are shared equally among 6 children, how many sweets does each child get?',
          options: ['6', '7', '8', '9'],
          correctIndex: 2,
          explanation: '48 ÷ 6 = 8 sweets per child because 6 × 8 = 48.',
        },
      ],
      sampleQa: {
        question: 'How can you verify 29 ÷ 4 = 7 with remainder 1?',
        answer: 'Divisor × Quotient + Remainder = (4 × 7) + 1 = 28 + 1 = 29, which matches the Dividend.',
      },
      lockedFullResourceLabel: 'Sign in to practice full Class 3 multiplication/division quizzes & chapter notes.',
    },
    {
      id: 'pub-c3-sci-water',
      classNum: 3,
      subject: 'Science',
      chapterNumber: 3,
      title: 'Water Sources, States & Conservation',
      titleHi: 'जल के स्रोत, अवस्थाएँ और संरक्षण',
      introSummary:
        'Covers solid, liquid, and gaseous states of water and how evaporation and condensation drive the water cycle.',
      sampleNotes: [
        'Water exists in three states: Ice (solid), Water (liquid), and Water Vapour (gas).',
        'Evaporation turns liquid water into vapour on heating; condensation cools vapour back into droplets.',
      ],
      sampleFormulas: ['Solid (Ice) —Heat→ Liquid (Water) —Heat→ Gas (Vapour)'],
      sampleMcqs: [
        {
          id: 'pub-c3-s1',
          question: 'The process of changing water vapour into liquid water on cooling is called:',
          options: ['Evaporation', 'Condensation', 'Melting', 'Freezing'],
          correctIndex: 1,
          explanation: 'Cooling turns water vapour back into liquid water droplets — this is condensation.',
        },
      ],
      sampleQa: {
        question: 'Why should rainwater be harvested?',
        answer: 'Rainwater harvesting collects clean rainwater from roofs to recharge groundwater and reduce water scarcity.',
      },
      lockedFullResourceLabel: 'Sign in to view all Class 3 Science notes, diagrams, and quizzes.',
    },
  ],
  4: [
    {
      id: 'pub-c4-math-peri',
      classNum: 4,
      subject: 'Mathematics',
      chapterNumber: 13,
      title: 'Perimeter of Squares, Rectangles & Everyday Fractions',
      titleHi: 'वर्ग व आयत का परिमाप और भिन्न',
      introSummary:
        'Teaches boundary measurement (perimeter) for rectangles, squares, and triangles alongside half, quarter, and three-quarter fractions.',
      sampleNotes: [
        'Perimeter is the total length of the outer boundary of any closed figure.',
        'For a rectangle of length l and breadth b: Perimeter = 2 × (l + b).',
        'For a square of side s: Perimeter = 4 × s.',
      ],
      sampleFormulas: ['Perimeter (Rectangle) = 2 × (l + b)', 'Perimeter (Square) = 4 × side', '1 Hour = 60 Minutes'],
      sampleMcqs: [
        {
          id: 'pub-c4-m1',
          question: 'What is the perimeter of a square garden whose each side is 12 m?',
          options: ['24 m', '36 m', '48 m', '144 m'],
          correctIndex: 2,
          explanation: 'Perimeter of a square = 4 × side = 4 × 12 = 48 m.',
        },
      ],
      sampleQa: {
        question: 'Find the perimeter of a rectangular notebook 25 cm long and 15 cm wide.',
        answer: 'Perimeter = 2 × (25 + 15) = 2 × 40 = 80 cm.',
      },
      lockedFullResourceLabel: 'Sign in to unlock complete Class 4 perimeter/area drills and bilingual notes.',
    },
    {
      id: 'pub-c4-sci-food',
      classNum: 4,
      subject: 'Science',
      chapterNumber: 6,
      title: 'Food Nutrients & Balanced Diet Basics',
      titleHi: 'भोजन के पोषक तत्व और संतुलित आहार',
      introSummary:
        'Explains carbohydrates, proteins, fats, vitamins, minerals, and roughage with everyday Indian food examples.',
      sampleNotes: [
        'Carbohydrates and fats are energy-giving foods (e.g., rice, wheat, potato, ghee).',
        'Proteins are body-building nutrients needed for growth and tissue repair (e.g., pulses, milk, eggs).',
      ],
      sampleFormulas: ['Balanced Diet = Energy (Carbs/Fats) + Growth (Proteins) + Protection (Vitamins/Minerals)'],
      sampleMcqs: [
        {
          id: 'pub-c4-s1',
          question: 'Which nutrient group mainly helps in building muscles and repairing body cells?',
          options: ['Proteins', 'Water', 'Roughage', 'Sugar'],
          correctIndex: 0,
          explanation: 'Proteins are known as body-building foods because they build muscles and repair tissues.',
        },
      ],
      sampleQa: {
        question: 'Why is dietary fibre (roughage) important even though it gives no energy?',
        answer: 'Roughage adds bulk to food and helps smooth digestion and bowel movement.',
      },
      lockedFullResourceLabel: 'Sign in to open full Class 4 Science study cards and practice quizzes.',
    },
  ],
  5: [
    {
      id: 'pub-c5-math-frac',
      classNum: 5,
      subject: 'Mathematics',
      chapterNumber: 4,
      title: 'Parts, Wholes, Equivalent Fractions & Area',
      titleHi: 'हिस्से और पूरे, तुल्य भिन्न एवं क्षेत्रफल',
      introSummary:
        'Builds fluency in comparing and adding fractions, finding equivalent fractions, and calculating area and volume of basic rectangles and cubes.',
      sampleNotes: [
        'A fraction has a Numerator (top) and Denominator (bottom, never zero).',
        'Multiplying both numerator and denominator by the same non-zero number yields an equivalent fraction.',
        'Area of a rectangle = Length × Breadth (measured in square units like cm² or m²).',
      ],
      sampleFormulas: ['½ = 2/4 = 3/6 = 50%', 'Area (Rectangle) = l × b', 'Profit = SP - CP'],
      sampleMcqs: [
        {
          id: 'pub-c5-m1',
          question: 'If a chocolate bar has 12 equal pieces and Ananya eats 1/4 of it, how many pieces remain?',
          options: ['3', '6', '9', '8'],
          correctIndex: 2,
          explanation: '1/4 of 12 = 3 pieces eaten. Remaining pieces = 12 - 3 = 9.',
        },
        {
          id: 'pub-c5-m2',
          question: 'Which fraction is equivalent to 2/3?',
          options: ['4/9', '6/9', '3/2', '5/6'],
          correctIndex: 1,
          explanation: 'Multiplying both numerator and denominator of 2/3 by 3 gives (2×3)/(3×3) = 6/9.',
        },
      ],
      sampleQa: {
        question: 'A rectangular table is 80 cm long and 50 cm wide. Find its area.',
        answer: 'Area = Length × Breadth = 80 × 50 = 4000 cm².',
      },
      lockedFullResourceLabel: 'Sign in for complete Class 5 fractions, percentage & Navodaya/Sainik prep sets.',
    },
    {
      id: 'pub-c5-sci-seeds',
      classNum: 5,
      subject: 'Science',
      chapterNumber: 5,
      title: 'Seed Germination & Dispersal Mechanisms',
      titleHi: 'बीज अंकुरण और प्रकीर्णन',
      introSummary:
        'Explains the conditions required for a seed to sprout (water, air, warmth) and how wind, water, and animals disperse seeds.',
      sampleNotes: [
        'A seed needs adequate water, oxygen (air), and suitable warmth to germinate.',
        'Light seeds with wings or hair (e.g., Maple, Cotton) are dispersed by wind.',
      ],
      sampleFormulas: ['Germination = Seed + Moisture + Air (O₂) + Suitable Temperature'],
      sampleMcqs: [
        {
          id: 'pub-c5-s1',
          question: 'Coconut seeds are mainly dispersed across distances by:',
          options: ['Wind', 'Water', 'Explosion', 'Insects'],
          correctIndex: 1,
          explanation: 'Coconut fruits have a fibrous outer coat that helps them float and travel via water.',
        },
      ],
      sampleQa: {
        question: 'Why do seeds scattered far apart grow healthier than crowded seeds?',
        answer: 'Wide dispersal reduces competition among young seedlings for sunlight, water, and soil nutrients.',
      },
      lockedFullResourceLabel: 'Sign in to access full Class 5 Science notes and timed practice quizzes.',
    },
  ],
  6: [
    {
      id: 'pub-c6-math-algebra',
      classNum: 6,
      subject: 'Mathematics',
      chapterNumber: 11,
      title: 'Integers, Ratios & Introduction to Algebra',
      titleHi: 'पूर्णांक, अनुपात और बीजगणित परिचय',
      introSummary:
        'Transitions students from arithmetic numbers to negative integers, unitary ratios, and using variables like x and n to express patterns.',
      sampleNotes: [
        'Positive numbers, 0, and negative numbers together form Integers: ..., -3, -2, -1, 0, 1, 2, 3, ...',
        'On a number line, every number to the right is greater than any number to its left (so -2 > -5).',
        'A variable represents an unknown or changing value, while constants have fixed numeric values.',
      ],
      sampleFormulas: ['(-) × (-) = (+)', 'Ratio a : b = a / b (same units)', 'Perimeter of n-sided regular polygon = n × s'],
      sampleMcqs: [
        {
          id: 'pub-c6-m1',
          question: 'Which integer is greater: -3 or -9?',
          options: ['-9', '-3', 'Both are equal', 'Cannot compare'],
          correctIndex: 1,
          explanation: '-3 lies to the right of -9 on the number line, so -3 > -9.',
        },
        {
          id: 'pub-c6-m2',
          question: 'What is the simplest form of the ratio 24 : 36?',
          options: ['4 : 9', '2 : 3', '3 : 4', '6 : 9'],
          correctIndex: 1,
          explanation: 'Dividing both terms by their HCF 12 gives 24÷12 : 36÷12 = 2 : 3.',
        },
      ],
      sampleQa: {
        question: 'Write an algebraic expression for "5 more than twice a number y".',
        answer: 'Twice a number y is 2y, so 5 more than it is 2y + 5.',
      },
      lockedFullResourceLabel: 'Sign in to access full Class 6 NCERT chapter solutions, formulas & MCQ banks.',
    },
    {
      id: 'pub-c6-sci-elec',
      classNum: 6,
      subject: 'Science',
      chapterNumber: 12,
      title: 'Electricity, Circuits, Conductors & Magnets',
      titleHi: 'विद्युत, परिपथ, चालक एवं चुंबक',
      introSummary:
        'Explains electric cells, closed vs open circuits, switches, conductors vs insulators, and magnetic poles.',
      sampleNotes: [
        'Electric current flows only in a closed circuit from the positive (+) terminal to the negative (-) terminal outside the cell.',
        'Materials that allow current to pass through (Copper, Aluminium) are conductors; rubber and plastic are insulators.',
      ],
      sampleFormulas: ['Like poles (N-N, S-S) repel', 'Unlike poles (N-S) attract'],
      sampleMcqs: [
        {
          id: 'pub-c6-s1',
          question: 'Which material acts as an electrical insulator for safety covering on wires?',
          options: ['Copper', 'Silver', 'PVC Plastic', 'Iron'],
          correctIndex: 2,
          explanation: 'PVC plastic does not allow electric current to flow and prevents electric shocks.',
        },
      ],
      sampleQa: {
        question: 'Why does a fused bulb not glow even when the circuit switch is ON?',
        answer: 'A fused bulb has a broken filament, leaving the electric circuit incomplete (open), so current cannot flow.',
      },
      lockedFullResourceLabel: 'Sign in to explore full Class 6 Science labs, notes, and quiz practice.',
    },
  ],
  7: [
    {
      id: 'pub-c7-math-simple-eq',
      classNum: 7,
      subject: 'Mathematics',
      chapterNumber: 4,
      title: 'Simple Linear Equations & Triangle Properties',
      titleHi: 'सरल समीकरण एवं त्रिभुज के गुणधर्म',
      introSummary:
        'Covers balancing linear equations in one variable, angle sum property of triangles, and exterior angle theorem.',
      sampleNotes: [
        'Transposing a term across the "=" sign flips its operation (+ becomes -, × becomes ÷).',
        'Angle Sum Property: The sum of all three interior angles of any triangle is always 180°.',
        'Exterior Angle Property: An exterior angle equals the sum of the two opposite interior angles.',
      ],
      sampleFormulas: ['∠A + ∠B + ∠C = 180°', 'Exterior Angle = Sum of interior opposite angles', 'Simple Interest = (P × R × T) / 100'],
      sampleMcqs: [
        {
          id: 'pub-c7-m1',
          question: 'If two angles of a triangle are 55° and 65°, what is the third angle?',
          options: ['50°', '60°', '70°', '80°'],
          correctIndex: 1,
          explanation: 'Third angle = 180° - (55° + 65°) = 180° - 120° = 60°.',
        },
        {
          id: 'pub-c7-m2',
          question: 'Solve for x: 3x - 7 = 14.',
          options: ['5', '6', '7', '9'],
          correctIndex: 2,
          explanation: '3x = 14 + 7 = 21, therefore x = 21 / 3 = 7.',
        },
      ],
      sampleQa: {
        question: 'What is the Pythagoras property for a right-angled triangle?',
        answer: 'In a right-angled triangle, Hypotenuse² = Base² + Perpendicular² (c² = a² + b²).',
      },
      lockedFullResourceLabel: 'Sign in for complete Class 7 Maths & Science chapter packs and PYQ drills.',
    },
    {
      id: 'pub-c7-sci-acid',
      classNum: 7,
      subject: 'Science',
      chapterNumber: 5,
      title: 'Acids, Bases, Salts & Heat Transfer',
      titleHi: 'अम्ल, क्षारक, लवण एवं ऊष्मा स्थानांतरण',
      introSummary:
        'Explains litmus and natural indicators, neutralization reactions, and the three modes of heat transfer: conduction, convection, and radiation.',
      sampleNotes: [
        'Acids taste sour and turn blue litmus red; Bases feel soapy and turn red litmus blue.',
        'Neutralization: Acid + Base → Salt + Water (plus heat).',
        'Conduction occurs mainly in solids; Convection in liquids & gases; Radiation needs no medium.',
      ],
      sampleFormulas: ['Acid + Base → Salt + Water + Heat', 'C / 5 = (F - 32) / 9'],
      sampleMcqs: [
        {
          id: 'pub-c7-s1',
          question: 'Heat from the Sun reaches Earth primarily through:',
          options: ['Conduction', 'Convection', 'Radiation', 'Evaporation'],
          correctIndex: 2,
          explanation: 'Space between the Sun and Earth is mostly vacuum; radiation transfers heat without needing any medium.',
        },
      ],
      sampleQa: {
        question: 'Why is calamine lotion applied on an ant bite?',
        answer: 'Ant bites inject formic acid; calamine contains zinc carbonate (a mild base) that neutralizes the acid.',
      },
      lockedFullResourceLabel: 'Sign in to access full Class 7 Science virtual pH lab and chapter tests.',
    },
  ],
  8: [
    {
      id: 'pub-c8-math-mensuration',
      classNum: 8,
      subject: 'Mathematics',
      chapterNumber: 9,
      title: 'Algebraic Identities & Mensuration of Solids',
      titleHi: 'बीजीय सर्वसमिकाएँ एवं ठोस क्षेत्रमिति',
      introSummary:
        'Prepares students for Class 9–10 board maths with standard algebraic identities and cylinder/cuboid surface area and volume formulas.',
      sampleNotes: [
        'Total Surface Area (TSA) includes top and bottom faces; Lateral/Curved Surface Area (CSA) excludes them.',
        'Unit Conversion Rule: 1 m³ = 1000 Litres and 1000 cm³ = 1 Litre.',
        'Always convert cm and metres to the same unit before substituting into area or volume formulas.',
      ],
      sampleFormulas: [
        '(a + b)² = a² + 2ab + b²',
        'a² - b² = (a + b)(a - b)',
        'Area of Trapezium = ½ × (a + b) × h',
        'Volume of Cylinder = πr²h',
      ],
      sampleMcqs: [
        {
          id: 'pub-c8-m1',
          question: 'Using the identity a² - b² = (a+b)(a-b), evaluate 52² - 48²:',
          options: ['200', '400', '100', '416'],
          correctIndex: 1,
          explanation: '(52 + 48)(52 - 48) = 100 × 4 = 400.',
        },
        {
          id: 'pub-c8-m2',
          question: 'How many litres of water can a tank of volume 2 m³ hold?',
          options: ['200 L', '1000 L', '2000 L', '20000 L'],
          correctIndex: 2,
          explanation: '1 m³ = 1000 Litres, so 2 m³ = 2 × 1000 = 2000 Litres.',
        },
      ],
      sampleQa: {
        question: 'Find the area of a trapezium whose parallel sides are 10 cm and 14 cm and height is 6 cm.',
        answer: 'Area = ½ × (10 + 14) × 6 = ½ × 24 × 6 = 72 cm².',
      },
      lockedFullResourceLabel: 'Sign in for full Class 8 mensuration, linear equations & Olympiad practice packs.',
    },
    {
      id: 'pub-c8-sci-force',
      classNum: 8,
      subject: 'Science',
      chapterNumber: 11,
      title: 'Force, Pressure & Friction Fundamentals',
      titleHi: 'बल, दाब और घर्षण के मूल सिद्धांत',
      introSummary:
        'Introduces contact and non-contact forces, pressure = Force / Area, liquid/atmospheric pressure, and methods to reduce friction.',
      sampleNotes: [
        'Pressure = Force / Area (SI unit: Pascal, Pa = N/m²). Smaller contact area produces larger pressure for the same force.',
        'Friction opposes relative motion between surfaces in contact and depends on surface smoothness.',
      ],
      sampleFormulas: ['Pressure (P) = Force (F) / Area (A)', 'SI Unit of Force = Newton (N)'],
      sampleMcqs: [
        {
          id: 'pub-c8-s1',
          question: 'Why do school bags have wide straps instead of thin strings?',
          options: [
            'To increase weight',
            'To increase area and reduce pressure on shoulders',
            'To decrease friction',
            'To increase speed',
          ],
          correctIndex: 1,
          explanation: 'Pressure = Force / Area. Wide straps increase contact area, reducing pressure felt on the shoulders.',
        },
      ],
      sampleQa: {
        question: 'If a force of 120 N acts on an area of 4 m², calculate the pressure.',
        answer: 'Pressure = F / A = 120 / 4 = 30 N/m² (30 Pascal).',
      },
      lockedFullResourceLabel: 'Sign in to access complete Class 8 Science chapter banks and bilingual quizzes.',
    },
  ],
};

function buildSeniorClassPreviewChapters(classNum: number): PublicChapterPreview[] {
  const fromPacks = CLASS_9_TO_12_PACKS.filter((p) => p.classNum === classNum);
  const seenSubjects = new Set<string>();
  const pickedPacks = fromPacks.filter((p) => {
    const key = `${p.stream}-${p.subject}`;
    if (seenSubjects.has(key)) return false;
    seenSubjects.add(key);
    return true;
  }).slice(0, classNum >= 11 ? 6 : 4);

  const previews: PublicChapterPreview[] = pickedPacks.map((pack) => {
    const firstConceptNotes = pack.note.keyPoints.slice(0, 3);
    const firstFormulas = pack.note.formulas.slice(0, 3);
    const firstMcqs: PublicSampleMcq[] = pack.mcqs.slice(0, 2).map((m) => ({
      id: `pub-${m.id}`,
      question: m.question,
      options: m.options as [string, string, string, string],
      correctIndex: m.correctIndex,
      explanation: m.explanation,
    }));
    const firstQa = pack.qaItem.questions[0] || {
      question: pack.note.importantQuestions[0] || `Explain the core concepts of ${pack.title}.`,
      answer: pack.note.summary,
    };

    return {
      id: `pub-${pack.id}`,
      classNum,
      subject: pack.subject,
      chapterNumber: pack.chapterNumber,
      title: pack.title,
      titleHi: pack.titleHi,
      introSummary: pack.note.summary,
      sampleNotes: firstConceptNotes,
      sampleFormulas: firstFormulas,
      sampleMcqs: firstMcqs,
      sampleQa: {
        question: firstQa.question,
        answer: firstQa.answer,
      },
      lockedFullResourceLabel: `Public Chapter Preview (${firstConceptNotes.length} notes & ${firstMcqs.length} sample MCQs shown) — Sign in to unlock full 10-page bilingual notes, 20 MCQs, 20 quizzes, 20 important Q&As, and 10-year PYQs.`,
    };
  });

  // Also include relevant free INITIAL_NOTES entries if fewer than 3
  if (previews.length < 3) {
    for (const note of INITIAL_NOTES) {
      if (classNum >= note.classRange[0] && classNum <= note.classRange[1] && !note.isPremium) {
        previews.push({
          id: `pub-${note.id}-c${classNum}`,
          classNum,
          subject: note.subject,
          chapterNumber: note.chapterNumber,
          title: note.title,
          titleHi: note.titleHi,
          introSummary: note.summary,
          sampleNotes: note.keyPoints.slice(0, 3),
          sampleFormulas: note.formulas.slice(0, 3),
          sampleMcqs: [],
          sampleQa: {
            question: note.importantQuestions[0] || `What are the main takeaways of ${note.title}?`,
            answer: note.keyPoints[0] || note.summary,
          },
          lockedFullResourceLabel:
            'Sign in to your Student Dashboard to access full chapter quizzes, solved PYQs, and bilingual Doubt Saathi AI.',
        });
      }
      if (previews.length >= 4) break;
    }
  }

  return previews;
}

const CLASS_DESCRIPTIONS: Record<number, { headline: string; description: string; outcomes: string[]; tips: string[] }> = {
  1: {
    headline: 'Class 1 Primary Foundation — Counting, Phonics & Everyday Science',
    description:
      'Gentle visual lessons for Class 1 covering 1–100 numbers, simple addition and subtraction, shapes, English phonics, Hindi matras, and environmental awareness.',
    outcomes: ['Count and write numbers 1 to 100 with Tens & Ones', 'Perform single & two-digit addition/subtraction', 'Read short English & Hindi sentences with vowel/matra accuracy'],
    tips: ['Practice 10 minutes of number bonds daily using everyday objects', 'Read one short picture story aloud each evening', 'Revise shape names by spotting triangles, squares, and circles at home'],
  },
  2: {
    headline: 'Class 2 Foundation — Place Value, Tables, Grammar & Plants',
    description:
      'Structured Class 2 notes and sample quizzes covering 3-digit numbers, metric units (m, cm, kg, g), multiplication tables 2–12, and basic Science/EVS concepts.',
    outcomes: ['Expand 3-digit numbers into Hundreds, Tens & Ones', 'Identify Even & Odd numbers and convert m/cm and kg/g', 'Distinguish herbs, shrubs, trees, climbers, and basic grammar rules'],
    tips: ['Revise tables from 2 to 10 in short 5-minute rounds', 'Always check the ones digit when identifying Even vs Odd numbers', 'Practice writing clean metric units beside every measurement answer'],
  },
  3: {
    headline: 'Class 3 Explorer — Multiplication, Division, Fractions & Water Cycle',
    description:
      'Clear bilingual previews for Class 3 Mathematics, Science, English, Hindi, and GK covering division verification, states of water, and basic geometry.',
    outcomes: ['Solve multi-digit multiplication & check division using Quotient/Remainder', 'Understand fractions of shapes and collections', 'Explain states of water, evaporation, and condensation clearly'],
    tips: ['Verify every division sum with Dividend = Divisor × Quotient + Remainder', 'Draw neat labelled sketches for Science topics like water cycle', 'Solve 5 word problems daily to build reading comprehension in Maths'],
  },
  4: {
    headline: 'Class 4 Explorer — Perimeter, Area, Nutrients & Grammar',
    description:
      'Class 4 study notes, formulas, and sample MCQs designed to strengthen perimeter calculations, multi-digit arithmetic, balanced diet concepts, and sentence grammar.',
    outcomes: ['Compute perimeters of rectangles, squares & triangles', 'Compare fractions, decimals introduction & time conversions', 'Classify carbohydrates, proteins, fats, vitamins & minerals'],
    tips: ['Never confuse Perimeter (boundary) with Area (inside surface)', 'Make a two-column chart of food nutrients and their natural sources', 'Review clock and calendar conversions once every week'],
  },
  5: {
    headline: 'Class 5 Primary Bridge — Fractions, Percentage, Volume & Seeds',
    description:
      'Bridge primary school into middle school with Class 5 NCERT-aligned previews on equivalent fractions, area/volume, profit-loss basics, and plant biology.',
    outcomes: ['Convert between fractions, decimals & basic percentages', 'Calculate rectangle areas, angles, and cuboid volume basics', 'Explain seed germination conditions and dispersal methods'],
    tips: ['Sketch a quick grid whenever comparing unlike fractions', 'Write exact square units (cm², m²) in every area problem', 'Practice 10 mixed MCQs weekly for Sainik/Navodaya/Olympiad readiness'],
  },
  6: {
    headline: 'Class 6 Middle School — Integers, Algebra Foundation & Electricity',
    description:
      'Comprehensive Class 6 chapter previews introducing negative integers, ratios, basic algebraic expressions, electric circuits, magnets, and ancient Indian history.',
    outcomes: ['Compare integers and solve ratio & proportion problems', 'Formulate simple algebraic expressions from word statements', 'Distinguish conductors, insulators, closed circuits & magnetic poles'],
    tips: ['Use a quick number line sketch whenever adding or subtracting negative integers', 'Keep units identical before simplifying any ratio (a : b)', 'Build a clean symbol table for bulbs, switches, cells, and wires'],
  },
  7: {
    headline: 'Class 7 Middle School — Linear Equations, Triangles & Acids-Bases',
    description:
      'Class 7 study notes, formulas, and sample practice MCQs covering simple linear equations, triangle properties, simple interest, acids/bases, and heat transfer.',
    outcomes: ['Solve one-variable equations accurately via transposition', 'Apply Angle Sum (180°), Exterior Angle & Pythagoras theorems', 'Differentiate conduction, convection, radiation & neutralization reactions'],
    tips: ['Flip +/− and ×/÷ carefully whenever transposing terms across "="', 'Draw and label triangle vertices before calculating missing angles', 'Memorize common natural acids (citric, lactic, formic) with examples'],
  },
  8: {
    headline: 'Class 8 Scholars — Algebraic Identities, Mensuration & Force-Pressure',
    description:
      'Pre-board Class 8 previews covering (a+b)², (a-b)², cylinder/trapezium mensuration, force and pressure numericals, and crop/microorganism biology.',
    outcomes: ['Factorize polynomials quickly using standard algebraic identities', 'Compute TSA, CSA & volume of cylinders, cubes, cuboids & trapeziums', 'Apply P = F / A and fluid/friction principles to real-world numericals'],
    tips: ['Convert cm and metres to one consistent unit in step 1 of mensuration', 'Write all 4 standard algebraic identities on an A4 formula sheet', 'Practice 3 numericals daily from mensuration and direct/inverse proportion'],
  },
  9: {
    headline: 'Class 9 Secondary Foundation — Motion, Atoms, Polynomials & History',
    description:
      'Strong Class 9 foundation previews across Mathematics, Science (Physics/Chemistry/Biology), Social Science, and Languages for CBSE & State Boards.',
    outcomes: ['Master polynomials, coordinate geometry & Euclid/triangle theorems', 'Derive and apply Newton’s Laws of Motion, gravitation & mole concept', 'Analyze cell organelles, tissues & modern world history timelines'],
    tips: ['Connect Class 9 Science formulas with units (SI units) right from day one', 'Practice free-body force diagrams and v-t graphs for Motion chapters', 'Attempt 15–20 chapter MCQs immediately after finishing revision notes'],
  },
  10: {
    headline: 'Class 10 Board Exam Hub — Quadratic Equations, Light Optics & PYQs',
    description:
      'High-yield Class 10 Board study previews featuring Quadratic Equations, Trigonometry, Light Reflection & Refraction, Life Processes, and Nationalism in India.',
    outcomes: ['Apply quadratic formula, discriminant nature & trigonometric identities', 'Solve concave/convex mirror and lens numericals with sign convention', 'Master chemical equations, human physiology & 5-mark board answer framing'],
    tips: ['Always apply New Cartesian Sign Convention before substituting u, v, f', 'Write balanced state symbols in Chemistry equations for full board credit', 'Review board timelines and underline key terms in 3-mark/5-mark answers'],
  },
  11: {
    headline: 'Class 11 Senior Secondary — Science, Commerce & Arts Foundation',
    description:
      'Stream-specific Class 11 previews covering Physics, Chemistry, Maths, Biology, Accountancy, Business Studies, Economics, History, and Political Science.',
    outcomes: ['Build calculus, vector mechanics & atomic/thermodynamic foundations (Science)', 'Master Double Entry Golden Rules, Journal, Ledger & Demand Theory (Commerce)', 'Analyze constitutional principles, world history & physical geography (Arts)'],
    tips: ['Derive physics/maths formulas once by hand rather than rote memorization', 'Maintain clean Dr./Cr. narration formats in Accountancy journals', 'Connect Class 11 basics directly to Class 12 & entrance exam topics'],
  },
  12: {
    headline: 'Class 12 Senior Board & Entrance — Electrostatics, Solutions, Accounts & Arts',
    description:
      'Board-focused Class 12 chapter previews across Science, Commerce, and Arts streams featuring Electrostatics & Gauss Law, Solutions, Accountancy, and Macroeconomics.',
    outcomes: ['Solve Gauss Law, optics, electrochemistry & calculus board problems', 'Analyze National Income (NNP_FC), Partnership Ratios & Management Principles', 'Structure high-scoring 5-mark & case-study answers across CBSE & State Boards'],
    tips: ['Draw labelled Gaussian surfaces, ray diagrams, and economic curves neatly', 'Never omit the van’t Hoff factor (i) in Solutions colligative numericals', 'Quote key lines directly in Commerce & Humanities case-study questions'],
  },
};

export const PUBLIC_CLASS_CATALOG: PublicClassOverview[] = CLASS_THEMES.map((theme) => {
  const c = theme.classNum;
  const info = CLASS_DESCRIPTIONS[c];
  const chapters =
    c <= 8 ? CLASS_1_TO_8_CHAPTERS[c] || [] : buildSeniorClassPreviewChapters(c);

  const streams =
    c >= 11
      ? [
          {
            name: 'Science Stream',
            subjects: getSubjectsForClass(c, 'Science'),
          },
          {
            name: 'Commerce Stream',
            subjects: getSubjectsForClass(c, 'Commerce'),
          },
          {
            name: 'Arts / Humanities Stream',
            subjects: getSubjectsForClass(c, 'Arts'),
          },
        ]
      : undefined;

  return {
    classNum: c,
    slug: `/class-${c}`,
    label: theme.label,
    stage: theme.stage,
    accentBg: theme.accentBg,
    heroGradient: theme.heroGradient,
    accentText: theme.accentText,
    headline: info.headline,
    description: info.description,
    subjects: getSubjectsForClass(c),
    streams,
    learningOutcomes: info.outcomes,
    studyTips: info.tips,
    chapters,
  };
});

export function getPublicClassByNum(classNum: number): PublicClassOverview | undefined {
  return PUBLIC_CLASS_CATALOG.find((item) => item.classNum === classNum);
}

export const PUBLIC_SAMPLE_MCQS: Array<PublicSampleMcq & { classLabel: string; subject: string }> = [
  {
    id: 'sample-mcq-1',
    classLabel: 'Class 10',
    subject: 'Science (Physics)',
    question: 'A concave mirror produces a real, inverted image of the same size when the object is placed at:',
    options: ['Focus (F)', 'Centre of Curvature (C)', 'Between P and F', 'Infinity'],
    correctIndex: 1,
    explanation: 'When the object sits at the Centre of Curvature (C), a concave mirror forms a real, inverted image of identical size at C.',
  },
  {
    id: 'sample-mcq-2',
    classLabel: 'Class 10',
    subject: 'Mathematics',
    question: 'For the quadratic equation ax² + bx + c = 0 (a ≠ 0), if Discriminant D = b² - 4ac = 0, then the roots are:',
    options: ['Two distinct real roots', 'Two equal real roots', 'No real roots', 'Always zero'],
    correctIndex: 1,
    explanation: 'When D = 0, the quadratic formula simplifies to x = -b / (2a), giving two equal real roots.',
  },
  {
    id: 'sample-mcq-3',
    classLabel: 'Class 12',
    subject: 'Physics',
    question: 'What is the electric field inside a uniformly charged thin spherical shell?',
    options: ['q / (4πε₀R²)', 'Zero everywhere inside', 'Infinite at centre', 'Proportional to r²'],
    correctIndex: 1,
    explanation: 'By Gauss’s Law, a Gaussian surface drawn inside the hollow charged shell encloses zero charge (q_enclosed = 0), so E = 0.',
  },
  {
    id: 'sample-mcq-4',
    classLabel: 'Class 12',
    subject: 'Commerce (Accountancy)',
    question: 'According to the Golden Rules of Accounting, "Debit all expenses and losses, Credit all incomes and gains" applies to:',
    options: ['Personal Account', 'Real Account', 'Nominal Account', 'Suspense Account'],
    correctIndex: 2,
    explanation: 'Nominal Accounts record temporary revenue, expense, gain, and loss items closed into Trading/P&L Account.',
  },
  {
    id: 'sample-mcq-5',
    classLabel: 'Class 8',
    subject: 'Mathematics',
    question: 'How many litres of water fill a cubical tank of volume 1.5 m³?',
    options: ['150 Litres', '1000 Litres', '1500 Litres', '15000 Litres'],
    correctIndex: 2,
    explanation: 'Since 1 m³ = 1000 Litres, 1.5 m³ = 1.5 × 1000 = 1500 Litres.',
  },
  {
    id: 'sample-mcq-6',
    classLabel: 'Class 5',
    subject: 'Mathematics',
    question: 'Which of the following fractions is equivalent to 3/4?',
    options: ['6/12', '9/12', '12/9', '4/3'],
    correctIndex: 1,
    explanation: 'Multiplying numerator and denominator of 3/4 by 3 yields (3×3)/(4×3) = 9/12.',
  },
];

export const PUBLIC_ARTICLES: PublicEducationalArticle[] = [
  {
    id: 'art-board-strategy',
    slug: 'board-exam-95-percent-ncert-strategy',
    category: 'Board Exam Guide',
    targetClasses: 'Classes 9–12',
    readMinutes: 5,
    title: 'How to Score 95%+ in Class 10 & Class 12 Board Exams with NCERT Mastery',
    summary:
      'A practical step-by-step study framework combining line-by-line NCERT revision, formula sheets, timed MCQs, and structured answer presentation.',
    sections: [
      {
        heading: '1. Start with NCERT Definitions, Diagrams & Intext Examples',
        paragraphs: [
          'Across CBSE and major State Boards including Bihar, JAC, UP, MP, and Rajasthan, over 80% of conceptual and competency questions are anchored directly in textbook paragraphs, diagrams, and in-text solved examples.',
          'Rather than jumping across five reference guides at once, read each chapter section carefully and write a one-page formula and keyword sheet in your own words.',
        ],
        bullets: [
          'Underline scientific terms, laws, and historical years as you read.',
          'Practice drawing labelled ray diagrams, circuit schematics, and biology figures twice by hand.',
          'Solve every worked example before attempting exercise back-questions.',
        ],
      },
      {
        heading: '2. Structure 3-Mark and 5-Mark Board Answers Clearly',
        paragraphs: [
          'Examiners check hundreds of answer booklets quickly. Clear numbering, formula boxes, and stated SI units make full-mark steps unmistakable.',
          'For numericals, always follow the 4-line template: Given Values → Governing Formula → Substitution → Final Answer with Units.',
        ],
      },
    ],
  },
  {
    id: 'art-quadratic-demo',
    slug: 'free-demo-lesson-quadratic-equations',
    category: 'Free Demo Lesson',
    targetClasses: 'Class 10 Maths',
    readMinutes: 4,
    title: 'Free Demo Lesson: Quadratic Equations & Discriminant Nature Explained',
    summary:
      'Learn how to identify a quadratic equation, compute the discriminant D = b² - 4ac, and predict the nature of roots before solving.',
    sections: [
      {
        heading: 'Standard Form & Coefficient Identification',
        paragraphs: [
          'Any polynomial equation reducible to ax² + bx + c = 0, where a, b, c are real numbers and a ≠ 0, is a quadratic equation.',
          'Before applying any formula, rearrange all terms to the left-hand side so that a, b, and c keep their exact + or − signs.',
        ],
        bullets: [
          'D = b² - 4ac > 0 → Two distinct real roots.',
          'D = b² - 4ac = 0 → Two equal real roots (x = -b / 2a).',
          'D = b² - 4ac < 0 → No real roots exist.',
        ],
      },
      {
        heading: 'Worked Example: Find k for Equal Roots in 2x² + kx + 3 = 0',
        paragraphs: [
          'Comparing with ax² + bx + c = 0 gives a = 2, b = k, c = 3. For equal real roots, D = 0, so k² - 4(2)(3) = 0 → k² = 24 → k = ±2√6.',
        ],
      },
    ],
  },
  {
    id: 'art-light-optics-demo',
    slug: 'free-demo-lesson-light-reflection-refraction',
    category: 'Free Demo Lesson',
    targetClasses: 'Class 10 Science',
    readMinutes: 5,
    title: 'Free Demo Lesson: Spherical Mirrors, Lens Power & Sign Convention',
    summary:
      'Master mirror formula 1/v + 1/u = 1/f, lens formula 1/v - 1/u = 1/f, and New Cartesian Sign Conventions without sign mistakes.',
    sections: [
      {
        heading: 'New Cartesian Sign Convention Checklist',
        paragraphs: [
          'Measure every distance from the Pole (P) of a mirror or Optical Centre (O) of a lens. Object distance u is always negative when the object sits on the left.',
          'For a concave mirror and concave lens, focal length f is negative (−). For a convex mirror and convex lens, focal length f is positive (+).',
        ],
        bullets: [
          'Mirror Formula: 1/v + 1/u = 1/f  |  Magnification m = -v / u',
          'Lens Formula: 1/v - 1/u = 1/f  |  Magnification m = v / u',
          'Lens Power: P = 1 / f (only when f is converted into metres), unit Dioptre (D).',
        ],
      },
    ],
  },
  {
    id: 'art-stream-guide',
    slug: 'class-11-12-stream-selection-science-commerce-arts',
    category: 'Academic Roadmap',
    targetClasses: 'Classes 10–12',
    readMinutes: 4,
    title: 'Class 11 & 12 Stream Roadmap: Science, Commerce & Arts Subjects Explained',
    summary:
      'An objective overview of subject combinations across Science, Commerce, and Humanities in Classes 11–12 to help students plan their study schedule.',
    sections: [
      {
        heading: 'Choosing Between Science, Commerce & Humanities',
        paragraphs: [
          'Class 11 marks a major shift from general school subjects into specialized streams. Students should choose subjects aligned with daily curiosity and long-term academic comfort rather than peer pressure.',
        ],
        bullets: [
          'Science: Physics, Chemistry, Mathematics (PCM) or Biology (PCB), Computer Science, English.',
          'Commerce: Accountancy, Business Studies, Economics, Applied or Core Mathematics, Entrepreneurship.',
          'Arts / Humanities: History, Political Science, Geography, Economics, Sociology, Psychology, Languages.',
        ],
      },
    ],
  },
  {
    id: 'art-formula-revision',
    slug: 'active-formula-revision-classes-1-to-12',
    category: 'Study Method',
    targetClasses: 'Classes 1–12',
    readMinutes: 3,
    title: 'Smart Formula Revision: Why Short Active Recall Beats Passive Re-Reading',
    summary:
      'How spending 15 minutes testing yourself on chapter formulas and flashcards builds stronger exam memory than hours of passive reading.',
    sections: [
      {
        heading: 'The 3-Pass Active Recall Cycle',
        paragraphs: [
          'Simply looking at highlighted notes creates an illusion of mastery. Closing the book and writing down formulas or solving 5 MCQs forces the brain to retrieve knowledge actively.',
        ],
        bullets: [
          'Day 1: Read chapter notes and solve 2 worked examples per formula.',
          'Day 3: Write all chapter formulas from memory and check missed signs/units.',
          'Day 7: Complete 10 timed MCQs to solidify speed under exam pressure.',
        ],
      },
    ],
  },
  {
    id: 'art-primary-middle-foundation',
    slug: 'building-strong-maths-science-habits-classes-1-to-8',
    category: 'Foundation Learning',
    targetClasses: 'Classes 1–8',
    readMinutes: 4,
    title: 'Building Strong Maths & Science Foundations in Classes 1 to 8',
    summary:
      'Why mastering place value, fractions, ratios, algebraic thinking, and everyday scientific observation early makes Classes 9–12 effortless.',
    sections: [
      {
        heading: 'Core Milestones Across Primary and Middle School',
        paragraphs: [
          'Nearly every difficulty students face in Class 9 or 10 stems from small gaps in fractions (Class 5), integer signs (Class 6), linear equations (Class 7), or algebraic identities (Class 8).',
          `Our Class 1–8 curriculum breaks ${CLASS_1_TO_5_AND_EXTRA_FORMULAS.length}+ core chapter formulas into plain English and Hindi explanations with everyday examples.`,
        ],
      },
    ],
  },
];
