import type { ChapterPackSeed } from './studyPackTypes.ts';

export const CLASS_10_SEEDS: ChapterPackSeed[] = [
  {
    id: 'pack-c10-math-alg',
    classNum: 10,
    stream: 'General',
    board: 'All Boards',
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Real Numbers, Linear Equations, Quadratic & AP',
    titleHi: 'वास्तविक संख्याएँ, दो चर रैखिक समीकरण, द्विघात एवं समांतर श्रेढ़ी',
    summaryEn:
      'High-yield Class 10 Algebra Master Pack: HCF×LCM theorem, irrationality proofs, graphical & elimination methods, discriminant nature, and nth term / sum of AP.',
    summaryHi:
      'कक्षा 10 बीजगणित बोर्ड मास्टर पैक: HCF×LCM प्रमेय, √p अपरिमेयता सिद्ध करना, रैखिक समीकरण युग्म, द्विघात विविक्तकर और समांतर श्रेढ़ी (AP)।',
    weightageMeta: '26 Marks Board Weightage across CBSE, Bihar, JAC, UP, ICSE & State Boards',
    concepts: [
      {
        titleEn: 'Fundamental Theorem of Arithmetic',
        titleHi: 'अंकगणित की आधारभूत प्रमेय',
        explanationEn:
          'Every composite number can be factorized uniquely as a product of primes (apart from order). For two positive integers a, b: HCF(a,b) × LCM(a,b) = a × b.',
        explanationHi:
          'प्रत्येक भाज्य संख्या को अभाज्य संख्याओं के गुणनफल के रूप में अद्वितीय रूप से लिखा जा सकता है। दो संख्याओं के लिए HCF × LCM = a × b।',
        keyFactEn: 'If a prime p divides a², then p must divide positive integer a.',
        keyFactHi: 'यदि अभाज्य संख्या p, a² को विभाजित करती है, तो p सदैव a को भी विभाजित करेगी।',
        exampleEn: 'If HCF(306, 657) = 9, then LCM = (306 × 657) / 9 = 22338.',
        exampleHi: 'यदि HCF(306, 657) = 9, तो LCM = (306 × 657)/9 = 22338।',
        distractorsEn: [
          'HCF × LCM = a × b holds for three numbers too.',
          'Zero is the smallest prime number.',
          '6^n can end with digit 0 for some natural n.',
        ],
        distractorsHi: [
          'तीन संख्याओं के लिए भी HCF × LCM = a × b × c होता है।',
          '2 सबसे छोटी विषम अभाज्य संख्या है।',
          '6^n किसी n के लिए 0 पर समाप्त हो सकता है।',
        ],
      },
      {
        titleEn: 'Consistency of Pair of Linear Equations',
        titleHi: 'दो चर वाले रैखिक समीकरण युग्म की संगतता',
        explanationEn:
          'Compare ratios a₁/a₂, b₁/b₂, c₁/c₂: (i) a₁/a₂ ≠ b₁/b₂ → Intersecting lines (unique solution); (ii) all three equal → Coincident (infinite); (iii) a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → Parallel (no solution).',
        explanationHi:
          'a₁/a₂ ≠ b₁/b₂ होने पर प्रतिच्छेदी रेखाएँ (अद्वितीय हल); तीनों बराबर होने पर संपाती (अनंत हल); पहले दो बराबर व तीसरा भिन्न होने पर समानांतर (कोई हल नहीं)।',
        keyFactEn: 'Parallel lines represent an INCONSISTENT system with zero solutions.',
        keyFactHi: 'समानांतर रेखाएँ असंगत (Inconsistent) समीकरण युग्म बनाती हैं।',
        exampleEn: 'Lines 2x + 3y = 8 and 4x + 6y = 10 have 2/4 = 3/6 ≠ 8/10 → Parallel lines, No Solution.',
        exampleHi: '2x+3y=8 व 4x+6y=10 में 2/4 = 3/6 ≠ 8/10 ⇒ कोई हल नहीं।',
        distractorsEn: [
          'Coincident lines have no solution.',
          'Intersecting lines are inconsistent.',
          'Parallel lines meet at origin.',
        ],
        distractorsHi: [
          'संपाती रेखाओं का कोई हल नहीं होता।',
          'प्रतिच्छेदी रेखाएँ असंगत होती हैं।',
          'समानांतर रेखाओं के अनंत हल होते हैं।',
        ],
      },
      {
        titleEn: 'Quadratic Discriminant & Nature of Roots',
        titleHi: 'द्विघात समीकरण का विविक्तकर एवं मूलों की प्रकृति',
        explanationEn:
          'For ax² + bx + c = 0 (a ≠ 0), Discriminant D = b² - 4ac. D > 0 gives 2 distinct real roots; D = 0 gives equal roots (-b/2a, -b/2a); D < 0 gives no real roots.',
        explanationHi:
          'D = b² - 4ac। यदि D > 0 दो भिन्न वास्तविक मूल; D = 0 दो समान वास्तविक मूल; D < 0 कोई वास्तविक मूल नहीं।',
        keyFactEn: 'Sridharacharya Formula: x = (-b ± √(b² - 4ac)) / 2a.',
        keyFactHi: 'श्रीधराचार्य द्विघात सूत्र: x = (-b ± √(b² - 4ac)) / 2a।',
        exampleEn: 'For 2x² - 4x + 3 = 0: D = (-4)² - 4(2)(3) = 16 - 24 = -8 < 0 → No real roots.',
        exampleHi: '2x² - 4x + 3 = 0 में D = 16 - 24 = -8 < 0 ⇒ कोई वास्तविक मूल नहीं।',
        distractorsEn: [
          'Equal real roots occur when D > 0.',
          'Product of roots is -b/a.',
          'Quadratic equation has maximum 3 roots.',
        ],
        distractorsHi: [
          'समान मूल D > 0 होने पर मिलते हैं।',
          'मूलों का गुणनफल -b/a होता है।',
          'द्विघात समीकरण के 3 मूल होते हैं।',
        ],
      },
      {
        titleEn: 'Arithmetic Progressions (AP)',
        titleHi: 'समांतर श्रेढ़ी (Arithmetic Progression)',
        explanationEn:
          'An AP has constant common difference d = aₙ - aₙ₋₁. nth term aₙ = a + (n - 1)d. Sum of first n terms Sₙ = (n/2)[2a + (n - 1)d] = (n/2)(a + l).',
        explanationHi:
          'समांतर श्रेढ़ी में सार्व अंतर d सदैव समान रहता है। nवाँ पद aₙ = a + (n-1)d तथा n पदों का योग Sₙ = (n/2)[2a + (n-1)d]।',
        keyFactEn: 'aₙ = Sₙ - Sₙ₋₁ always gives the nth term from any sum formula Sₙ.',
        keyFactHi: 'किसी भी योग सूत्र Sₙ से nवाँ पद aₙ = Sₙ - Sₙ₋₁ द्वारा निकाला जाता है।',
        exampleEn: 'Find 10th term of AP 2, 7, 12,... : a = 2, d = 5 → a₁₀ = 2 + 9(5) = 47.',
        exampleHi: 'AP 2, 7, 12... का 10वाँ पद = 2 + 9×5 = 47।',
        distractorsEn: [
          'Common difference d can never be negative or zero.',
          'aₙ = a + nd.',
          'Sₙ = n[a + (n-1)d].',
        ],
        distractorsHi: [
          'सार्व अंतर d कभी ऋणात्मक नहीं हो सकता।',
          'aₙ = a + nd होता है।',
          'Sₙ = n[a + (n-1)d] होता है।',
        ],
      },
      {
        titleEn: 'Zeroes & Coefficients of Quadratic Polynomial',
        titleHi: 'द्विघात बहुपद के शून्यक एवं गुणांक संबंध',
        explanationEn:
          'If α and β are zeroes of ax² + bx + c: Sum α + β = -b/a and Product αβ = c/a. Polynomial can be constructed as k[x² - (α + β)x + αβ].',
        explanationHi:
          'शून्यकों का योगफल (α + β) = -b/a तथा गुणनफल (αβ) = c/a होता है।',
        keyFactEn: 'Graph y = p(x) touches or cuts X-axis at points whose x-coordinates are zeroes of p(x).',
        keyFactHi: 'ग्राफ x-अक्ष को जितने बिंदुओं पर काटता है, बहुपद के उतने ही वास्तविक शून्यक होते हैं।',
        exampleEn: 'If sum = 4 and product = 1, quadratic polynomial = x² - 4x + 1.',
        exampleHi: 'योग = 4 तथा गुणनफल = 1 होने पर बहुपद = x² - 4x + 1।',
        distractorsEn: [
          'Sum of zeroes equals c/a.',
          'Product of zeroes equals b/a.',
          'Zeroes lie on Y-axis intercepts.',
        ],
        distractorsHi: [
          'शून्यकों का योग c/a होता है।',
          'गुणनफल b/a होता है।',
          'शून्यक Y-अक्ष के कटान बिंदु होते हैं।',
        ],
      },
      {
        titleEn: 'Word Problems (Speed, Boat & Digits)',
        titleHi: 'इबारती प्रश्न (रेलगाड़ी, नाव-धारा एवं संख्या)',
        explanationEn:
          'In downstream speed = (x + y) km/h; upstream speed = (x - y) km/h where x is still-water boat speed and y is stream speed (x > y).',
        explanationHi:
          'धारा के अनुकूल चाल = (x + y) तथा प्रतिकूल चाल = (x - y) होती है।',
        keyFactEn: 'A 2-digit number with tens digit x and units digit y is written algebraically as 10x + y.',
        keyFactHi: 'दहाई अंक x व इकाई अंक y वाली दो अंकों की संख्या = 10x + y होती है।',
        exampleEn: 'Reversing digits turns 10x + y into 10y + x; their sum is always divisible by 11.',
        exampleHi: 'अंक पलटने पर बनी संख्या 10y + x होती है और इनका योग हमेशा 11 से विभाज्य होता है।',
        distractorsEn: [
          'Upstream speed equals x + y.',
          'Two-digit number with tens x and units y is xy.',
          'Negative time can be accepted in train speed problems.',
        ],
        distractorsHi: [
          'धारा के प्रतिकूल चाल x + y होती है।',
          'दो अंकों की संख्या xy के बराबर होती है।',
          'समय का ऋणात्मक मान भी मान्य होता है।',
        ],
      },
    ],
    formulas: [
      { expr: 'HCF(a, b) × LCM(a, b) = a × b', meaningEn: 'Real numbers product theorem', meaningHi: 'दो संख्याओं का HCF व LCM संबंध' },
      { expr: 'x = [-b ± √(b² - 4ac)] / 2a ; D = b² - 4ac', meaningEn: 'Quadratic formula & discriminant', meaningHi: 'द्विघात सूत्र व विविक्तकर' },
      { expr: 'aₙ = a + (n - 1)d ; Sₙ = (n/2)[2a + (n - 1)d]', meaningEn: 'nth term & Sum of AP', meaningHi: 'समांतर श्रेढ़ी सूत्र' },
      { expr: 'α + β = -b/a ; αβ = c/a', meaningEn: 'Zeroes–Coefficient relation', meaningHi: 'शून्यक–गुणांक संबंध' },
    ],
    commonMistakesEn: [
      'Applying HCF × LCM = a × b × c to 3 numbers (it only holds for 2 numbers!).',
      'Forgetting sign change in (α + β) = -b/a.',
    ],
    commonMistakesHi: [
      'तीन संख्याओं पर HCF × LCM = गुणनफल सूत्र न लगाएँ।',
      'α + β = -b/a में ऋण चिह्न लगाना न भूलें।',
    ],
    topperTipEn: 'Write exact conditions (e.g., "a₁/a₂ = b₁/b₂ ≠ c₁/c₂") cleanly before plugging values for k.',
    topperTipHi: 'k का मान निकालने वाले प्रश्नों में पहले पूरा अनुपात प्रतिबंध स्पष्ट लिखें।',
    directMcqs: [
      {
        qEn: 'If HCF(26, 91) = 13, then LCM(26, 91) is:',
        qHi: 'यदि HCF(26, 91) = 13 है, तो LCM(26, 91) का मान होगा:',
        optsEn: ['182', '364', '91', '130'],
        optsHi: ['182', '364', '91', '130'],
        ansIdx: 0,
        expEn: 'LCM = (26 × 91) / 13 = 2 × 91 = 182.',
        expHi: 'LCM = (26 × 91) / 13 = 182।',
      },
      {
        qEn: 'The pair of equations x + 2y + 5 = 0 and -3x - 6y + 1 = 0 has:',
        qHi: 'समीकरण युग्म x + 2y + 5 = 0 तथा -3x - 6y + 1 = 0 के हल होंगे:',
        optsEn: ['Unique solution', 'Exactly two solutions', 'Infinitely many solutions', 'No solution'],
        optsHi: ['अद्वितीय हल', 'केवल दो हल', 'अनंत हल', 'कोई हल नहीं'],
        ansIdx: 3,
        expEn: '1/(-3) = 2/(-6) ≠ 5/1 → Parallel lines → No solution.',
        expHi: 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂ होने से समानांतर रेखाएँ (कोई हल नहीं)।',
      },
      {
        qEn: 'For what value of k does x² + 4x + k = 0 have real and equal roots?',
        qHi: 'k के किस मान के लिए x² + 4x + k = 0 के मूल वास्तविक व समान होंगे?',
        optsEn: ['2', '4', '8', '16'],
        optsHi: ['2', '4', '8', '16'],
        ansIdx: 1,
        expEn: 'D = 0 → 4² - 4(1)(k) = 0 → 16 = 4k → k = 4.',
        expHi: 'D = 0 ⇒ 16 - 4k = 0 ⇒ k = 4।',
      },
      {
        qEn: 'The 11th term of the AP -3, -1/2, 2, ... is:',
        qHi: 'समांतर श्रेढ़ी -3, -1/2, 2, ... का 11वाँ पद है:',
        optsEn: ['28', '22', '-38', '-48.5'],
        optsHi: ['28', '22', '-38', '-48.5'],
        ansIdx: 1,
        expEn: 'a = -3, d = -1/2 - (-3) = 5/2 → a₁₁ = -3 + 10(5/2) = -3 + 25 = 22.',
        expHi: 'd = 5/2 रखने पर a₁₁ = -3 + 10(5/2) = 22।',
      },
      {
        qEn: 'If α and β are zeroes of 3x² - 6x + 4, then (α + β) + αβ equals:',
        qHi: 'यदि α, β बहुपद 3x² - 6x + 4 के शून्यक हों, तो (α + β) + αβ का मान है:',
        optsEn: ['10/3', '2/3', '6', '-2/3'],
        optsHi: ['10/3', '2/3', '6', '-2/3'],
        ansIdx: 0,
        expEn: 'α + β = 6/3 = 2 and αβ = 4/3 → 2 + 4/3 = 10/3.',
        expHi: '2 + 4/3 = 10/3।',
      },
      {
        qEn: 'Sum of first n positive integers (1 + 2 + ... + n) equals:',
        qHi: 'प्रथम n धन पूर्णांकों (1 + 2 + ... + n) का योगफल होता है:',
        optsEn: ['n(n-1)/2', 'n(n+1)/2', 'n²', '2n+1'],
        optsHi: ['n(n-1)/2', 'n(n+1)/2', 'n²', '2n+1'],
        ansIdx: 1,
        expEn: 'Using Sₙ = (n/2)(a + l) with a=1, l=n gives n(n+1)/2.',
        expHi: 'सूत्र से (n/2)(1 + n) = n(n+1)/2।',
      },
    ],
    assertionReasons: [
      {
        aEn: '5 - √3 is an irrational number.',
        aHi: '5 - √3 एक अपरिमेय संख्या है।',
        rEn: 'Difference between a rational number and an irrational number is always irrational.',
        rHi: 'परिमेय और अपरिमेय संख्या का अंतर सदैव अपरिमेय होता है।',
        correctType: 0,
        expEn: '5 is rational and √3 is irrational.',
        expHi: '5 परिमेय व √3 अपरिमेय होने से अंतर अपरिमेय होगा।',
      },
      {
        aEn: 'The equation 3x² - 5x + 2 = 0 has two distinct real roots.',
        aHi: 'समीकरण 3x² - 5x + 2 = 0 के दो भिन्न वास्तविक मूल हैं।',
        rEn: 'Its discriminant D = (-5)² - 4(3)(2) = 1 > 0.',
        rHi: 'इसका विविक्तकर D = 25 - 24 = 1 > 0 है।',
        correctType: 0,
        expEn: 'Positive discriminant guarantees two distinct real roots.',
        expHi: 'D > 0 होने पर सदैव दो भिन्न वास्तविक मूल मिलते हैं।',
      },
      {
        aEn: 'Common difference of an AP is always positive.',
        aHi: 'किसी समांतर श्रेढ़ी का सार्व अंतर सदैव धनात्मक होता है।',
        rEn: 'An AP can increase, decrease, or stay constant depending on d > 0, d < 0, or d = 0.',
        rHi: 'सार्व अंतर d धनात्मक, ऋणात्मक या शून्य भी हो सकता है।',
        correctType: 3,
        expEn: 'For example 10, 7, 4, ... has d = -3; hence A is false.',
        expHi: '10, 7, 4... में d = -3 है, अतः A असत्य व R सत्य है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Prove that 3 + 2√5 is irrational given that √5 is irrational.',
        qHi: 'सिद्ध कीजिए कि 3 + 2√5 एक अपरिमेय संख्या है।',
        aEn: 'Assume 3 + 2√5 = a/b (rational, b≠0). Rearranging: √5 = (a - 3b) / 2b. RHS is rational while LHS √5 is irrational. Contradiction! Hence 3 + 2√5 is irrational.',
        aHi: 'माना 3 + 2√5 = a/b (परिमेय)। इससे √5 = (a - 3b)/2b प्राप्त होता है। दायाँ पक्ष परिमेय है पर बायाँ पक्ष √5 अपरिमेय है, जो विरोधाभास है।',
        marks: 3,
      },
      {
        qEn: 'How many three-digit numbers are divisible by 7?',
        qHi: 'तीन अंकों की कितनी संख्याएँ 7 से विभाज्य हैं?',
        aEn: 'Smallest 3-digit = 105, largest = 994, d = 7. 994 = 105 + (n-1)7 → 889/7 = n-1 → n = 128.',
        aHi: 'प्रथम = 105, अंतिम = 994, d = 7। 994 = 105 + (n-1)7 ⇒ n = 128।',
        marks: 3,
      },
      {
        qEn: 'Solve graphically or by elimination: 2x + 3y = 11 and 2x - 4y = -24, hence find m for y = mx + 3.',
        qHi: 'समीकरण युग्म 2x + 3y = 11 और 2x - 4y = -24 को हल कर m का मान निकालें यदि y = mx + 3 हो।',
        aEn: 'Subtracting: 7y = 35 → y = 5; substituting gives 2x + 15 = 11 → x = -2. Now 5 = m(-2) + 3 → m = -1.',
        aHi: 'घटाने पर 7y = 35 ⇒ y = 5 तथा x = -2। तब 5 = -2m + 3 ⇒ m = -1।',
        marks: 5,
      },
    ],
    pyqBoardSamples: [
      { board: 'CBSE', year: 2025, qEn: 'Find the sum of first 15 multiples of 8.', qHi: '8 के प्रथम 15 गुणजों का योग ज्ञात करें।', aEn: 'a=8, d=8, n=15 → S₁₅ = (15/2)[16 + 14×8] = 960.', aHi: 'S₁₅ = (15/2)[16 + 112] = 960।', marks: 3 },
      { board: 'Bihar Board', year: 2024, qEn: 'Find roots of x² - 3x - 10 = 0 by factorization.', qHi: 'गुणनखंड विधि से x² - 3x - 10 = 0 के मूल ज्ञात करें।', aEn: '(x-5)(x+2)=0 → x = 5, -2.', aHi: '(x-5)(x+2)=0 ⇒ x = 5, -2।', marks: 2 },
    ],
  },

  {
    id: 'pack-c10-math-trig',
    classNum: 10,
    stream: 'General',
    board: 'All Boards',
    subject: 'Mathematics',
    chapterNumber: 8,
    title: 'Trigonometry, Heights & Distances, Circles & Statistics',
    titleHi: 'त्रिकोणमिति, ऊँचाई-दूरी, वृत्त, क्षेत्रफल एवं सांख्यिकी',
    summaryEn:
      'Class 10 Board High-Score Chapters: Trigonometric identities, angle of elevation/depression, tangent theorems, sector-segment area, and Mean-Median-Mode.',
    summaryHi:
      'कक्षा 10 बोर्ड सर्वाधिक अंक अध्याय: त्रिकोणमितीय सर्वसमिकाएँ, उन्नयन-अवनमन कोण, वृत्त की स्पर्श रेखा प्रमेय, त्रिज्यखंड व माध्य-माध्यक-बहुलक।',
    weightageMeta: '30 Marks Board Weightage across Trigonometry, Geometry & Mensuration',
    concepts: [
      {
        titleEn: 'Trigonometric Ratios & Three Identities',
        titleHi: 'त्रिकोणमितीय अनुपात एवं तीन सर्वसमिकाएँ',
        explanationEn:
          'sin θ = P/H, cos θ = B/H, tan θ = P/B = sinθ/cosθ. Key identities: sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, 1 + cot²θ = cosec²θ.',
        explanationHi:
          'sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, तथा 1 + cot²θ = cosec²θ तीन आधारभूत सर्वसमिकाएँ हैं।',
        keyFactEn: 'Standard values: sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2, tan 45° = 1.',
        keyFactHi: 'मानक कोण: sin 30°=1/2, cos 60°=1/2, tan 45°=1, tan 60°=√3।',
        exampleEn: '9 sec²A - 9 tan²A = 9(sec²A - tan²A) = 9(1) = 9.',
        exampleHi: '9 sec²A - 9 tan²A = 9(1) = 9।',
        distractorsEn: [
          'sin(A + B) = sin A + sin B always.',
          'tan 90° equals 0.',
          'sec²θ - tan²θ = -1.',
        ],
        distractorsHi: [
          'sin(A + B) हमेशा sin A + sin B होता है।',
          'tan 90° = 0 होता है।',
          'sec²θ - tan²θ = -1 होता है।',
        ],
      },
      {
        titleEn: 'Heights & Distances (Elevation & Depression)',
        titleHi: 'ऊँचाई एवं दूरी (उन्नयन व अवनमन कोण)',
        explanationEn:
          'Angle of Elevation is measured upwards from horizontal; Angle of Depression is measured downwards (equal to elevation from base by alternate interior angles).',
        explanationHi:
          'क्षैतिज से ऊपर देखने पर उन्नयन कोण तथा नीचे देखने पर अवनमन कोण बनता है (एकांतर कोण से दोनों बराबर होते हैं)।',
        keyFactEn: 'Always draw a right-angled triangle diagram marking angle θ and horizontal baseline.',
        keyFactHi: 'ऊँचाई-दूरी प्रश्न में समकोण त्रिभुज आरेख बनाना अनिवार्य होता है।',
        exampleEn: 'If shadow = √3 × height of tower, tan θ = h / (√3 h) = 1/√3 → Sun elevation θ = 30°.',
        exampleHi: 'छाया मीनार की √3 गुनी होने पर tan θ = 1/√3 ⇒ कोण = 30°।',
        distractorsEn: [
          'Height > Shadow gives angle 30°.',
          'Elevation and depression angles are complementary.',
          'cot 60° equals √3.',
        ],
        distractorsHi: [
          'ऊँचाई > छाया होने पर कोण 30° बनता है।',
          'उन्नयन व अवनमन कोण संपूरक होते हैं।',
          'cot 60° = √3 होता है।',
        ],
      },
      {
        titleEn: 'Tangents to a Circle Theorems',
        titleHi: 'वृत्त की स्पर्श रेखा की प्रमेय',
        explanationEn:
          'Theorem 10.1: Tangent at any point of a circle is perpendicular to the radius through the point of contact. Theorem 10.2: Lengths of two tangents drawn from an external point to a circle are equal.',
        explanationHi:
          'प्रमेय 10.1: स्पर्श बिंदु से जाने वाली त्रिज्या स्पर्श रेखा पर लंब होती है। प्रमेय 10.2: बाह्य बिंदु से खींची गई दोनों स्पर्श रेखाओं की लंबाई बराबर होती है।',
        keyFactEn: 'Maximum 2 tangents can be drawn parallel to a given secant.',
        keyFactHi: 'किसी वृत्त पर एक दी गई छेदक रेखा के समानांतर अधिकतम 2 स्पर्श रेखाएँ हो सकती हैं।',
        exampleEn: 'If tangents PA and PB from P are inclined at 80°, ∠POA = (180° - 80°)/2 = 50°.',
        exampleHi: 'यदि ∠APB = 80°, तो ∠POA = (180° - 80°)/2 = 50°।',
        distractorsEn: [
          'A circle can have only two tangents total.',
          'Tangent meets radius at 45°.',
          'From an inside point, two tangents can be drawn.',
        ],
        distractorsHi: [
          'वृत्त पर कुल केवल 2 स्पर्श रेखाएँ होती हैं।',
          'त्रिज्या और स्पर्श रेखा 45° पर मिलती हैं।',
          'वृत्त के अंदर के बिंदु से दो स्पर्श रेखाएँ खींची जा सकती हैं।',
        ],
      },
      {
        titleEn: 'Areas Related to Circles',
        titleHi: 'वृत्तों से संबंधित क्षेत्रफल (त्रिज्यखंड व वृत्तखंड)',
        explanationEn:
          'Area of sector = (θ/360°) × πr²; Length of arc = (θ/360°) × 2πr; Area of minor segment = Area of sector - Area of triangle.',
        explanationHi:
          'त्रिज्यखंड का क्षेत्रफल = (θ/360°)πr²; चाप की लंबाई = (θ/360°)2πr; वृत्तखंड = त्रिज्यखंड क्षेत्रफल - त्रिभुज क्षेत्रफल।',
        keyFactEn: 'In a clock, the minute hand sweeps 6° per minute (360° / 60 min).',
        keyFactHi: 'घड़ी की मिनट की सुई 1 मिनट में 6° का कोण बनाती है।',
        exampleEn: 'Area swept by 14 cm minute hand in 5 minutes (30°): (30/360)×(22/7)×14×14 = 51.33 cm².',
        exampleHi: '14 सेमी सुई द्वारा 5 मिनट (30°) में रचित क्षेत्रफल = 51.33 सेमी²।',
        distractorsEn: [
          'Minute hand sweeps 30° in 1 minute.',
          'Major sector angle equals 180° - θ.',
          'Quadrant sector equals πr²/2.',
        ],
        distractorsHi: [
          'मिनट की सुई 1 मिनट में 30° घूमती है।',
          'दीर्घ त्रिज्यखंड कोण 180° - θ होता है।',
          'चतुर्थांश का क्षेत्रफल πr²/2 है।',
        ],
      },
      {
        titleEn: 'Statistics: Mean, Median, Mode & Empirical Relation',
        titleHi: 'सांख्यिकी: माध्य, माध्यक, बहुलक एवं आनुभविक संबंध',
        explanationEn:
          'Grouped Mean = ∑fᵢxᵢ / ∑fᵢ; Mode = l + [(f₁ - f₀)/(2f₁ - f₀ - f₂)]×h; Median = l + [(n/2 - cf)/f]×h.',
        explanationHi:
          'बहुलक = l + [(f₁ - f₀)/(2f₁ - f₀ - f₂)]×h; माध्यक = l + [(n/2 - cf)/f]×h।',
        keyFactEn: 'Empirical Formula: 3 × Median = Mode + 2 × Mean.',
        keyFactHi: 'तीनों में संबंध: 3 माध्यक = बहुलक + 2 माध्य।',
        exampleEn: 'If Mean = 24 and Mode = 30, then 3 Median = 30 + 2(24) = 78 → Median = 26.',
        exampleHi: 'माध्य = 24 व बहुलक = 30 होने पर 3 माध्यक = 78 ⇒ माध्यक = 26।',
        distractorsEn: [
          '2 Median = Mode + 3 Mean.',
          'Median uses frequency instead of cumulative frequency cf.',
          'Mode is always the average of highest and lowest class.',
        ],
        distractorsHi: [
          '2 माध्यक = बहुलक + 3 माध्य।',
          'माध्यक में संचयी बारंबारता की आवश्यकता नहीं होती।',
          'बहुलक सदैव मध्य मान होता है।',
        ],
      },
      {
        titleEn: 'Probability Classical Formula',
        titleHi: 'प्रायिकता का सिद्धांत',
        explanationEn:
          'P(E) = Favourable outcomes / Total possible outcomes. 0 ≤ P(E) ≤ 1 always. Complementary event P(not E) = 1 - P(E).',
        explanationHi:
          'प्रायिकता P(E) = अनुकूल परिणाम / कुल संभव परिणाम। 0 ≤ P(E) ≤ 1 तथा P(E) + P(E नहीं) = 1।',
        keyFactEn: 'Probability of an impossible event is 0; sure event is 1.',
        keyFactHi: 'असंभव घटना की प्रायिकता 0 तथा निश्चित घटना की 1 होती है।',
        exampleEn: 'In a single throw of a die, P(prime number: 2, 3, 5) = 3/6 = 1/2.',
        exampleHi: 'पासे को एक बार फेंकने पर अभाज्य संख्या (2, 3, 5) आने की प्रायिकता = 3/6 = 1/2।',
        distractorsEn: [
          'Probability can be 1.5 or -0.2.',
          'A deck of cards has 12 face cards? No—wait it DOES have 12; wrong claim: deck has 16 face cards.',
          '1 is considered a prime number on a die.',
        ],
        distractorsHi: [
          'प्रायिकता 1.5 या ऋणात्मक हो सकती है।',
          'ताश की गड्डी में 16 फेस कार्ड होते हैं।',
          'पासे पर 1 एक अभाज्य संख्या है।',
        ],
      },
    ],
    formulas: [
      { expr: 'sin²θ + cos²θ = 1 | 1 + tan²θ = sec²θ | 1 + cot²θ = cosec²θ', meaningEn: 'Fundamental trigonometric identities', meaningHi: 'तीन त्रिकोणमितीय सर्वसमिकाएँ' },
      { expr: '3 Median = Mode + 2 Mean', meaningEn: 'Empirical relationship in Statistics', meaningHi: 'माध्य, माध्यक, बहुलक संबंध सूत्र' },
      { expr: 'Sector Area = (θ/360)πr² ; P(E) + P(Ē) = 1', meaningEn: 'Sector & Probability equations', meaningHi: 'त्रिज्यखंड व प्रायिकता सूत्र' },
    ],
    commonMistakesEn: [
      'Taking 1 as a prime number in die probability problems (primes on die are 2, 3, 5 -> 3/6 = 1/2).',
      'Misreading Angle of Depression vs Triangle base alternate angle.',
    ],
    commonMistakesHi: [
      'पासे में 1 को अभाज्य संख्या न गिनें (केवल 2, 3, 5 अभाज्य हैं)।',
      'त्रिकोणमिति सिद्ध करने में LHS को sin/cos में बदलना सबसे सुरक्षित विधि है।',
    ],
    topperTipEn: 'State Theorem 10.2 word-for-word cleanly when proving quadrilateral perimeter relations around circles.',
    topperTipHi: 'वृत्त के स्पर्श रेखा प्रश्नों में "बाह्य बिंदु से स्पर्श रेखाएँ बराबर होती हैं" लिखकर ही हल शुरू करें।',
    directMcqs: [
      {
        qEn: 'If sin A = 3/5, then the value of cos A is:',
        qHi: 'यदि sin A = 3/5 हो, तो cos A का मान होगा:',
        optsEn: ['4/5', '3/4', '5/4', '5/3'],
        optsHi: ['4/5', '3/4', '5/4', '5/3'],
        ansIdx: 0,
        expEn: 'cos A = √(1 - sin²A) = √(1 - 9/25) = √(16/25) = 4/5.',
        expHi: '√(1 - 9/25) = 4/5।',
      },
      {
        qEn: 'The value of (2 tan 30°) / (1 + tan² 30°) equals:',
        qHi: '(2 tan 30°) / (1 + tan² 30°) का मान बराबर है:',
        optsEn: ['sin 60°', 'cos 60°', 'tan 60°', 'sin 30°'],
        optsHi: ['sin 60°', 'cos 60°', 'tan 60°', 'sin 30°'],
        ansIdx: 0,
        expEn: '2(1/√3) / (1 + 1/3) = (2/√3) × (3/4) = √3/2 = sin 60°.',
        expHi: 'गणना करने पर √3/2 = sin 60° प्राप्त होता है।',
      },
      {
        qEn: 'What is the probability of getting a sum of 13 on throwing two dice simultaneously?',
        qHi: 'दो पासों को एक साथ फेंकने पर योग 13 आने की प्रायिकता क्या होगी?',
        optsEn: ['1/36', '1/12', '0', '1'],
        optsHi: ['1/36', '1/12', '0', '1'],
        ansIdx: 2,
        expEn: 'Maximum possible sum on two dice is 6 + 6 = 12. Sum 13 is impossible → P = 0.',
        expHi: 'अधिकतम योग 12 हो सकता है, अतः 13 एक असंभव घटना है (प्रायिकता = 0)।',
      },
      {
        qEn: 'If Mean = 20 and Median = 22, then Mode is:',
        qHi: 'यदि माध्य = 20 और माध्यक = 22 हो, तो बहुलक क्या होगा?',
        optsEn: ['26', '24', '21', '18'],
        optsHi: ['26', '24', '21', '18'],
        ansIdx: 0,
        expEn: 'Mode = 3 Median - 2 Mean = 3(22) - 2(20) = 66 - 40 = 26.',
        expHi: 'बहुलक = 3(22) - 2(20) = 26।',
      },
      {
        qEn: 'Length of tangent from Q to circle is 24 cm and distance from centre OQ is 25 cm. Radius is:',
        qHi: 'बिंदु Q से स्पर्श रेखा 24 सेमी व केंद्र से दूरी 25 सेमी है, तो त्रिज्या होगी:',
        optsEn: ['7 cm', '12 cm', '15 cm', '24.5 cm'],
        optsHi: ['7 सेमी', '12 सेमी', '15 सेमी', '24.5 सेमी'],
        ansIdx: 0,
        expEn: 'By Pythagoras in right triangle: r = √(25² - 24²) = √(625 - 576) = √49 = 7 cm.',
        expHi: 'पाइथागोरस प्रमेय से r = √(25² - 24²) = 7 सेमी।',
      },
    ],
    assertionReasons: [
      {
        aEn: 'sin² 67° + sin² 23° = 1.',
        aHi: 'sin² 67° + sin² 23° = 1 होता है।',
        rEn: 'sin(90° - θ) = cos θ and cos²θ + sin²θ = 1.',
        rHi: 'sin(90° - θ) = cos θ तथा cos²θ + sin²θ = 1 होता है।',
        correctType: 0,
        expEn: 'sin 67° = cos 23°, hence cos²23° + sin²23° = 1.',
        expHi: 'sin 67° = cos 23° रखने पर मान 1 हो जाता है।',
      },
      {
        aEn: 'Probability of an event E can never be -0.5.',
        aHi: 'किसी घटना की प्रायिकता कभी -0.5 नहीं हो सकती।',
        rEn: 'Probability always lies between 0 and 1 inclusive.',
        rHi: 'प्रायिकता का मान सदैव 0 और 1 के बीच (0 ≤ P ≤ 1) होता है।',
        correctType: 0,
        expEn: 'Negative probabilities are mathematically invalid.',
        expHi: 'प्रायिकता कभी ऋणात्मक नहीं होती।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Prove that: (sec A + tan A)(1 - sin A) = cos A.',
        qHi: 'सिद्ध कीजिए: (sec A + tan A)(1 - sin A) = cos A।',
        aEn: 'LHS = (1/cos A + sin A/cos A)(1 - sin A) = [(1 + sin A)(1 - sin A)] / cos A = (1 - sin²A)/cos A = cos²A / cos A = cos A = RHS.',
        aHi: 'LHS = [(1 + sin A)/cos A](1 - sin A) = (1 - sin²A)/cos A = cos²A/cos A = cos A = RHS।',
        marks: 3,
      },
      {
        qEn: 'A 1.5 m tall boy stands 28.5 m away from a chimney. Angle of elevation of the top from his eyes is 45°. Find height of the chimney.',
        qHi: '1.5 मी लंबा एक लड़का चिमनी से 28.5 मी दूर खड़ा है। उसकी आँख से चिमनी के शिखर का उन्नयन कोण 45° है। चिमनी की ऊँचाई ज्ञात करें।',
        aEn: 'Let height above eye level be x. tan 45° = x / 28.5 → 1 = x / 28.5 → x = 28.5 m. Total chimney height = 28.5 + 1.5 = 30 m.',
        aHi: 'tan 45° = x / 28.5 ⇒ x = 28.5 मी। चिमनी की कुल ऊँचाई = 28.5 + 1.5 = 30 मी।',
        marks: 3,
      },
      {
        qEn: 'Prove Theorem 10.2: The lengths of tangents drawn from an external point to a circle are equal.',
        qHi: 'प्रमेय 10.2 सिद्ध कीजिए: बाह्य बिंदु से वृत्त पर खींची गई स्पर्श रेखाओं की लंबाइयाँ बराबर होती हैं।',
        aEn: 'Join OP, OA, OB. In right triangles OAP and OBP: ∠OAP = ∠OBP = 90° (radius ⊥ tangent), OP = OP (common), OA = OB (radii). By RHS congruence, ΔOAP ≅ ΔOBP → PA = PB.',
        aHi: 'समकोण ΔOAP व ΔOBP में OP उभयनिष्ठ, OA = OB (त्रिज्या) और ∠A = ∠B = 90°। RHS सर्वांगसमता से PA = PB।',
        marks: 5,
      },
    ],
    pyqBoardSamples: [
      { board: 'Jharkhand Board', year: 2025, qEn: 'One card is drawn from a well-shuffled deck of 52 cards. Find probability of getting a King of Red colour.', qHi: '52 पत्तों की गड्डी से एक पत्ता निकालने पर लाल रंग का बादशाह आने की प्रायिकता क्या होगी?', aEn: 'There are 2 red kings (Hearts & Diamonds) → 2/52 = 1/26.', aHi: '2 लाल बादशाह होते हैं ⇒ 2/52 = 1/26।', marks: 2 },
    ],
  },

  {
    id: 'pack-c10-sci-chem-bio',
    classNum: 10,
    stream: 'General',
    board: 'All Boards',
    subject: 'Science',
    chapterNumber: 1,
    title: 'Chemical Reactions, Acids-Bases, Carbon & Life Processes',
    titleHi: 'रासायनिक अभिक्रियाएँ, अम्ल-क्षार, कार्बन एवं जैव प्रक्रम',
    summaryEn:
      'Class 10 Chemistry & Biology Combined Board Notes: Balancing equations, Redox, pH scale, Baking Soda/POP, Homologous series, Heart-Kidney nephron & Heredity.',
    summaryHi:
      'कक्षा 10 रसायन व जीव विज्ञान बोर्ड मास्टर नोट्स: समीकरण संतुलन, रेडॉक्स, pH स्केल, समजातीय श्रेणी, मानव हृदय, नेफ्रॉन एवं आनुवंशिकता।',
    weightageMeta: '50 Marks Chemistry + Biology Combined Weightage in Board Exam',
    concepts: [
      {
        titleEn: 'Types of Chemical Reactions & Redox',
        titleHi: 'रासायनिक अभिक्रियाओं के प्रकार एवं रेडॉक्स',
        explanationEn:
          'Combination, Decomposition (thermal/electrolytic/photolytic), Displacement (more reactive metal displaces less reactive), Double Displacement (precipitation), and Redox (Oxidation + Reduction simultaneously).',
        explanationHi:
          'संयोजन, वियोजन, विस्थापन, द्विविस्थापन तथा रेडॉक्स (उपचयन + अपचयन साथ-साथ) अभिक्रियाएँ।',
        keyFactEn: 'Oxidation = gain of Oxygen or loss of Hydrogen; Reduction = loss of Oxygen or gain of Hydrogen.',
        keyFactHi: 'उपचयन में ऑक्सीजन की वृद्धि या हाइड्रोजन की कमी होती है; अपचयन इसका विपरीत है।',
        exampleEn: 'CuO + H₂ → Cu + H₂O: CuO is reduced to Cu (oxidizing agent); H₂ is oxidized to H₂O (reducing agent).',
        exampleHi: 'CuO + H₂ → Cu + H₂O में CuO का अपचयन तथा H₂ का उपचयन हो रहा है।',
        distractorsEn: [
          'Thermal decomposition absorbs zero heat.',
          'Silver displaces Zinc from ZnSO₄.',
          'Oxidation means gain of hydrogen.',
        ],
        distractorsHi: [
          'ऊष्मीय वियोजन में ऊष्मा नहीं लगती।',
          'चाँदी जिंक को विस्थापित कर देती है।',
          'उपचयन में ऑक्सीजन की कमी होती है।',
        ],
      },
      {
        titleEn: 'Acids, Bases, pH Scale & Daily Salts',
        titleHi: 'अम्ल, क्षार, pH स्केल एवं दैनिक लवण',
        explanationEn:
          'pH 7 = Neutral, pH < 7 = Acidic, pH > 7 = Basic. Chlor-alkali electrolysis of brine gives NaOH + Cl₂ + H₂. Plaster of Paris (CaSO₄·½H₂O) sets into hard gypsum.',
        explanationHi:
          'pH 7 उदासीन, <7 अम्लीय व >7 क्षारीय होता है। बेकिंग सोडा (NaHCO₃), धोने का सोडा (Na₂CO₃·10H₂O) व विरंजक चूर्ण (CaOCl₂) प्रमुख लवण हैं।',
        keyFactEn: 'Tooth decay starts when mouth pH falls below 5.5; Antacids like Mg(OH)₂ neutralize stomach excess HCl.',
        keyFactHi: 'मुँह का pH 5.5 से नीचे जाने पर दंत-क्षय शुरू होता है।',
        exampleEn: 'CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O (Plaster of Paris turns into Gypsum).',
        exampleHi: 'प्लास्टर ऑफ पेरिस जल मिलाकर जिप्सम (CaSO₄·2H₂O) बनकर कठोर हो जाता है।',
        distractorsEn: [
          'Litmus turns red in base.',
          'Washing soda formula is NaHCO₃.',
          'Pure water pH is 1.',
        ],
        distractorsHi: [
          'क्षार में लाल लिटमस लाल ही रहता है।',
          'धोने के सोडे का सूत्र NaHCO₃ है।',
          'शुद्ध जल का pH 1 होता है।',
        ],
      },
      {
        titleEn: 'Carbon Compounds, Ethanol & Ethanoic Acid',
        titleHi: 'कार्बन एवं उसके यौगिक (समजातीय श्रेणी व एस्टरीकरण)',
        explanationEn:
          'Carbon forms covalent bonds due to tetravalency & catenation. Adjacent members in a homologous series differ by -CH₂- (14 u). Esterification forms sweet-smelling esters.',
        explanationHi:
          'शृंखलन और चतुःसंयोजकता से कार्बन सहसंयोजी आबंध बनाता है। समजातीय श्रेणी के क्रमागत सदस्यों में -CH₂- (14 u) का अंतर होता है।',
        keyFactEn: 'CH₃COOH + C₂H₅OH —(conc. H₂SO₄)→ CH₃COOC₂H₅ (Ester) + H₂O.',
        keyFactHi: 'एथेनॉइक अम्ल + एथेनॉल से मीठी गंध वाला एस्टर बनता है (एस्टरीकरण)।',
        exampleEn: 'Saponification: Ester + NaOH → Soap (Sodium salt of carboxylic acid) + Glycerol/Alcohol.',
        exampleHi: 'साबुनीकरण में एस्टर और NaOH की क्रिया से साबुन तथा एल्कोहॉल बनता है।',
        distractorsEn: [
          'Alkanes have C=C double bonds.',
          'Soaps work effectively in hard water.',
          'Difference in homologous series is -CH₃-.',
        ],
        distractorsHi: [
          'एल्केन में द्वि-आबंध होता है।',
          'साबुन कठोर जल में अधिक झाग देते हैं।',
          'समजातीय श्रेणी में अंतर 16 u होता है।',
        ],
      },
      {
        titleEn: 'Life Processes: Nutrition, Respiration & Heart',
        titleHi: 'जैव प्रक्रम: पाचन, श्वसन तथा दोहरा परिसंचरण',
        explanationEn:
          'Photosynthesis: 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O. Human heart pumps blood via Double Circulation (pulmonary + systemic). Nephron filters nitrogenous waste urea.',
        explanationHi:
          'मानव हृदय चार कोष्ठीय होता है जिसमें दोहरा परिसंचरण पाया जाता है। वृक्क की निस्यंदन इकाई नेफ्रॉन कहलाती है।',
        keyFactEn: 'Aerobic respiration in mitochondria yields 38 ATP; anaerobic in muscles forms Lactic Acid (cramps).',
        keyFactHi: 'माइटोकॉन्ड्रिया में वायवीय श्वसन से ऊर्जा (ATP) बनती है; मांसपेशियों में अवायवीय श्वसन से लैक्टिक अम्ल बनता है।',
        exampleEn: 'Small intestine villi maximize absorption area; HCl activates pepsinogen in stomach.',
        exampleHi: 'क्षुद्रांत्र के दीर्घरोम (Villi) पचे भोजन के अवशोषण का क्षेत्रफल बढ़ाते हैं।',
        distractorsEn: [
          'Bile juice contains trypsin enzyme.',
          'Xylem transports food from leaves.',
          'Human heart has two chambers.',
        ],
        distractorsHi: [
          'पित्त रस में ट्रिप्सिन एंजाइम होता है।',
          'जाइलम पत्तियों से भोजन ले जाता है।',
          'मानव हृदय दो कोष्ठीय होता है।',
        ],
      },
      {
        titleEn: 'Control & Coordination: Brain & Plant Hormones',
        titleHi: 'नियंत्रण एवं समन्वय: मस्तिष्क, प्रतिवर्ती क्रिया व पादप हार्मोन',
        explanationEn:
          'Forebrain (thinking), Cerebellum in Hindbrain (posture & balance), Medulla (involuntary actions like BP/salivation). Reflex arc routes through spinal cord for speed.',
        explanationHi:
          'अग्रमस्तिष्क सोचने का, अनुमस्तिष्क संतुलन का तथा मेडुला अनैच्छिक क्रियाओं का नियंत्रण करता है।',
        keyFactEn: 'Auxin promotes phototropism; Abscisic acid inhibits growth (wilting of leaves).',
        keyFactHi: 'ऑक्सिन वृद्धि हार्मोन है जबकि एब्सिसिक अम्ल वृद्धि संदमन करता है।',
        exampleEn: 'Iodine is needed by thyroid gland to produce Thyroxine; Insulin regulates blood sugar.',
        exampleHi: 'थायरॉक्सिन के लिए आयोडीन आवश्यक है; इंसुलिन रक्त शर्करा नियंत्रित करता है।',
        distractorsEn: [
          'Adrenaline lowers heart rate during fear.',
          'Cerebrum controls voluntary leg balance only.',
          'Cytokinin inhibits cell division.',
        ],
        distractorsHi: [
          'एड्रेनालाईन भय में धड़कन धीमी करता है।',
          'साइटोकाइनिन कोशिका विभाजन रोकता है।',
          'प्रतिवर्ती क्रिया मस्तिष्क में सोचने के बाद होती है।',
        ],
      },
      {
        titleEn: 'Reproduction & Mendel’s Heredity',
        titleHi: 'जनन विधियाँ एवं मेंडल के आनुवंशिकता नियम',
        explanationEn:
          'Mendel’s Monohybrid cross yields 3:1 Phenotypic ratio and 1:2:1 Genotypic ratio (TT:Tt:tt). Human sex determination depends on father’s sperm (X or Y chromosome).',
        explanationHi:
          'मेंडल के एकसंकर क्रॉस में फीनोटाइप अनुपात 3:1 व जीनोटाइप 1:2:1 होता है। लिंग निर्धारण पिता के गुणसूत्र (X या Y) पर निर्भर करता है।',
        keyFactEn: 'XX = Female child; XY = Male child (50% probability each pregnancy).',
        keyFactHi: 'XX = पुत्री, XY = पुत्र; लिंग निर्धारण में 50-50% संभावना होती है।',
        exampleEn: 'Bryophyllum propagates vegetatively via leaf buds; Hydra reproduces by budding.',
        exampleHi: 'ब्रायोफिलम पत्ती की कलिकाओं से व हाइड्रा मुकुलन द्वारा जनन करता है।',
        distractorsEn: [
          'Mother determines child’s sex in humans.',
          'Mendel chose Rose plants for genetics.',
          'Dihybrid ratio is 3:1.',
        ],
        distractorsHi: [
          'संतान का लिंग माता के गुणसूत्र से तय होता है।',
          'मेंडल ने गुलाब के पौधे पर प्रयोग किए।',
          'द्विसंकर क्रॉस अनुपात 3:1 है।',
        ],
      },
    ],
    formulas: [
      { expr: 'Chlor-Alkali: 2NaCl + 2H₂O —Electric→ 2NaOH + Cl₂ + H₂', meaningEn: 'Brine electrolysis industrial reaction', meaningHi: 'क्लोर-क्षार प्रक्रिया समीकरण' },
      { expr: 'Photosynthesis: 6CO₂ + 12H₂O —Chlorophyll/Sun→ C₆H₁₂O₆ + 6O₂ + 6H₂O', meaningEn: 'Autotrophic nutrition equation', meaningHi: 'प्रकाश संश्लेषण समीकरण' },
      { expr: 'General Formulas: Alkane CₙH₂ₙ₊₂ | Alkene CₙH₂ₙ | Alkyne CₙH₂ₙ₋₂', meaningEn: 'Hydrocarbon series formulas', meaningHi: 'हाइड्रोकार्बन समजातीय सूत्र' },
    ],
    commonMistakesEn: [
      'Swapping Bleaching Powder (CaOCl₂) and Baking Soda (NaHCO₃) formulas.',
      'Forgetting to draw arrows showing Blood Flow direction in Double Circulation diagram.',
    ],
    commonMistakesHi: [
      'विरंजक चूर्ण (CaOCl₂) और बेकिंग सोडा (NaHCO₃) के सूत्र स्पष्ट याद रखें।',
      'रासायनिक समीकरण हमेशा संतुलित अवस्था में लिखें।',
    ],
    topperTipEn: 'Balance every chemical equation and write physical states (s, l, g, aq) for guaranteed full marks.',
    topperTipHi: 'हर रासायनिक समीकरण संतुलित करके भौतिक अवस्था (s, l, g, aq) अवश्य दर्शाएँ।',
    directMcqs: [
      {
        qEn: 'Which metal reacts vigorously with cold water?',
        qHi: 'कौन-सी धातु ठंडे जल के साथ तीव्रता से अभिक्रिया करती है?',
        optsEn: ['Iron', 'Sodium', 'Copper', 'Silver'],
        optsHi: ['लोहा', 'सोडियम', 'ताँबा', 'चाँदी'],
        ansIdx: 1,
        expEn: 'Sodium (Na) is at the top of the reactivity series and catches fire in cold water.',
        expHi: 'सोडियम अत्यधिक अभिक्रियाशील होने के कारण ठंडे जल से तुरंत क्रिया करता है।',
      },
      {
        qEn: 'Which functional group is present in Butanone?',
        qHi: 'ब्यूटेनोन (Butanone) में कौन-सा प्रकार्यात्मक समूह उपस्थित है?',
        optsEn: ['Carboxylic acid (-COOH)', 'Aldehyde (-CHO)', 'Ketone (>C=O)', 'Alcohol (-OH)'],
        optsHi: ['कार्बोक्सिलिक अम्ल', 'एल्डिहाइड', 'कीटोन (>C=O)', 'एल्कोहॉल'],
        ansIdx: 2,
        expEn: 'Suffix "-one" denotes Ketone functional group (>C=O).',
        expHi: '"-ऑन (-one)" अनुलग्न कीटोन समूह को दर्शाता है।',
      },
      {
        qEn: 'The breakdown of pyruvate to give CO₂, water and energy takes place in:',
        qHi: 'पायरुवेट के विखंडन से CO₂, जल तथा ऊर्जा किस कोशिकांग में बनती है?',
        optsEn: ['Cytoplasm', 'Mitochondria', 'Chloroplast', 'Nucleus'],
        optsHi: ['कोशिकाद्रव्य', 'माइटोकॉन्ड्रिया', 'हरितलवक', 'केंद्रक'],
        ansIdx: 1,
        expEn: 'Aerobic cellular respiration completes inside Mitochondria.',
        expHi: 'वायवीय श्वसन माइटोकॉन्ड्रिया के अंदर पूर्ण होता है।',
      },
      {
        qEn: 'Which hormone controls the sugar level in human blood?',
        qHi: 'मानव रक्त में शर्करा की मात्रा को कौन-सा हार्मोन नियंत्रित करता है?',
        optsEn: ['Thyroxine', 'Insulin', 'Adrenaline', 'Testosterone'],
        optsHi: ['थायरॉक्सिन', 'इंसुलिन', 'एड्रेनालाईन', 'टेस्टोस्टेरोन'],
        ansIdx: 1,
        expEn: 'Insulin secreted by Pancreas lowers elevated blood glucose.',
        expHi: 'अग्न्याशय से स्रावित इंसुलिन रक्त शर्करा को नियंत्रित करता है।',
      },
      {
        qEn: 'A solution turns red litmus blue; its pH is likely to be:',
        qHi: 'कोई विलयन लाल लिटमस को नीला कर देता है, इसका pH संभवतः क्या होगा?',
        optsEn: ['1', '4', '5', '10'],
        optsHi: ['1', '4', '5', '10'],
        ansIdx: 3,
        expEn: 'Bases turn red litmus blue and have pH > 7 (10).',
        expHi: 'क्षार लाल लिटमस को नीला करते हैं और उनका pH 7 से अधिक (10) होता है।',
      },
      {
        qEn: 'What is the phenotypic ratio in F2 generation of Mendel’s Monohybrid cross?',
        qHi: 'मेंडल के एकसंकर क्रॉस की F2 पीढ़ी का लक्षणप्ररूप (Phenotypic) अनुपात क्या है?',
        optsEn: ['1 : 2 : 1', '3 : 1', '9 : 3 : 3 : 1', '2 : 1'],
        optsHi: ['1 : 2 : 1', '3 : 1', '9 : 3 : 3 : 1', '2 : 1'],
        ansIdx: 1,
        expEn: '3 Tall : 1 Dwarf (phenotypic); while 1:2:1 is genotypic ratio.',
        expHi: '3 लंबे : 1 बौना (3 : 1 फीनोटाइप अनुपात)।',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Chips packets are flushed with Nitrogen gas by manufacturers.',
        aHi: 'चिप्स के पैकेट में नाइट्रोजन गैस भरी जाती है।',
        rEn: 'Nitrogen acts as an antioxidant preventing rancidity (oxidation of oils/fats).',
        rHi: 'नाइट्रोजन प्रति-ऑक्सीकारक के रूप में वसा व तेल के विकृतगंधिता (Rancidity) को रोकती है।',
        correctType: 0,
        expEn: 'Inert nitrogen displaces oxygen inside packets.',
        expHi: 'निष्क्रिय नाइट्रोजन ऑक्सीजन को हटाकर चिप्स खराब होने से बचाती है।',
      },
      {
        aEn: 'Veins have thin walls and valves compared to thick-walled arteries.',
        aHi: 'शिराओं की भित्ति धमनियों की तुलना में पतली होती है और इनमें वाल्व पाए जाते हैं।',
        rEn: 'Blood inside veins flows under high pressure away from the heart.',
        rHi: 'शिराओं में रक्त हृदय से दूर अत्यधिक दाब पर बहता है।',
        correctType: 2,
        expEn: 'Blood in veins is under LOW pressure flowing BACK to heart, so R is false.',
        expHi: 'शिराओं में रक्त कम दाब पर हृदय की ओर लौटता है, अतः R असत्य है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'What is Double Circulation in human beings? Why is it necessary?',
        qHi: 'मनुष्यों में दोहरा परिसंचरण क्या है और यह क्यों आवश्यक है?',
        aEn: 'Blood passes twice through the heart during one complete cycle (Pulmonary & Systemic circulation). It prevents mixing of oxygenated and deoxygenated blood, ensuring high energy for warm-blooded mammals.',
        aHi: 'एक पूर्ण चक्र में रक्त हृदय से दो बार गुजरता है। इससे शुद्ध व अशुद्ध रक्त नहीं मिलता और उच्च ऊर्जा की आपूर्ति बनी रहती है।',
        marks: 3,
      },
      {
        qEn: 'Differentiate between Roasting and Calcination with chemical equations.',
        qHi: 'भर्जन (Roasting) और निस्तापन (Calcination) में समीकरण सहित अंतर लिखिए।',
        aEn: 'Roasting heats sulphide ores in excess air: 2ZnS + 3O₂ → 2ZnO + 2SO₂. Calcination heats carbonate ores in limited air: ZnCO₃ → ZnO + CO₂.',
        aHi: 'भर्जन में सल्फाइड अयस्क को वायु की अधिकता में गरम करते हैं; निस्तापन में कार्बोनेट अयस्क को सीमित वायु में गरम करते हैं।',
        marks: 3,
      },
      {
        qEn: 'Why are covalent compounds generally poor conductors of electricity and have low melting points?',
        qHi: 'सहसंयोजी यौगिक विद्युत के कुचालक क्यों होते हैं और इनका गलनांक कम क्यों होता है?',
        aEn: 'Covalent bonding involves electron sharing without forming charged ions, and intermolecular forces between molecules are weak.',
        aHi: 'इनमें आयन नहीं बनते तथा अंतरा-अणुक आकर्षण बल दुर्बल होते हैं।',
        marks: 3,
      },
    ],
    pyqBoardSamples: [
      { board: 'CBSE', year: 2025, qEn: 'Explain cleaning action of soap with micelle formation diagram.', qHi: 'मिसेल निर्माण द्वारा साबुन की सफाई प्रक्रिया समझाइए।', aEn: 'Hydrophobic hydrocarbon tail attaches to oil dirt; hydrophilic ionic head stays in water forming micelles rinsed away.', aHi: 'जलरागी सिरा पानी में व जलविरागी सिरा मैल से जुड़कर मिसेल बनाता है।', marks: 5 },
      { board: 'Jharkhand Board', year: 2024, qEn: 'Write structural formula of Benzene and Cyclohexane.', qHi: 'बेंजीन और साइक्लोहेक्सेन का संरचनात्मक सूत्र लिखें।', aEn: 'Benzene: C₆H₆ (alternating double bonds); Cyclohexane: C₆H₁₂ (saturated 6-ring).', aHi: 'बेंजीन (C₆H₆) व साइक्लोहेक्सेन (C₆H₁₂)।', marks: 2 },
    ],
  },

  {
    id: 'pack-c10-sci-phys',
    classNum: 10,
    stream: 'General',
    board: 'All Boards',
    subject: 'Science',
    chapterNumber: 9,
    title: 'Light, Human Eye, Electricity & Magnetic Effects',
    titleHi: 'प्रकाश परावर्तन-अपवर्तन, मानव नेत्र, विद्युत एवं चुंबकत्व',
    summaryEn:
      'Class 10 Board Physics Complete Notes: Ray diagrams, Mirror/Lens formulas, Myopia/Hypermetropia defects, Ohm’s Law, Series-Parallel Resistance & Fleming’s Rules.',
    summaryHi:
      'कक्षा 10 भौतिक विज्ञान बोर्ड पैक: किरण आरेख, दर्पण व लेंस सूत्र, निकट-दूर दृष्टि दोष, ओम नियम, श्रेणी-समानांतर क्रम एवं फ्लेमिंग नियम।',
    weightageMeta: '30 Marks Board Weightage in Class 10 Physics Section',
    concepts: [
      {
        titleEn: 'Spherical Mirrors & Sign Convention',
        titleHi: 'गोलीय दर्पण एवं नई कार्तीय चिह्न परिपाटी',
        explanationEn:
          'Concave mirror has negative f; convex mirror has positive f. Mirror formula 1/v + 1/u = 1/f; magnification m = -v/u = h\'/h.',
        explanationHi:
          'अवतल दर्पण की फोकस दूरी ऋणात्मक व उत्तल की धनात्मक होती है। दर्पण सूत्र: 1/v + 1/u = 1/f; आवर्धन m = -v/u।',
        keyFactEn: 'Negative magnification means REAL & INVERTED image; Positive m means VIRTUAL & ERECT image.',
        keyFactHi: 'ऋणात्मक m वास्तविक व उल्टा प्रतिबिंब दर्शाता है; धनात्मक m आभासी व सीधा दर्शाता है।',
        exampleEn: 'Object at -20 cm in front of concave mirror f = -10 cm → v = -20 cm, m = -1 (same size real inverted).',
        exampleHi: 'u=-20, f=-10 पर v=-20 सेमी और m=-1 (समान आकार का वास्तविक प्रतिबिंब) बनेगा।',
        distractorsEn: [
          'Convex mirror always forms inverted image.',
          'Mirror formula is 1/v - 1/u = 1/f.',
          'u can be positive for real objects.',
        ],
        distractorsHi: [
          'उत्तल दर्पण उल्टा प्रतिबिंब बनाता है।',
          'दर्पण सूत्र 1/v - 1/u = 1/f है।',
          'वास्तविक वस्तु के लिए u धनात्मक होता है।',
        ],
      },
      {
        titleEn: 'Lenses, Snell’s Law & Power of Lens',
        titleHi: 'लेंस, स्नेल का नियम एवं लेंस की क्षमता',
        explanationEn:
          'Lens formula: 1/v - 1/u = 1/f. Power P = 1 / f(m) in Dioptre (D). Snell’s Law: n = sin i / sin r.',
        explanationHi:
          'लेंस सूत्र: 1/v - 1/u = 1/f। लेंस क्षमता P = 1/f(मीटर) डायोप्टर (D) में।',
        keyFactEn: 'Refractive index n = c / v_medium; higher n means light bends MORE towards normal.',
        keyFactHi: 'अधिक अपवर्तनांक वाले माध्यम में प्रकाश की चाल कम हो जाती है और किरण अभिलंब की ओर झुकती है।',
        exampleEn: 'Lens of f = -50 cm (-0.5 m) has Power P = 1 / (-0.5) = -2.0 D (Concave lens).',
        exampleHi: 'f = -50 सेमी वाले अवतल लेंस की क्षमता P = -2.0 D होगी।',
        distractorsEn: [
          'SI unit of lens power is Watt.',
          'Convex lens power is negative.',
          'Light speeds up inside diamond.',
        ],
        distractorsHi: [
          'लेंस क्षमता का मात्रक वॉट है।',
          'उत्तल लेंस की क्षमता ऋणात्मक होती है।',
          'हीरे में प्रकाश की चाल सर्वाधिक होती है।',
        ],
      },
      {
        titleEn: 'Human Eye Defects & Atmospheric Scattering',
        titleHi: 'मानव नेत्र के दोष एवं प्रकाश का प्रकीर्णन',
        explanationEn:
          'Myopia (near-sightedness, far point < ∞) is corrected by Concave lens. Hypermetropia (far-sightedness, near point > 25 cm) is corrected by Convex lens. Presbyopia uses Bifocal.',
        explanationHi:
          'निकट दृष्टि दोष (मायोपिया) में अवतल लेंस तथा दूर दृष्टि दोष में उत्तल लेंस का उपयोग किया जाता है।',
        keyFactEn: 'Blue sky & red sunrise occur due to Rayleigh scattering (shorter blue wavelength scatters strongest).',
        keyFactHi: 'नीला आकाश व सूर्योदय की लालिमा प्रकाश के प्रकीर्णन के कारण दिखाई देती है।',
        exampleEn: 'Least distance of distinct vision for a normal young adult eye is 25 cm.',
        exampleHi: 'सामान्य नेत्र का निकट बिंदु 25 सेमी तथा दूर बिंदु अनंत होता है।',
        distractorsEn: [
          'Myopia is corrected using convex lens.',
          'Red light scatters maximum in atmosphere.',
          'Twinkling of stars is due to dispersion only.',
        ],
        distractorsHi: [
          'निकट दृष्टि दोष में उत्तल लेंस लगता है।',
          'लाल रंग का प्रकीर्णन सर्वाधिक होता है।',
          'तारों का टिमटिमाना प्रकीर्णन के कारण होता है।',
        ],
      },
      {
        titleEn: 'Ohm’s Law, Resistivity & Circuit Combinations',
        titleHi: 'ओम का नियम, प्रतिरोधकता एवं परिपथ संयोजन',
        explanationEn:
          'V = IR; Resistance R = ρL/A. Series: R_s = R₁ + R₂ (same current); Parallel: 1/R_p = 1/R₁ + 1/R₂ (same voltage).',
        explanationHi:
          'ओम नियम V = IR। श्रेणीक्रम में R_s = R₁ + R₂ (समान धारा) तथा पार्श्वक्रम में 1/R_p = 1/R₁ + 1/R₂ (समान वोल्टेज)।',
        keyFactEn: 'Resistivity ρ depends ONLY on material nature and temperature, NOT on length or thickness.',
        keyFactHi: 'प्रतिरोधकता ρ केवल पदार्थ की प्रकृति व तापमान पर निर्भर करती है, लंबाई पर नहीं।',
        exampleEn: 'Two 4 Ω resistors in parallel yield R_p = (4×4)/(4+4) = 2 Ω.',
        exampleHi: 'दो 4 Ω प्रतिरोध समानांतर क्रम में जोड़ने पर कुल प्रतिरोध 2 Ω होगा।',
        distractorsEn: [
          'Household wiring is done in series.',
          'Ammeter is connected in parallel.',
          'Stretching a wire keeps resistance unchanged.',
        ],
        distractorsHi: [
          'घरेलू वायरिंग श्रेणीक्रम में की जाती है।',
          'अमीटर को पार्श्वक्रम में जोड़ते हैं।',
          'तार खींचकर लंबा करने पर प्रतिरोध नहीं बदलता।',
        ],
      },
      {
        titleEn: 'Electric Power & Heating Effect (Joule’s Law)',
        titleHi: 'विद्युत शक्ति एवं जूल का तापन नियम',
        explanationEn:
          'Joule’s Heat H = I²Rt. Power P = VI = I²R = V²/R. Tungsten is used in bulb filaments (high MP 3380°C); Fuse is thin alloy wire with low MP.',
        explanationHi:
          'उत्पन्न ऊष्मा H = I²Rt। विद्युत शक्ति P = VI = I²R = V²/R। फ्यूज तार का गलनांक कम व प्रतिरोध अधिक होता है।',
        keyFactEn: 'Nichrome alloy is used in electric irons/toasters due to high resistivity & non-oxidation at red heat.',
        keyFactHi: 'हीटर व आयरन में नाइक्रोम मिश्रधातु का उपयोग उच्च प्रतिरोध के कारण किया जाता है।',
        exampleEn: 'A 100 W, 220 V bulb consumes 100 J energy every second; resistance R = 220² / 100 = 484 Ω.',
        exampleHi: '100 W, 220 V बल्ब का प्रतिरोध R = V²/P = 484 Ω होगा।',
        distractorsEn: [
          'Fuse wire is connected in parallel with live wire.',
          'Fuse wire has high melting point.',
          'Unit of electrical energy is Watt.',
        ],
        distractorsHi: [
          'फ्यूज तार पार्श्वक्रम में लगाया जाता है।',
          'फ्यूज तार का गलनांक उच्च होता है।',
          'विद्युत ऊर्जा का मात्रक वॉट है।',
        ],
      },
      {
        titleEn: 'Magnetic Field Lines, Solenoid & Fleming’s Left-Hand Rule',
        titleHi: 'चुंबकीय क्षेत्र रेखाएँ, परिनालिका एवं फ्लेमिंग का वामहस्त नियम',
        explanationEn:
          'Magnetic field lines emerge from North and enter South outside magnet, never intersect. Current-carrying solenoid behaves like a bar magnet (uniform field inside).',
        explanationHi:
          'चुंबकीय क्षेत्र रेखाएँ कभी एक-दूसरे को नहीं काटतीं। धारावाही परिनालिका के भीतर क्षेत्र एकसमान होता है।',
        keyFactEn: 'Fleming’s Left-Hand Rule gives Force/Motion (Thumb), Field (Forefinger), Current (Central finger).',
        keyFactHi: 'फ्लेमिंग वामहस्त नियम: अंगूठा (बल), तर्जनी (चुंबकीय क्षेत्र), मध्यमा (विद्युत धारा)।',
        exampleEn: 'In India, AC domestic supply is 220 V at frequency 50 Hz (changes direction 100 times/sec).',
        exampleHi: 'भारत में घरेलू AC विद्युत आपूर्ति 220 V तथा 50 Hz आवृत्ति पर होती है।',
        distractorsEn: [
          'Field lines intersect at neutral poles.',
          'India AC frequency is 100 Hz.',
          'Earth wire is red in colour.',
        ],
        distractorsHi: [
          'चुंबकीय क्षेत्र रेखाएँ ध्रुवों पर आपस में कटती हैं।',
          'भारत में AC आवृत्ति 100 Hz है।',
          'भू-संपर्क तार लाल रंग का होता है।',
        ],
      },
    ],
    formulas: [
      { expr: '1/v + 1/u = 1/f (Mirror) | 1/v - 1/u = 1/f (Lens) | P = 1/f(m)', meaningEn: 'Ray optics core formulas', meaningHi: 'दर्पण, लेंस एवं क्षमता सूत्र' },
      { expr: 'V = IR | R = ρL/A | H = I²Rt | P = VI = V²/R', meaningEn: 'Current Electricity & Power laws', meaningHi: 'विद्युत धारा, प्रतिरोध एवं शक्ति' },
    ],
    commonMistakesEn: [
      'Using mirror formula (+) sign for lenses instead of (-).',
      'Applying R_p = R₁ + R₂ instead of reciprocals in parallel circuits.',
    ],
    commonMistakesHi: [
      'लेंस सूत्र में माइनस (-) के स्थान पर (+) न लगाएँ।',
      'पार्श्वक्रम में 1/R का व्युत्क्रम निकालकर अंतिम उत्तर R_p लिखना न भूलें।',
    ],
    topperTipEn: 'In ray diagrams, always mark arrowheads on incident and reflected/refracted rays.',
    topperTipHi: 'किरण आरेख में आपतित व अपवर्तित किरणों पर तीर के निशान अवश्य लगाएँ।',
    directMcqs: [
      {
        qEn: 'Which mirror is used by dentists to see an enlarged image of teeth?',
        qHi: 'दंत चिकित्सक दाँतों का बड़ा प्रतिबिंब देखने के लिए किस दर्पण का उपयोग करते हैं?',
        optsEn: ['Convex mirror', 'Plane mirror', 'Concave mirror', 'Cylindrical mirror'],
        optsHi: ['उत्तल दर्पण', 'समतल दर्पण', 'अवतल दर्पण', 'बेलनाकार दर्पण'],
        ansIdx: 2,
        expEn: 'Concave mirror forms a virtual, erect, magnified image when object lies between P and F.',
        expHi: 'अवतल दर्पण के ध्रुव और फोकस के बीच वस्तु होने पर बड़ा सीधा प्रतिबिंब बनता है।',
      },
      {
        qEn: 'The SI unit of electrical resistivity (ρ) is:',
        qHi: 'विद्युत प्रतिरोधकता (ρ) का SI मात्रक है:',
        optsEn: ['Ω', 'Ω·m', 'Ω/m', 'm/Ω'],
        optsHi: ['Ω', 'Ω·m (ओम-मीटर)', 'Ω/m', 'm/Ω'],
        ansIdx: 1,
        expEn: 'From R = ρL/A → ρ = RA/L = Ω·m²/m = Ω·m.',
        expHi: 'ρ = RA/L से मात्रक ओम-मीटर (Ω·m) प्राप्त होता है।',
      },
      {
        qEn: 'If a wire of resistance 20 Ω is stretched to double its length, new resistance becomes:',
        qHi: 'यदि 20 Ω प्रतिरोध वाले तार को खींचकर उसकी लंबाई दोगुनी कर दी जाए, तो नया प्रतिरोध होगा:',
        optsEn: ['40 Ω', '80 Ω', '10 Ω', '20 Ω'],
        optsHi: ['40 Ω', '80 Ω', '10 Ω', '20 Ω'],
        ansIdx: 1,
        expEn: 'Length becomes 2L and area becomes A/2 → R\' = n²R = 4 × 20 = 80 Ω.',
        expHi: 'लंबाई दोगुनी होने पर R\' = n²R = 2² × 20 = 80 Ω।',
      },
      {
        qEn: 'What is the frequency of Alternating Current (AC) supplied to homes in India?',
        qHi: 'भारत में घरों में आने वाली प्रत्यावर्ती धारा (AC) की आवृत्ति कितनी होती है?',
        optsEn: ['25 Hz', '50 Hz', '60 Hz', '100 Hz'],
        optsHi: ['25 Hz', '50 Hz', '60 Hz', '100 Hz'],
        ansIdx: 1,
        expEn: 'Indian domestic AC grid operates at 220 V, 50 Hz.',
        expHi: 'भारत में घरेलू AC सप्लाई 220 V और 50 Hz होती है।',
      },
      {
        qEn: 'Why is a convex mirror used as a rear-view mirror in vehicles?',
        qHi: 'वाहनों में साइड मिरर (Rear-view) के रूप में उत्तल दर्पण क्यों लगाते हैं?',
        optsEn: ['Forms real inverted image', 'Always forms erect image with wide field of view', 'Magnifies distant cars', 'Focuses sunlight'],
        optsHi: ['वास्तविक प्रतिबिंब बनाता है', 'सदैव सीधा प्रतिबिंब और विस्तृत दृष्टि क्षेत्र देता है', 'बड़ा दिखाता है', 'अभिसारित करता है'],
        ansIdx: 1,
        expEn: 'Convex mirrors give erect diminished images covering a wide traffic view.',
        expHi: 'उत्तल दर्पण हमेशा सीधा प्रतिबिंब और बहुत बड़ा दृष्टि क्षेत्र प्रदान करता है।',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Magnetic field lines never intersect each other.',
        aHi: 'दो चुंबकीय क्षेत्र रेखाएँ कभी एक-दूसरे को प्रतिच्छेद नहीं करतीं।',
        rEn: 'If they intersected, a compass needle at that point would point in two directions simultaneously, which is impossible.',
        rHi: 'यदि वे काटतीं तो कटान बिंदु पर दिक्सूचक की सुई दो दिशाओं में संकेत करती, जो असंभव है।',
        correctType: 0,
        expEn: 'At any point, magnetic field has one unique net direction.',
        expHi: 'किसी बिंदु पर चुंबकीय क्षेत्र की एक ही दिशा होती है।',
      },
      {
        aEn: 'Household appliances are connected in parallel rather than series.',
        aHi: 'घरेलू विद्युत उपकरण श्रेणीक्रम के बजाय पार्श्वक्रम में जोड़े जाते हैं।',
        rEn: 'In parallel, each appliance receives full 220 V and works with an independent switch.',
        rHi: 'पार्श्वक्रम में हर उपकरण को पूरा 220 V मिलता है और अलग स्विच से चलता है।',
        correctType: 0,
        expEn: 'If one bulb fuses in parallel, others keep working uninterrupted.',
        expHi: 'पार्श्वक्रम में एक उपकरण खराब होने पर बाकी चलते रहते हैं।',
      },
    ],
    directImpQas: [
      {
        qEn: 'An electric bulb draws 0.5 A current for 10 minutes. Calculate total electric charge flowing through the circuit.',
        qHi: 'एक विद्युत बल्ब में 10 मिनट तक 0.5 A धारा प्रवाहित होती है। परिपथ से प्रवाहित आवेश ज्ञात करें।',
        aEn: 'I = 0.5 A, t = 10 × 60 = 600 s. Q = I × t = 0.5 × 600 = 300 Coulombs.',
        aHi: 't = 600 सेकंड। Q = I × t = 0.5 × 600 = 300 कूलॉम।',
        marks: 2,
      },
      {
        qEn: 'Why do stars twinkle while planets do not twinkle?',
        qHi: 'तारे क्यों टिमटिमाते हैं, जबकि ग्रह नहीं टिमटिमाते?',
        aEn: 'Stars act as distant point sources of light whose rays undergo continuous atmospheric refraction. Planets are much closer extended sources made of many point-sized sources, so variations average out to zero.',
        aHi: 'तारे बहुत दूर स्थित बिंदु-स्रोत हैं जिनका प्रकाश वायुमंडलीय अपवर्तन से घटता-बढ़ता है। ग्रह निकट होने के कारण विस्तृत स्रोत की तरह हैं जिनका औसत प्रभाव शून्य रहता है।',
        marks: 3,
      },
      {
        qEn: 'State the three factors on which resistance of a cylindrical conductor depends.',
        qHi: 'किसी चालक का प्रतिरोध किन कारकों पर निर्भर करता है?',
        aEn: '1. Directly proportional to length (R ∝ L). 2. Inversely proportional to cross-sectional area (R ∝ 1/A). 3. Nature of material (ρ) and temperature.',
        aHi: '1. चालक की लंबाई (R ∝ L), 2. अनुप्रस्थ काट क्षेत्रफल (R ∝ 1/A), तथा 3. पदार्थ की प्रकृति एवं ताप।',
        marks: 3,
      },
    ],
    pyqBoardSamples: [
      { board: 'CBSE', year: 2025, qEn: 'Define 1 Dioptre of power of a lens. Find focal length of lens of power -2.0 D.', qHi: '1 डायोप्टर को परिभाषित करें। -2.0 D क्षमता वाले लेंस की फोकस दूरी ज्ञात करें।', aEn: '1 D is power of lens of focal length 1 m. f = 1/(-2) = -0.5 m = -50 cm (Concave).', aHi: 'f = -0.5 मी = -50 सेमी (अवतल लेंस)।', marks: 3 },
    ],
  },

  {
    id: 'pack-c10-sst-eng-hin',
    classNum: 10,
    stream: 'General',
    board: 'All Boards',
    subject: 'Social Science',
    chapterNumber: 2,
    title: 'Nationalism in India, Federalism, Resources & Money-Credit',
    titleHi: 'भारत में राष्ट्रवाद, संघवाद, संसाधन एवं मुद्रा और साख',
    summaryEn:
      'Class 10 Social Science All-4-Books Board Vault: Satyagraha, Dandi March, Soil types, Power Sharing (Belgium/Sri Lanka), Federal Lists & SHGs/RBI.',
    summaryHi:
      'कक्षा 10 सामाजिक विज्ञान संपूर्ण बोर्ड पैक: असहयोग-सविनय अवज्ञा आंदोलन, मृदा प्रकार, सत्ता की साझेदारी, संघीय सूची तथा RBI एवं स्वयं सहायता समूह (SHG)।',
    weightageMeta: '80 Marks Complete Class 10 SST Board Blueprint',
    concepts: [
      {
        titleEn: 'Nationalism in India & Civil Disobedience',
        titleHi: 'भारत में राष्ट्रवाद व सविनय अवज्ञा आंदोलन',
        explanationEn:
          'Non-Cooperation (1921) aimed at boycotting British institutions; withdrawn after Chauri Chaura (Feb 1922). Lahore Congress (Dec 1929) demanded Purna Swaraj. Dandi Salt March (12 March–6 April 1930) launched Civil Disobedience.',
        explanationHi:
          'असहयोग (1921) चौरी-चौरा के बाद स्थगित हुआ। लाहौर अधिवेशन (1929) में पूर्ण स्वराज का प्रस्ताव व 1930 में दांडी नमक यात्रा से सविनय अवज्ञा शुरू हुआ।',
        keyFactEn: 'Poona Pact (September 1932) between Gandhi and Dr. B.R. Ambedkar gave reserved seats to Depressed Classes in joint electorates.',
        keyFactHi: 'पूना पैक्ट (सितंबर 1932) महात्मा गांधी और डॉ. अंबेडकर के बीच हुआ था।',
        exampleEn: 'Alluri Sitaram Raju led the militant tribal Gudem Hills rebellion in Andhra Pradesh.',
        exampleHi: 'अल्लूरी सीताराम राजू ने आंध्र प्रदेश की गुडेम पहाड़ियों में आदिवासी विद्रोह का नेतृत्व किया।',
        distractorsEn: [
          'Simon Commission had 5 Indian members.',
          'Dandi March ended in Champaran.',
          'Purna Swaraj was declared in 1920.',
        ],
        distractorsHi: [
          'साइमन कमीशन में 5 भारतीय सदस्य थे।',
          'दांडी यात्रा चंपारण में समाप्त हुई।',
          'पूर्ण स्वराज 1920 में घोषित हुआ।',
        ],
      },
      {
        titleEn: 'Resources, Soils & Water Conservation',
        titleHi: 'संसाधन, भारत की प्रमुख मृदाएँ एवं बहुउद्देशीय परियोजनाएँ',
        explanationEn:
          'Alluvial soil covers Northern Plains (Khadar=new fertile, Bangar=old). Black Soil (Regur) suits Cotton. Laterite develops in heavy rain leaching regions. Narmada Sardar Sarovar & Bhakra Nangal are major dams.',
        explanationHi:
          'जलोढ़ मिट्टी (खादर/बांगर) उत्तरी मैदान में तथा काली (रेगुर) मिट्टी कपास के लिए सर्वोत्तम होती है।',
        keyFactEn: 'Agenda 21 was adopted at the 1992 Rio de Janeiro Earth Summit for sustainable development.',
        keyFactHi: '1992 के रियो पृथ्वी सम्मेलन में सतत पोषणीय विकास हेतु एजेंडा-21 अपनाया गया।',
        exampleEn: 'Terrace farming in Uttarakhand/Himachal Pradesh and Contour ploughing check hill soil erosion.',
        exampleHi: 'पहाड़ों पर सीढ़ीदार (सोपानी) कृषि से मृदा अपरदन रोका जाता है।',
        distractorsEn: [
          'Bangar soil is more fertile than Khadar.',
          'Black soil lacks moisture retention.',
          'Hirakud dam is on Ganga river.',
        ],
        distractorsHi: [
          'बांगर मिट्टी खादर से अधिक उपजाऊ होती है।',
          'काली मिट्टी में नमी रोकने की क्षमता नहीं होती।',
          'हीराकुंड बाँध गंगा नदी पर है।',
        ],
      },
      {
        titleEn: 'Power Sharing & Federalism Lists',
        titleHi: 'सत्ता की साझेदारी एवं संघवाद की तीन सूचियाँ',
        explanationEn:
          'Horizontal sharing distributes power among Legislature, Executive, Judiciary; Vertical sharing among Central, State, Local governments (73rd/74th Amendments 1992).',
        explanationHi:
          'क्षैतिज साझेदारी विधायिका-कार्यपालिका-न्यायपालिका में और ऊर्ध्वाधर साझेदारी केंद्र-राज्य-स्थानीय स्तर पर होती है।',
        keyFactEn: 'Union List (Defence, Banking, Foreign Affairs), State List (Police, Agriculture), Concurrent List (Education, Forests).',
        keyFactHi: 'संघ सूची (रक्षा, बैंकिंग), राज्य सूची (पुलिस, कृषि), समवर्ती सूची (शिक्षा, वन)।',
        exampleEn: 'Belgium adopted Dutch-French equal representation to avoid civil war, unlike Sri Lanka’s majoritarianism.',
        exampleHi: 'बेल्जियम ने सत्ता में साझेदारी से शांति बनाई, जबकि श्रीलंका में बहुसंख्यकवाद से गृहयुद्ध छिड़ा।',
        distractorsEn: [
          'Defence belongs to State List.',
          'Education lies strictly in Union List.',
          'Panchayati Raj has no women reservation.',
        ],
        distractorsHi: [
          'रक्षा राज्य सूची का विषय है।',
          'शिक्षा केवल संघ सूची में है।',
          'पंचायती राज में महिलाओं को आरक्षण नहीं है।',
        ],
      },
      {
        titleEn: 'Sectors of Economy & Money-Credit (RBI / SHG)',
        titleHi: 'अर्थव्यवस्था के क्षेत्रक, मुद्रा व साख (RBI व SHG)',
        explanationEn:
          'Primary (Agriculture/Mining), Secondary (Manufacturing), Tertiary (Services—largest GDP contributor). RBI issues currency and supervises formal banks.',
        explanationHi:
          'प्राथमिक (कृषि), द्वितीयक (उद्योग), तृतीयक (सेवा क्षेत्र—सर्वाधिक GDP योगदान)। RBI औपचारिक ऋणों की निगरानी करता है।',
        keyFactEn: 'Self-Help Groups (SHGs) of 15–20 rural women provide collateral-free low-interest loans.',
        keyFactHi: 'स्वयं सहायता समूह (SHG) ग्रामीण महिलाओं को बिना समर्थक ऋणाधार (Collateral) के सस्ता ऋण दिलाते हैं।',
        exampleEn: 'MGNREGA 2005 guarantees 100 days of wage employment per year in rural India.',
        exampleHi: 'मनरेगा 2005 ग्रामीण परिवारों को वर्ष में 100 दिन रोजगार की गारंटी देता है।',
        distractorsEn: [
          'Moneylenders are part of Formal Sector credit.',
          'Secondary sector is also called Service sector.',
          'Commercial banks print ₹500 notes.',
        ],
        distractorsHi: [
          'साहूकार औपचारिक साख स्रोत हैं।',
          'द्वितीयक क्षेत्र को सेवा क्षेत्र कहते हैं।',
          'वाणिज्यिक बैंक ₹500 के नोट छापते हैं।',
        ],
      },
      {
        titleEn: 'English & Hindi Class 10 Board Bridge',
        titleHi: 'कक्षा 10 अंग्रेजी (First Flight) एवं हिन्दी (क्षितिज) सार',
        explanationEn:
          'English highlights: A Letter to God (Lencho’s faith), Nelson Mandela (courage = triumph over fear), Analytical Paragraph & Letter to Editor. Hindi highlights: सूरदास के पद, राम-लक्ष्मण-परशुराम संवाद, नेताजी का चश्मा, वाच्य और पद परिचय।',
        explanationHi:
          'अंग्रेजी मुख्य: Lencho, Nelson Mandela, Letter to Editor; हिन्दी मुख्य: सूरदास पद, राम-लक्ष्मण-परशुराम संवाद, नेताजी का चश्मा, वाच्य (कर्तृ/कर्म/भाव)।',
        keyFactEn: 'In English Letter to Editor, use "Yours truly" or "Yours sincerely" with formal tone.',
        keyFactHi: 'हिन्दी में भाववाच्य में क्रिया सदैव अकर्मक, पुल्लिंग एवं एकवचन होती है ("मुझसे चला नहीं जाता")।',
        exampleEn: 'Surdas’s Gopiyan compare Krishna’s love to "Haril bird’s wood" (हारिल की लकड़ी) showing unbreakable devotion.',
        exampleHi: 'गोपियों ने श्रीकृष्ण के प्रति अपने प्रेम को "हारिल की लकड़ी" के समान अटल बताया है।',
        distractorsEn: [
          'Lencho requested 1000 pesos.',
          'कर्मवाच्य हमेशा अकर्मक क्रिया से बनता है।',
          'Letter to Editor starts with Dear Friend.',
        ],
        distractorsHi: [
          'लेंचो ने 1000 पेसो माँगे थे।',
          'कर्मवाच्य अकर्मक क्रिया से बनता है।',
          'संपादक पत्र में प्रिय मित्र लिखते हैं।',
        ],
      },
      {
        titleEn: 'Globalisation, WTO & Consumer Rights',
        titleHi: 'वैश्वीकरण, बहुराष्ट्रीय कंपनियाँ एवं उपभोक्ता अधिकार',
        explanationEn:
          'MNCs set up production near cheap skilled labour & large markets. Globalisation integrates economies via foreign trade & investment. COPRA 1986 protects consumers.',
        explanationHi:
          'वैश्वीकरण विभिन्न देशों के बीच तीव्र एकीकरण की प्रक्रिया है। 24 दिसंबर भारत में राष्ट्रीय उपभोक्ता दिवस मनाया जाता है।',
        keyFactEn: 'ISI mark ensures industrial/electrical quality; AGMARK is for agricultural products; Hallmark for gold.',
        keyFactHi: 'ISI औद्योगिक वस्तुओं, AGMARK कृषि उत्पादों तथा हॉलमार्क स्वर्ण आभूषण की शुद्धता दर्शाता है।',
        exampleEn: 'Removing import quotas and tariffs by government is called Liberalisation (started in 1991 in India).',
        exampleHi: 'सरकार द्वारा व्यापार अवरोधों (टैक्स/कोटा) को हटाना उदारीकरण (1991) कहलाता है।',
        distractorsEn: [
          'AGMARK certifies gold jewellery purity.',
          'WTO encourages trade barriers.',
          'Liberalisation began in India in 1950.',
        ],
        distractorsHi: [
          'एगमार्क सोने की शुद्धता का चिह्न है।',
          'WTO व्यापार प्रतिबंध बढ़ाता है।',
          'भारत में उदारीकरण 1950 में शुरू हुआ।',
        ],
      },
    ],
    formulas: [
      { expr: '1921 NCM -> 1929 Lahore Purna Swaraj -> 1930 Dandi CDM -> 1932 Poona Pact', meaningEn: 'Class 10 Indian Freedom Movement Chronology', meaningHi: 'भारतीय स्वतंत्रता संग्राम मुख्य तिथियाँ' },
      { expr: 'Union List (100) · State List (61) · Concurrent List (52)', meaningEn: 'Constitutional Schedule 7 power division', meaningHi: 'सातवीं अनुसूची शक्ति विभाजन' },
    ],
    commonMistakesEn: [
      'Confusing Chauri Chaura (1922) with Jallianwala Bagh (13 April 1919).',
      'Missing Map practice: Congress sessions (Calcutta Sept 1920, Nagpur Dec 1920, Madras 1927, Lahore 1929).',
    ],
    commonMistakesHi: [
      'कांग्रेस अधिवेशनों (कलकत्ता 1920, नागपुर 1920, लाहौर 1929) का मानचित्र स्थान अवश्य याद रखें।',
      'औपचारिक व अनौपचारिक ऋण में अंतर तालिका रूप में लिखें।',
    ],
    topperTipEn: 'In 5-mark Economics & Civics questions, underline subheadings and add one Indian real-life example (e.g., AMUL, RBI, MGNREGA).',
    topperTipHi: 'अर्थशास्त्र व राजनीति के उत्तरों में RBI, मनरेगा, या ग्राम पंचायत जैसे भारतीय उदाहरण अवश्य लिखें।',
    directMcqs: [
      {
        qEn: 'Who founded the Depressed Classes Association in 1930?',
        qHi: '1930 में "दमित वर्ग एसोसिएशन" (Depressed Classes Association) की स्थापना किसने की?',
        optsEn: ['Mahatma Gandhi', 'Dr. B.R. Ambedkar', 'Motilal Nehru', 'Subhas Chandra Bose'],
        optsHi: ['महात्मा गांधी', 'डॉ. बी.आर. अंबेडकर', 'मोतीलाल नेहरू', 'सुभाष चंद्र बोस'],
        ansIdx: 1,
        expEn: 'Dr. B.R. Ambedkar organized the Depressed Classes Association in 1930.',
        expHi: 'डॉ. भीमराव अंबेडकर ने 1930 में इसकी स्थापना की थी।',
      },
      {
        qEn: 'Which soil is popularly known as Regur Soil and is best for cotton?',
        qHi: 'किस मृदा को "रेगुर मृदा" कहा जाता है जो कपास की खेती के लिए सर्वोत्तम है?',
        optsEn: ['Alluvial Soil', 'Red Soil', 'Black Soil', 'Laterite Soil'],
        optsHi: ['जलोढ़ मृदा', 'लाल मृदा', 'काली मृदा', 'लैटेराइट मृदा'],
        ansIdx: 2,
        expEn: 'Black Soil holds moisture deeply and supports cotton across Deccan Plateau.',
        expHi: 'काली मिट्टी को रेगुर भी कहते हैं और यह कपास के लिए सर्वश्रेष्ठ है।',
      },
      {
        qEn: 'Education, Forests, and Marriage fall under which list of the Indian Constitution?',
        qHi: 'शिक्षा, वन और विवाह भारतीय संविधान की किस सूची के विषय हैं?',
        optsEn: ['Union List', 'State List', 'Concurrent List', 'Residuary List'],
        optsHi: ['संघ सूची', 'राज्य सूची', 'समवर्ती सूची', 'अवशिष्ट सूची'],
        ansIdx: 2,
        expEn: 'Both Centre and State can legislate on Concurrent List items.',
        expHi: 'समवर्ती सूची पर केंद्र और राज्य दोनों कानून बना सकते हैं।',
      },
      {
        qEn: 'Which institution supervises the functioning of formal credit sources in India?',
        qHi: 'भारत में ऋण के औपचारिक स्रोतों की कार्यप्रणाली पर कौन नजर रखता है?',
        optsEn: ['SEBI', 'Reserve Bank of India (RBI)', 'NITI Aayog', 'NABARD'],
        optsHi: ['SEBI', 'भारतीय रिजर्व बैंक (RBI)', 'नीति आयोग', 'नाबार्ड'],
        ansIdx: 1,
        expEn: 'RBI monitors cash reserves and fair loan distribution of commercial banks.',
        expHi: 'RBI सभी वाणिज्यिक बैंकों के नकद भंडार व ऋण व्यवस्था की निगरानी करता है।',
      },
      {
        qEn: 'What does MGNREGA 2005 guarantee to every rural household?',
        qHi: 'मनरेगा (MGNREGA) 2005 प्रत्येक ग्रामीण परिवार को कितने दिनों के रोजगार की गारंटी देता है?',
        optsEn: ['50 days', '100 days', '150 days', '200 days'],
        optsHi: ['50 दिन', '100 दिन', '150 दिन', '200 दिन'],
        ansIdx: 1,
        expEn: 'It guarantees 100 days of wage employment per financial year.',
        expHi: 'यह वर्ष में कम से कम 100 दिन के रोजगार की कानूनी गारंटी देता है।',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Power sharing is desirable in a democracy for both prudential and moral reasons.',
        aHi: 'लोकतंत्र में सत्ता की साझेदारी युक्तिपरक और नैतिक दोनों कारणों से आवश्यक है।',
        rEn: 'It reduces conflict between social groups and represents the true spirit of democracy.',
        rHi: 'यह सामाजिक टकराव कम करती है और लोकतंत्र की मूल आत्मा है।',
        correctType: 0,
        expEn: 'Both prudential stability and moral participation justify power sharing.',
        expHi: 'सामाजिक सद्भाव व जनभागीदारी दोनों सत्ता की साझेदारी के आधार हैं।',
      },
      {
        aEn: 'Rich households mostly borrow from informal sources like moneylenders.',
        aHi: 'शहरी अमीर परिवार मुख्यतः साहूकारों जैसे अनौपचारिक स्रोतों से ऋण लेते हैं।',
        rEn: 'Rich households have collateral and documentation to obtain cheap formal bank loans.',
        rHi: 'अमीर परिवारों के पास समर्थक ऋणाधार (Collateral) होने से उन्हें सस्ते बैंक ऋण आसानी से मिलते हैं।',
        correctType: 3,
        expEn: 'Rich households rely ~90% on formal bank loans; A is false.',
        expHi: 'अमीर परिवार बैंक से ऋण लेते हैं, अतः A असत्य व R सत्य है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Why is the Tertiary (Service) sector becoming so important in India?',
        qHi: 'भारत में तृतीयक (सेवा) क्षेत्र का महत्व तेजी से क्यों बढ़ रहा है?',
        aEn: '1. Basic services (hospitals, schools, banks, transport) are essential. 2. Growth of agriculture & industry increases transport/trade demand. 3. Rising income spurs tourism, private healthcare & IT services.',
        aHi: '1. बुनियादी सेवाओं (अस्पताल, स्कूल, बैंक) की मांग। 2. कृषि-उद्योग के विकास से व्यापार व परिवहन की जरूरत। 3. आय बढ़ने से पर्यटन और IT सेवाओं का विस्तार।',
        marks: 5,
      },
      {
        qEn: 'What makes India a Federal Country? State any three key features.',
        qHi: 'भारत को एक संघीय देश बनाने वाली तीन प्रमुख विशेषताएँ लिखिए।',
        aEn: '1. Three-tier government (Union, State, Panchayats/Municipalities). 2. Clear division of powers in Union, State, Concurrent Lists. 3. Independent Supreme Court resolving disputes.',
        aHi: '1. तीन स्तरीय शासन व्यवस्था। 2. तीन सूचियों में स्पष्ट शक्ति विभाजन। 3. विवाद सुलझाने हेतु स्वतंत्र सर्वोच्च न्यायालय।',
        marks: 3,
      },
      {
        qEn: 'Describe how Self-Help Groups (SHGs) help rural women overcome poverty.',
        qHi: 'स्वयं सहायता समूह (SHG) ग्रामीण महिलाओं की गरीबी दूर करने में किस प्रकार मदद करते हैं?',
        aEn: '15–20 women pool small savings and obtain bank loans without collateral at low interest rates, helping them start tailoring, dairy, or small shops and escape moneylenders.',
        aHi: '15–20 महिलाएँ अपनी बचत जमा कर बिना किसी जमानत के बैंक से सस्ता ऋण पाती हैं और छोटे रोजगार शुरू करती हैं।',
        marks: 3,
      },
    ],
    pyqBoardSamples: [
      { board: 'CBSE', year: 2025, qEn: 'Explain the role of Alluri Sitaram Raju in the Gudem Hills movement.', qHi: 'गुडेम पहाड़ियों के आंदोलन में अल्लूरी सीताराम राजू की भूमिका स्पष्ट करें।', aEn: 'He combined Gandhi’s khadi/anti-liquor ideals with guerrilla warfare against British forest restrictions.', aHi: 'उन्होंने खादी अपनाने के साथ-साथ वन कानूनों के विरुद्ध गुरिल्ला संघर्ष का नेतृत्व किया।', marks: 3 },
      { board: 'UP Board', year: 2024, qEn: 'जलोढ़ मिट्टी की दो प्रमुख विशेषताएँ लिखिए।', qHi: 'जलोढ़ मिट्टी की दो प्रमुख विशेषताएँ लिखिए।', aEn: 'Rich in potash, phosphoric acid, lime; ideal for wheat, paddy, sugarcane.', aHi: 'पोटाश, चूना व फॉस्फोरिक अम्ल से भरपूर; गेहूँ, धान व गन्ने के लिए उत्तम।', marks: 2 },
    ],
  },
];
