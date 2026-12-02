import type {
  AcademicStream,
  BoardName,
  ChapterNote,
  McqQuestion,
  PyqPaper,
  QaItem,
} from '../../types.ts';

export interface ConceptBlockSeed {
  titleEn: string;
  titleHi: string;
  explanationEn: string;
  explanationHi: string;
  keyFactEn: string;
  keyFactHi: string;
  exampleEn: string;
  exampleHi: string;
  distractorsEn: [string, string, string];
  distractorsHi: [string, string, string];
}

export interface DirectMcqSeed {
  qEn: string;
  qHi: string;
  optsEn: [string, string, string, string];
  optsHi: [string, string, string, string];
  ansIdx: number;
  expEn: string;
  expHi: string;
  diff?: 'Easy' | 'Medium' | 'Hard';
}

export interface AssertionReasonSeed {
  aEn: string;
  aHi: string;
  rEn: string;
  rHi: string;
  /**
   * 0 = Both A & R true and R is correct explanation of A
   * 1 = Both A & R true but R is NOT correct explanation of A
   * 2 = A is true but R is false
   * 3 = A is false but R is true
   */
  correctType: 0 | 1 | 2 | 3;
  expEn: string;
  expHi: string;
}

export interface DirectImportantQaSeed {
  qEn: string;
  qHi: string;
  aEn: string;
  aHi: string;
  marks: 1 | 2 | 3 | 4 | 5;
}

export interface FormulaRowSeed {
  expr: string;
  meaningEn: string;
  meaningHi: string;
}

export interface ChapterPackSeed {
  id: string;
  classNum: 9 | 10 | 11 | 12;
  stream: AcademicStream;
  board: BoardName | 'All Boards';
  subject: string;
  chapterNumber: number;
  title: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  weightageMeta: string;
  concepts: ConceptBlockSeed[];
  formulas: FormulaRowSeed[];
  commonMistakesEn: string[];
  commonMistakesHi: string[];
  topperTipEn: string;
  topperTipHi: string;
  directMcqs: DirectMcqSeed[];
  assertionReasons: AssertionReasonSeed[];
  directImpQas: DirectImportantQaSeed[];
  pyqBoardSamples: {
    board: BoardName;
    year: number;
    qEn: string;
    qHi: string;
    aEn: string;
    aHi: string;
    marks: number;
  }[];
  isPremium?: boolean;
}

export interface CompiledChapterPack {
  id: string;
  classNum: 9 | 10 | 11 | 12;
  stream: AcademicStream;
  board: BoardName | 'All Boards';
  subject: string;
  chapterNumber: number;
  title: string;
  titleHi: string;
  pagesEn: string[];
  pagesHi: string[];
  note: ChapterNote;
  mcqs: McqQuestion[];
  quizQuestions: McqQuestion[];
  importantQas: Array<{
    question: string;
    questionHi: string;
    answer: string;
    answerHi: string;
    marks: number;
  }>;
  qaItem: QaItem;
  pyqSamples: ChapterPackSeed['pyqBoardSamples'];
}

export const PAGE_SPLIT_TOKEN = '\n\n=== PAGE_BREAK ===\n\n';

const AR_OPTS_EN: [string, string, string, string] = [
  'Both Assertion (A) and Reason (R) are true, and R correctly explains A.',
  'Both Assertion (A) and Reason (R) are true, but R does not explain A.',
  'Assertion (A) is true, but Reason (R) is false.',
  'Assertion (A) is false, but Reason (R) is true.',
];

const AR_OPTS_HI: [string, string, string, string] = [
  'कथन (A) और कारण (R) दोनों सत्य हैं, तथा R, A की सही व्याख्या करता है।',
  'कथन (A) और कारण (R) दोनों सत्य हैं, किंतु R, A की सही व्याख्या नहीं है।',
  'कथन (A) सत्य है, किंतु कारण (R) असत्य है।',
  'कथन (A) असत्य है, किंतु कारण (R) सत्य है।',
];

function rotateOptions(
  correctEn: string,
  distractorsEn: string[],
  correctHi: string,
  distractorsHi: string[],
  shift: number
): {
  optsEn: string[];
  optsHi: string[];
  correctIndex: number;
} {
  const baseEn = [correctEn, distractorsEn[0], distractorsEn[1], distractorsEn[2]];
  const baseHi = [correctHi, distractorsHi[0], distractorsHi[1], distractorsHi[2]];
  const correctIndex = shift % 4;
  const optsEn = [...baseEn];
  const optsHi = [...baseHi];
  if (correctIndex !== 0) {
    [optsEn[0], optsEn[correctIndex]] = [optsEn[correctIndex], optsEn[0]];
    [optsHi[0], optsHi[correctIndex]] = [optsHi[correctIndex], optsHi[0]];
  }
  return { optsEn, optsHi, correctIndex };
}

export function compileChapterPack(seed: ChapterPackSeed): CompiledChapterPack {
  const c = seed.concepts;
  const conceptAt = (idx: number) => c[idx % c.length];

  // Build strictly 10 comprehensive, bilingual pages (English + Hindi)
  const pagesEn: string[] = [
    [
      `PAGE 1 OF 10 — CHAPTER OVERVIEW, SYLLABUS & BOARD WEIGHTAGE`,
      `Class ${seed.classNum} · ${seed.stream === 'General' ? 'All Streams / Secondary' : `${seed.stream} Stream`} · ${seed.subject} · Chapter ${seed.chapterNumber}`,
      `Chapter: ${seed.title}`,
      `Boards Covered: CBSE, ICSE, Bihar Board (BSEB), Jharkhand Board (JAC), UP Board, MP Board, Rajasthan Board & Maharashtra Board`,
      `Exam Blueprint: ${seed.weightageMeta}`,
      ``,
      `1. Executive Summary:`,
      seed.summaryEn,
      ``,
      `2. Core Learning Objectives:`,
      ...c.slice(0, 6).map((item, idx) => `• Objective ${idx + 1}: Master ${item.titleEn} — ${item.keyFactEn}`),
    ].join('\n'),

    [
      `PAGE 2 OF 10 — CORE CONCEPTS PART I: ${conceptAt(0).titleEn.toUpperCase()} & ${conceptAt(1).titleEn.toUpperCase()}`,
      ``,
      `Section A: ${conceptAt(0).titleEn}`,
      conceptAt(0).explanationEn,
      `Key Board Rule: ${conceptAt(0).keyFactEn}`,
      `Worked Illustration: ${conceptAt(0).exampleEn}`,
      ``,
      `Section B: ${conceptAt(1).titleEn}`,
      conceptAt(1).explanationEn,
      `Key Board Rule: ${conceptAt(1).keyFactEn}`,
      `Worked Illustration: ${conceptAt(1).exampleEn}`,
    ].join('\n'),

    [
      `PAGE 3 OF 10 — CORE CONCEPTS PART II: ${conceptAt(2).titleEn.toUpperCase()} & ${conceptAt(3).titleEn.toUpperCase()}`,
      ``,
      `Section C: ${conceptAt(2).titleEn}`,
      conceptAt(2).explanationEn,
      `Key Principle: ${conceptAt(2).keyFactEn}`,
      `Solved Application: ${conceptAt(2).exampleEn}`,
      ``,
      `Section D: ${conceptAt(3).titleEn}`,
      conceptAt(3).explanationEn,
      `Key Principle: ${conceptAt(3).keyFactEn}`,
      `Solved Application: ${conceptAt(3).exampleEn}`,
    ].join('\n'),

    [
      `PAGE 4 OF 10 — CORE CONCEPTS PART III: ${conceptAt(4).titleEn.toUpperCase()} & ${conceptAt(5).titleEn.toUpperCase()}`,
      ``,
      `Section E: ${conceptAt(4).titleEn}`,
      conceptAt(4).explanationEn,
      `Exam Highlight: ${conceptAt(4).keyFactEn}`,
      `Worked Example: ${conceptAt(4).exampleEn}`,
      ``,
      `Section F: ${conceptAt(5).titleEn}`,
      conceptAt(5).explanationEn,
      `Exam Highlight: ${conceptAt(5).keyFactEn}`,
      `Worked Example: ${conceptAt(5).exampleEn}`,
    ].join('\n'),

    [
      `PAGE 5 OF 10 — ADVANCED CONCEPTS & APPLICATIONS: ${conceptAt(6).titleEn.toUpperCase()} & ${conceptAt(7).titleEn.toUpperCase()}`,
      ``,
      `Section G: ${conceptAt(6).titleEn}`,
      conceptAt(6).explanationEn,
      `Board Focus Point: ${conceptAt(6).keyFactEn}`,
      `Model Solution: ${conceptAt(6).exampleEn}`,
      ``,
      `Section H: ${conceptAt(7).titleEn}`,
      conceptAt(7).explanationEn,
      `Board Focus Point: ${conceptAt(7).keyFactEn}`,
      `Model Solution: ${conceptAt(7).exampleEn}`,
    ].join('\n'),

    [
      `PAGE 6 OF 10 — MASTER FORMULA, RULE & REFERENCE SHEET`,
      `High-frequency formulas, laws, dates, articles, or accounting rules for ${seed.title}:`,
      ``,
      ...seed.formulas.map((f, i) => `${i + 1}. ${f.expr}\n   Meaning & Exam Usage: ${f.meaningEn}`),
      ``,
      `Memory Anchor: Revise every constant, unit, and condition above before solving 3-mark and 5-mark board questions.`,
    ].join('\n'),

    [
      `PAGE 7 OF 10 — WORKED STEP-BY-STEP BOARD EXAMPLES & CASE SOLUTIONS`,
      `Practice these step-marked solutions (Steps carry partial marks in CBSE, JAC, BSEB & State Boards):`,
      ``,
      ...c.slice(0, 5).map((item, i) => `Worked Case ${i + 1} (${item.titleEn}):\n${item.exampleEn}`),
    ].join('\n'),

    [
      `PAGE 8 OF 10 — COMMON MISTAKES, EXCEPTIONS & COMPETENCY TRAPS`,
      `Avoid these frequent mark-losing errors spotted by Board Examiners:`,
      ``,
      ...seed.commonMistakesEn.map((m, i) => `• Trap ${i + 1}: ${m}`),
      ``,
      `Concept Differentiators:`,
      ...c.slice(0, 4).map((item) => `• ${item.titleEn} -> Always remember: ${item.keyFactEn}`),
    ].join('\n'),

    [
      `PAGE 9 OF 10 — ONE-GLANCE LAST-DAY REVISION MIND MAP`,
      `Rapid bullet recap of all critical pillars in ${seed.title}:`,
      ``,
      ...c.map((item, i) => `${i + 1}. ${item.titleEn}: ${item.keyFactEn}`),
      ``,
      `Repeated Previous Board Questions Snapshot:`,
      ...seed.pyqBoardSamples.map((p) => `[${p.board} ${p.year} · ${p.marks}M] ${p.qEn}\nAns Key: ${p.aEn}`),
    ].join('\n'),

    [
      `PAGE 10 OF 10 — TOPPER ANSWER-WRITING STRATEGY & SELF-TEST CHECKLIST`,
      `Topper Scoring Tip: ${seed.topperTipEn}`,
      ``,
      `Exam Presentation Blueprint:`,
      `• Step 1: Write Given Data / Definitions / Core Principle clearly in the first 2 lines.`,
      `• Step 2: Box final numerical values with exact SI units or underline key keywords/dates/articles.`,
      `• Step 3: Practice all 20 Chapter MCQs, 20 Quiz Drills, and 20 Important Q&A attached to this chapter.`,
      ``,
      `Must-Revise Top 5 Important Board Questions Preview:`,
      ...seed.directImpQas.slice(0, 5).map((q, i) => `Q${i + 1} [${q.marks}M]. ${q.qEn}`),
    ].join('\n'),
  ];

  const pagesHi: string[] = [
    [
      `पृष्ठ 1 / 10 — अध्याय परिचय, पाठ्यक्रम एवं बोर्ड अंक-भार`,
      `कक्षा ${seed.classNum} · ${seed.stream === 'General' ? 'सभी संकाय' : `${seed.stream} संकाय`} · ${seed.subject} · अध्याय ${seed.chapterNumber}`,
      `अध्याय: ${seed.titleHi}`,
      `सम्मिलित बोर्ड: CBSE, ICSE, बिहार बोर्ड (BSEB), झारखंड बोर्ड (JAC), यूपी बोर्ड, एमपी बोर्ड, राजस्थान व महाराष्ट्र बोर्ड`,
      `परीक्षा रूपरेखा: ${seed.weightageMeta}`,
      ``,
      `1. अध्याय सारांश:`,
      seed.summaryHi,
      ``,
      `2. मुख्य अध्ययन लक्ष्य:`,
      ...c.slice(0, 6).map((item, idx) => `• लक्ष्य ${idx + 1}: ${item.titleHi} — ${item.keyFactHi}`),
    ].join('\n'),

    [
      `पृष्ठ 2 / 10 — मुख्य अवधारणाएँ भाग I: ${conceptAt(0).titleHi} एवं ${conceptAt(1).titleHi}`,
      ``,
      `खंड अ: ${conceptAt(0).titleHi}`,
      conceptAt(0).explanationHi,
      `मुख्य नियम: ${conceptAt(0).keyFactHi}`,
      `हल उदाहरण: ${conceptAt(0).exampleHi}`,
      ``,
      `खंड ब: ${conceptAt(1).titleHi}`,
      conceptAt(1).explanationHi,
      `मुख्य नियम: ${conceptAt(1).keyFactHi}`,
      `हल उदाहरण: ${conceptAt(1).exampleHi}`,
    ].join('\n'),

    [
      `पृष्ठ 3 / 10 — मुख्य अवधारणाएँ भाग II: ${conceptAt(2).titleHi} एवं ${conceptAt(3).titleHi}`,
      ``,
      `खंड स: ${conceptAt(2).titleHi}`,
      conceptAt(2).explanationHi,
      `प्रमुख सिद्धांत: ${conceptAt(2).keyFactHi}`,
      `प्रयोग/उदाहरण: ${conceptAt(2).exampleHi}`,
      ``,
      `खंड द: ${conceptAt(3).titleHi}`,
      conceptAt(3).explanationHi,
      `प्रमुख सिद्धांत: ${conceptAt(3).keyFactHi}`,
      `प्रयोग/उदाहरण: ${conceptAt(3).exampleHi}`,
    ].join('\n'),

    [
      `पृष्ठ 4 / 10 — मुख्य अवधारणाएँ भाग III: ${conceptAt(4).titleHi} एवं ${conceptAt(5).titleHi}`,
      ``,
      `खंड य: ${conceptAt(4).titleHi}`,
      conceptAt(4).explanationHi,
      `बोर्ड परीक्षा बिंदु: ${conceptAt(4).keyFactHi}`,
      `उदाहरण: ${conceptAt(4).exampleHi}`,
      ``,
      `खंड र: ${conceptAt(5).titleHi}`,
      conceptAt(5).explanationHi,
      `बोर्ड परीक्षा बिंदु: ${conceptAt(5).keyFactHi}`,
      `उदाहरण: ${conceptAt(5).exampleHi}`,
    ].join('\n'),

    [
      `पृष्ठ 5 / 10 — उन्नत सिद्धांत एवं अनुप्रयोग: ${conceptAt(6).titleHi} एवं ${conceptAt(7).titleHi}`,
      ``,
      `खंड ल: ${conceptAt(6).titleHi}`,
      conceptAt(6).explanationHi,
      `विशेष तथ्य: ${conceptAt(6).keyFactHi}`,
      `मॉडल हल: ${conceptAt(6).exampleHi}`,
      ``,
      `खंड व: ${conceptAt(7).titleHi}`,
      conceptAt(7).explanationHi,
      `विशेष तथ्य: ${conceptAt(7).keyFactHi}`,
      `मॉडल हल: ${conceptAt(7).exampleHi}`,
    ].join('\n'),

    [
      `पृष्ठ 6 / 10 — प्रमुख सूत्र, नियम एवं संदर्भ तालिका`,
      `${seed.titleHi} के सर्वाधिक पूछे जाने वाले सूत्र, नियम और मुख्य तथ्य:`,
      ``,
      ...seed.formulas.map((f, i) => `${i + 1}. ${f.expr}\n   अर्थ एवं परीक्षा उपयोग: ${f.meaningHi}`),
      ``,
      `स्मरण टिप: 3 और 5 अंक के प्रश्न हल करने से पहले सभी मात्रक, शर्तें और तिथियाँ अवश्य दोहराएँ।`,
    ].join('\n'),

    [
      `पृष्ठ 7 / 10 — चरणबद्ध हल किए गए बोर्ड उदाहरण (Step-Marked Examples)`,
      `बोर्ड परीक्षा में प्रत्येक सही चरण के अलग अंक मिलते हैं — इन्हें ध्यान से समझें:`,
      ``,
      ...c.slice(0, 5).map((item, i) => `हल उदाहरण ${i + 1} (${item.titleHi}):\n${item.exampleHi}`),
    ].join('\n'),

    [
      `पृष्ठ 8 / 10 — सामान्य गलतियाँ, अपवाद एवं सावधानियाँ`,
      `परीक्षक मूल्यांकन में छात्र अक्सर ये गलतियाँ करते हैं — इनसे बचें:`,
      ``,
      ...seed.commonMistakesHi.map((m, i) => `• सावधानी ${i + 1}: ${m}`),
      ``,
      `प्रमुख अंतर बिंदु:`,
      ...c.slice(0, 4).map((item) => `• ${item.titleHi} -> सदैव याद रखें: ${item.keyFactHi}`),
    ].join('\n'),

    [
      `पृष्ठ 9 / 10 — त्वरित अंतिम-दिन पुनरीक्षण सार (One-Glance Revision)`,
      `परीक्षा से एक दिन पहले पूरा अध्याय 5 मिनट में दोहराएँ:`,
      ``,
      ...c.map((item, i) => `${i + 1}. ${item.titleHi}: ${item.keyFactHi}`),
      ``,
      `विगत वर्षों के बोर्ड प्रश्न झलक:`,
      ...seed.pyqBoardSamples.map((p) => `[${p.board} ${p.year} · ${p.marks} अंक] ${p.qHi}\nउत्तर संकेत: ${p.aHi}`),
    ].join('\n'),

    [
      `पृष्ठ 10 / 10 — टॉपर उत्तर-लेखन रणनीति एवं अभ्यास चेकलिस्ट`,
      `टॉपर मंत्र: ${seed.topperTipHi}`,
      ``,
      `बोर्ड कॉपी में पूरे अंक पाने के नियम:`,
      `• चरण 1: उत्तर की शुरुआत में परिभाषा, दिया गया मान या मुख्य सिद्धांत स्पष्ट लिखें।`,
      `• चरण 2: अंतिम उत्तर को बॉक्स में बंद करें तथा मात्रक, वर्ष या अनुच्छेद को रेखांकित करें।`,
      `• चरण 3: इस अध्याय के सभी 20 MCQ, 20 क्विज़ प्रश्न और 20 महत्वपूर्ण प्रश्न-उत्तर अवश्य हल करें।`,
      ``,
      `शीर्ष 5 महत्वपूर्ण बोर्ड प्रश्न:`,
      ...seed.directImpQas.slice(0, 5).map((q, i) => `प्र.${i + 1} [${q.marks} अंक]: ${q.qHi}`),
    ].join('\n'),
  ];

  // Build strictly 20 distinct Chapter MCQs
  const mcqs: McqQuestion[] = [];
  seed.directMcqs.slice(0, 20).forEach((m, i) => {
    mcqs.push({
      id: `${seed.id}-mcq-${i + 1}`,
      classNum: seed.classNum,
      subject: seed.subject,
      stream: seed.stream,
      board: seed.board,
      chapterPackId: seed.id,
      isQuiz: false,
      topic: seed.title,
      difficulty: m.diff || (i % 3 === 0 ? 'Easy' : i % 3 === 1 ? 'Medium' : 'Hard'),
      question: m.qEn,
      questionHi: m.qHi,
      options: [...m.optsEn],
      optionsHi: [...m.optsHi],
      correctIndex: m.ansIdx,
      explanation: m.expEn,
      explanationHi: m.expHi,
    });
  });

  // Top up to exactly 20 MCQs from chapter concepts if directMcqs < 20
  let cIdx = 0;
  while (mcqs.length < 20) {
    const item = conceptAt(cIdx);
    const { optsEn, optsHi, correctIndex } = rotateOptions(
      item.keyFactEn,
      item.distractorsEn,
      item.keyFactHi,
      item.distractorsHi,
      cIdx + 1
    );
    const num = mcqs.length + 1;
    mcqs.push({
      id: `${seed.id}-mcq-${num}`,
      classNum: seed.classNum,
      subject: seed.subject,
      stream: seed.stream,
      board: seed.board,
      chapterPackId: seed.id,
      isQuiz: false,
      topic: `${seed.title} — ${item.titleEn}`,
      difficulty: num % 3 === 0 ? 'Hard' : num % 2 === 0 ? 'Medium' : 'Easy',
      question: `Which statement accurately describes "${item.titleEn}" in ${seed.title}?`,
      questionHi: `${seed.titleHi} में "${item.titleHi}" के संबंध में निम्नलिखित में से कौन-सा कथन सही है?`,
      options: optsEn,
      optionsHi: optsHi,
      correctIndex,
      explanation: `${item.keyFactEn} (${item.explanationEn})`,
      explanationHi: `${item.keyFactHi} (${item.explanationHi})`,
    });
    cIdx += 1;
  }

  // Build strictly 20 distinct Chapter Quiz Drills (Assertion-Reason + Formula/Concept Rapid Drills)
  const quizQuestions: McqQuestion[] = [];
  seed.assertionReasons.forEach((ar, i) => {
    quizQuestions.push({
      id: `${seed.id}-quiz-${i + 1}`,
      classNum: seed.classNum,
      subject: seed.subject,
      stream: seed.stream,
      board: seed.board,
      chapterPackId: seed.id,
      isQuiz: true,
      topic: `${seed.title} Quiz`,
      difficulty: i % 2 === 0 ? 'Medium' : 'Hard',
      question: `[Assertion–Reason Quiz] Assertion (A): ${ar.aEn} | Reason (R): ${ar.rEn}`,
      questionHi: `[कथन–कारण क्विज़] कथन (A): ${ar.aHi} | कारण (R): ${ar.rHi}`,
      options: [...AR_OPTS_EN],
      optionsHi: [...AR_OPTS_HI],
      correctIndex: ar.correctType,
      explanation: ar.expEn,
      explanationHi: ar.expHi,
    });
  });

  // Add Formula & Concept Identification Quiz Questions until strictly 20 Quiz items
  let qLoop = 0;
  while (quizQuestions.length < 20) {
    const num = quizQuestions.length + 1;
    if (qLoop < seed.formulas.length) {
      const f = seed.formulas[qLoop];
      const otherMeaningsEn = seed.formulas
        .filter((_, idx) => idx !== qLoop)
        .map((other) => other.meaningEn);
      const otherMeaningsHi = seed.formulas
        .filter((_, idx) => idx !== qLoop)
        .map((other) => other.meaningHi);
      while (otherMeaningsEn.length < 3) {
        const cb = conceptAt(otherMeaningsEn.length);
        otherMeaningsEn.push(cb.keyFactEn);
        otherMeaningsHi.push(cb.keyFactHi);
      }
      const { optsEn, optsHi, correctIndex } = rotateOptions(
        f.meaningEn,
        otherMeaningsEn.slice(0, 3),
        f.meaningHi,
        otherMeaningsHi.slice(0, 3),
        qLoop + 2
      );
      quizQuestions.push({
        id: `${seed.id}-quiz-${num}`,
        classNum: seed.classNum,
        subject: seed.subject,
        stream: seed.stream,
        board: seed.board,
        chapterPackId: seed.id,
        isQuiz: true,
        topic: `${seed.title} Quiz`,
        difficulty: 'Medium',
        question: `[Formula & Rule Quiz] What does "${f.expr}" represent in ${seed.title}?`,
        questionHi: `[सूत्र एवं नियम क्विज़] ${seed.titleHi} में "${f.expr}" किसे दर्शाता है?`,
        options: optsEn,
        optionsHi: optsHi,
        correctIndex,
        explanation: `${f.expr}: ${f.meaningEn}`,
        explanationHi: `${f.expr}: ${f.meaningHi}`,
      });
    } else {
      const conceptIdx = (qLoop - seed.formulas.length) % c.length;
      const item = c[conceptIdx];
      const variant = Math.floor((qLoop - seed.formulas.length) / c.length);
      if (variant % 2 === 0) {
        const altTitlesEn = c.filter((_, idx) => idx !== conceptIdx).map((x) => x.titleEn);
        const altTitlesHi = c.filter((_, idx) => idx !== conceptIdx).map((x) => x.titleHi);
        const { optsEn, optsHi, correctIndex } = rotateOptions(
          item.titleEn,
          altTitlesEn.slice(0, 3),
          item.titleHi,
          altTitlesHi.slice(0, 3),
          qLoop
        );
        quizQuestions.push({
          id: `${seed.id}-quiz-${num}`,
          classNum: seed.classNum,
          subject: seed.subject,
          stream: seed.stream,
          board: seed.board,
          chapterPackId: seed.id,
          isQuiz: true,
          topic: `${seed.title} Quiz`,
          difficulty: 'Easy',
          question: `[Concept Identify Quiz] "${item.keyFactEn}" directly belongs to which topic?`,
          questionHi: `[अवधारणा पहचान क्विज़] "${item.keyFactHi}" किस मुख्य विषय से संबंधित है?`,
          options: optsEn,
          optionsHi: optsHi,
          correctIndex,
          explanation: `${item.titleEn}: ${item.explanationEn}`,
          explanationHi: `${item.titleHi}: ${item.explanationHi}`,
        });
      } else {
        const { optsEn, optsHi, correctIndex } = rotateOptions(
          item.exampleEn,
          item.distractorsEn,
          item.exampleHi,
          item.distractorsHi,
          qLoop + 1
        );
        quizQuestions.push({
          id: `${seed.id}-quiz-${num}`,
          classNum: seed.classNum,
          subject: seed.subject,
          stream: seed.stream,
          board: seed.board,
          chapterPackId: seed.id,
          isQuiz: true,
          topic: `${seed.title} Quiz`,
          difficulty: 'Hard',
          question: `[Application Case Quiz] Which solved case correctly demonstrates "${item.titleEn}"?`,
          questionHi: `[अनुप्रयोग केस क्विज़] कौन-सा उदाहरण "${item.titleHi}" को सही ढंग से प्रदर्शित करता है?`,
          options: optsEn,
          optionsHi: optsHi,
          correctIndex,
          explanation: `${item.titleEn} — ${item.keyFactEn}`,
          explanationHi: `${item.titleHi} — ${item.keyFactHi}`,
        });
      }
    }
    qLoop += 1;
  }

  // Build strictly 20 Important Board Questions with bilingual Answers & Marks
  const importantQas: CompiledChapterPack['importantQas'] = [];
  seed.directImpQas.slice(0, 20).forEach((qa) => {
    importantQas.push({
      question: qa.qEn,
      questionHi: qa.qHi,
      answer: qa.aEn,
      answerHi: qa.aHi,
      marks: qa.marks,
    });
  });

  // Top up to strictly 20 Important Questions from concepts, formulas, mistakes, and PYQs
  let qaLoop = 0;
  while (importantQas.length < 20) {
    if (qaLoop < seed.pyqBoardSamples.length) {
      const p = seed.pyqBoardSamples[qaLoop];
      importantQas.push({
        question: `[${p.board} ${p.year}] ${p.qEn}`,
        questionHi: `[${p.board} ${p.year}] ${p.qHi}`,
        answer: p.aEn,
        answerHi: p.aHi,
        marks: p.marks,
      });
    } else if (qaLoop < seed.pyqBoardSamples.length + c.length) {
      const item = c[qaLoop - seed.pyqBoardSamples.length];
      importantQas.push({
        question: `Explain "${item.titleEn}" with a key rule and worked example from ${seed.title}.`,
        questionHi: `${seed.titleHi} से "${item.titleHi}" को मुख्य नियम एवं उदाहरण सहित समझाइए।`,
        answer: `${item.explanationEn} Key Rule: ${item.keyFactEn} Example: ${item.exampleEn}`,
        answerHi: `${item.explanationHi} मुख्य नियम: ${item.keyFactHi} उदाहरण: ${item.exampleHi}`,
        marks: 3,
      });
    } else {
      const fIdx = (qaLoop - seed.pyqBoardSamples.length - c.length) % Math.max(1, seed.formulas.length);
      const f = seed.formulas[fIdx];
      if (f) {
        importantQas.push({
          question: `State the formula/principle "${f.expr}" and explain its significance in board numericals/answers.`,
          questionHi: `सूत्र/सिद्धांत "${f.expr}" लिखिए तथा बोर्ड परीक्षा में इसका महत्व स्पष्ट कीजिए।`,
          answer: `${f.expr} — ${f.meaningEn} (${seed.topperTipEn})`,
          answerHi: `${f.expr} — ${f.meaningHi} (${seed.topperTipHi})`,
          marks: 2,
        });
      } else {
        const item = conceptAt(qaLoop);
        importantQas.push({
          question: `What common exam mistake should be avoided while answering questions on ${item.titleEn}?`,
          questionHi: `${item.titleHi} से संबंधित प्रश्नों का उत्तर लिखते समय किस सामान्य गलती से बचना चाहिए?`,
          answer: `${seed.commonMistakesEn[0] || item.keyFactEn}`,
          answerHi: `${seed.commonMistakesHi[0] || item.keyFactHi}`,
          marks: 2,
        });
      }
    }
    qaLoop += 1;
  }

  const note: ChapterNote = {
    id: seed.id,
    classRange: [seed.classNum, seed.classNum],
    subject: seed.subject,
    board: seed.board,
    stream: seed.stream,
    chapterNumber: seed.chapterNumber,
    title: `Ch. ${seed.chapterNumber}: ${seed.title} (10-Page Notes · 20 MCQ · 20 Quiz · 20 Imp Q)`,
    titleHi: `अध्याय ${seed.chapterNumber}: ${seed.titleHi} (10-पृष्ठ नोट्स · 20 MCQ · 20 क्विज़ · 20 महत्वपूर्ण प्रश्न)`,
    summary: seed.summaryEn,
    summaryHi: seed.summaryHi,
    keyPoints: c.slice(0, 6).map((item) => `${item.titleEn}: ${item.keyFactEn}`),
    keyPointsHi: c.slice(0, 6).map((item) => `${item.titleHi}: ${item.keyFactHi}`),
    formulas: seed.formulas.map((f) => `${f.expr} — ${f.meaningEn}`),
    importantQuestions: importantQas.map((iq, idx) => `[${iq.marks}M] ${iq.question} (Ans: ${iq.answer.slice(0, 120)}${iq.answer.length > 120 ? '...' : ''})`),
    importantQuestionsHi: importantQas.map((iq, idx) => `[${iq.marks} अंक] ${iq.questionHi} (उत्तर: ${iq.answerHi.slice(0, 120)}${iq.answerHi.length > 120 ? '...' : ''})`),
    topperTip: seed.topperTipEn,
    topperTipHi: seed.topperTipHi,
    readMinutes: 25,
    isPremium: seed.isPremium,
    estimatedPages: 10,
    fullContent: pagesEn.join(PAGE_SPLIT_TOKEN),
    fullContentHi: pagesHi.join(PAGE_SPLIT_TOKEN),
  };

  const qaItem: QaItem = {
    id: `qa-${seed.id}`,
    classNum: seed.classNum,
    subject: seed.subject,
    board: seed.board,
    stream: seed.stream,
    topic: seed.title,
    title: `Class ${seed.classNum} ${seed.subject}: ${seed.title} — 20 Important Board Questions & Solutions`,
    titleHi: `कक्षा ${seed.classNum} ${seed.subject}: ${seed.titleHi} — 20 महत्वपूर्ण बोर्ड प्रश्न एवं हल`,
    questions: importantQas,
    createdAt: '2026-12-01T00:00:00.000Z',
    isPremium: seed.isPremium,
  };

  return {
    id: seed.id,
    classNum: seed.classNum,
    stream: seed.stream,
    board: seed.board,
    subject: seed.subject,
    chapterNumber: seed.chapterNumber,
    title: seed.title,
    titleHi: seed.titleHi,
    pagesEn,
    pagesHi,
    note,
    mcqs,
    quizQuestions,
    importantQas,
    qaItem,
    pyqSamples: seed.pyqBoardSamples,
  };
}

export function buildBoardPyqCompendium(packs: CompiledChapterPack[]): PyqPaper[] {
  const papers: PyqPaper[] = [];
  const groups = new Map<string, CompiledChapterPack[]>();
  for (const pack of packs) {
    const key = `${pack.classNum}-${pack.stream}-${pack.subject}`;
    const arr = groups.get(key) || [];
    arr.push(pack);
    groups.set(key, arr);
  }

  const allBoards: BoardName[] = [
    'CBSE',
    'Jharkhand Board',
    'Bihar Board',
    'UP Board',
    'ICSE',
    'MP Board',
    'Rajasthan Board',
    'Maharashtra Board',
  ];

  let idx = 0;
  for (const [groupKey, groupPacks] of groups.entries()) {
    const primary = groupPacks[0];
    const assignedBoard = allBoards[idx % allBoards.length];
    const secondBoard = allBoards[(idx + 3) % allBoards.length];
    const collectedQuestions = groupPacks.flatMap((p) =>
      p.pyqSamples.map((s) => ({
        q: `[${s.board} ${s.year}] ${s.qEn}`,
        qHi: `[${s.board} ${s.year}] ${s.qHi}`,
        marks: s.marks,
        solution: s.aEn,
        solutionHi: s.aHi,
      }))
    );

    papers.push({
      id: `pyq-pack-${groupKey}`,
      year: 2025,
      board: assignedBoard,
      classNum: primary.classNum,
      subject: primary.subject,
      stream: primary.stream,
      title: `Class ${primary.classNum} ${primary.subject} (${primary.stream === 'General' ? 'All Boards' : `${primary.stream} Stream`}) — ${assignedBoard}, ${secondBoard} & All-Board Solved PYQs`,
      titleHi: `कक्षा ${primary.classNum} ${primary.subject} (${primary.stream === 'General' ? 'सभी बोर्ड' : `${primary.stream} संकाय`}) — ${assignedBoard}, ${secondBoard} व सभी बोर्ड हल PYQ`,
      marks: 80,
      durationMins: 180,
      questions: collectedQuestions,
      isPremium: false,
    });
    idx += 1;
  }

  return papers;
}
