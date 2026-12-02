import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookmarkCheck,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Crown,
  Download,
  FileCheck2,
  Flame,
  FlaskConical,
  GraduationCap,
  Newspaper,
  Pin,
  Plus,
  RefreshCw,
  Shapes,
  Sparkles,
  Target,
  Trash2,
  Volume2,
  Zap,
} from 'lucide-react';
import type {
  ClassTheme,
  FeatureDeepLink,
  LanguageMode,
  StudentAccount,
} from '../types.ts';

export type PremiumTwelveToolId =
  | 'rank_predictor'
  | 'viva_lab'
  | 'topper_writing'
  | 'omr_sim'
  | 'si_converter'
  | 'solid_geometry'
  | 'assertion_reason'
  | 'audio_glossary'
  | 'scholarship_hub'
  | 'blitz_60s'
  | 'pinboard'
  | 'merit_card';

interface PremiumTopTwelveSuiteProps {
  classTheme: ClassTheme;
  student: StudentAccount;
  language?: LanguageMode;
  onChangeLanguage?: (lang: LanguageMode) => void;
  onEarnCoins: (amount: number) => void;
  deepLink?: FeatureDeepLink | null;
}

const TOOL_TABS: Array<{
  id: PremiumTwelveToolId;
  title: string;
  titleHi: string;
  icon: typeof Crown;
}> = [
  { id: 'rank_predictor', title: '1. Board Rank Predictor', titleHi: '1. बोर्ड रैंक प्रेडिक्टर', icon: Target },
  { id: 'omr_sim', title: '2. Live OMR Simulator', titleHi: '2. असली OMR अभ्यास', icon: ClipboardCheck },
  { id: 'viva_lab', title: '3. Practical Viva Lab', titleHi: '3. प्रैक्टिकल वाइवा लैब', icon: FlaskConical },
  { id: 'topper_writing', title: '4. Topper Answer Guide', titleHi: '4. टॉपर उत्तर-लेखन गाइड', icon: FileCheck2 },
  { id: 'solid_geometry', title: '5. 3D Mensuration SVG', titleHi: '5. 3D क्षेत्रमिति विज़ुअल', icon: Shapes },
  { id: 'si_converter', title: '6. SI Unit Converter', titleHi: '6. SI मात्रक कन्वर्टर', icon: Calculator },
  { id: 'assertion_reason', title: '7. Assertion-Reason Lab', titleHi: '7. अभिकथन-कारण लैब', icon: Compass },
  { id: 'audio_glossary', title: '8. Voice Glossary Lab', titleHi: '8. उच्चारण व शब्दावली', icon: Volume2 },
  { id: 'scholarship_hub', title: '9. Scholarships & GK', titleHi: '9. छात्रवृत्ति और करेंट अफेयर्स', icon: Newspaper },
  { id: 'blitz_60s', title: '10. 60s Rapid Blitz', titleHi: '10. 60-सेकंड रैपिड क्विज़', icon: Zap },
  { id: 'pinboard', title: '11. Mistake & Formula Pin', titleHi: '11. गलती सुधार पिनबोर्ड', icon: Pin },
  { id: 'merit_card', title: '12. Merit Certificate', titleHi: '12. प्रगति प्रमाण-पत्र', icon: Award },
];

const VIVA_DATA = [
  {
    subject: 'Physics',
    q: 'Why is the jockey gently touched and not dragged along the meter bridge wire?',
    qHi: 'मीटर ब्रिज के तार पर जॉकी को रगड़ने के बजाय हल्के से क्यों छुआया जाता है?',
    ans: 'Dragging changes the uniform cross-sectional area of the wire, altering resistance per unit length and causing null-point error.',
    ansHi: 'तार पर रगड़ने से तार का अनुप्रस्थ काट क्षेत्रफल असमान हो जाता है, जिससे प्रति एकांक लंबाई प्रतिरोध बदल जाता है और पाठ्यांक गलत आता है।',
  },
  {
    subject: 'Physics',
    q: 'What is Least Count of a Vernier Callipers and Screw Gauge?',
    qHi: 'वर्नियर कैलिपर्स और स्क्रू गेज का अल्पतमांक (Least Count) कितना होता है?',
    ans: 'Standard Vernier Callipers LC = 0.01 cm (0.1 mm). Standard Screw Gauge LC = 0.001 cm (0.01 mm).',
    ansHi: 'मानक वर्नियर कैलिपर्स का अल्पतमांक = 0.01 सेमी (0.1 मिमी) तथा स्क्रू गेज का अल्पतमांक = 0.001 सेमी (0.01 मिमी) होता है।',
  },
  {
    subject: 'Chemistry',
    q: 'Why is dilute H₂SO₄ added during KMnO₄ vs Oxalic Acid titration instead of HCl or HNO₃?',
    qHi: 'KMnO₄ बनाम ऑक्सैलिक अम्ल अनुमापन में HCl या HNO₃ के बजाय तनु H₂SO₄ क्यों मिलाते हैं?',
    ans: 'HCl reacts with KMnO₄ liberating Cl₂ gas, while HNO₃ itself acts as a strong oxidising agent. Dilute H₂SO₄ provides H⁺ without interfering.',
    ansHi: 'HCl, KMnO₄ से क्रिया करके Cl₂ गैस बनाता है और HNO₃ स्वयं ऑक्सीकारक है, जबकि तनु H₂SO₄ बिना बाधा के H⁺ आयन प्रदान करता है।',
  },
  {
    subject: 'Chemistry',
    q: 'Why does KMnO₄ act as a self-indicator in redox titrations?',
    qHi: 'रेडॉक्स अनुमापन में KMnO₄ स्व-सूचक (Self-indicator) का कार्य क्यों करता है?',
    ans: 'Dark purple MnO₄⁻ ions reduce to colourless Mn²⁺; the very first excess drop turns the solution permanently pale pink at the end point.',
    ansHi: 'गहरे बैंगनी MnO₄⁻ आयन रंगहीन Mn²⁺ में अपचयित होते हैं; अंत बिंदु पर एक अतिरिक्त बूंद हल्का गुलाबी रंग दे देती है।',
  },
  {
    subject: 'Biology',
    q: 'Why is safranin used while preparing a temporary peel mount of leaf stomata?',
    qHi: 'पत्ती के रंध्र (Stomata) की अस्थायी स्लाइड बनाते समय सैफ्रेनिन अभिरंजक क्यों डालते हैं?',
    ans: 'Safranin stains lignin/cell walls pinkish-red so guard cells, epidermal cells, and stomatal pores stand out clearly under the microscope.',
    ansHi: 'सैफ्रेनिन कोशिका भित्ति को गुलाबी-लाल रंग देता है जिससे सूक्ष्मदर्शी में रक्षक कोशिकाएँ और रंध्र स्पष्ट दिखाई देते हैं।',
  },
];

const OMR_BANK = [
  {
    id: 'omr-1',
    q: 'SI unit of electric power is:',
    qHi: 'विद्युत शक्ति का SI मात्रक क्या है?',
    opts: ['Joule (जूल)', 'Watt (वाट)', 'Volt (वोल्ट)', 'Ampere (एम्पियर)'],
    ans: 1,
  },
  {
    id: 'omr-2',
    q: 'Which gas turns lime water milky?',
    qHi: 'कौन सी गैस चूने के पानी को दूधिया कर देती है?',
    opts: ['O₂', 'N₂', 'CO₂', 'H₂'],
    ans: 2,
  },
  {
    id: 'omr-3',
    q: 'Discriminant of x² - 5x + 6 = 0 is:',
    qHi: 'समीकरण x² - 5x + 6 = 0 का विविक्तकर (D) है:',
    opts: ['1', '49', '-1', '0'],
    ans: 0,
  },
  {
    id: 'omr-4',
    q: 'pH of pure neutral water at 25°C is:',
    qHi: '25°C पर शुद्ध उदासीन जल का pH मान होता है:',
    opts: ['5', '7', '9', '14'],
    ans: 1,
  },
  {
    id: 'omr-5',
    q: 'Powerhouse of the eukaryotic cell is:',
    qHi: 'कोशिका का ऊर्जा घर (Powerhouse) किसे कहते हैं?',
    opts: ['Ribosome', 'Golgi Body', 'Mitochondria', 'Lysosome'],
    ans: 2,
  },
  {
    id: 'omr-6',
    q: 'Value of sin 30° + cos 60° equals:',
    qHi: 'sin 30° + cos 60° का मान बराबर है:',
    opts: ['0', '0.5', '1', '√3'],
    ans: 2,
  },
  {
    id: 'omr-7',
    q: 'Which mirror always forms a virtual, erect & diminished image?',
    qHi: 'कौन सा दर्पण सदैव आभासी, सीधा व छोटा प्रतिबिंब बनाता है?',
    opts: ['Concave (अवतल)', 'Convex (उत्तल)', 'Plane (समतल)', 'Parabolic'],
    ans: 1,
  },
  {
    id: 'omr-8',
    q: 'Champaran Satyagraha took place in which year?',
    qHi: 'चंपारण सत्याग्रह किस वर्ष हुआ था?',
    opts: ['1915', '1917', '1920', '1930'],
    ans: 1,
  },
];

const ASSERTION_BANK = [
  {
    id: 'ar-1',
    subject: 'Physics',
    A: 'A convex mirror is used as a rear-view mirror in automobiles.',
    AHi: 'वाहनों में पश्च-दृश्य दर्पण के रूप में उत्तल दर्पण का उपयोग किया जाता है।',
    R: 'A convex mirror always forms a virtual, erect, and diminished image giving a wider field of view.',
    RHi: 'उत्तल दर्पण सदैव आभासी, सीधा तथा छोटा प्रतिबिंब बनाता है जिससे दृश्य क्षेत्र विस्तृत होता है।',
    correct: 0,
    exp: 'Both A and R are true, and R is the exact optical reason why drivers get a wider rear view.',
    expHi: 'A और R दोनों सत्य हैं तथा R, A की सही व्याख्या करता है।',
  },
  {
    id: 'ar-2',
    subject: 'Chemistry',
    A: 'Silver articles turn black after prolonged exposure to air.',
    AHi: 'चाँदी की वस्तुएँ लंबे समय तक हवा में रहने पर काली पड़ जाती हैं।',
    R: 'Silver reacts with hydrogen sulphide in air to form a thin coating of black Ag₂S.',
    RHi: 'चाँदी वायु में मौजूद हाइड्रोजन सल्फाइड से अभिक्रिया करके काले रंग की Ag₂S परत बनाती है।',
    correct: 0,
    exp: 'Silver tarnishes due to formation of Silver Sulphide (Ag₂S) rather than oxide.',
    expHi: 'चाँदी पर Ag₂S (सिल्वर सल्फाइड) की परत बनने से वह काली पड़ती है।',
  },
  {
    id: 'ar-3',
    subject: 'Mathematics',
    A: 'The equation x² + 4x + 5 = 0 has no real roots.',
    AHi: 'समीकरण x² + 4x + 5 = 0 का कोई वास्तविक मूल नहीं है।',
    R: 'For ax² + bx + c = 0, when discriminant b² - 4ac > 0, roots are imaginary.',
    RHi: 'द्विघात समीकरण ax² + bx + c = 0 के लिए जब विविक्तकर b² - 4ac > 0 होता है, तो मूल काल्पनिक होते हैं।',
    correct: 2,
    exp: 'A is true (D = 16 - 20 = -4 < 0), but R is false because D > 0 gives real distinct roots, not imaginary!',
    expHi: 'A सत्य है (D = -4 < 0), परन्तु R असत्य है क्योंकि D > 0 होने पर मूल वास्तविक व भिन्न होते हैं।',
  },
  {
    id: 'ar-4',
    subject: 'Biology',
    A: 'Rings of cartilage are present in the human trachea (windpipe).',
    AHi: 'मानव श्वासनली (Trachea) में उपास्थि (Cartilage) के वलय पाए जाते हैं।',
    R: 'They ensure that the air-passage does not collapse when there is less air in it.',
    RHi: 'ये सुनिश्चित करते हैं कि वायु कम होने पर श्वास नली चिपके या बंद न हो।',
    correct: 0,
    exp: 'C-shaped hyaline cartilage rings keep the airway open continuously during breathing cycles.',
    expHi: 'C-आकार के उपास्थि वलय श्वसन के दौरान वायु मार्ग को सदैव खुला रखते हैं।',
  },
];

const GLOSSARY_WORDS = [
  { term: 'Photosynthesis', hi: 'प्रकाश-संश्लेषण', defEn: 'Process by which green plants convert CO₂ and water into glucose using chlorophyll and sunlight.', defHi: 'वह प्रक्रिया जिसमें हरे पौधे सूर्य के प्रकाश व क्लोरोफिल की मदद से CO₂ और जल से ग्लूकोज बनाते हैं।' },
  { term: 'Refraction of Light', hi: 'प्रकाश का अपवर्तन', defEn: 'Bending of light rays when passing obliquely from one transparent medium to another due to change in speed.', defHi: 'जब प्रकाश की किरण एक पारदर्शी माध्यम से दूसरे में तिरछी प्रवेश करती है तो वेग परिवर्तन के कारण मुड़ जाती है।' },
  { term: 'Stoichiometry', hi: 'रससमीकरणमिति', defEn: 'Calculation of relative quantities of reactants and products using balanced chemical equations.', defHi: 'संतुलित रासायनिक समीकरण के आधार पर अभिकारकों और उत्पादों की मात्रा की गणना।' },
  { term: 'Discriminant', hi: 'विविक्तकर (D = b² - 4ac)', defEn: 'Expression inside the quadratic formula determining whether roots are real, equal, or non-real.', defHi: 'द्विघात सूत्र का वह भाग जो बताता है कि मूल वास्तविक, समान या काल्पनिक हैं।' },
  { term: 'Electromagnetic Induction', hi: 'विद्युत-चुंबकीय प्रेरण', defEn: 'Production of induced EMF across a conductor whenever linked magnetic flux changes with time.', defHi: 'चुंबकीय फ्लक्स में परिवर्तन होने पर किसी चालक में प्रेरित विद्युत वाहक बल उत्पन्न होना।' },
  { term: 'Osmotic Pressure', hi: 'परासरण दाब (π = iCRT)', defEn: 'Minimum excess hydrostatic pressure applied on solution side to halt solvent osmosis across a semipermeable membrane.', defHi: 'अर्धपारगम्य झिल्ली से विलायक के परासरण को रोकने के लिए विलयन पर लगाया गया न्यूनतम अतिरिक्त दाब।' },
];

const BLITZ_QUESTIONS = [
  { q: 'Atomic number of Carbon (C) is?', qHi: 'कार्बन (C) का परमाणु क्रमांक क्या है?', opts: ['4', '6', '8', '12'], ans: 1 },
  { q: 'Value of g on Earth surface is approx?', qHi: 'पृथ्वी की सतह पर g का लगभग मान?', opts: ['6.67 m/s²', '9.8 m/s²', '3.14 m/s²', '1.6 m/s²'], ans: 1 },
  { q: 'Area of equilateral triangle of side a?', qHi: 'भुजा a वाले समबाहु त्रिभुज का क्षेत्रफल?', opts: ['(√3/4)a²', '½a²', '√3 a²', '3a'], ans: 0 },
  { q: 'Acid present in Lemon is?', qHi: 'नींबू में कौन सा अम्ल पाया जाता है?', opts: ['Acetic', 'Citric', 'Tartaric', 'Oxalic'], ans: 1 },
  { q: 'SI unit of Electric Charge is?', qHi: 'विद्युत आवेश का SI मात्रक है?', opts: ['Ohm', 'Volt', 'Coulomb', 'Tesla'], ans: 2 },
  { q: 'Sum of interior angles of a Pentagon?', qHi: 'पंचभुज के सभी अंतः कोणों का योग?', opts: ['360°', '540°', '720°', '180°'], ans: 1 },
];

const SCHOLARSHIPS_LIST = [
  {
    name: 'NMMS Scholarship (Class 8)',
    nameHi: 'NMMS छात्रवृत्ति (कक्षा 8)',
    amount: '₹12,000 / Year (Class 9–12)',
    eligibility: 'Class 8 students in Govt/Aided schools with 55%+ in Class 7.',
    eligibilityHi: 'सरकारी/सहायता प्राप्त विद्यालय के कक्षा 8 छात्र (कक्षा 7 में 55%+ अंक)।',
    portal: 'scholarships.gov.in (NSP)',
  },
  {
    name: 'INSPIRE-SHE Scholarship (Class 12 Science)',
    nameHi: 'INSPIRE विज्ञान छात्रवृत्ति (कक्षा 12)',
    amount: '₹80,000 / Year (5 Years)',
    eligibility: 'Top 1% students in Class 12 Board pursuing B.Sc / Integrated M.Sc.',
    eligibilityHi: 'कक्षा 12 बोर्ड में शीर्ष 1% विज्ञान विद्यार्थी (B.Sc/M.Sc में प्रवेश पर)।',
    portal: 'online-inspire.gov.in',
  },
  {
    name: 'Jharkhand e-Kalyan & Mukhyamantri Medha',
    nameHi: 'झारखंड ई-कल्याण एवं मुख्यमंत्री मेधा छात्रवृत्ति',
    amount: '₹12,000/yr + Fee Waiver',
    eligibility: 'JAC / Jharkhand domicile meritorious students from Class 8–12 & College.',
    eligibilityHi: 'झारखंड राज्य (JAC व अन्य बोर्ड) के मेधावी विद्यार्थियों के लिए।',
    portal: 'ekalyan.cgg.gov.in / jac.jharkhand.gov.in',
  },
  {
    name: 'CBSE Single Girl Child & Merit Scholarship',
    nameHi: 'CBSE एकल कन्या एवं मेधा छात्रवृत्ति',
    amount: '₹500 – ₹1,000 / Month',
    eligibility: 'Class 10 CBSE toppers with 60%+ marks continuing into Class 11–12.',
    eligibilityHi: 'कक्षा 10 CBSE में 60%+ अंक प्राप्त एकल कन्या छात्राओं के लिए।',
    portal: 'cbse.gov.in',
  },
];

export const PremiumTopTwelveSuite: React.FC<PremiumTopTwelveSuiteProps> = ({
  classTheme,
  student,
  language = 'en',
  onChangeLanguage,
  onEarnCoins,
  deepLink,
}) => {
  const [localLang, setLocalLang] = useState<'en' | 'hi'>(language === 'hi' ? 'hi' : 'en');
  useEffect(() => {
    setLocalLang(language === 'hi' ? 'hi' : 'en');
  }, [language]);
  const isHi = localLang === 'hi';

  const [activeSub, setActiveSub] = useState<PremiumTwelveToolId>('rank_predictor');

  useEffect(() => {
    if (deepLink?.subTool && TOOL_TABS.some((t) => t.id === deepLink.subTool)) {
      setActiveSub(deepLink.subTool as PremiumTwelveToolId);
    }
  }, [deepLink]);

  // 1. Rank predictor state
  const [marks, setMarks] = useState({ maths: 88, science: 86, sst: 84, hindi: 90, english: 87 });
  const totalMarks = marks.maths + marks.science + marks.sst + marks.hindi + marks.english;
  const pct = Number(((totalMarks / 500) * 100).toFixed(1));
  const projectedRankBand =
    pct >= 95 ? 'Top 1% Board Merit List' : pct >= 90 ? 'Top 5% District Honour' : pct >= 80 ? 'Distinction Tier (80%+)' : 'First Division Track';

  // 2. OMR Simulator
  const [omrAns, setOmrAns] = useState<Record<string, number>>({});
  const [omrLocked, setOmrLocked] = useState(false);
  const omrScore = OMR_BANK.filter((q) => omrAns[q.id] === q.ans).length;

  // 3. Viva Lab
  const [revealedViva, setRevealedViva] = useState<Record<number, boolean>>({});

  // 4. Topper writing mode
  const [writingView, setWritingView] = useState<'compare' | 'rubric'>('compare');

  // 5. 3D Geometry SVG
  const [shapeType, setShapeType] = useState<'cylinder' | 'cone' | 'sphere'>('cylinder');
  const [geoR, setGeoR] = useState(7);
  const [geoH, setGeoH] = useState(10);
  const geoStats = useMemo(() => {
    const pi = Math.PI;
    if (shapeType === 'cylinder') {
      const csa = 2 * pi * geoR * geoH;
      const tsa = 2 * pi * geoR * (geoR + geoH);
      const vol = pi * geoR * geoR * geoH;
      return { csa: csa.toFixed(1), tsa: tsa.toFixed(1), vol: vol.toFixed(1), formula: 'TSA = 2πr(r + h) | V = πr²h' };
    }
    if (shapeType === 'cone') {
      const l = Math.sqrt(geoR * geoR + geoH * geoH);
      const csa = pi * geoR * l;
      const tsa = pi * geoR * (geoR + l);
      const vol = (1 / 3) * pi * geoR * geoR * geoH;
      return { csa: csa.toFixed(1), tsa: tsa.toFixed(1), vol: vol.toFixed(1), formula: `l = √(r²+h²) = ${l.toFixed(1)} | V = ⅓πr²h` };
    }
    const tsa = 4 * pi * geoR * geoR;
    const vol = (4 / 3) * pi * geoR * geoR * geoR;
    return { csa: tsa.toFixed(1), tsa: tsa.toFixed(1), vol: vol.toFixed(1), formula: 'SA = 4πr² | V = (4/3)πr³' };
  }, [shapeType, geoR, geoH]);

  // 6. SI Unit Converter
  const [unitCat, setUnitCat] = useState<'length' | 'energy' | 'temp' | 'pressure'>('length');
  const [unitVal, setUnitVal] = useState(10);

  // 7. Assertion-Reason
  const [arChoices, setArChoices] = useState<Record<string, number>>({});

  // 8. Audio Glossary
  const [speakingTerm, setSpeakingTerm] = useState<string | null>(null);
  const speakText = (text: string, termKey: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = isHi ? 'hi-IN' : 'en-IN';
    utter.rate = 0.95;
    utter.onend = () => setSpeakingTerm(null);
    setSpeakingTerm(termKey);
    window.speechSynthesis.speak(utter);
  };

  // 10. 60s Rapid Blitz
  const [blitzActive, setBlitzActive] = useState(false);
  const [blitzSec, setBlitzSec] = useState(60);
  const [blitzIdx, setBlitzIdx] = useState(0);
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzDone, setBlitzDone] = useState(false);

  useEffect(() => {
    if (!blitzActive) return;
    const timer = setInterval(() => {
      setBlitzSec((s) => {
        if (s <= 1) {
          setBlitzActive(false);
          setBlitzDone(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [blitzActive]);

  // 11. Mistake & Formula Pinboard
  const [pins, setPins] = useState<Array<{ id: string; subject: string; text: string; mastered: boolean }>>(() => {
    try {
      const saved = localStorage.getItem('edusaathi_pinboard_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [
      { id: 'pin-1', subject: 'Physics', text: 'Mirror u is ALWAYS negative; Concave focal length f is negative.', mastered: false },
      { id: 'pin-2', subject: 'Chemistry', text: 'In Nernst Eq at 298 K: E = E° - (0.059/n) log Q.', mastered: true },
    ];
  });
  const [pinSub, setPinSub] = useState('Maths');
  const [pinText, setPinText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('edusaathi_pinboard_v1', JSON.stringify(pins));
    } catch {
      // ignore
    }
  }, [pins]);

  // 12. Merit Certificate Download
  const handleDownloadMeritSvg = () => {
    const safeName = (student.name || 'STUDENT').toUpperCase();
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
      <rect width="900" height="560" rx="28" fill="#0f172a"/>
      <rect x="24" y="24" width="852" height="512" rx="20" fill="none" stroke="#facc15" stroke-width="4"/>
      <text x="450" y="95" text-anchor="middle" fill="#facc15" font-size="22" font-family="Arial, sans-serif" font-weight="bold">EDUCATIONS SAATHI · HONOUR MERIT CERTIFICATE</text>
      <text x="450" y="160" text-anchor="middle" fill="#94a3b8" font-size="18" font-family="Arial, sans-serif">Awarded proudly to</text>
      <text x="450" y="230" text-anchor="middle" fill="#fde047" font-size="44" font-family="Arial, sans-serif" font-weight="bold">${safeName}</text>
      <text x="450" y="290" text-anchor="middle" fill="#e2e8f0" font-size="22" font-family="Arial, sans-serif">${student.board} · ${classTheme.label}</text>
      <text x="450" y="365" text-anchor="middle" fill="#38bdf8" font-size="20" font-family="Arial, sans-serif">Projected Target: ${pct}% · Streak: ${student.streakDays} Days · Coins: ${student.coins}</text>
      <text x="450" y="470" text-anchor="middle" fill="#94a3b8" font-size="15" font-family="Arial, sans-serif">Issued on ${new Date().toLocaleDateString('en-IN')} · Educations Saathi</text>
    </svg>`;
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Educations_Saathi_Merit_${safeName}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    onEarnCoins(15);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-amber-400/40 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold text-amber-300">
            <Crown className="w-4 h-4" />
            <span>{isHi ? '12+ प्रीमियम टॉपर्स स्पेशल फ़ीचर्स सूट' : '12+ PREMIUM TOPPERS SPECIAL SUITE'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            {isHi
              ? 'बोर्ड परीक्षा में 95%+ लाने वाले 12 स्मार्ट प्रीमियम टूल्स'
              : '12 High-Impact Board Mastery Tools · OMR, Viva, 3D SVG & Rank Predictor'}
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl">
            {isHi
              ? 'रैंक प्रेडिक्टर, लाइव OMR शीट, प्रैक्टिकल वाइवा, अभिकथन-कारण, 3D क्षेत्रमिति, वॉइस शब्दावली, छात्रवृत्ति और सर्टिफिकेट सब एक साथ।'
              : 'Built for CBSE, ICSE, JAC & all State Boards (Class 1–12) with instant English & Hindi switching.'}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/10 border border-white/20 shrink-0 self-start">
          {(['en', 'hi'] as const).map((lng) => (
            <button
              key={lng}
              type="button"
              onClick={() => {
                setLocalLang(lng);
                onChangeLanguage?.(lng);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                localLang === lng ? 'bg-amber-400 text-slate-950' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              {lng === 'en' ? 'English' : 'हिन्दी'}
            </button>
          ))}
        </div>
      </div>

      {/* 12-Feature Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {TOOL_TABS.map((t) => {
          const Icon = t.icon;
          const active = activeSub === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveSub(t.id)}
              className={`p-3 rounded-2xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                active
                  ? `${classTheme.accentBg} text-white border-transparent shadow-sm`
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-xs font-bold truncate">{isHi ? t.titleHi : t.title}</span>
            </button>
          );
        })}
      </div>

      {/* 1. BOARD RANK PREDICTOR */}
      {activeSub === 'rank_predictor' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              {isHi ? 'विषय-वार लक्ष्य अंक चुनें (500 में से)' : 'Adjust Expected Subject Marks (Out of 100 Each)'}
            </h3>
            {(
              [
                ['maths', isHi ? 'गणित (Mathematics)' : 'Mathematics'],
                ['science', isHi ? 'विज्ञान (Science / Physics-Chem)' : 'Science'],
                ['sst', isHi ? 'सामाजिक विज्ञान (Social Science)' : 'Social Science'],
                ['hindi', isHi ? 'हिन्दी (Hindi)' : 'Hindi'],
                ['english', isHi ? 'अंग्रेज़ी (English)' : 'English'],
              ] as const
            ).map(([key, label]) => (
              <div key={key} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span>{label}</span>
                  <span className="font-mono tabular-nums">{marks[key]} / 100</span>
                </div>
                <input
                  type="range"
                  min={33}
                  max={100}
                  value={marks[key]}
                  onChange={(e) => setMarks((prev) => ({ ...prev, [key]: Number(e.target.value) }))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>
            ))}
          </div>
          <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {isHi ? 'अनुमानित बोर्ड परिणाम' : 'Projected Board Result'}
              </p>
              <p className="text-4xl font-extrabold text-indigo-600 dark:text-amber-300 tabular-nums mt-1">
                {pct}%
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1">
                {totalMarks} / 500 · {projectedRankBand}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
              <p className="font-bold text-slate-800 dark:text-slate-200">
                {isHi ? '95%+ के लिए आवश्यक दैनिक लक्ष्य:' : 'Daily Focus Needed for 95%+:'}
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                {pct >= 95
                  ? isHi
                    ? 'आप मेरिट ज़ोन में हैं! रोज़ 1 पिछले वर्ष का पेपर हल करें।'
                    : 'Merit zone! Keep solving 1 Board PYQ daily & review mistakes.'
                  : isHi
                  ? `95% तक पहुँचने के लिए ${Math.max(1, 475 - totalMarks)} अतिरिक्त अंक चाहिए — रोज़ 25 MCQ और 2 दीर्घ उत्तर लिखें।`
                  : `Need +${Math.max(1, 475 - totalMarks)} marks across subjects. Do 25 timed MCQs + 2 long answers daily.`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 2. LIVE OMR SIMULATOR */}
      {activeSub === 'omr_sim' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {isHi ? 'लाइव बोर्ड OMR बबल शीट अभ्यास' : 'Interactive Board Exam OMR Bubble Sheet'}
              </h3>
              <p className="text-xs text-slate-500">
                {isHi ? 'सही गोला (A/B/C/D) भरें और फिर जांच करें।' : 'Darken bubbles A, B, C, or D carefully before locking your OMR sheet.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {!omrLocked ? (
                <button
                  type="button"
                  onClick={() => {
                    setOmrLocked(true);
                    onEarnCoins(omrScore * 10 + 10);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer"
                >
                  {isHi ? 'OMR लॉक करें और स्कोर देखें' : 'Lock & Evaluate OMR'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setOmrAns({});
                    setOmrLocked(false);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer"
                >
                  {isHi ? 'नई OMR शीट शुरू करें' : 'Reset OMR Sheet'}
                </button>
              )}
            </div>
          </div>

          {omrLocked && (
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800 text-sm font-bold text-emerald-800 dark:text-emerald-200">
              {isHi
                ? `OMR परिणाम: ${omrScore} / ${OMR_BANK.length} सही (${Math.round((omrScore / OMR_BANK.length) * 100)}%) · +${omrScore * 10 + 10} Coins अर्जित`
                : `OMR Result: ${omrScore} / ${OMR_BANK.length} Correct (${Math.round((omrScore / OMR_BANK.length) * 100)}%) · Earned +${omrScore * 10 + 10} Coins`}
            </div>
          )}

          <div className="space-y-3">
            {OMR_BANK.map((q, idx) => (
              <div
                key={q.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Q{idx + 1}. {isHi ? q.qHi : q.q}
                  </p>
                  <p className="text-xs text-slate-500">
                    {q.opts.map((o, oi) => `${['A', 'B', 'C', 'D'][oi]}) ${o}`).join('   ·   ')}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {(['A', 'B', 'C', 'D'] as const).map((letter, oi) => {
                    const picked = omrAns[q.id] === oi;
                    const isRight = omrLocked && q.ans === oi;
                    const isWrong = omrLocked && picked && q.ans !== oi;
                    return (
                      <button
                        key={letter}
                        type="button"
                        disabled={omrLocked}
                        onClick={() => setOmrAns((prev) => ({ ...prev, [q.id]: oi }))}
                        className={`w-10 h-10 rounded-full border-2 font-mono text-xs font-extrabold transition-all cursor-pointer ${
                          isRight
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : isWrong
                            ? 'bg-rose-600 border-rose-600 text-white'
                            : picked
                            ? 'bg-slate-900 dark:bg-amber-400 border-slate-900 dark:border-amber-400 text-white dark:text-slate-950'
                            : 'border-slate-400 text-slate-700 dark:text-slate-200 hover:border-indigo-500'
                        }`}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. PRACTICAL VIVA LAB */}
      {activeSub === 'viva_lab' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            {isHi ? 'बोर्ड प्रैक्टिकल परीक्षा (30 अंक) वाइवा प्रश्नोत्तरी' : 'Class 9–12 Board Practical Exam Viva Q&A Bank'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VIVA_DATA.map((item, idx) => {
              const open = !!revealedViva[idx];
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <span className="text-[11px] font-extrabold text-indigo-600 dark:text-indigo-400">
                      {item.subject} · Viva Q{idx + 1}
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {isHi ? item.qHi : item.q}
                    </p>
                    {open && (
                      <p className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
                        {isHi ? item.ansHi : item.ans}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setRevealedViva((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    className={`self-start px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                      open
                        ? 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100'
                        : `${classTheme.accentBg} text-white`
                    }`}
                  >
                    {open ? (isHi ? 'उत्तर छिपाएँ' : 'Hide Answer') : isHi ? 'सही वाइवा उत्तर देखें' : 'Reveal Examiner Answer'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. TOPPER ANSWER WRITING GUIDE */}
      {activeSub === 'topper_writing' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              {isHi ? 'बोर्ड परीक्षक को प्रभावित करने वाले उत्तर कैसे लिखें' : 'Topper Answer Presentation vs Average Copy'}
            </h3>
            <div className="flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setWritingView('compare')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${writingView === 'compare' ? `${classTheme.accentBg} text-white` : 'text-slate-600 dark:text-slate-300'}`}
              >
                {isHi ? 'उत्तर तुलना' : 'Copy Comparison'}
              </button>
              <button
                type="button"
                onClick={() => setWritingView('rubric')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${writingView === 'rubric' ? `${classTheme.accentBg} text-white` : 'text-slate-600 dark:text-slate-300'}`}
              >
                {isHi ? '5-अंक नियम' : '5-Mark Checklist'}
              </button>
            </div>
          </div>

          {writingView === 'compare' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl border border-rose-200 dark:border-rose-800 bg-rose-50/50 dark:bg-rose-950/25 space-y-2">
                <p className="text-xs font-extrabold text-rose-700 dark:text-rose-300">
                  {isHi ? 'सामान्य छात्र उत्तर (2.5 / 5 अंक)' : 'Average Student Copy (Gets 2.5 / 5 Marks)'}
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {isHi
                    ? 'एक लंबा पैराग्राफ बिना किसी हेडिंग, बिना रासायनिक समीकरण और बिना चित्र के लिखना। मुख्य शब्दों को रेखांकित न करना और मात्रक (Units) छोड़ देना।'
                    : 'Writes a dense paragraph with no headings, misses balanced equations, skips labelled diagrams, and omits SI units in numerical answers.'}
                </p>
              </div>
              <div className="p-5 rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/25 space-y-2">
                <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                  {isHi ? 'टॉपर उत्तर शैली (5 / 5 पूरे अंक)' : 'Board Topper Copy (Gets 5 / 5 Full Marks)'}
                </p>
                <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 list-disc pl-4">
                  <li>{isHi ? '1. स्पष्ट शीर्षक व 4–5 क्रमांकित बिंदु' : '1. Clear sub-heading + 4–5 numbered bullet points'}</li>
                  <li>{isHi ? '2. मुख्य शब्दों के नीचे पेंसिल से रेखांकन' : '2. Underline key scientific terms & dates with pencil'}</li>
                  <li>{isHi ? '3. बॉक्स में सूत्र और दाईं ओर पेंसिल से स्वच्छ चित्र' : '3. Boxed final formula/equation + neat pencil diagram'}</li>
                  <li>{isHi ? '4. हर संख्यात्मक उत्तर के अंत में सही SI मात्रक' : '4. Mandatory SI unit & sign convention check'}</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: isHi ? 'दिया है / सूत्र (1 अंक)' : 'Given + Formula (1 Mark)', detail: isHi ? 'सवाल में दिए मान पहले लिखें।' : 'List all given values & standard equation.' },
                { label: isHi ? 'सही गणना (2 अंक)' : 'Step Calculation (2 Marks)', detail: isHi ? 'हर चरण अलग पंक्ति में दिखाएँ।' : 'Show substitutions step-by-step clearly.' },
                { label: isHi ? 'चित्र / ग्राफ (1 अंक)' : 'Diagram / Ray Sketch (1 Mark)', detail: isHi ? 'तीर व नामकरण के साथ चित्र बनाएँ।' : 'Draw directional arrows & labels with pencil.' },
                { label: isHi ? 'SI मात्रक व निष्कर्ष (1 अंक)' : 'SI Unit + Boxed Result (1 Mark)', detail: isHi ? 'अंतिम उत्तर को बॉक्स में बंद करें।' : 'Box the numeric result with correct SI unit.' },
              ].map((step) => (
                <div key={step.label} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                  <p className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">{step.label}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{step.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 5. 3D MENSURATION SVG */}
      {activeSub === 'solid_geometry' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <svg viewBox="0 0 220 200" className="w-48 h-44">
              {shapeType === 'cylinder' && (
                <>
                  <ellipse cx="110" cy="45" rx={Math.min(70, geoR * 4.2)} ry="16" fill="#0ea5e9" fillOpacity="0.22" stroke="#0284c7" strokeWidth="2.5" />
                  <line x1={110 - Math.min(70, geoR * 4.2)} y1="45" x2={110 - Math.min(70, geoR * 4.2)} y2={45 + Math.min(115, geoH * 6)} stroke="#0284c7" strokeWidth="2.5" />
                  <line x1={110 + Math.min(70, geoR * 4.2)} y1="45" x2={110 + Math.min(70, geoR * 4.2)} y2={45 + Math.min(115, geoH * 6)} stroke="#0284c7" strokeWidth="2.5" />
                  <ellipse cx="110" cy={45 + Math.min(115, geoH * 6)} rx={Math.min(70, geoR * 4.2)} ry="16" fill="#0ea5e9" fillOpacity="0.32" stroke="#0284c7" strokeWidth="2.5" />
                </>
              )}
              {shapeType === 'cone' && (
                <>
                  <polygon
                    points={`110,${Math.max(20, 155 - Math.min(120, geoH * 6))} ${110 - Math.min(75, geoR * 4.5)},160 ${110 + Math.min(75, geoR * 4.5)},160`}
                    fill="#8b5cf6"
                    fillOpacity="0.22"
                    stroke="#7c3aed"
                    strokeWidth="2.5"
                  />
                  <ellipse cx="110" cy="160" rx={Math.min(75, geoR * 4.5)} ry="15" fill="#8b5cf6" fillOpacity="0.3" stroke="#7c3aed" strokeWidth="2.5" />
                </>
              )}
              {shapeType === 'sphere' && (
                <>
                  <circle cx="110" cy="100" r={Math.min(78, geoR * 4.8)} fill="#10b981" fillOpacity="0.22" stroke="#059669" strokeWidth="2.5" />
                  <ellipse cx="110" cy="100" rx={Math.min(78, geoR * 4.8)} ry="20" fill="none" stroke="#059669" strokeDasharray="4 4" strokeWidth="2" />
                </>
              )}
            </svg>
            <p className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 mt-2">{geoStats.formula}</p>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap gap-2">
              {(['cylinder', 'cone', 'sphere'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setShapeType(s)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold capitalize cursor-pointer ${
                    shapeType === s ? `${classTheme.accentBg} text-white` : 'border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>{isHi ? 'त्रिज्या (Radius r)' : 'Radius (r)'}</span>
                  <span className="font-mono tabular-nums">{geoR} cm</span>
                </div>
                <input type="range" min={2} max={16} value={geoR} onChange={(e) => setGeoR(Number(e.target.value))} className="w-full accent-indigo-600" />
              </div>
              {shapeType !== 'sphere' && (
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>{isHi ? 'ऊँचाई (Height h)' : 'Height (h)'}</span>
                    <span className="font-mono tabular-nums">{geoH} cm</span>
                  </div>
                  <input type="range" min={3} max={20} value={geoH} onChange={(e) => setGeoH(Number(e.target.value))} className="w-full accent-indigo-600" />
                </div>
              )}
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <p className="text-[11px] text-slate-500">CSA / Curved</p>
                <p className="text-base font-extrabold tabular-nums">{geoStats.csa} cm²</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <p className="text-[11px] text-slate-500">TSA / Total</p>
                <p className="text-base font-extrabold tabular-nums">{geoStats.tsa} cm²</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <p className="text-[11px] text-slate-500">Volume</p>
                <p className="text-base font-extrabold tabular-nums">{geoStats.vol} cm³</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. SI UNIT CONVERTER */}
      {activeSub === 'si_converter' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              {isHi ? 'भौतिकी व रसायन SI मात्रक कन्वर्टर' : 'Quick Science SI & CGS Unit Converter'}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(['length', 'energy', 'temp', 'pressure'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setUnitCat(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize cursor-pointer ${
                    unitCat === cat ? `${classTheme.accentBg} text-white` : 'border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <input
            type="number"
            value={unitVal}
            onChange={(e) => setUnitVal(Number(e.target.value) || 0)}
            className="w-full max-w-xs px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono font-bold"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {unitCat === 'length' &&
              [
                ['Metres (m)', `${unitVal} m`],
                ['Kilometres (km)', `${(unitVal / 1000).toFixed(4)} km`],
                ['Centimetres (cm)', `${(unitVal * 100).toLocaleString()} cm`],
                ['Angstrom (Å)', `${(unitVal * 1e10).toExponential(2)} Å`],
              ].map(([k, v]) => (
                <div key={k} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <p className="text-xs text-slate-500">{k}</p>
                  <p className="text-base font-mono font-extrabold mt-1">{v}</p>
                </div>
              ))}
            {unitCat === 'energy' &&
              [
                ['Joules (J)', `${unitVal} J`],
                ['Calories (cal)', `${(unitVal / 4.184).toFixed(3)} cal`],
                ['Kilowatt-hour (kWh)', `${(unitVal / 3.6e6).toExponential(2)} kWh`],
                ['Electron-volt (eV)', `${(unitVal / 1.602e-19).toExponential(2)} eV`],
              ].map(([k, v]) => (
                <div key={k} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <p className="text-xs text-slate-500">{k}</p>
                  <p className="text-base font-mono font-extrabold mt-1">{v}</p>
                </div>
              ))}
            {unitCat === 'temp' &&
              [
                ['Celsius (°C)', `${unitVal} °C`],
                ['Kelvin (K)', `${(unitVal + 273.15).toFixed(2)} K`],
                ['Fahrenheit (°F)', `${((unitVal * 9) / 5 + 32).toFixed(2)} °F`],
              ].map(([k, v]) => (
                <div key={k} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <p className="text-xs text-slate-500">{k}</p>
                  <p className="text-base font-mono font-extrabold mt-1">{v}</p>
                </div>
              ))}
            {unitCat === 'pressure' &&
              [
                ['Atmospheres (atm)', `${unitVal} atm`],
                ['Pascals (Pa)', `${(unitVal * 101325).toLocaleString()} Pa`],
                ['Bar', `${(unitVal * 1.01325).toFixed(4)} bar`],
                ['mmHg / Torr', `${(unitVal * 760).toFixed(1)} mmHg`],
              ].map(([k, v]) => (
                <div key={k} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <p className="text-xs text-slate-500">{k}</p>
                  <p className="text-base font-mono font-extrabold mt-1">{v}</p>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 7. ASSERTION & REASON */}
      {activeSub === 'assertion_reason' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            {isHi ? 'बोर्ड परीक्षा अभिकथन (A) एवं कारण (R) अभ्यास' : 'Assertion (A) & Reason (R) Mastery Lab'}
          </h3>
          <p className="text-xs text-slate-500">
            {isHi
              ? 'विकल्प: A = दोनों सही व सही व्याख्या | B = दोनों सही पर व्याख्या नहीं | C = A सही R गलत | D = A गलत R सही'
              : 'Options: A = Both true & R explains A | B = Both true, R does not explain A | C = A true, R false | D = A false, R true'}
          </p>
          <div className="space-y-4">
            {ASSERTION_BANK.map((item) => {
              const chosen = arChoices[item.id];
              return (
                <div key={item.id} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-3">
                  <p className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">{item.subject}</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Assertion (A): {isHi ? item.AHi : item.A}
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    Reason (R): {isHi ? item.RHi : item.R}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(['A', 'B', 'C', 'D'] as const).map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setArChoices((p) => ({ ...p, [item.id]: idx }));
                          if (idx === item.correct) onEarnCoins(5);
                        }}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                          chosen === undefined
                            ? 'border border-slate-300 dark:border-slate-600'
                            : idx === item.correct
                            ? 'bg-emerald-600 text-white'
                            : chosen === idx
                            ? 'bg-rose-600 text-white'
                            : 'border border-slate-200 dark:border-slate-700 opacity-60'
                        }`}
                      >
                        Option {opt}
                      </button>
                    ))}
                  </div>
                  {chosen !== undefined && (
                    <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      {isHi ? item.expHi : item.exp}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 8. VOICE GLOSSARY */}
      {activeSub === 'audio_glossary' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            {isHi ? 'ऑडियो उच्चारण एवं वैज्ञानिक शब्दावली' : 'Speak-Aloud Scientific Pronunciation & Glossary'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GLOSSARY_WORDS.map((w) => (
              <div key={w.term} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100">{w.term}</h4>
                    <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{w.hi}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(isHi ? `${w.hi}. ${w.defHi}` : `${w.term}. ${w.defEn}`, w.term)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                      speakingTerm === w.term ? 'bg-amber-500 text-slate-950' : `${classTheme.accentBg} text-white`
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{isHi ? 'सुनें' : 'Listen'}</span>
                  </button>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isHi ? w.defHi : w.defEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. SCHOLARSHIPS & GK */}
      {activeSub === 'scholarship_hub' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            {isHi ? 'कक्षा 8 से 12 की प्रमुख सरकारी छात्रवृत्तियाँ' : 'National & State Board Scholarship Alerts (Class 8–12)'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SCHOLARSHIPS_LIST.map((sc) => (
              <div key={sc.name} className="p-5 rounded-2xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/25 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <GraduationCap className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">{sc.amount}</span>
                </div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  {isHi ? sc.nameHi : sc.name}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {isHi ? sc.eligibilityHi : sc.eligibility}
                </p>
                <p className="text-[11px] font-mono text-indigo-700 dark:text-indigo-300">Portal: {sc.portal}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 10. 60s RAPID BLITZ */}
      {activeSub === 'blitz_60s' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <span>{isHi ? '60-सेकंड रैपिड फायर ब्रेन ब्लिट्ज़' : '60-Second Rapid Fire Brain Blitz'}</span>
            </h3>
            <span className="px-3 py-1.5 rounded-xl bg-slate-900 text-amber-300 font-mono text-sm font-extrabold tabular-nums">
              {blitzSec}s · Score {blitzScore}
            </span>
          </div>

          {!blitzActive && !blitzDone && (
            <button
              type="button"
              onClick={() => {
                setBlitzActive(true);
                setBlitzDone(false);
                setBlitzSec(60);
                setBlitzIdx(0);
                setBlitzScore(0);
              }}
              className={`px-5 py-3 rounded-xl text-sm font-extrabold text-white cursor-pointer ${classTheme.accentBg}`}
            >
              {isHi ? '60-सेकंड चैलेंज शुरू करें' : 'Start 60-Second Blitz'}
            </button>
          )}

          {blitzActive && (
            <div className="space-y-4">
              <p className="text-base font-bold text-slate-900 dark:text-slate-100">
                {isHi ? BLITZ_QUESTIONS[blitzIdx % BLITZ_QUESTIONS.length].qHi : BLITZ_QUESTIONS[blitzIdx % BLITZ_QUESTIONS.length].q}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BLITZ_QUESTIONS[blitzIdx % BLITZ_QUESTIONS.length].opts.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      const cur = BLITZ_QUESTIONS[blitzIdx % BLITZ_QUESTIONS.length];
                      if (idx === cur.ans) {
                        setBlitzScore((s) => s + 1);
                        onEarnCoins(5);
                      }
                      if (blitzIdx + 1 >= BLITZ_QUESTIONS.length) {
                        setBlitzActive(false);
                        setBlitzDone(true);
                      } else {
                        setBlitzIdx((i) => i + 1);
                      }
                    }}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-indigo-500 text-left text-sm font-bold cursor-pointer"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {blitzDone && (
            <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-3">
              <p className="text-base font-extrabold text-emerald-800 dark:text-emerald-200">
                {isHi ? `चैलेंज पूरा! आपका स्कोर: ${blitzScore} / ${BLITZ_QUESTIONS.length}` : `Blitz Complete! Final Score: ${blitzScore} / ${BLITZ_QUESTIONS.length}`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setBlitzActive(true);
                  setBlitzDone(false);
                  setBlitzSec(60);
                  setBlitzIdx(0);
                  setBlitzScore(0);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{isHi ? 'फिर से खेलें' : 'Play Again'}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* 11. MISTAKE & FORMULA PINBOARD */}
      {activeSub === 'pinboard' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            {isHi ? 'कठिन सूत्र एवं गलती सुधार पिनबोर्ड' : 'Personal Mistake Recovery & Formula Pinboard'}
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!pinText.trim()) return;
              setPins((prev) => [{ id: `pin-${Date.now()}`, subject: pinSub, text: pinText.trim(), mastered: false }, ...prev]);
              setPinText('');
            }}
            className="flex flex-wrap gap-2"
          >
            <select
              value={pinSub}
              onChange={(e) => setPinSub(e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
            >
              <option value="Maths">Maths</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Biology">Biology</option>
              <option value="English">English</option>
            </select>
            <input
              type="text"
              value={pinText}
              onChange={(e) => setPinText(e.target.value)}
              placeholder={isHi ? 'कठिन सूत्र या गलती यहाँ पिन करें...' : 'Pin a tough formula or common exam mistake...'}
              className="w-full sm:w-auto sm:flex-1 sm:min-w-[200px] min-w-0 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <button
              type="submit"
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold text-white flex items-center gap-1 cursor-pointer ${classTheme.accentBg}`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isHi ? 'पिन करें' : 'Pin Note'}</span>
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {pins.map((p) => (
              <div
                key={p.id}
                className={`p-4 rounded-xl border flex items-start justify-between gap-3 ${
                  p.mastered
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                    : 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800'
                }`}
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-extrabold text-indigo-700 dark:text-indigo-300">{p.subject}</span>
                  <p className={`text-xs font-medium ${p.mastered ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'}`}>
                    {p.text}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPins((prev) => prev.map((x) => (x.id === p.id ? { ...x, mastered: !x.mastered } : x)))}
                    className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer"
                    title="Toggle Mastered"
                  >
                    <CheckCircle2 className={`w-4 h-4 ${p.mastered ? 'text-emerald-600' : 'text-slate-400'}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPins((prev) => prev.filter((x) => x.id !== p.id))}
                    className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-rose-500 cursor-pointer"
                    title="Delete Pin"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 12. MERIT CERTIFICATE */}
      {activeSub === 'merit_card' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="p-8 rounded-3xl bg-slate-950 border-2 border-amber-400 text-center space-y-3 text-white shadow-lg">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-amber-300">
              <Sparkles className="w-4 h-4" />
              <span>EDUCATIONS SAATHI · HONOUR MERIT CERTIFICATE</span>
            </div>
            <p className="text-xs text-slate-400">{isHi ? 'गर्व के साथ प्रदान किया गया' : 'Proudly Awarded To'}</p>
            <h3 className="text-3xl font-extrabold text-yellow-300 tracking-wide">
              {(student.name || 'STUDENT').toUpperCase()}
            </h3>
            <p className="text-sm text-slate-200">
              {student.board} · {classTheme.label} · {isHi ? `लक्ष्य स्कोर ${pct}%` : `Projected Target ${pct}%`}
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2 text-xs text-sky-300 font-bold">
              <span className="flex items-center gap-1"><BookmarkCheck className="w-4 h-4" /> {student.streakDays} Day Streak</span>
              <span className="flex items-center gap-1"><Award className="w-4 h-4" /> {student.coins} Saathi Coins</span>
            </div>
          </div>
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleDownloadMeritSvg}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-extrabold shadow-md cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{isHi ? 'अपना प्रगति प्रमाण-पत्र डाउनलोड करें' : 'Download Official Merit Certificate (SVG)'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
