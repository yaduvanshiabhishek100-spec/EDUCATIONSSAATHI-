export interface ScratchDiagramElementGrid {
  type: 'grid';
  step?: number;
}

export interface ScratchDiagramElementLine {
  type: 'line';
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  stroke?: string;
  width?: number;
  dashed?: boolean;
}

export interface ScratchDiagramElementArrow {
  type: 'arrow';
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  stroke?: string;
  width?: number;
  label?: string;
  lx?: number;
  ly?: number;
}

export interface ScratchDiagramElementRect {
  type: 'rect';
  x: number;
  y: number;
  w: number;
  h: number;
  rx?: number;
  stroke?: string;
  fill?: string;
  width?: number;
}

export interface ScratchDiagramElementCircle {
  type: 'circle';
  cx: number;
  cy: number;
  r: number;
  stroke?: string;
  fill?: string;
  width?: number;
  dashed?: boolean;
}

export interface ScratchDiagramElementPath {
  type: 'path';
  d: string;
  stroke?: string;
  fill?: string;
  width?: number;
  dashed?: boolean;
}

export interface ScratchDiagramElementText {
  type: 'text';
  x: number;
  y: number;
  text: string;
  size?: number;
  weight?: 'normal' | 'bold';
  color?: string;
  anchor?: 'start' | 'middle' | 'end';
}

export type ScratchDiagramElement =
  | ScratchDiagramElementGrid
  | ScratchDiagramElementLine
  | ScratchDiagramElementArrow
  | ScratchDiagramElementRect
  | ScratchDiagramElementCircle
  | ScratchDiagramElementPath
  | ScratchDiagramElementText;

export interface ScratchDiagramSpec {
  id: string;
  title: string;
  titleHi: string;
  subtitle: string;
  viewBox: string;
  elements: ScratchDiagramElement[];
}

export interface BrainFormulaGroup {
  heading: string;
  headingHi: string;
  items: string[];
}

export interface AiBrainPack {
  id: string;
  keywords: string[];
  classTag: string;
  subject: string;
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  groups: BrainFormulaGroup[];
  examTipsEn: string[];
  examTipsHi: string[];
  diagram: ScratchDiagramSpec;
}

/**
 * Aggressively removes raw markdown clutter signs (****, ***, **, ////, ---, ===, ###, `, $)
 * and normalizes LaTeX tokens into crisp readable Unicode text across all AI responses.
 */
export function stripRawMarkdownSigns(input: string): string {
  if (!input) return '';
  let s = input.replace(/\r\n/g, '\n');

  // Remove code fence wrappers while keeping their readable contents
  s = s.replace(/```[a-zA-Z0-9_-]*\n?/g, '').replace(/```/g, '');

  // Convert common LaTeX expressions into crisp Unicode symbols
  s = s
    .replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, '($1) / ($2)')
    .replace(/\\sqrt\s*\{([^{}]+)\}/g, '√($1)')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\div/g, '÷')
    .replace(/\\pm/g, '±')
    .replace(/\\mp/g, '∓')
    .replace(/\\leq?/g, '≤')
    .replace(/\\geq?/g, '≥')
    .replace(/\\neq?/g, '≠')
    .replace(/\\approx/g, '≈')
    .replace(/\\propto/g, '∝')
    .replace(/\\infty/g, '∞')
    .replace(/\\theta/g, 'θ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\gamma/g, 'γ')
    .replace(/\\delta/g, 'δ')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\pi/g, 'π')
    .replace(/\\omega/g, 'ω')
    .replace(/\\Omega/g, 'Ω')
    .replace(/\\lambda/g, 'λ')
    .replace(/\\mu/g, 'μ')
    .replace(/\\sigma/g, 'σ')
    .replace(/\\Sigma/g, 'Σ')
    .replace(/\\phi/g, 'φ')
    .replace(/\\degree|\^\\circ|\\circ/g, '°')
    .replace(/\\rightarrow|\\to/g, '→')
    .replace(/\\Rightarrow/g, '⇒')
    .replace(/\\leftarrow/g, '←')
    .replace(/\\degree/g, '°')
    .replace(/\\sin/g, 'sin')
    .replace(/\\cos/g, 'cos')
    .replace(/\\tan/g, 'tan')
    .replace(/\\cot/g, 'cot')
    .replace(/\\sec/g, 'sec')
    .replace(/\\csc|\\cosec/g, 'cosec')
    .replace(/\\log/g, 'log')
    .replace(/\\ln/g, 'ln')
    .replace(/\\left|\\right/g, '')
    .replace(/\$\$?/g, '')
    .replace(/\\\(|\\\)|\\\[|\\\]/g, '');

  // Strip horizontal rule clutter (---, ***, ===, ___)
  s = s.replace(/^[ \t]*([-*_=~]){2,}[ \t]*$/gm, '');
  // Strip repeated slashes (////, ///, // decorative dividers)
  s = s.replace(/\/{2,}/g, ' ');
  // Strip repeated dashes inside text like ----
  s = s.replace(/-{3,}/g, ' ');
  // Strip markdown heading prefixes (#, ##, ###, ####)
  s = s.replace(/^[ \t]*#{1,6}[ \t]*/gm, '');
  // Convert markdown star/dash bullets at line start into clean bullet dot
  s = s.replace(/^[ \t]*[*+-][ \t]+/gm, '• ');
  // Convert arithmetic spaced multiplication `a * b` to `a × b` before stripping stray asterisks
  s = s.replace(/(\d|\)|[a-zA-Z])\s\*\s(\d|\(|[a-zA-Z])/g, '$1 × $2');
  // Strip all remaining asterisk clutter (****, ***, **, *) and backticks (`)
  s = s.replace(/\*+/g, '').replace(/`+/g, '');
  // Strip double underscores from __bold__
  s = s.replace(/__([^_]+)__/g, '$1');
  // Clean excessive blank lines and trailing whitespace
  s = s
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return s;
}

export const AI_BRAIN_PACKS: AiBrainPack[] = [
  {
    id: 'trig-class-11',
    keywords: ['trigonometry', 'trig', 'sin', 'cos', 'tan', 'radian', 'astc', 'allied', 'compound angle', 'त्रिकोणमिति', 'class 11 trig', 'complete trig'],
    classTag: 'Class 11–12',
    subject: 'Mathematics',
    titleEn: 'Complete A-to-Z Trigonometry Formula Sheet (Class 11–12)',
    titleHi: 'कक्षा 11–12 संपूर्ण त्रिकोणमिति सूत्र (A to Z)',
    summaryEn: '100% complete NCERT & JEE/Board Trigonometry reference covering angle conversion, all 6 ratios, ASTC quadrant rules, allied angles, compound/sum-product/multiple/half-angle identities, equations, and triangle rules.',
    summaryHi: 'रेडियन रूपांतरण, 6 अनुपात, ASTC चतुर्थांश नियम, संबद्ध कोण, योग-गुणन सूत्र, 2A/3A/आधा कोण सूत्र और सामान्य हल सहित 100% पूर्ण त्रिकोणमिति सूत्र शीट।',
    groups: [
      {
        heading: '1. Angle Measurement & Arc Length',
        headingHi: '1. कोण मापन एवं चाप लंबाई',
        items: [
          'π radian = 180°  |  1 radian ≈ 57° 16′ 22″  |  1° = π/180 rad',
          'Radian = (π / 180) × Degree  |  Degree = (180 / π) × Radian',
          'Arc Length: l = r · θ  (where θ is always in radians)',
          'Area of Sector: A = ½ r²θ = ½ l·r',
        ],
      },
      {
        heading: '2. Six Ratios & Domain / Range',
        headingHi: '2. छह त्रिकोणमितीय अनुपात एवं प्रांत/परिसर',
        items: [
          'sin θ = P / H  |  cosec θ = 1 / sin θ = H / P  (Range sin θ ∈ [-1, 1])',
          'cos θ = B / H  |  sec θ = 1 / cos θ = H / B  (Range cos θ ∈ [-1, 1])',
          'tan θ = sin θ / cos θ = P / B  |  cot θ = cos θ / sin θ = B / P  (Range ∈ R)',
        ],
      },
      {
        heading: '3. Three Fundamental Pythagorean Identities',
        headingHi: '3. तीन मूलभूत सर्वसमिकाएँ',
        items: [
          'sin²θ + cos²θ = 1   →   sin²θ = 1 - cos²θ   |   cos²θ = 1 - sin²θ',
          '1 + tan²θ = sec²θ   →   sec²θ - tan²θ = 1   |   sec θ + tan θ = 1 / (sec θ - tan θ)',
          '1 + cot²θ = cosec²θ   →   cosec²θ - cot²θ = 1   |   cosec θ + cot θ = 1 / (cosec θ - cot θ)',
        ],
      },
      {
        heading: '4. ASTC Quadrant Sign Rule & Negative Angles',
        headingHi: '4. ASTC चतुर्थांश चिह्न नियम एवं ऋणात्मक कोण',
        items: [
          'Q1 (0° to 90°): All +ve (A)  |  Q2 (90° to 180°): sin, cosec +ve (S)',
          'Q3 (180° to 270°): tan, cot +ve (T)  |  Q4 (270° to 360°): cos, sec +ve (C)',
          'Even/Odd: sin(-θ) = -sin θ,  cos(-θ) = cos θ,  tan(-θ) = -tan θ',
          'cosec(-θ) = -cosec θ,  sec(-θ) = sec θ,  cot(-θ) = -cot θ',
        ],
      },
      {
        heading: '5. All Allied Angles (90°±θ, 180°±θ, 270°±θ, 360°±θ)',
        headingHi: '5. सभी संबद्ध कोण सूत्र (90°±θ, 180°±θ, 270°±θ, 360°±θ)',
        items: [
          '90° - θ: sin↔cos, tan↔cot, sec↔cosec (All positive)',
          '90° + θ: sin(90°+θ) = cos θ,  cos(90°+θ) = -sin θ,  tan(90°+θ) = -cot θ',
          '180° - θ: sin(180°-θ) = sin θ,  cos(180°-θ) = -cos θ,  tan(180°-θ) = -tan θ',
          '180° + θ: sin(180°+θ) = -sin θ,  cos(180°+θ) = -cos θ,  tan(180°+θ) = tan θ',
          '270° - θ: sin(270°-θ) = -cos θ,  cos(270°-θ) = -sin θ,  tan(270°-θ) = cot θ',
          '270° + θ: sin(270°+θ) = -cos θ,  cos(270°+θ) = sin θ,  tan(270°+θ) = -cot θ',
          '360° - θ: sin(360°-θ) = -sin θ,  cos(360°-θ) = cos θ,  tan(360°-θ) = -tan θ',
        ],
      },
      {
        heading: '6. Compound Angle Formulas (A ± B)',
        headingHi: '6. यौगिक कोण सूत्र (A ± B)',
        items: [
          'sin(A + B) = sin A cos B + cos A sin B  |  sin(A - B) = sin A cos B - cos A sin B',
          'cos(A + B) = cos A cos B - sin A sin B  |  cos(A - B) = cos A cos B + sin A sin B',
          'tan(A + B) = (tan A + tan B) / (1 - tan A tan B)',
          'tan(A - B) = (tan A - tan B) / (1 + tan A tan B)',
          'cot(A + B) = (cot A cot B - 1) / (cot B + cot A)',
          'cot(A - B) = (cot A cot B + 1) / (cot B - cot A)',
          'sin(A + B) sin(A - B) = sin²A - sin²B = cos²B - cos²A',
          'cos(A + B) cos(A - B) = cos²A - sin²B = cos²B - sin²A',
        ],
      },
      {
        heading: '7. Transformation: Product ↔ Sum / Difference',
        headingHi: '7. गुणनफल ↔ योग/अंतर रूपांतरण सूत्र',
        items: [
          '2 sin A cos B = sin(A + B) + sin(A - B)',
          '2 cos A sin B = sin(A + B) - sin(A - B)',
          '2 cos A cos B = cos(A + B) + cos(A - B)',
          '2 sin A sin B = cos(A - B) - cos(A + B)',
          'sin C + sin D = 2 sin((C+D)/2) cos((C-D)/2)',
          'sin C - sin D = 2 cos((C+D)/2) sin((C-D)/2)',
          'cos C + cos D = 2 cos((C+D)/2) cos((C-D)/2)',
          'cos C - cos D = -2 sin((C+D)/2) sin((C-D)/2) = 2 sin((C+D)/2) sin((D-C)/2)',
        ],
      },
      {
        heading: '8. Multiple Angles (2A, 3A) & Half Angles (A/2)',
        headingHi: '8. बहुगुणित कोण (2A, 3A) एवं अर्ध-कोण (A/2)',
        items: [
          'sin 2A = 2 sin A cos A = (2 tan A) / (1 + tan²A)',
          'cos 2A = cos²A - sin²A = 2 cos²A - 1 = 1 - 2 sin²A = (1 - tan²A) / (1 + tan²A)',
          'tan 2A = (2 tan A) / (1 - tan²A)',
          '1 + cos 2A = 2 cos²A   |   1 - cos 2A = 2 sin²A',
          'sin 3A = 3 sin A - 4 sin³A   |   cos 3A = 4 cos³A - 3 cos A',
          'tan 3A = (3 tan A - tan³A) / (1 - 3 tan²A)',
          'Half-Angle: sin(A/2) = ±√((1 - cos A)/2),  cos(A/2) = ±√((1 + cos A)/2)',
          'tan(A/2) = ±√((1 - cos A)/(1 + cos A)) = sin A / (1 + cos A) = (1 - cos A) / sin A',
        ],
      },
      {
        heading: '9. General Solutions & Laws of Triangles (Sine / Cosine Rule)',
        headingHi: '9. व्यापक हल तथा त्रिभुज के नियम (Sine/Cosine Rule)',
        items: [
          'sin θ = 0 ⇒ θ = nπ  |  cos θ = 0 ⇒ θ = (2n + 1)π/2  |  tan θ = 0 ⇒ θ = nπ  (n ∈ Z)',
          'sin θ = sin α ⇒ θ = nπ + (-1)ⁿ α  |  cos θ = cos α ⇒ θ = 2nπ ± α  |  tan θ = tan α ⇒ θ = nπ + α',
          'Sine Rule: a / sin A = b / sin B = c / sin C = 2R',
          'Cosine Rule: cos A = (b² + c² - a²) / (2bc),  cos B = (c² + a² - b²) / (2ca),  cos C = (a² + b² - c²) / (2ab)',
          'Area of ΔABC = ½ ab sin C = ½ bc sin A = √(s(s-a)(s-b)(s-c))',
          'Maximum & Minimum Value of a sin θ + b cos θ:  [-√(a² + b²), +√(a² + b²)]',
        ],
      },
    ],
    examTipsEn: [
      'Always convert angles to radians before applying arc length l = rθ.',
      'For cos 2A problems, pick 1 - 2sin²A when eliminating cos, and 2cos²A - 1 when eliminating sin.',
      'Check quadrant sign first using ASTC before reducing any allied angle.',
    ],
    examTipsHi: [
      'l = rθ सूत्र लगाने से पहले कोण को हमेशा रेडियन में बदलें।',
      '1 + cos 2A = 2cos²A और 1 - cos 2A = 2sin²A बोर्ड और JEE के सबसे ज्यादा पूछे जाने वाले सूत्र हैं।',
      'किसी भी संबद्ध कोण को तोड़ने से पहले ASTC नियम से चिह्न (+ या -) जांचें।',
    ],
    diagram: {
      id: 'unit-circle-trig',
      title: 'Trigonometry Unit Circle & ASTC Quadrants (Scratch Sketch)',
      titleHi: 'त्रिकोणमिति इकाई वृत्त एवं ASTC चतुर्थांश आरेख',
      subtitle: 'P(cos θ, sin θ) on Unit Circle (r = 1) with Right Triangle & ASTC Sign Zones',
      viewBox: '0 0 560 320',
      elements: [
        { type: 'grid', step: 28 },
        { type: 'arrow', x1: 60, y1: 160, x2: 330, y2: 160, stroke: '#64748b', width: 1.6, label: '+X', lx: 336, ly: 164 },
        { type: 'arrow', x1: 195, y1: 295, x2: 195, y2: 25, stroke: '#64748b', width: 1.6, label: '+Y', lx: 195, ly: 18 },
        { type: 'circle', cx: 195, cy: 160, r: 95, stroke: '#0ea5e9', fill: 'rgba(14,165,233,0.06)', width: 2.2 },
        // Right triangle in Q1
        { type: 'line', x1: 195, y1: 160, x2: 268, y2: 100, stroke: '#f59e0b', width: 2.5 },
        { type: 'line', x1: 268, y1: 100, x2: 268, y2: 160, stroke: '#10b981', width: 2.4, dashed: true },
        { type: 'line', x1: 195, y1: 160, x2: 268, y2: 160, stroke: '#6366f1', width: 2.4 },
        { type: 'circle', cx: 268, cy: 100, r: 4.5, stroke: '#f59e0b', fill: '#f59e0b', width: 1 },
        { type: 'path', d: 'M 222 160 A 27 27 0 0 0 216 143', stroke: '#f59e0b', fill: 'none', width: 1.8 },
        { type: 'text', x: 229, y: 152, text: 'θ', size: 13, weight: 'bold', color: '#f59e0b' },
        { type: 'text', x: 274, y: 92, text: 'P(cos θ, sin θ)', size: 12, weight: 'bold', color: '#0ea5e9' },
        { type: 'text', x: 274, y: 134, text: 'sin θ', size: 11, weight: 'bold', color: '#10b981' },
        { type: 'text', x: 230, y: 174, text: 'cos θ', size: 11, weight: 'bold', color: '#6366f1', anchor: 'middle' },
        { type: 'text', x: 222, y: 122, text: 'r=1', size: 11, weight: 'bold', color: '#f59e0b' },
        // ASTC Labels
        { type: 'text', x: 255, y: 60, text: 'Q1: ALL +ve', size: 11, weight: 'bold', color: '#10b981' },
        { type: 'text', x: 96, y: 74, text: 'Q2: sin, csc +', size: 11, weight: 'bold', color: '#0ea5e9' },
        { type: 'text', x: 92, y: 245, text: 'Q3: tan, cot +', size: 11, weight: 'bold', color: '#a855f7' },
        { type: 'text', x: 245, y: 245, text: 'Q4: cos, sec +', size: 11, weight: 'bold', color: '#f43f5e' },
        // Summary card on right
        { type: 'rect', x: 370, y: 42, w: 172, h: 230, rx: 12, stroke: '#6366f1', fill: 'rgba(99,102,241,0.08)', width: 1.5 },
        { type: 'text', x: 456, y: 66, text: 'QUICK IDENTITY BOX', size: 11, weight: 'bold', color: '#6366f1', anchor: 'middle' },
        { type: 'text', x: 382, y: 94, text: 'sin²θ + cos²θ = 1', size: 11, weight: 'bold', color: '#0f172a' },
        { type: 'text', x: 382, y: 120, text: '1 + tan²θ = sec²θ', size: 11, weight: 'bold', color: '#0f172a' },
        { type: 'text', x: 382, y: 146, text: '1 + cot²θ = csc²θ', size: 11, weight: 'bold', color: '#0f172a' },
        { type: 'text', x: 382, y: 178, text: 'sin 2θ = 2 sin θ cos θ', size: 11, weight: 'bold', color: '#0ea5e9' },
        { type: 'text', x: 382, y: 204, text: 'cos 2θ = cos²θ - sin²θ', size: 11, weight: 'bold', color: '#0ea5e9' },
        { type: 'text', x: 382, y: 230, text: '180° = π radians', size: 11, weight: 'bold', color: '#10b981' },
        { type: 'text', x: 382, y: 256, text: 'l = r · θ (in rad)', size: 11, weight: 'bold', color: '#10b981' },
      ],
    },
  },
  {
    id: 'trig-class-10',
    keywords: ['class 10 trigonometry', 'soh cah toa', 'heights and distances', 'angle of elevation', 'angle of depression', 'trig table'],
    classTag: 'Class 10',
    subject: 'Mathematics',
    titleEn: 'Class 10 Trigonometry & Heights-Distances Complete Formulas',
    titleHi: 'कक्षा 10 त्रिकोणमिति एवं ऊँचाई-दूरी संपूर्ण सूत्र',
    summaryEn: 'Complete Class 10 Board formula sheet covering SOH-CAH-TOA, exact values table (0° to 90°), complementary ratios, identities, and Angle of Elevation/Depression.',
    summaryHi: 'SOH-CAH-TOA, 0° से 90° मान सारणी, पूरक कोण, सर्वसमिकाएँ और उन्नयन/अवनमन कोण के सभी सूत्र।',
    groups: [
      {
        heading: '1. Right-Triangle Ratios (Pandit Badri Prasad)',
        headingHi: '1. समकोण त्रिभुज अनुपात',
        items: [
          'sin θ = Perpendicular (P) / Hypotenuse (H)',
          'cos θ = Base (B) / Hypotenuse (H)',
          'tan θ = Perpendicular (P) / Base (B) = sin θ / cos θ',
          'cosec θ = 1 / sin θ,  sec θ = 1 / cos θ,  cot θ = 1 / tan θ',
        ],
      },
      {
        heading: '2. Standard Angle Table (0°, 30°, 45°, 60°, 90°)',
        headingHi: '2. मानक कोण मान सारणी',
        items: [
          'sin: 0,  1/2,  1/√2,  √3/2,  1',
          'cos: 1,  √3/2,  1/√2,  1/2,  0',
          'tan: 0,  1/√3,  1,  √3,  Not Defined (∞)',
        ],
      },
      {
        heading: '3. Identities & Complementary Angles',
        headingHi: '3. सर्वसमिकाएँ एवं पूरक कोण',
        items: [
          'sin²θ + cos²θ = 1  |  1 + tan²θ = sec²θ  |  1 + cot²θ = cosec²θ',
          'sin(90° - θ) = cos θ  |  cos(90° - θ) = sin θ',
          'tan(90° - θ) = cot θ  |  sec(90° - θ) = cosec θ',
        ],
      },
    ],
    examTipsEn: [
      'Draw a neat labeled right triangle in Heights & Distances problems for 1 guaranteed step mark.',
      'Always substitute √3 = 1.732 and √2 = 1.414 if asked in decimal form.',
    ],
    examTipsHi: [
      'ऊँचाई और दूरी के प्रश्नों में हमेशा स्वच्छ समकोण त्रिभुज आरेख बनाएँ।',
      'जहाँ आवश्यक हो √3 = 1.732 और √2 = 1.414 मान रखें।',
    ],
    diagram: {
      id: 'right-triangle-elevation',
      title: 'Right Triangle & Angle of Elevation Scratch Sketch',
      titleHi: 'समकोण त्रिभुज एवं उन्नयन कोण आरेख',
      subtitle: 'Visual relation between Perpendicular (Opposite), Base (Adjacent) and Hypotenuse',
      viewBox: '0 0 560 300',
      elements: [
        { type: 'grid', step: 28 },
        { type: 'line', x1: 90, y1: 240, x2: 360, y2: 240, stroke: '#6366f1', width: 3 },
        { type: 'line', x1: 360, y1: 240, x2: 360, y2: 70, stroke: '#10b981', width: 3 },
        { type: 'line', x1: 90, y1: 240, x2: 360, y2: 70, stroke: '#f59e0b', width: 3 },
        { type: 'rect', x: 342, y: 222, w: 18, h: 18, stroke: '#64748b', fill: 'none', width: 1.8 },
        { type: 'path', d: 'M 140 240 A 50 50 0 0 0 132 213', stroke: '#f59e0b', fill: 'none', width: 2 },
        { type: 'text', x: 150, y: 227, text: 'θ', size: 15, weight: 'bold', color: '#f59e0b' },
        { type: 'text', x: 225, y: 264, text: 'Base (B) / Adjacent', size: 13, weight: 'bold', color: '#6366f1', anchor: 'middle' },
        { type: 'text', x: 374, y: 155, text: 'Perpendicular (P)', size: 13, weight: 'bold', color: '#10b981' },
        { type: 'text', x: 374, y: 174, text: '(Height of Tower)', size: 11, color: '#64748b' },
        { type: 'text', x: 195, y: 138, text: 'Hypotenuse (H)', size: 13, weight: 'bold', color: '#f59e0b' },
        { type: 'text', x: 90, y: 262, text: 'Observer (A)', size: 11, weight: 'bold', color: '#334155' },
        { type: 'text', x: 360, y: 56, text: 'Top (C)', size: 11, weight: 'bold', color: '#334155', anchor: 'middle' },
      ],
    },
  },
  {
    id: 'quadratic-parabola',
    keywords: ['quadratic', 'parabola', 'discriminant', 'polynomial', 'roots', 'vertex', 'द्विघात', 'परवलय', 'बहुपद'],
    classTag: 'Class 10–12',
    subject: 'Mathematics',
    titleEn: 'Quadratic Equations & Parabola Complete Formulas',
    titleHi: 'द्विघात समीकरण एवं परवलय के संपूर्ण सूत्र',
    summaryEn: 'Standard form ax² + bx + c = 0, Sridharacharya formula, Discriminant nature of roots, Vieta sum/product, and parabola vertex coordinates.',
    summaryHi: 'श्रीधराचार्य सूत्र, विविक्तकर D के तीन नियम, मूलों का योग व गुणनफल तथा परवलय का शीर्ष बिंदु।',
    groups: [
      {
        heading: '1. Roots & Sridharacharya Formula',
        headingHi: '1. मूल एवं श्रीधराचार्य सूत्र',
        items: [
          'Standard Form: ax² + bx + c = 0  (a ≠ 0)',
          'Quadratic Formula: x = (-b ± √(b² - 4ac)) / (2a)',
          'Discriminant: D = b² - 4ac',
          'D > 0 ⇒ Two distinct real roots  |  D = 0 ⇒ Equal roots (-b/2a)  |  D < 0 ⇒ No real roots',
        ],
      },
      {
        heading: '2. Sum, Product & Polynomial Formation',
        headingHi: '2. मूलों का योग, गुणनफल एवं समीकरण निर्माण',
        items: [
          'Sum of roots: α + β = -b / a   |   Product of roots: αβ = c / a',
          'Quadratic from roots: k · [x² - (α + β)x + αβ] = 0',
          'Symmetric relation: α² + β² = (α + β)² - 2αβ   |   |α - β| = √D / |a|',
          'Parabola Vertex of y = ax² + bx + c:  V = (-b / 2a, -D / 4a)',
        ],
      },
    ],
    examTipsEn: [
      'Always check if coefficient a > 0 (parabola opens upward) or a < 0 (opens downward).',
      'For equal roots problems, immediately set b² - 4ac = 0.',
    ],
    examTipsHi: [
      'यदि मूल समान (equal roots) दिए हों तो तुरंत D = b² - 4ac = 0 रखें।',
      'a > 0 पर परवलय ऊपर खुलता है और a < 0 पर नीचे की ओर खुलता है।',
    ],
    diagram: {
      id: 'quadratic-parabola-graph',
      title: 'Quadratic Parabola y = ax² + bx + c (Scratch Sketch)',
      titleHi: 'द्विघात बहुपद परवलय आरेख',
      subtitle: 'Shows Roots (α, β) on X-axis, Axis of Symmetry, and Minimum Vertex (-b/2a, -D/4a)',
      viewBox: '0 0 560 300',
      elements: [
        { type: 'grid', step: 28 },
        { type: 'arrow', x1: 60, y1: 165, x2: 360, y2: 165, stroke: '#64748b', width: 1.6, label: 'X', lx: 368, ly: 169 },
        { type: 'arrow', x1: 205, y1: 285, x2: 205, y2: 25, stroke: '#64748b', width: 1.6, label: 'Y', lx: 205, ly: 18 },
        { type: 'path', d: 'M 110 42 Q 218 395 326 42', stroke: '#0ea5e9', fill: 'none', width: 2.8 },
        { type: 'line', x1: 218, y1: 42, x2: 218, y2: 250, stroke: '#a855f7', width: 1.6, dashed: true },
        { type: 'circle', cx: 158, cy: 165, r: 5, stroke: '#10b981', fill: '#10b981', width: 1 },
        { type: 'circle', cx: 278, cy: 165, r: 5, stroke: '#10b981', fill: '#10b981', width: 1 },
        { type: 'circle', cx: 218, cy: 219, r: 5, stroke: '#f59e0b', fill: '#f59e0b', width: 1 },
        { type: 'text', x: 146, y: 152, text: 'α (Root 1)', size: 11, weight: 'bold', color: '#10b981', anchor: 'end' },
        { type: 'text', x: 288, y: 152, text: 'β (Root 2)', size: 11, weight: 'bold', color: '#10b981' },
        { type: 'text', x: 218, y: 242, text: 'Vertex (-b/2a, -D/4a)', size: 11, weight: 'bold', color: '#f59e0b', anchor: 'middle' },
        { type: 'text', x: 230, y: 54, text: 'a > 0 (Upward)', size: 11, weight: 'bold', color: '#0ea5e9' },
        { type: 'rect', x: 382, y: 45, w: 162, h: 190, rx: 12, stroke: '#0ea5e9', fill: 'rgba(14,165,233,0.08)', width: 1.4 },
        { type: 'text', x: 463, y: 69, text: 'ROOT NATURE (D)', size: 11, weight: 'bold', color: '#0ea5e9', anchor: 'middle' },
        { type: 'text', x: 394, y: 98, text: 'D = b² - 4ac', size: 11, weight: 'bold', color: '#0f172a' },
        { type: 'text', x: 394, y: 126, text: 'D > 0: 2 Real Roots', size: 11, color: '#10b981' },
        { type: 'text', x: 394, y: 154, text: 'D = 0: Equal Roots', size: 11, color: '#f59e0b' },
        { type: 'text', x: 394, y: 182, text: 'D < 0: Imaginary', size: 11, color: '#f43f5e' },
        { type: 'text', x: 394, y: 214, text: 'α+β=-b/a | αβ=c/a', size: 10, weight: 'bold', color: '#6366f1' },
      ],
    },
  },
  {
    id: 'calculus-complete',
    keywords: ['calculus', 'derivative', 'differentiation', 'integration', 'integral', 'limit', 'limits', 'chain rule', 'अवकलन', 'समाकलन', 'सीमा'],
    classTag: 'Class 11–12',
    subject: 'Mathematics',
    titleEn: 'Complete Calculus: Limits, Differentiation & Integration Formulas',
    titleHi: 'संपूर्ण कैलकुलस: सीमा, अवकलन एवं समाकलन सूत्र (Class 11–12)',
    summaryEn: 'All standard Limits, Product/Quotient/Chain rules, Derivatives of algebraic/trig/inverse/log functions, and Indefinite + Definite Integrals.',
    summaryHi: 'लिमिट्स, अवकलन (Chain Rule, Product Rule) और समाकलन (निश्चित एवं अनिश्चित) के सभी मानक सूत्र।',
    groups: [
      {
        heading: '1. Standard Limits (Class 11–12)',
        headingHi: '1. मानक सीमाएँ (Limits)',
        items: [
          'lim(x→a) (xⁿ - aⁿ) / (x - a) = n · aⁿ⁻¹',
          'lim(x→0) (sin x / x) = 1   |   lim(x→0) (tan x / x) = 1',
          'lim(x→0) ((eˣ - 1) / x) = 1   |   lim(x→0) ((aˣ - 1) / x) = ln a',
          'lim(x→0) (1 + x)^(1/x) = e   |   lim(x→∞) (1 + 1/x)ˣ = e',
        ],
      },
      {
        heading: '2. Differentiation Rules & Standard Derivatives',
        headingHi: '2. अवकलन नियम एवं मानक अवकलज',
        items: [
          'Product Rule: (u·v)′ = u·v′ + v·u′   |   Quotient Rule: (u/v)′ = (v·u′ - u·v′) / v²',
          'd/dx(xⁿ) = n xⁿ⁻¹  |  d/dx(eˣ) = eˣ  |  d/dx(aˣ) = aˣ ln a  |  d/dx(ln x) = 1/x',
          'd/dx(sin x) = cos x  |  d/dx(cos x) = -sin x  |  d/dx(tan x) = sec²x',
          'd/dx(cot x) = -cosec²x  |  d/dx(sec x) = sec x tan x  |  d/dx(cosec x) = -cosec x cot x',
          'd/dx(sin⁻¹x) = 1/√(1 - x²)  |  d/dx(tan⁻¹x) = 1/(1 + x²)',
        ],
      },
      {
        heading: '3. Integration Formulas & Definite Properties',
        headingHi: '3. समाकलन सूत्र एवं निश्चित समाकलन गुणधर्म',
        items: [
          '∫ xⁿ dx = xⁿ⁺¹ / (n + 1) + C  (n ≠ -1)   |   ∫ (1/x) dx = ln|x| + C',
          '∫ eˣ dx = eˣ + C   |   ∫ sin x dx = -cos x + C   |   ∫ cos x dx = sin x + C',
          '∫ sec²x dx = tan x + C   |   ∫ dx / (a² + x²) = (1/a) tan⁻¹(x/a) + C',
          '∫ dx / √(a² - x²) = sin⁻¹(x/a) + C   |   By Parts: ∫ u·v dx = u∫v dx - ∫(u′ ∫v dx)dx',
          'King Property: ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a - x) dx',
        ],
      },
    ],
    examTipsEn: [
      'Remember ILATE rule (Inverse, Log, Algebraic, Trig, Exponential) when picking u in Integration by Parts.',
      'King property ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a-x)dx solves 70% of 4-mark definite integral questions.',
    ],
    examTipsHi: [
      'खंडशः समाकलन में u चुनने के लिए ILATE नियम का प्रयोग करें।',
      'निश्चित समाकलन में King Property ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a-x)dx सबसे उपयोगी है।',
    ],
    diagram: {
      id: 'calculus-tangent-area',
      title: 'Calculus Concept: Derivative Slope & Integral Area',
      titleHi: 'कैलकुलस आरेख: स्पर्श रेखा ढाल एवं वक्र के नीचे क्षेत्रफल',
      subtitle: 'dy/dx = Slope of Tangent at P(x, y)  |  ∫ₐᵇ f(x)dx = Shaded Area under curve',
      viewBox: '0 0 560 300',
      elements: [
        { type: 'grid', step: 28 },
        { type: 'arrow', x1: 60, y1: 245, x2: 390, y2: 245, stroke: '#64748b', width: 1.6, label: 'X', lx: 398, ly: 249 },
        { type: 'arrow', x1: 90, y1: 270, x2: 90, y2: 28, stroke: '#64748b', width: 1.6, label: 'Y', lx: 90, ly: 20 },
        { type: 'path', d: 'M 140 245 L 140 178 Q 220 120 305 78 L 305 245 Z', stroke: 'none', fill: 'rgba(16,185,129,0.22)' },
        { type: 'path', d: 'M 105 210 Q 210 125 355 56', stroke: '#0ea5e9', fill: 'none', width: 2.8 },
        { type: 'line', x1: 145, y1: 215, x2: 315, y2: 75, stroke: '#f59e0b', width: 2.2 },
        { type: 'circle', cx: 230, cy: 145, r: 5, stroke: '#f59e0b', fill: '#f59e0b', width: 1 },
        { type: 'text', x: 236, y: 162, text: 'P (Slope = dy/dx)', size: 11, weight: 'bold', color: '#f59e0b' },
        { type: 'text', x: 222, y: 218, text: 'Area = ∫ₐᵇ f(x) dx', size: 12, weight: 'bold', color: '#10b981', anchor: 'middle' },
        { type: 'text', x: 140, y: 262, text: 'a', size: 12, weight: 'bold', color: '#334155', anchor: 'middle' },
        { type: 'text', x: 305, y: 262, text: 'b', size: 12, weight: 'bold', color: '#334155', anchor: 'middle' },
        { type: 'text', x: 342, y: 46, text: 'y = f(x)', size: 12, weight: 'bold', color: '#0ea5e9' },
      ],
    },
  },
  {
    id: 'ohms-law-electricity',
    keywords: ['ohm', 'resistance', 'circuit', 'current', 'voltage', 'power', 'electricity', 'series', 'parallel', 'joule', 'ओम', 'विद्युत', 'प्रतिरोध'],
    classTag: 'Class 10–12',
    subject: 'Physics',
    titleEn: "Ohm's Law & Complete Current Electricity Formulas",
    titleHi: 'ओम का नियम एवं विद्युत धारा के संपूर्ण सूत्र',
    summaryEn: "Ohm's Law V = IR, resistivity, series/parallel resistance combinations, electrical power P = VI, Joule heating law, and 1 kWh conversion.",
    summaryHi: 'ओम का नियम V = IR, विशिष्ट प्रतिरोध, श्रेणी व समांतर क्रम संयोजन, विद्युत शक्ति और जूल तापन नियम।',
    groups: [
      {
        heading: '1. Charge, Current & Potential Difference',
        headingHi: '1. आवेश, धारा एवं विभवांतर',
        items: [
          'Q = n · e  (where e = 1.6 × 10⁻¹⁹ C)   |   Current I = Q / t  (Ampere)',
          'Potential Difference V = W / Q  (Volt = Joule / Coulomb)',
          'Ohm’s Law: V = I · R  (at constant temperature)',
          'Resistance R = ρ · L / A  (ρ = Resistivity in Ω·m)',
        ],
      },
      {
        heading: '2. Series, Parallel & Electrical Power',
        headingHi: '2. श्रेणी/समांतर संयोजन एवं विद्युत शक्ति',
        items: [
          'Series: R_eq = R₁ + R₂ + R₃  (Current I is same in all resistors)',
          'Parallel: 1/R_eq = 1/R₁ + 1/R₂ + 1/R₃  (Voltage V is same across all)',
          'Power: P = W / t = V · I = I² R = V² / R  (Watt)',
          'Joule Heating: H = I² R t = V I t  |  1 kWh (1 Unit) = 3.6 × 10⁶ Joules',
        ],
      },
    ],
    examTipsEn: [
      'Ammeter is always connected in Series (low resistance); Voltmeter is always in Parallel (high resistance).',
      'If a wire is stretched to n times its length, new resistance becomes n² times original R.',
    ],
    examTipsHi: [
      'ऐमीटर को हमेशा श्रेणीक्रम (Series) में और वोल्टमीटर को हमेशा समांतरक्रम (Parallel) में जोड़ा जाता है।',
      'यदि तार को खींचकर लंबाई n गुना की जाए तो नया प्रतिरोध n² गुना हो जाता है।',
    ],
    diagram: {
      id: 'ohms-circuit-diagram',
      title: "Ohm's Law Circuit Diagram (Scratch Sketch)",
      titleHi: 'ओम का नियम परिपथ आरेख',
      subtitle: 'Shows Battery (V), Key (K), Series Ammeter (A), Resistor (R), and Parallel Voltmeter (V)',
      viewBox: '0 0 560 300',
      elements: [
        { type: 'grid', step: 28 },
        // Outer circuit loop
        { type: 'line', x1: 110, y1: 85, x2: 430, y2: 85, stroke: '#0ea5e9', width: 2.5 },
        { type: 'line', x1: 430, y1: 85, x2: 430, y2: 230, stroke: '#0ea5e9', width: 2.5 },
        { type: 'line', x1: 430, y1: 230, x2: 110, y2: 230, stroke: '#0ea5e9', width: 2.5 },
        { type: 'line', x1: 110, y1: 230, x2: 110, y2: 85, stroke: '#0ea5e9', width: 2.5 },
        // Resistor box at top
        { type: 'rect', x: 225, y: 69, w: 96, h: 32, rx: 4, stroke: '#f59e0b', fill: '#fffbeb', width: 2.2 },
        { type: 'text', x: 273, y: 89, text: 'Resistor (R)', size: 12, weight: 'bold', color: '#b45309', anchor: 'middle' },
        // Voltmeter in parallel above R
        { type: 'line', x1: 200, y1: 85, x2: 200, y2: 34, stroke: '#10b981', width: 2 },
        { type: 'line', x1: 200, y1: 34, x2: 346, y2: 34, stroke: '#10b981', width: 2 },
        { type: 'line', x1: 346, y1: 34, x2: 346, y2: 85, stroke: '#10b981', width: 2 },
        { type: 'circle', cx: 273, cy: 34, r: 16, stroke: '#10b981', fill: '#ecfdf5', width: 2.2 },
        { type: 'text', x: 273, y: 39, text: 'V', size: 13, weight: 'bold', color: '#047857', anchor: 'middle' },
        // Ammeter in series on left branch
        { type: 'circle', cx: 110, cy: 158, r: 18, stroke: '#6366f1', fill: '#eef2ff', width: 2.2 },
        { type: 'text', x: 110, y: 163, text: 'A', size: 13, weight: 'bold', color: '#4338ca', anchor: 'middle' },
        { type: 'text', x: 74, y: 162, text: 'Series', size: 10, weight: 'bold', color: '#6366f1', anchor: 'end' },
        // Battery symbol at bottom
        { type: 'rect', x: 225, y: 214, w: 96, h: 32, rx: 6, stroke: '#0f172a', fill: '#f8fafc', width: 2 },
        { type: 'text', x: 273, y: 234, text: 'Battery (+ V -)', size: 11, weight: 'bold', color: '#0f172a', anchor: 'middle' },
        // Current direction arrow
        { type: 'arrow', x1: 155, y1: 72, x2: 205, y2: 72, stroke: '#f43f5e', width: 2.2, label: 'I = V/R', lx: 178, ly: 63 },
        { type: 'text', x: 446, y: 160, text: 'V ∝ I', size: 14, weight: 'bold', color: '#0ea5e9' },
        { type: 'text', x: 446, y: 180, text: 'V = I × R', size: 12, weight: 'bold', color: '#334155' },
      ],
    },
  },
  {
    id: 'optics-ray-formulas',
    keywords: ['optics', 'mirror', 'lens', 'refraction', 'reflection', 'snell', 'focal', 'magnification', 'प्रकाश', 'दर्पण', 'लेंस'],
    classTag: 'Class 10 & 12',
    subject: 'Physics',
    titleEn: 'Complete Optics: Mirror, Lens, Magnification & Snell’s Law',
    titleHi: 'प्रकाशिकी: दर्पण, लेंस, आवर्धन एवं स्नेल का नियम',
    summaryEn: 'Complete ray-optics equations with sign convention: Mirror formula, Lens formula, Magnification, Power of lens, Refractive index, and Critical angle.',
    summaryHi: 'चिह्न परिपाटी सहित दर्पण सूत्र, लेंस सूत्र, आवर्धन, लेंस की क्षमता और अपवर्तनांक के सभी सूत्र।',
    groups: [
      {
        heading: '1. Mirrors & Lenses',
        headingHi: '1. दर्पण एवं लेंस सूत्र',
        items: [
          'Relation R = 2f  (Focal length = half of radius of curvature)',
          'Mirror Formula: 1/f = 1/v + 1/u   |   Magnification (Mirror): m = h′/h = -v/u',
          'Lens Formula: 1/f = 1/v - 1/u   |   Magnification (Lens): m = h′/h = +v/u',
          'Power of Lens: P = 1 / f (in metres) = 100 / f (in cm)   [Unit: Dioptre D]',
        ],
      },
      {
        heading: '2. Refraction, Snell’s Law & Total Internal Reflection',
        headingHi: '2. अपवर्तन, स्नेल नियम एवं पूर्ण आंतरिक परावर्तन',
        items: [
          'Snell’s Law: n₁ sin i = n₂ sin r   |   Refractive Index n = c / v',
          'Critical Angle: sin C = 1 / n  (from denser to rarer medium)',
          'Lens Maker Formula (Class 12): 1/f = (n - 1)(1/R₁ - 1/R₂)',
        ],
      },
    ],
    examTipsEn: [
      'Object distance u is ALWAYS negative by New Cartesian Sign Convention.',
      'Convex lens / Concave mirror focal length sign: f(+ve) for convex lens, f(-ve) for concave mirror.',
    ],
    examTipsHi: [
      'वस्तु की दूरी u हमेशा ऋणात्मक (-) ली जाती है।',
      'उत्तल लेंस की क्षमता (+) और अवतल लेंस की क्षमता (-) होती है।',
    ],
    diagram: {
      id: 'optics-convex-lens-ray',
      title: 'Convex Lens Ray Diagram Scratch Sketch',
      titleHi: 'उत्तल लेंस किरण आरेख',
      subtitle: 'Parallel Ray passes through F₂, Optical Center (O) Ray goes straight to form Real Image',
      viewBox: '0 0 560 300',
      elements: [
        { type: 'grid', step: 28 },
        { type: 'line', x1: 45, y1: 155, x2: 515, y2: 155, stroke: '#64748b', width: 1.6 },
        { type: 'path', d: 'M 280 55 Q 305 155 280 255 Q 255 155 280 55 Z', stroke: '#0ea5e9', fill: 'rgba(14,165,233,0.16)', width: 2.4 },
        { type: 'line', x1: 280, y1: 50, x2: 280, y2: 260, stroke: '#0ea5e9', width: 1.2, dashed: true },
        // Object arrow
        { type: 'arrow', x1: 120, y1: 155, x2: 120, y2: 95, stroke: '#10b981', width: 3, label: 'Object', lx: 112, ly: 86 },
        // Rays
        { type: 'line', x1: 120, y1: 95, x2: 280, y2: 95, stroke: '#f59e0b', width: 2 },
        { type: 'line', x1: 280, y1: 95, x2: 430, y2: 215, stroke: '#f59e0b', width: 2 },
        { type: 'line', x1: 120, y1: 95, x2: 430, y2: 215, stroke: '#a855f7', width: 2 },
        // Image arrow
        { type: 'arrow', x1: 430, y1: 155, x2: 430, y2: 215, stroke: '#f43f5e', width: 3, label: 'Real Inverted Image', lx: 435, ly: 232 },
        { type: 'circle', cx: 200, cy: 155, r: 3.5, stroke: '#0f172a', fill: '#0f172a' },
        { type: 'circle', cx: 355, cy: 155, r: 3.5, stroke: '#0f172a', fill: '#0f172a' },
        { type: 'text', x: 200, y: 173, text: 'F₁', size: 11, weight: 'bold', color: '#0f172a', anchor: 'middle' },
        { type: 'text', x: 274, y: 173, text: 'O', size: 11, weight: 'bold', color: '#0f172a' },
        { type: 'text', x: 355, y: 173, text: 'F₂', size: 11, weight: 'bold', color: '#0f172a', anchor: 'middle' },
        { type: 'text', x: 280, y: 40, text: 'Convex Lens (1/f = 1/v - 1/u)', size: 12, weight: 'bold', color: '#0ea5e9', anchor: 'middle' },
      ],
    },
  },
  {
    id: 'mechanics-newton-motion',
    keywords: ['newton', 'motion', 'force', 'kinematics', 'gravitation', 'work', 'energy', 'momentum', 'न्यूटन', 'गति', 'बल', 'गुरुत्वाकर्षण'],
    classTag: 'Class 9 & 11',
    subject: 'Physics',
    titleEn: 'Complete Mechanics: Motion, Newton’s Laws, Work-Energy & Gravitation',
    titleHi: 'यांत्रिकी: गति के समीकरण, न्यूटन नियम, कार्य-ऊर्जा एवं गुरुत्वाकर्षण',
    summaryEn: 'Kinematics 3 equations, Newton’s 2nd law F=ma, momentum conservation, work-energy theorem, power, and Newton’s Universal Law of Gravitation.',
    summaryHi: 'गति के तीनों समीकरण, संवेग संरक्षण, कार्य-ऊर्जा प्रमेय और गुरुत्वाकर्षण के सभी सूत्र।',
    groups: [
      {
        heading: '1. Equations of Motion & Newton’s Laws',
        headingHi: '1. गति के समीकरण एवं बल नियम',
        items: [
          'v = u + at   |   s = ut + ½at²   |   v² - u² = 2as',
          'Momentum p = m·v   |   Force F = Δp/Δt = m·a  (1 N = 1 kg·m/s²)',
          'Impulse J = F·Δt = mv - mu   |   Centripetal Force F_c = mv² / r',
        ],
      },
      {
        heading: '2. Work, Energy, Power & Gravitation',
        headingHi: '2. कार्य, ऊर्जा, शक्ति एवं गुरुत्वाकर्षण',
        items: [
          'Work W = F·s cos θ   |   KE = ½mv² = p² / 2m   |   PE = mgh',
          'Power P = W / t = F · v   (1 HP = 746 Watt)',
          'Gravitation F = G m₁ m₂ / r²  (G = 6.67 × 10⁻¹¹ N·m²/kg²)  |  g = GM / R² ≈ 9.8 m/s²',
          'Escape Velocity v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s (Earth)',
        ],
      },
    ],
    examTipsEn: [
      'For motion under gravity upward, take a = -g; downward, take a = +g.',
      'Momentum is conserved whenever net external force F_ext = 0.',
    ],
    examTipsHi: [
      'ऊपर फेंकी गई वस्तु के लिए a = -g और नीचे गिरती वस्तु के लिए a = +g लें।',
      'बाह्य बल शून्य होने पर कुल संवेग हमेशा संरक्षित रहता है।',
    ],
    diagram: {
      id: 'inclined-plane-fbd',
      title: 'Inclined Plane Free-Body Force Diagram (Scratch Sketch)',
      titleHi: 'आनत तल मुक्त पिंड बल आरेख (FBD)',
      subtitle: 'Resolving weight mg into mg cos θ (normal) and mg sin θ (parallel along slope)',
      viewBox: '0 0 560 300',
      elements: [
        { type: 'grid', step: 28 },
        { type: 'line', x1: 80, y1: 245, x2: 430, y2: 245, stroke: '#64748b', width: 2.5 },
        { type: 'line', x1: 80, y1: 245, x2: 390, y2: 90, stroke: '#0ea5e9', width: 2.8 },
        { type: 'line', x1: 390, y1: 90, x2: 390, y2: 245, stroke: '#64748b', width: 2 },
        // Block on incline
        { type: 'path', d: 'M 215 177 L 268 150 L 251 117 L 198 144 Z', stroke: '#f59e0b', fill: 'rgba(245,158,11,0.22)', width: 2.4 },
        // Force vectors
        { type: 'arrow', x1: 233, y1: 147, x2: 233, y2: 235, stroke: '#f43f5e', width: 2.4, label: 'mg (Weight)', lx: 242, ly: 228 },
        { type: 'arrow', x1: 233, y1: 147, x2: 201, y2: 84, stroke: '#10b981', width: 2.4, label: 'Normal (N = mg cos θ)', lx: 196, ly: 75 },
        { type: 'arrow', x1: 233, y1: 147, x2: 168, y2: 180, stroke: '#6366f1', width: 2.4, label: 'mg sin θ', lx: 132, ly: 170 },
        { type: 'arrow', x1: 233, y1: 147, x2: 295, y2: 116, stroke: '#a855f7', width: 2.2, label: 'Friction (f)', lx: 298, ly: 112 },
        { type: 'text', x: 128, y: 236, text: 'θ', size: 14, weight: 'bold', color: '#0ea5e9' },
      ],
    },
  },
  {
    id: 'mensuration-3d',
    keywords: ['mensuration', 'volume', 'surface area', 'cylinder', 'cone', 'sphere', 'hemisphere', 'cuboid', 'cube', 'क्षेत्रमिति', 'आयतन', 'पृष्ठीय क्षेत्रफल'],
    classTag: 'Class 8–10',
    subject: 'Mathematics',
    titleEn: 'Complete 2D & 3D Mensuration Surface Area & Volume Formulas',
    titleHi: 'संपूर्ण 2D एवं 3D क्षेत्रमिति: पृष्ठीय क्षेत्रफल व आयतन सूत्र',
    summaryEn: 'Every perimeter, area, CSA, TSA, and Volume formula for Cube, Cuboid, Cylinder, Cone, Sphere, Hemisphere, Frustum, and Circle Sector.',
    summaryHi: 'घन, घनाभ, बेलन, शंकु, गोला, अर्धगोला और वृत्त के त्रिज्यखंड के सभी सूत्र।',
    groups: [
      {
        heading: '1. 3D Solids (CSA, TSA & Volume)',
        headingHi: '1. त्रिविमीय ठोस (वक्र, कुल पृष्ठीय क्षेत्रफल व आयतन)',
        items: [
          'Cube (side a): LSA = 4a²  |  TSA = 6a²  |  Volume = a³  |  Diagonal = a√3',
          'Cuboid (l, b, h): LSA = 2h(l+b)  |  TSA = 2(lb+bh+hl)  |  Volume = l·b·h',
          'Cylinder (r, h): CSA = 2πrh  |  TSA = 2πr(r + h)  |  Volume = πr²h',
          'Cone (r, h, l): Slant l = √(r² + h²)  |  CSA = πrl  |  TSA = πr(r + l)  |  Vol = ⅓πr²h',
          'Sphere (r): Surface Area = 4πr²  |  Volume = (4/3)πr³',
          'Hemisphere (r): CSA = 2πr²  |  TSA = 3πr²  |  Volume = (2/3)πr³',
        ],
      },
      {
        heading: '2. Circles, Triangles & Quadrilaterals',
        headingHi: '2. वृत्त एवं त्रिभुज क्षेत्रफल',
        items: [
          'Circle: Circumference = 2πr  |  Area = πr²  |  Sector Area = (θ/360)πr²',
          'Heron’s Formula: Area = √(s(s-a)(s-b)(s-c))  where s = (a+b+c)/2',
          'Equilateral Triangle: Area = (√3 / 4) a²  |  Height = (√3 / 2) a',
        ],
      },
    ],
    examTipsEn: [
      'When one solid melts into another, TOTAL VOLUME remains constant.',
      'Check diameter vs radius carefully: r = d / 2.',
    ],
    examTipsHi: [
      'एक ठोस को पिघलाकर दूसरा ठोस बनाने पर कुल आयतन (Volume) समान रहता है।',
      'प्रश्न में व्यास (diameter) दिया हो तो पहले r = d/2 निकालें।',
    ],
    diagram: {
      id: 'cone-cylinder-3d',
      title: '3D Cone & Cylinder Dimension Scratch Sketch',
      titleHi: 'बेलन एवं शंकु 3D आरेख (r, h, l)',
      subtitle: 'Cone Slant Height l = √(r² + h²) and Cylinder r, h relation (Cone Vol = ⅓ Cylinder Vol)',
      viewBox: '0 0 560 300',
      elements: [
        { type: 'grid', step: 28 },
        // Cone on left
        { type: 'line', x1: 155, y1: 65, x2: 90, y2: 225, stroke: '#0ea5e9', width: 2.5 },
        { type: 'line', x1: 155, y1: 65, x2: 220, y2: 225, stroke: '#0ea5e9', width: 2.5 },
        { type: 'path', d: 'M 90 225 A 65 20 0 1 0 220 225 A 65 20 0 1 0 90 225', stroke: '#0ea5e9', fill: 'rgba(14,165,233,0.12)', width: 2.2 },
        { type: 'line', x1: 155, y1: 65, x2: 155, y2: 225, stroke: '#10b981', width: 2, dashed: true },
        { type: 'line', x1: 155, y1: 225, x2: 220, y2: 225, stroke: '#f59e0b', width: 2.2 },
        { type: 'text', x: 162, y: 155, text: 'h', size: 13, weight: 'bold', color: '#10b981' },
        { type: 'text', x: 186, y: 219, text: 'r', size: 13, weight: 'bold', color: '#f59e0b' },
        { type: 'text', x: 202, y: 136, text: 'l = √(r²+h²)', size: 11, weight: 'bold', color: '#0ea5e9' },
        { type: 'text', x: 155, y: 270, text: 'Cone: V = ⅓ πr²h', size: 12, weight: 'bold', color: '#0f172a', anchor: 'middle' },
        // Cylinder on right
        { type: 'path', d: 'M 335 80 A 65 18 0 1 0 465 80 A 65 18 0 1 0 335 80', stroke: '#6366f1', fill: 'rgba(99,102,241,0.12)', width: 2.2 },
        { type: 'line', x1: 335, y1: 80, x2: 335, y2: 225, stroke: '#6366f1', width: 2.5 },
        { type: 'line', x1: 465, y1: 80, x2: 465, y2: 225, stroke: '#6366f1', width: 2.5 },
        { type: 'path', d: 'M 335 225 A 65 18 0 0 0 465 225', stroke: '#6366f1', fill: 'rgba(99,102,241,0.12)', width: 2.2 },
        { type: 'line', x1: 400, y1: 80, x2: 465, y2: 80, stroke: '#f59e0b', width: 2 },
        { type: 'text', x: 430, y: 74, text: 'r', size: 12, weight: 'bold', color: '#f59e0b' },
        { type: 'text', x: 476, y: 156, text: 'h', size: 13, weight: 'bold', color: '#6366f1' },
        { type: 'text', x: 400, y: 270, text: 'Cylinder: V = πr²h', size: 12, weight: 'bold', color: '#0f172a', anchor: 'middle' },
      ],
    },
  },
  {
    id: 'chemistry-core-formulas',
    keywords: ['chemistry', 'mole', 'molarity', 'molality', 'bohr', 'nernst', 'ph', 'thermodynamics', 'electrochemistry', 'रसायन', 'मोल'],
    classTag: 'Class 9–12',
    subject: 'Chemistry',
    titleEn: 'Complete Physical Chemistry: Mole, Molarity, Bohr, Thermo & Nernst Formulas',
    titleHi: 'भौतिक रसायन के संपूर्ण सूत्र: मोल, मोलरता, बोर मॉडल, ऊष्मागतिकी व नेर्नस्ट',
    summaryEn: 'Mole relations, Molarity/Molality, Bohr energy/radius, Ideal Gas PV=nRT, First Law, Gibbs free energy, pH scale, and Nernst EMF equation.',
    summaryHi: 'मोल संकल्पना, सांद्रता इकाइयाँ, बोर त्रिज्या व ऊर्जा, आदर्श गैस समीकरण, pH तथा नेर्नस्ट समीकरण।',
    groups: [
      {
        heading: '1. Mole Concept & Solutions',
        headingHi: '1. मोल संकल्पना एवं विलयन',
        items: [
          'Moles n = Mass / Molar Mass = N / Nₐ  (Nₐ = 6.022 × 10²³) = V(STP) / 22.4 L',
          'Molarity M = Moles of solute / Volume of solution (in L)',
          'Molality m = Moles of solute / Mass of solvent (in kg)',
          'Raoult’s Law: P_total = P₁°χ₁ + P₂°χ₂  |  ΔT_b = K_b · m  |  π = C R T',
        ],
      },
      {
        heading: '2. Atomic Structure, Thermodynamics & Electrochemistry',
        headingHi: '2. परमाणु संरचना, ऊष्मागतिकी व वैद्युत रसायन',
        items: [
          'Bohr Radius: rₙ = 0.529 × (n² / Z) Å   |   Energy Eₙ = -13.6 × (Z² / n²) eV',
          'Ideal Gas: PV = nRT  (R = 8.314 J/mol·K = 0.0821 L·atm/mol·K)',
          'Gibbs Energy: ΔG = ΔH - TΔS  (ΔG < 0 ⇒ Spontaneous)',
          'pH = -log₁₀[H⁺]  |  pH + pOH = 14 (at 25°C)',
          'Nernst Equation (298 K): E_cell = E°_cell - (0.0591 / n) log₁₀ Q',
        ],
      },
    ],
    examTipsEn: [
      'Molality (m) and Mole Fraction (χ) are independent of temperature; Molarity (M) changes with temperature.',
      'At equilibrium, ΔG = 0 and E_cell = 0.',
    ],
    examTipsHi: [
      'मोललता (m) और मोल अंश (χ) तापमान से स्वतंत्र होते हैं, जबकि मोलरता (M) तापमान पर निर्भर करती है।',
      'साम्यावस्था पर ΔG = 0 तथा E_cell = 0 होता है।',
    ],
    diagram: {
      id: 'bohr-atom-shells',
      title: 'Bohr Atomic Shell Model K, L, M (2n² Rule Scratch Sketch)',
      titleHi: 'बोर परमाणु कक्ष आरेख (K, L, M कक्षाएँ)',
      subtitle: 'Nucleus (Protons + Neutrons) surrounded by Quantized Orbitals n=1(2), n=2(8), n=3(18)',
      viewBox: '0 0 560 300',
      elements: [
        { type: 'grid', step: 28 },
        { type: 'circle', cx: 210, cy: 150, r: 18, stroke: '#f43f5e', fill: 'rgba(244,63,94,0.2)', width: 2.2 },
        { type: 'text', x: 210, y: 154, text: 'p⁺ + n⁰', size: 10, weight: 'bold', color: '#be123c', anchor: 'middle' },
        { type: 'circle', cx: 210, cy: 150, r: 46, stroke: '#0ea5e9', fill: 'none', width: 1.8, dashed: true },
        { type: 'circle', cx: 210, cy: 150, r: 78, stroke: '#10b981', fill: 'none', width: 1.8, dashed: true },
        { type: 'circle', cx: 210, cy: 150, r: 112, stroke: '#6366f1', fill: 'none', width: 1.8, dashed: true },
        // Electrons
        { type: 'circle', cx: 256, cy: 150, r: 5, stroke: '#0ea5e9', fill: '#0ea5e9' },
        { type: 'circle', cx: 164, cy: 150, r: 5, stroke: '#0ea5e9', fill: '#0ea5e9' },
        { type: 'circle', cx: 210, cy: 72, r: 5, stroke: '#10b981', fill: '#10b981' },
        { type: 'circle', cx: 210, cy: 228, r: 5, stroke: '#10b981', fill: '#10b981' },
        { type: 'circle', cx: 322, cy: 150, r: 5, stroke: '#6366f1', fill: '#6366f1' },
        { type: 'text', x: 250, y: 102, text: 'K (n=1)', size: 10, weight: 'bold', color: '#0ea5e9' },
        { type: 'text', x: 274, y: 80, text: 'L (n=2)', size: 10, weight: 'bold', color: '#10b981' },
        { type: 'text', x: 300, y: 56, text: 'M (n=3)', size: 10, weight: 'bold', color: '#6366f1' },
        { type: 'rect', x: 360, y: 55, w: 180, h: 190, rx: 12, stroke: '#6366f1', fill: 'rgba(99,102,241,0.08)', width: 1.5 },
        { type: 'text', x: 450, y: 80, text: 'BOHR FORMULAS', size: 11, weight: 'bold', color: '#6366f1', anchor: 'middle' },
        { type: 'text', x: 374, y: 112, text: 'Max e⁻ = 2n²', size: 12, weight: 'bold', color: '#0f172a' },
        { type: 'text', x: 374, y: 142, text: 'rₙ = 0.529 (n²/Z) Å', size: 11, weight: 'bold', color: '#0ea5e9' },
        { type: 'text', x: 374, y: 172, text: 'Eₙ = -13.6 (Z²/n²) eV', size: 11, weight: 'bold', color: '#10b981' },
        { type: 'text', x: 374, y: 202, text: 'L = mvr = nh / 2π', size: 11, weight: 'bold', color: '#f59e0b' },
      ],
    },
  },
  {
    id: 'algebra-ap-gp',
    keywords: ['algebra', 'identity', 'identities', 'ap', 'gp', 'arithmetic progression', 'permutation', 'combination', 'probability', 'बीजगणित', 'समांतर श्रेणी', 'प्रायिकता'],
    classTag: 'Class 8–12',
    subject: 'Mathematics',
    titleEn: 'Complete Algebra, AP/GP, Permutations & Probability Formulas',
    titleHi: 'बीजगणित, समांतर/गुणोत्तर श्रेणी, क्रमचय-संचय एवं प्रायिकता सूत्र',
    summaryEn: 'All algebraic identities, Arithmetic & Geometric Progressions, Permutation & Combination, Binomial theorem, and Conditional Probability.',
    summaryHi: 'सभी बीजीय सर्वसमिकाएँ, AP/GP, nPr व nCr, द्विपद प्रमेय और प्रायिकता सूत्र।',
    groups: [
      {
        heading: '1. Core Algebraic Identities',
        headingHi: '1. प्रमुख बीजीय सर्वसमिकाएँ',
        items: [
          '(a + b)² = a² + 2ab + b²   |   (a - b)² = a² - 2ab + b²   |   a² - b² = (a+b)(a-b)',
          '(a + b)³ = a³ + b³ + 3ab(a + b)   |   (a - b)³ = a³ - b³ - 3ab(a - b)',
          'a³ + b³ = (a + b)(a² - ab + b²)   |   a³ - b³ = (a - b)(a² + ab + b²)',
          'a³ + b³ + c³ - 3abc = (a+b+c)(a²+b²+c²-ab-bc-ca)',
        ],
      },
      {
        heading: '2. AP, GP, P&C & Probability',
        headingHi: '2. AP, GP, क्रमचय-संचय एवं प्रायिकता',
        items: [
          'AP: aₙ = a + (n - 1)d   |   Sₙ = (n/2)[2a + (n-1)d] = (n/2)(a + l)',
          'GP: aₙ = a · rⁿ⁻¹   |   Sₙ = a(rⁿ - 1)/(r - 1)   |   S_∞ = a / (1 - r) (|r|<1)',
          'ⁿPᵣ = n! / (n - r)!   |   ⁿCᵣ = n! / [r!(n - r)!]   |   ⁿCᵣ = ⁿCₙ₋ᵣ',
          'Probability: P(E) + P(not E) = 1  |  P(A∪B) = P(A) + P(B) - P(A∩B)',
          'Conditional: P(A|B) = P(A ∩ B) / P(B)',
        ],
      },
    ],
    examTipsEn: [
      'In AP, any term from end = l - (n - 1)d.',
      '0! = 1 and ⁿC₀ = ⁿCₙ = 1.',
    ],
    examTipsHi: [
      'AP में अंत से nवाँ पद = l - (n - 1)d होता है।',
      '0! = 1 तथा ⁿC₀ = ⁿCₙ = 1 होता है।',
    ],
    diagram: {
      id: 'probability-venn',
      title: 'Probability Venn & AP Ladder Scratch Sketch',
      titleHi: 'प्रायिकता वेन आरेख एवं समुच्चय संबंध',
      subtitle: 'Visual representation of Union P(A ∪ B), Intersection P(A ∩ B), and Sample Space S',
      viewBox: '0 0 560 300',
      elements: [
        { type: 'grid', step: 28 },
        { type: 'rect', x: 75, y: 45, w: 310, h: 205, rx: 12, stroke: '#64748b', fill: 'rgba(148,163,184,0.08)', width: 2 },
        { type: 'text', x: 90, y: 66, text: 'Sample Space (S = 1)', size: 11, weight: 'bold', color: '#475569' },
        { type: 'circle', cx: 185, cy: 150, r: 68, stroke: '#0ea5e9', fill: 'rgba(14,165,233,0.18)', width: 2.4 },
        { type: 'circle', cx: 270, cy: 150, r: 68, stroke: '#10b981', fill: 'rgba(16,185,129,0.18)', width: 2.4 },
        { type: 'text', x: 145, y: 152, text: 'Event A', size: 12, weight: 'bold', color: '#0369a1' },
        { type: 'text', x: 278, y: 152, text: 'Event B', size: 12, weight: 'bold', color: '#047857' },
        { type: 'text', x: 228, y: 152, text: 'A∩B', size: 12, weight: 'bold', color: '#7c3aed', anchor: 'middle' },
        { type: 'rect', x: 400, y: 55, w: 145, h: 185, rx: 12, stroke: '#6366f1', fill: 'rgba(99,102,241,0.08)', width: 1.5 },
        { type: 'text', x: 472, y: 80, text: 'LAWS', size: 11, weight: 'bold', color: '#6366f1', anchor: 'middle' },
        { type: 'text', x: 412, y: 110, text: 'P(A∪B) = P(A)+P(B)', size: 10, weight: 'bold', color: '#0f172a' },
        { type: 'text', x: 446, y: 126, text: '- P(A∩B)', size: 10, weight: 'bold', color: '#7c3aed' },
        { type: 'text', x: 412, y: 158, text: 'P(A|B) = P(A∩B)/P(B)', size: 10, weight: 'bold', color: '#0ea5e9' },
        { type: 'text', x: 412, y: 192, text: '0 ≤ P(E) ≤ 1', size: 11, weight: 'bold', color: '#10b981' },
      ],
    },
  },
  {
    id: 'biology-heart-pathways',
    keywords: ['biology', 'heart', 'circulation', 'photosynthesis', 'neuron', 'cell', 'mendel', 'जीव विज्ञान', 'हृदय', 'प्रकाश संश्लेषण'],
    classTag: 'Class 9–12',
    subject: 'Biology',
    titleEn: 'Biology Key Diagrams, Double Circulation, Photosynthesis & Genetics Ratios',
    titleHi: 'जीव विज्ञान: दोहरा परिसंचरण, प्रकाश संश्लेषण एवं आनुवंशिकी सूत्र',
    summaryEn: 'Human Heart 4-chamber double circulation pathway, Photosynthesis & Cellular Respiration equations, and Mendelian Monohybrid/Dihybrid ratios.',
    summaryHi: 'मानव हृदय के चार कक्ष, दोहरा परिसंचरण, प्रकाश संश्लेषण व श्वसन समीकरण तथा मेंडल अनुपात।',
    groups: [
      {
        heading: '1. Physiology Equations & Pathways',
        headingHi: '1. जैव प्रक्रम समीकरण एवं पथ',
        items: [
          'Photosynthesis: 6CO₂ + 12H₂O —(Light, Chlorophyll)→ C₆H₁₂O₆ + 6O₂ + 6H₂O',
          'Aerobic Respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP Energy',
          'Double Circulation: Body → Vena Cava → Right Atrium → Right Ventricle → Lungs → Left Atrium → Left Ventricle → Aorta',
        ],
      },
      {
        heading: '2. Genetics Ratios & Cell Division',
        headingHi: '2. आनुवंशिकी अनुपात (Mendel)',
        items: [
          'Monohybrid Phenotypic Ratio = 3 : 1   |   Genotypic Ratio = 1 : 2 : 1',
          'Dihybrid Phenotypic Ratio = 9 : 3 : 3 : 1',
          'Normal Blood Pressure = 120 / 80 mmHg  (Systolic / Diastolic)',
        ],
      },
    ],
    examTipsEn: [
      'Left Ventricle has the thickest muscular wall because it pumps blood to the entire body.',
      'Pulmonary Artery carries deoxygenated blood while Pulmonary Vein carries oxygenated blood.',
    ],
    examTipsHi: [
      'बायाँ निलय (Left Ventricle) की भित्ति सबसे मोटी होती है क्योंकि यह पूरे शरीर में रक्त पंप करता है।',
      'फुफ्फुस धमनी अशुद्ध रक्त और फुफ्फुस शिरा शुद्ध रक्त ले जाती है।',
    ],
    diagram: {
      id: 'heart-double-circulation',
      title: 'Human Heart Double Circulation Flowchart (Scratch Sketch)',
      titleHi: 'मानव हृदय दोहरा परिसंचरण आरेख',
      subtitle: 'Deoxygenated right circuit to Lungs + Oxygenated left circuit to Whole Body',
      viewBox: '0 0 560 300',
      elements: [
        { type: 'grid', step: 28 },
        { type: 'rect', x: 210, y: 24, w: 140, h: 42, rx: 10, stroke: '#0ea5e9', fill: '#e0f2fe', width: 2 },
        { type: 'text', x: 280, y: 49, text: 'LUNGS (O₂ Pick-up)', size: 12, weight: 'bold', color: '#0369a1', anchor: 'middle' },
        { type: 'rect', x: 110, y: 110, w: 150, h: 90, rx: 10, stroke: '#3b82f6', fill: '#eff6ff', width: 2 },
        { type: 'text', x: 185, y: 138, text: 'Right Atrium (RA)', size: 11, weight: 'bold', color: '#1d4ed8', anchor: 'middle' },
        { type: 'text', x: 185, y: 178, text: 'Right Ventricle (RV)', size: 11, weight: 'bold', color: '#1d4ed8', anchor: 'middle' },
        { type: 'line', x1: 110, y1: 155, x2: 260, y2: 155, stroke: '#3b82f6', width: 1.5, dashed: true },
        { type: 'rect', x: 300, y: 110, w: 150, h: 90, rx: 10, stroke: '#f43f5e', fill: '#fff1f2', width: 2 },
        { type: 'text', x: 375, y: 138, text: 'Left Atrium (LA)', size: 11, weight: 'bold', color: '#be123c', anchor: 'middle' },
        { type: 'text', x: 375, y: 178, text: 'Left Ventricle (LV)', size: 11, weight: 'bold', color: '#be123c', anchor: 'middle' },
        { type: 'line', x1: 300, y1: 155, x2: 450, y2: 155, stroke: '#f43f5e', width: 1.5, dashed: true },
        { type: 'rect', x: 205, y: 234, w: 150, h: 42, rx: 10, stroke: '#10b981', fill: '#ecfdf5', width: 2 },
        { type: 'text', x: 280, y: 259, text: 'BODY ORGANS', size: 12, weight: 'bold', color: '#047857', anchor: 'middle' },
        { type: 'arrow', x1: 185, y1: 110, x2: 210, y2: 66, stroke: '#3b82f6', width: 2.2, label: 'Pulm. Artery', lx: 122, ly: 86 },
        { type: 'arrow', x1: 350, y1: 66, x2: 375, y2: 110, stroke: '#f43f5e', width: 2.2, label: 'Pulm. Vein', lx: 382, ly: 86 },
        { type: 'arrow', x1: 375, y1: 200, x2: 355, y2: 234, stroke: '#f43f5e', width: 2.2, label: 'Aorta (O₂)', lx: 382, ly: 224 },
        { type: 'arrow', x1: 205, y1: 234, x2: 185, y2: 200, stroke: '#3b82f6', width: 2.2, label: 'Vena Cava', lx: 118, ly: 224 },
      ],
    },
  },
  {
    id: 'commerce-economics-ratios',
    keywords: ['commerce', 'accountancy', 'ratio', 'elasticity', 'multiplier', 'economics', 'gdp', 'demand', 'supply', 'goodwill', 'वाणिज्य', 'अर्थशास्त्र'],
    classTag: 'Class 11–12 Commerce',
    subject: 'Commerce & Economics',
    titleEn: 'Commerce Accountancy Ratios & Economics Elasticity / GDP Formulas',
    titleHi: 'वाणिज्य एवं अर्थशास्त्र: लेखांकन अनुपात, लोच व राष्ट्रीय आय सूत्र',
    summaryEn: 'Liquidity/Profitability ratios, Goodwill & Sacrificing Ratio, Price Elasticity of Demand, Keynesian Multiplier, and National Income conversions.',
    summaryHi: 'चालू व त्वरित अनुपात, ख्याति सूत्र, मांग की कीमत लोच, गुणक K और राष्ट्रीय आय (NNP_FC) के सूत्र।',
    groups: [
      {
        heading: '1. Accountancy Financial & Partnership Ratios',
        headingHi: '1. लेखांकन एवं साझेदारी अनुपात',
        items: [
          'Current Ratio = Current Assets / Current Liabilities  (Ideal 2 : 1)',
          'Quick Ratio = Quick Assets / Current Liabilities  (Ideal 1 : 1)',
          'Debt-Equity Ratio = Long-term Debt / Shareholders’ Funds',
          'Sacrificing Ratio = Old Share - New Share   |   Gaining Ratio = New Share - Old Share',
          'Super Profit = Average Profit - Normal Profit   |   Goodwill = Super Profit × Years Purchase',
        ],
      },
      {
        heading: '2. Economics Elasticity, Multiplier & National Income',
        headingHi: '2. अर्थशास्त्र लोच, गुणक व राष्ट्रीय आय',
        items: [
          'Price Elasticity Ed = (-) (ΔQ / ΔP) × (P / Q)',
          'MPC + MPS = 1   |   Investment Multiplier K = 1 / (1 - MPC) = 1 / MPS = ΔY / ΔI',
          'NNP_FC (National Income) = GDP_MP - Depreciation + NFIA - NIT',
        ],
      },
    ],
    examTipsEn: [
      'Always exclude Inventories and Prepaid Expenses when computing Quick Assets.',
      'In Ed numericals, remember Ed > 1 is elastic, Ed = 1 is unitary, and Ed < 1 is inelastic.',
    ],
    examTipsHi: [
      'त्वरित संपत्ति निकालने के लिए चालू संपत्ति में से स्टॉक व पूर्वदत्त व्यय घटाएँ।',
      'गुणक K = 1/(1-MPC) सूत्र लगभग हर बोर्ड परीक्षा में 3–4 अंकों में आता है।',
    ],
    diagram: {
      id: 'economics-demand-supply',
      title: 'Market Equilibrium: Demand & Supply Curves (Scratch Sketch)',
      titleHi: 'माँग एवं पूर्ति संतुलन वक्र आरेख',
      subtitle: 'Intersection E(Q*, P*) marks Market Equilibrium where Quantity Demanded = Supplied',
      viewBox: '0 0 560 300',
      elements: [
        { type: 'grid', step: 28 },
        { type: 'arrow', x1: 90, y1: 250, x2: 430, y2: 250, stroke: '#64748b', width: 2, label: 'Quantity (Q)', lx: 438, ly: 254 },
        { type: 'arrow', x1: 90, y1: 250, x2: 90, y2: 34, stroke: '#64748b', width: 2, label: 'Price (P)', lx: 90, ly: 24 },
        { type: 'line', x1: 120, y1: 68, x2: 380, y2: 222, stroke: '#f43f5e', width: 2.8 },
        { type: 'line', x1: 120, y1: 222, x2: 380, y2: 68, stroke: '#10b981', width: 2.8 },
        { type: 'line', x1: 90, y1: 145, x2: 250, y2: 145, stroke: '#6366f1', width: 1.8, dashed: true },
        { type: 'line', x1: 250, y1: 145, x2: 250, y2: 250, stroke: '#6366f1', width: 1.8, dashed: true },
        { type: 'circle', cx: 250, cy: 145, r: 5.5, stroke: '#6366f1', fill: '#6366f1' },
        { type: 'text', x: 262, y: 142, text: 'Equilibrium E', size: 12, weight: 'bold', color: '#6366f1' },
        { type: 'text', x: 76, y: 149, text: 'P*', size: 12, weight: 'bold', color: '#6366f1', anchor: 'end' },
        { type: 'text', x: 250, y: 268, text: 'Q*', size: 12, weight: 'bold', color: '#6366f1', anchor: 'middle' },
        { type: 'text', x: 386, y: 224, text: 'Demand (D)', size: 12, weight: 'bold', color: '#f43f5e' },
        { type: 'text', x: 386, y: 68, text: 'Supply (S)', size: 12, weight: 'bold', color: '#10b981' },
      ],
    },
  },
];

export function findInstantAiBrainPack(query: string): AiBrainPack | null {
  const lower = query.toLowerCase().trim();
  if (!lower) return null;

  // Priority matching for Class 10 vs Class 11-12 Trigonometry
  if (/(trigonometry|trig|त्रिकोणमिति)/i.test(lower)) {
    if (/(class\s*10|10th|tenth|height|distance|soh)/i.test(lower) && !/(class\s*11|class\s*12|11th|12th|complete|all|a to z)/i.test(lower)) {
      return AI_BRAIN_PACKS.find((p) => p.id === 'trig-class-10') || AI_BRAIN_PACKS[0];
    }
    return AI_BRAIN_PACKS.find((p) => p.id === 'trig-class-11') || AI_BRAIN_PACKS[0];
  }

  let bestPack: AiBrainPack | null = null;
  let bestScore = 0;

  for (const pack of AI_BRAIN_PACKS) {
    let score = 0;
    for (const kw of pack.keywords) {
      if (lower.includes(kw)) {
        score += kw.length > 6 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestPack = pack;
    }
  }

  return bestScore > 0 ? bestPack : null;
}

export function formatAiBrainPackToText(pack: AiBrainPack, language: 'en' | 'hi' | 'hinglish'): string {
  const isHi = language === 'hi';
  const lines: string[] = [];
  lines.push(isHi ? pack.titleHi : pack.titleEn);
  lines.push('');
  lines.push(isHi ? pack.summaryHi : pack.summaryEn);
  lines.push('');

  for (const grp of pack.groups) {
    lines.push(isHi ? grp.headingHi : grp.heading);
    grp.items.forEach((item, idx) => {
      lines.push(`${idx + 1}. ${item}`);
    });
    lines.push('');
  }

  const tips = isHi ? pack.examTipsHi : pack.examTipsEn;
  if (tips.length > 0) {
    lines.push(isHi ? 'परीक्षा उपयोगी मुख्य टिप्स:' : 'Key Board Exam Tips:');
    tips.forEach((t, idx) => {
      lines.push(`${idx + 1}. ${t}`);
    });
  }

  return stripRawMarkdownSigns(lines.join('\n'));
}

export function buildFallbackScratchDiagram(topic: string, nodes: string[]): ScratchDiagramSpec {
  const cleanTitle = stripRawMarkdownSigns(topic || 'Concept Map').slice(0, 48);
  const safeNodes = (nodes.length > 0 ? nodes : [
    '1. Core Definition & Law',
    '2. Governing Formula / Rule',
    '3. Step-by-Step Mechanism',
    '4. Board Exam Application',
  ])
    .slice(0, 4)
    .map((n) => stripRawMarkdownSigns(n).slice(0, 34));

  const positions = [
    { x: 35, y: 126, color: '#0ea5e9', bg: 'rgba(14,165,233,0.12)' },
    { x: 295, y: 126, color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
    { x: 35, y: 214, color: '#6366f1', bg: 'rgba(99,102,241,0.12)' },
    { x: 295, y: 214, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  ];

  const elements: ScratchDiagramElement[] = [
    { type: 'grid', step: 28 },
    { type: 'rect', x: 155, y: 24, w: 250, h: 48, rx: 12, stroke: '#6366f1', fill: 'rgba(99,102,241,0.16)', width: 2.2 },
    { type: 'text', x: 280, y: 53, text: cleanTitle, size: 13, weight: 'bold', color: '#4338ca', anchor: 'middle' },
  ];

  safeNodes.forEach((nodeText, idx) => {
    const pos = positions[idx];
    const centerX = pos.x + 115;
    elements.push(
      { type: 'arrow', x1: 280, y1: 72, x2: centerX, y2: pos.y, stroke: pos.color, width: 1.8 },
      { type: 'rect', x: pos.x, y: pos.y, w: 230, h: 58, rx: 10, stroke: pos.color, fill: pos.bg, width: 2 },
      { type: 'text', x: centerX, y: pos.y + 34, text: nodeText, size: 11, weight: 'bold', color: '#0f172a', anchor: 'middle' }
    );
  });

  return {
    id: `custom-${Date.now()}`,
    title: `${cleanTitle} — Visual Scratch Concept Sketch`,
    titleHi: `${cleanTitle} — विज़ुअल स्क्रैच अवधारणा आरेख`,
    subtitle: 'Auto-generated labeled vector study sketch',
    viewBox: '0 0 560 296',
    elements,
  };
}
