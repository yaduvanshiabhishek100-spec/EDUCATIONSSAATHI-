import type { ChapterPackSeed } from './studyPackTypes.ts';

export const CLASS_12_COMM_SEEDS: ChapterPackSeed[] = [
  {
    id: 'pack-c12-comm-acc',
    classNum: 12,
    stream: 'Commerce',
    board: 'All Boards',
    subject: 'Accountancy',
    chapterNumber: 1,
    title: 'Partnership Accounts, Company Share Capital & Cash Flow Statement',
    titleHi: 'साझेदारी लेखांकन, अंश पूँजी एवं रोकड़ प्रवाह विवरण',
    summaryEn:
      'Class 12 Commerce Accountancy Full Core: P&L Appropriation, Goodwill Valuation & Sacrificing/Gaining Ratios, Issue & Forfeiture of Shares, Accounting Ratios, and AS-3 Cash Flow Statement.',
    summaryHi:
      'कक्षा 12 लेखाशास्त्र (वाणिज्य संकाय): लाभ-हानि विनियोजन खाता, ख्याति मूल्यांकन, साझेदार प्रवेश-निवृत्ति, अंशों का हरण व पुनर्निर्गमन, लेखांकन अनुपात एवं रोकड़ प्रवाह विवरण।',
    weightageMeta: '50 Marks across Class 12 CBSE, JAC, BSEB, UP & ICSE Accountancy Boards',
    concepts: [
      {
        titleEn: 'Partnership Deed & Profit-Loss Appropriation',
        titleHi: 'साझेदारी संलेख एवं लाभ-हानि विनियोजन खाता',
        explanationEn:
          'In absence of a Partnership Deed: Profit/Losses shared EQUALLY, Interest on Capital = NIL, Interest on Drawings = NIL, Salary/Commission = NIL, and Interest on Partner’s Loan = 6% p.a. (Charge against profit).',
        explanationHi:
          'साझेदारी संलेख के अभाव में: लाभ-हानि बराबर बँटते हैं, पूँजी व आहरण पर कोई ब्याज या वेतन नहीं दिया जाता, किंतु साझेदार के ऋण पर 6% वार्षिक ब्याज देय होता है (जो लाभ पर प्रभार है)।',
        keyFactEn: 'Interest on Partner Loan and Rent to Partner are Charges against Profit (shown in P&L A/c even if firm incurs loss).',
        keyFactHi: 'साझेदार के ऋण पर ब्याज (6% p.a.) हानि की दशा में भी देना अनिवार्य है।',
        exampleEn: 'Equal monthly drawings at BEGINNING of every month: Interest period = 6.5 months; MIDDLE = 6 months; END = 5.5 months.',
        exampleHi: 'प्रत्येक माह की पहली तारीख को नियमित आहरण पर 6.5 माह तथा अंतिम तारीख को 5.5 माह का ब्याज लगता है।',
        distractorsEn: [
          'Absence of deed awards 12% p.a. interest on partner capital.',
          'Interest on Partner Loan is paid at 10% p.a. in silence.',
          'Rent paid to partner goes inside P&L Appropriation A/c.',
        ],
        distractorsHi: [
          'संलेख के अभाव में पूँजी पर 6% ब्याज दिया जाता है।',
          'साझेदार के ऋण पर 12% वार्षिक ब्याज मिलता है।',
          'प्रत्येक माह के अंत में आहरण पर 6.5 माह का ब्याज लगता है।',
        ],
      },
      {
        titleEn: 'Goodwill Valuation & Reconstitution Ratios',
        titleHi: 'ख्याति मूल्यांकन तथा त्याग/लाभ प्राप्ति अनुपात',
        explanationEn:
          'Super Profit = Average Profit - Normal Profit (where Normal Profit = Capital Employed × NRR/100). On Admission, new partner’s Goodwill Premium is shared by old partners in SACRIFICING Ratio (Old − New). On Retirement, continuing partners compensate retiring partner in GAINING Ratio (New − Old).',
        explanationHi:
          'अधिलाभ (Super Profit) = औसत लाभ - सामान्य लाभ। नए साझेदार के प्रवेश पर प्रीमियम पुराने साझेदारों में त्याग अनुपात (Old − New) में तथा अवकाश ग्रहण पर प्राप्ति अनुपात (New − Old) में बँटता है।',
        keyFactEn: 'Accumulated reserves and Workmen Compensation Surplus belong to old partners in their Old Ratio.',
        keyFactHi: 'संचित लाभ व सामान्य संचय पुराने साझेदारों में पुराने अनुपात में बाँटे जाते हैं।',
        exampleEn: 'Capital Employed ₹5,00,000, NRR 10%, Average Profit ₹75,000 ⇒ Normal = ₹50,000, Super = ₹25,000. At 3 years purchase, Goodwill = ₹75,000.',
        exampleHi: 'त्याग अनुपात = पुराना अनुपात - नया अनुपात; प्राप्ति अनुपात = नया अनुपात - पुराना अनुपात।',
        distractorsEn: [
          'New Goodwill premium at admission is split equally regardless of sacrifice.',
          'Super Profit = Normal Profit − Average Profit.',
          'Gaining Ratio equals Old Ratio minus New Ratio.',
        ],
        distractorsHi: [
          'नए प्रवेश पर ख्याति प्रीमियम नए अनुपात में बाँटा जाता है।',
          'त्याग अनुपात = नया - पुराना होता है।',
          'अधिलाभ = सामान्य लाभ - औसत लाभ।',
        ],
      },
      {
        titleEn: 'Dissolution of Partnership Firm & Realisation A/c',
        titleHi: 'साझेदारी फर्म का विघटन एवं वसूली खाता',
        explanationEn:
          'At Dissolution, assets (excluding Cash/Bank) transfer to Debit of Realisation A/c and external liabilities to Credit at BOOK values. Partner’s Loan is settled separately after external debts; Capital accounts close in Cash/Bank.',
        explanationHi:
          'विघटन पर रोकड़/बैंक छोड़कर सभी संपत्तियाँ व बाह्य दायित्व पुस्तक मूल्य पर वसूली खाते में स्थानांतरित होते हैं। यदि किसी संपत्ति की वसूली मूल्य प्रश्न में न दी हो तो मूर्त संपत्तियों का पुस्तक मूल्य/उचित नियम से वसूली पर विशेष ध्यान दें।',
        keyFactEn: 'Internal reserves go directly to Partners’ Capital A/c; External liabilities (Creditors, Mrs. A’s Loan) transfer to Realisation A/c.',
        keyFactHi: 'मृत/साझेदार की पत्नी का ऋण बाह्य दायित्व है अतः वसूली खाते में जाता है, किंतु स्वयं साझेदार का ऋण अलग से चुकाया जाता है।',
        exampleEn: 'Dr. Realisation A/c ... To Cash/Bank A/c when paying unrecorded liability.',
        exampleHi: 'सामान्य संचय सीधे साझेदारों के पूँजी खाते में जमा होता है, वसूली खाते में नहीं।',
        distractorsEn: [
          'Cash in hand is transferred to Realisation Account Debit.',
          'Partner’s own Loan transfers inside Realisation A/c.',
          'General Reserve is transferred to Realisation Credit.',
        ],
        distractorsHi: [
          'रोकड़ शेष (Cash) को वसूली खाते के डेबिट में लिखा जाता है।',
          'सामान्य संचय वसूली खाते के क्रेडिट पक्ष में जाता है।',
          'विघटन पर केवल एक साझेदार जाता है और व्यापार चलता रहता है।',
        ],
      },
      {
        titleEn: 'Share Capital: Issue, Forfeiture & Capital Reserve',
        titleHi: 'अंश पूँजी — निर्गमन, हरण एवं पूँजी संचय (Capital Reserve)',
        explanationEn:
          'On Forfeiture, Share Capital A/c is DEBITED with CALLED-UP amount per share. Securities Premium is debited ONLY if it has not been received. Profit on reissued forfeited shares transfers to Capital Reserve.',
        explanationHi:
          'अंशों के हरण पर अंश पूँजी खाता सदैव याचित राशि (Called-up) से डेबिट होता है। यदि प्रतिभूति प्रीमियम प्राप्त न हुआ हो तभी उसे डेबिट करते हैं। पुनर्निर्गमन पर बचा लाभ "पूँजी संचय" (Capital Reserve) में जाता है।',
        keyFactEn: 'Maximum discount on reissue cannot exceed the amount already forfeited (received) on those shares.',
        keyFactHi: 'हरित अंशों के पुनर्निर्गमन पर दी जाने वाली अधिकतम छूट पूर्व में जब्त राशि से अधिक नहीं हो सकती।',
        exampleEn: 'Share ₹10 (₹8 called, ₹5 paid forfeited, ₹3 unpaid): Share Cap Dr ₹8, Share Forfeited Cr ₹5, Calls-in-Arrears Cr ₹3.',
        exampleHi: 'पुनर्निर्गमन के बाद केवल पुनर्निर्गमित अंशों का शुद्ध लाभ ही Capital Reserve में स्थानांतरित होता है।',
        distractorsEn: [
          'Forfeited Share Capital is debited with full nominal face value even if uncalled.',
          'Already received Securities Premium must always be cancelled on forfeiture.',
          'Reissue surplus goes straight to General Reserve.',
        ],
        distractorsHi: [
          'हरण के समय प्राप्त हो चुका प्रतिभूति प्रीमियम भी डेबिट कर दिया जाता है।',
          'अंश हरण लाभ सामान्य संचय में स्थानांतरित होता है।',
          'अंश पूँजी खाता सदैव अंकित मूल्य से डेबिट होता है चाहे पूरा मांगा न गया हो।',
        ],
      },
      {
        titleEn: 'Financial Statement Analysis & Accounting Ratios',
        titleHi: 'वित्तीय विश्लेषण एवं लेखांकन अनुपात (Liquidity/Solvency)',
        explanationEn:
          'Current Ratio = Current Assets / Current Liabilities (Ideal 2:1); Quick/Liquid Ratio = Liquid Assets / Current Liabilities (Ideal 1:1; Liquid Assets = CA − Inventory − Prepaid). Debt-Equity Ratio = Long-Term Debt / Shareholders’ Funds.',
        explanationHi:
          'चालू अनुपात (आदर्श 2:1) = चालू संपत्तियाँ / चालू दायित्व। त्वरित/तरल अनुपात (आदर्श 1:1) में चालू संपत्तियों में से स्टॉक (रहतिया) व पूर्वदत्त व्यय घटा दिए जाते हैं।',
        keyFactEn: 'Inventory Turnover Ratio = Cost of Revenue from Operations (COGS) / Average Inventory (in "Times").',
        keyFactHi: 'स्कंध आवर्त अनुपात = बेचे गए माल की लागत / औसत स्टॉक (उत्तर "गुना / Times" में आता है)।',
        exampleEn: 'If CA = ₹2,00,000, Inventory = ₹50,000, CL = ₹1,00,000 → Current Ratio = 2:1; Quick Ratio = 1.5:1.',
        exampleHi: 'ऋण-समता अनुपात = दीर्घकालीन ऋण / अंशधारक कोष।',
        distractorsEn: [
          'Inventory is included inside Liquid Assets.',
          'Ideal Current Ratio benchmark is 1:2.',
          'Quick Ratio is always expressed as a percentage.',
        ],
        distractorsHi: [
          'त्वरित संपत्तियों में अंतिम रहतिया (Inventory) शामिल रहता है।',
          'आदर्श चालू अनुपात 1:2 होता है।',
          'स्कंध आवर्त अनुपात सदैव प्रतिशत में लिखा जाता है।',
        ],
      },
      {
        titleEn: 'Cash Flow Statement (AS-3 Revised — 3 Activities)',
        titleHi: 'रोकड़ प्रवाह विवरण (AS-3 — परिचालन, निवेश व वित्तीय)',
        explanationEn:
          'Three sections: Operating (Net Profit before Tax + Non-cash/Non-operating adjustments like Depreciation, Interest paid + Working Capital changes), Investing (Purchase/Sale of Fixed Assets & Non-current Investments), Financing (Issue/Redemption of Shares/Debentures, Loans, Dividend/Interest paid).',
        explanationHi:
          'AS-3 के अंतर्गत तीन गतिविधियाँ: 1. परिचालन (Operating — ह्रास जोड़ें, कार्यशील पूँजी समायोजन), 2. विनियोजन (Investing — स्थायी संपत्ति व निवेश क्रय-विक्रय), 3. वित्तीय (Financing — अंश/ऋणपत्र निर्गमन, ऋण व लाभांश भुगतान)।',
        keyFactEn: 'For non-financial companies: Dividend Paid is ALWAYS Financing outflow; Interest Received & Dividend Received are Investing inflows.',
        keyFactHi: 'गैर-वित्तीय कंपनी के लिए चुकाया गया लाभांश सदैव वित्तीय गतिविधि व प्राप्त ब्याज निवेश गतिविधि है।',
        exampleEn: 'Sale of machinery for ₹80,000 (book value ₹65,000): Subtract ₹15,000 gain in Operating; add ₹80,000 cash inflow in Investing.',
        exampleHi: 'रोकड़ व रोकड़ तुल्य (Cash & Cash Equivalents) में प्रारंभिक शेष जोड़ने पर अंतिम रोकड़ शेष ठीक मिलना चाहिए।',
        distractorsEn: [
          'Depreciation is a cash outflow deducted from Operating Profit.',
          'Issue of equity shares is classified under Investing Activity.',
          'Payment of Dividend is an Operating Activity for manufacturing firms.',
        ],
        distractorsHi: [
          'ह्रास (Depreciation) एक वास्तविक नकद बहिर्प्रवाह है।',
          'मशीनरी खरीदना वित्तीय गतिविधि में आता है।',
          'अंश पूँजी जारी करना परिचालन गतिविधि है।',
        ],
      },
    ],
    formulas: [
      { expr: 'Sacrificing Ratio = Old − New | Gaining Ratio = New − Old', meaningEn: 'Goodwill adjustment ratios during Partnership change', meaningHi: 'प्रवेश (त्याग) व निवृत्ति (लाभ) अनुपात सूत्र' },
      { expr: 'Current Ratio = CA / CL (2:1) | Quick Ratio = (CA − Inv − Prepaid) / CL (1:1)', meaningEn: 'Short-term liquidity ratios', meaningHi: 'चालू एवं तरलता अनुपात सूत्र' },
      { expr: 'Capital Reserve = [(Total Forfeited / Shares Forfeited) × Shares Reissued] − Reissue Discount', meaningEn: 'Partial reissue Capital Reserve formula (100% accurate)', meaningHi: 'आंशिक पुनर्निर्गमन पर पूँजी संचय गणना का अचूक सूत्र' },
    ],
    commonMistakesEn: [
      'Transferring full forfeited amount to Capital Reserve when only PART of forfeited shares are reissued.',
      'Forgetting to add Proposed Dividend (previous year) while computing Net Profit before Tax.',
      'Including Inventory inside Liquid Assets in Quick Ratio.',
    ],
    commonMistakesHi: [
      'आंशिक पुनर्निर्गमन पर पूरे जब्त लाभ को Capital Reserve में भेज देना।',
      'साझेदारी संलेख न होने पर भी पूँजी पर ब्याज जोड़ देना।',
      'नकदी प्रवाह में गैर-नकद ह्रास को जोड़ने के बजाय घटा देना।',
    ],
    topperTipEn: 'Show Working Notes cleanly for Capital Reserve calculation and Net Profit Before Tax—examiners award step marks for every working note.',
    topperTipHi: 'कार्यशील नोट (Working Notes) जैसे पूँजी संचय और कर-पूर्व शुद्ध लाभ की गणना उत्तर के नीचे साफ-साफ अवश्य दिखाएँ।',
    directMcqs: [
      {
        qEn: 'In the absence of a Partnership Deed, what rate of interest is allowed on a loan given by a partner to the firm?',
        qHi: 'साझेदारी संलेख के अभाव में साझेदार द्वारा फर्म को दिए गए ऋण पर किस दर से ब्याज मिलता है?',
        optsEn: ['Nil (0%)', '6% p.a.', '10% p.a.', '12% p.a.'],
        optsHi: ['शून्य (0%)', '6% वार्षिक', '10% वार्षिक', '12% वार्षिक'],
        ansIdx: 1,
        expEn: 'Indian Partnership Act 1932 mandates 6% p.a. interest on partner loans even in case of losses.',
        expHi: 'भारतीय साझेदारी अधिनियम 1932 के अनुसार संलेख के अभाव में 6% वार्षिक ब्याज देय है।',
        diff: 'Easy',
      },
      {
        qEn: 'Where does the balance of Forfeited Shares A/c (for reissued shares) transfer after discount adjustment?',
        qHi: 'पुनर्निर्गमित किए गए हरित अंशों पर बचा शेष किस खाते में स्थानांतरित होता है?',
        optsEn: ['General Reserve', 'Securities Premium', 'Capital Reserve', 'Profit & Loss A/c'],
        optsHi: ['सामान्य संचय', 'प्रतिभूति प्रीमियम', 'पूँजी संचय (Capital Reserve)', 'लाभ-हानि खाता'],
        ansIdx: 2,
        expEn: 'Net gain arising from forfeiture & reissue is a capital profit transferred to Capital Reserve.',
        expHi: 'अंशों के हरण व पुनर्निर्गमन से प्राप्त शुद्ध पूँजीगत लाभ Capital Reserve में जाता है।',
        diff: 'Easy',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Issue of fresh Equity Shares is recorded under Cash Flow from Financing Activities.',
        aHi: 'नए समता अंशों के निर्गमन को वित्तीय गतिविधियों से रोकड़ प्रवाह में दर्शाया जाता है।',
        rEn: 'Financing activities result in changes in the size and composition of owners’ capital and borrowings.',
        rHi: 'वित्तीय गतिविधियाँ व्यवसाय की स्वामित्व पूँजी और ऋण संरचना में परिवर्तन लाती हैं।',
        correctType: 0,
        expEn: 'Share capital & debentures alter capital structure, classifying them cleanly under Financing.',
        expHi: 'पूँजी संरचना से संबंधित नकद प्रवाह वित्तीय गतिविधि होते हैं।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Journalise forfeiture and reissue of 200 shares of ₹10 each (₹8 called up, ₹5 paid per share) reissued at ₹7 as ₹8 paid up.',
        qHi: '₹10 वाले 200 अंश (₹8 याचित, ₹5 प्राप्त) का हरण कर ₹8 चुकता मानकर ₹7 प्रति अंश पर पुनर्निर्गमन की रोजनामचा प्रविष्टि कीजिए।',
        aEn: '1. Share Capital Dr ₹1,600 / To Share Forfeited ₹1,000 / To Calls-in-Arrears ₹600.\n2. Bank Dr ₹1,400, Share Forfeited Dr ₹200 / To Share Capital ₹1,600.\n3. Share Forfeited Dr ₹800 / To Capital Reserve ₹800.',
        aHi: '1. Share Capital Dr 1600 / To Share Forfeited 1000 / To Calls-in-Arrears 600.\n2. Bank Dr 1400, Share Forfeited Dr 200 / To Share Capital 1600.\n3. Share Forfeited Dr 800 / To Capital Reserve 800.',
        marks: 4,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2024,
        qEn: 'Calculate Current Ratio and Liquid Ratio from: Working Capital ₹1,80,000; Total Debts ₹3,90,000; Non-Current Liabilities ₹3,00,000; Inventory ₹30,000.',
        qHi: 'कार्यशील पूँजी ₹1,80,000, कुल ऋण ₹3,90,000, गैर-चालू दायित्व ₹3,00,000 व स्टॉक ₹30,000 से चालू व तरल अनुपात निकालें।',
        aEn: 'Current Liabilities = 3,90,000 - 3,00,000 = ₹90,000. Current Assets = WC + CL = ₹2,70,000. Current Ratio = 2,70,000/90,000 = 3:1. Liquid Assets = 2,70,000 - 30,000 = ₹2,40,000. Quick Ratio = 2.67:1.',
        aHi: 'CL = ₹90,000, CA = ₹2,70,000 ⇒ चालू अनुपात = 3:1; तरल संपत्ति = ₹2,40,000 ⇒ त्वरित अनुपात = 2.67:1।',
        marks: 4,
      },
    ],
  },
  {
    id: 'pack-c12-comm-bst',
    classNum: 12,
    stream: 'Commerce',
    board: 'All Boards',
    subject: 'Business Studies',
    chapterNumber: 1,
    title: 'Management Principles (Fayol & Taylor), Staffing, Directing & Financial Markets',
    titleHi: 'प्रबंध के सिद्धांत (फयोल व टेलर), नियुक्तिकरण, निर्देशन एवं वित्तीय बाजार',
    summaryEn:
      'Class 12 Business Studies Complete Pack: POSDC Functions, Fayol’s 14 Principles, Taylor’s Scientific Management, Organising, Maslow & Leadership, Financial Leverage, SEBI & Consumer Protection Act 2019.',
    summaryHi:
      'कक्षा 12 व्यावसायिक अध्ययन: प्रबंध की प्रकृति, फयोल के 14 सिद्धांत, टेलर का वैज्ञानिक प्रबंध, संगठन ढाँचा, विपणन, SEBI व उपभोक्ता संरक्षण अधिनियम 2019।',
    weightageMeta: '45 Marks across Class 12 CBSE, JAC, BSEB, UP & ICSE Business Studies Boards',
    concepts: [
      {
        titleEn: 'Effectiveness vs Efficiency & POSDC Functions',
        titleHi: 'प्रभावपूर्णता बनाम कुशलता एवं प्रबंध के कार्य',
        explanationEn:
          'Effectiveness means achieving targets ON TIME (end result); Efficiency means doing tasks at MINIMUM COST (resource optimization). Management combines Planning, Organising, Staffing, Directing, Controlling linked together by Coordination (essence of management).',
        explanationHi:
          'प्रभावपूर्णता का अर्थ कार्य को समय पर पूरा करना है, जबकि कुशलता का अर्थ न्यूनतम लागत व न्यूनतम अपव्यय में कार्य करना है। समन्वय (Coordination) प्रबंध का सार है।',
        keyFactEn: 'Efficiency + Effectiveness together deliver optimum profitability and organizational survival.',
        keyFactHi: 'समन्वय कोई अलग कार्य नहीं बल्कि नियोजन से नियंत्रण तक सभी कार्यों में अंतर्निहित सूत्र है।',
        exampleEn: 'Finishing 500 units on schedule by paying double overtime is Effective but NOT Efficient.',
        exampleHi: 'समय पर ऑर्डर पूरा करना किंतु अत्यधिक लागत लगा देना प्रभावपूर्ण तो है पर कुशल नहीं।',
        distractorsEn: [
          'Efficiency ignores production cost completely.',
          'Coordination is a standalone once-a-year step after Controlling.',
          'Top management consists of factory foremen and supervisors.',
        ],
        distractorsHi: [
          'कुशलता में लागत कम करने पर कोई ध्यान नहीं दिया जाता।',
          'प्रभावपूर्णता का संबंध केवल कम लागत से है, समय से नहीं।',
          'पर्यवेक्षक (Supervisor) उच्च स्तर प्रबंधक होते हैं।',
        ],
      },
      {
        titleEn: 'Henri Fayol’s Key Principles (Unity of Command vs Direction)',
        titleHi: 'हेनरी फयोल के प्रमुख सिद्धांत (आदेश व निर्देश की एकता)',
        explanationEn:
          'Unity of Command: one subordinate receives orders from ONLY one superior (prevents dual subordination). Unity of Direction: one head & one plan for groups sharing the same objective (prevents overlapping effort). Scalar Chain is formal authority line; Gang Plank permits emergency horizontal shortcut.',
        explanationHi:
          'आदेश की एकता: एक कर्मचारी को केवल एक बॉस से आदेश मिले। निर्देश की एकता: एक समान उद्देश्य वाली सभी क्रियाओं के लिए एक प्रमुख व एक योजना हो। आपात स्थिति में सोपान श्रृंखला (Scalar Chain) के लिए समतल संपर्क (Gang Plank) प्रयोग होता है।',
        keyFactEn: 'Espirit De Corps promotes team spirit replacing "I" with "We".',
        keyFactHi: 'फयोल ने "सहयोग की भावना" (Espirit De Corps) में "मैं" के स्थान पर "हम" पर बल दिया।',
        exampleEn: 'Separate Automobile and Cosmetics divisions each having one Head demonstrates Unity of Direction.',
        exampleHi: 'सोपान श्रृंखला में आपातकालीन सीधा संवाद "गैंग प्लैंक" कहलाता है।',
        distractorsEn: [
          'Unity of Command prevents overlapping plans between company divisions.',
          'Gang Plank bypasses hierarchy permanently even for trivial gossip.',
          'Equity principle favors giving cousins higher salaries.',
        ],
        distractorsHi: [
          'आदेश की एकता विभागों की दोहरी योजनाओं को रोकती है।',
          'गैंग प्लैंक सामान्य दिनों के लिए अनिवार्य दैनिक नियम है।',
          'निर्देश की एकता का अर्थ केवल एक मालिक से आदेश मिलना है।',
        ],
      },
      {
        titleEn: 'F.W. Taylor’s Scientific Management & Functional Foremanship',
        titleHi: 'टेलर का वैज्ञानिक प्रबंध एवं क्रियात्मक फोरमैनशिप',
        explanationEn:
          'Taylor’s 4 principles: Science not Rule of Thumb, Harmony not Discord, Cooperation not Individualism, Development of Each Person. Techniques: Functional Foremanship (8 specialists—4 Planning, 4 Production—violates Fayol’s Unity of Command), Time/Motion/Method/Fatigue Study, Differential Piece Wage.',
        explanationHi:
          'टेलर की क्रियात्मक फोरमैनशिप में 8 विशेषज्ञ (4 नियोजन + 4 उत्पादन) होते हैं। यह फयोल के "आदेश की एकता" सिद्धांत के विपरीत है। विभेदात्मक मजदूरी प्रणाली कुशल व अकुशल श्रमिकों में अंतर करती है।',
        keyFactEn: 'Mental Revolution asks management and workers to change attitude from conflict to mutual prosperity.',
        keyFactHi: 'मानसिक क्रांति (Mental Revolution) प्रबंध व श्रमिकों के बीच सहयोगपूर्ण दृष्टिकोण परिवर्तन है।',
        exampleEn: 'Fatigue study determines rest intervals’ frequency & duration to sustain worker stamina.',
        exampleHi: 'गति अध्ययन (Motion Study) से अनावश्यक शारीरिक हरकतें समाप्त कर समय बचाया जाता है।',
        distractorsEn: [
          'Functional Foremanship strictly follows Unity of Command.',
          'Fatigue study calculates exact material discount rates.',
          'Taylor advocated paying identical wages regardless of piece output.',
        ],
        distractorsHi: [
          'क्रियात्मक फोरमैनशिप में केवल एक बॉस होता है।',
          'थकान अध्ययन से मजदूरी की दर तय होती है।',
          'मानसिक क्रांति का अर्थ श्रमिक हड़ताल है।',
        ],
      },
      {
        titleEn: 'Organising: Delegation vs Decentralisation',
        titleHi: 'संगठन — अधिकार अंतरण (Delegation) एवं विकेंद्रीकरण',
        explanationEn:
          'Delegation has 3 elements: Authority (flows downward), Responsibility (flows upward), Accountability (answerability—can NEVER be delegated). Decentralisation is systematic dispersal of authority to lowest operating levels.',
        explanationHi:
          'अधिकार अंतरण के तीन तत्व: अधिकार (Authority), उत्तरदायित्व (Responsibility) तथा जवाबदेही (Accountability — जिसे कभी आगे हस्तांतरित नहीं किया जा सकता)। विकेंद्रीकरण पूरे संगठन की नीतिगत व्यवस्था है।',
        keyFactEn: 'Authority can be delegated; Responsibility partially assigned; Accountability is strictly NON-delegable.',
        keyFactHi: 'अंतिम जवाबदेही (Accountability) सदैव वरिष्ठ अधिकारी की ही रहती है।',
        exampleEn: 'Divisional Structure suits multi-product firms; Functional Structure suits single-product specialization.',
        exampleHi: 'एकल उत्पाद में कार्यात्मक ढाँचा (Functional) और बहु-उत्पाद कंपनियों में प्रभागीय ढाँचा (Divisional) श्रेष्ठ है।',
        distractorsEn: [
          'Managers escape accountability completely after delegating authority.',
          'Authority flows upward from workers to CEO.',
          'Decentralisation is compulsory in every 3-person shop.',
        ],
        distractorsHi: [
          'कार्य सौंप देने के बाद प्रबंधक की जवाबदेही समाप्त हो जाती है।',
          'अधिकार नीचे से ऊपर की ओर प्रवाहित होता है।',
          'अधिकार अंतरण केवल उच्च स्तर तक सीमित वैकल्पिक प्रक्रिया है।',
        ],
      },
      {
        titleEn: 'Financial Management: Capital Structure & Trading on Equity',
        titleHi: 'वित्तीय प्रबंध — समता पर व्यापार एवं पूँजी संरचना',
        explanationEn:
          'Wealth maximisation of shareholders (maximizing market price of shares) is the prime goal. Trading on Equity uses fixed-cost debt alongside equity to raise EPS—favourable ONLY when Return on Investment (ROI) > Rate of Interest on Debt.',
        explanationHi:
          'वित्तीय प्रबंध का मुख्य उद्देश्य अंशधारकों की संपदा (शेयर मूल्य) को अधिकतम करना है। समता पर व्यापार (Trading on Equity) तब लाभकारी है जब विनियोग पर प्रत्यय (ROI) ऋण ब्याज दर से अधिक हो।',
        keyFactEn: 'Higher Interest Coverage Ratio (EBIT / Interest) makes taking debt safer.',
        keyFactHi: 'जब ROI > ब्याज दर हो, तभी ऋण शामिल करने से प्रति अंश आय (EPS) बढ़ती है।',
        exampleEn: 'If ROI = 18% and Debt Interest = 10%, adding debentures boosts Equity Shareholders’ EPS.',
        exampleHi: 'यदि ROI (8%) < ब्याज दर (12%), तो अधिक ऋण लेने से EPS घट जाएगी।',
        distractorsEn: [
          'Trading on Equity increases EPS even when ROI < Debt Interest rate.',
          'Capital budgeting deals with petty daily cash stationery.',
          'Higher Debt reduces Financial Risk to zero.',
        ],
        distractorsHi: [
          'ROI कम होने पर भी ऋण लेने से EPS सदैव बढ़ती है।',
          'वित्तीय प्रबंध का मुख्य उद्देश्य केवल कर चोरी करना है।',
          'कार्यशील पूँजी का संबंध 10 वर्ष की मशीनरी खरीद से है।',
        ],
      },
      {
        titleEn: 'SEBI Functions & Consumer Protection Act 2019 (3-Tier Redressal)',
        titleHi: 'SEBI के कार्य एवं उपभोक्ता संरक्षण अधिनियम 2019',
        explanationEn:
          'SEBI performs Regulatory, Development, and Protective functions (bans insider trading and price rigging). Under CPA 2019 Pecuniary Jurisdiction: District Commission (up to ₹1 Cr), State Commission (₹1 Cr–₹10 Cr), National Commission (above ₹10 Cr).',
        explanationHi:
          'SEBI के तीन कार्य: नियामक, विकासात्मक व सुरक्षात्मक (इंसाइडर ट्रेडिंग पर रोक)। उपभोक्ता संरक्षण अधिनियम 2019: जिला आयोग (₹1 करोड़ तक), राज्य आयोग (₹1–10 करोड़), राष्ट्रीय आयोग (₹10 करोड़ से अधिक)।',
        keyFactEn: 'Primary Market (New Issue / IPO) creates fresh capital; Secondary Market (Stock Exchange) gives liquidity to existing securities.',
        keyFactHi: 'T+1 निपटान चक्र और डीमैट (Demat) खाता आधुनिक प्रतिभूति बाजार की विशेषताएँ हैं।',
        exampleEn: 'Buying ₹65 lakh defective flat → file complaint before District Consumer Commission.',
        exampleHi: 'राष्ट्रीय आयोग के निर्णय के विरुद्ध 30 दिनों के भीतर सर्वोच्च न्यायालय में अपील की जा सकती है।',
        distractorsEn: [
          'District Commission handles claims up to ₹50 lakh only under CPA 2019.',
          'Secondary market directly issues brand new company IPOs.',
          'SEBI encourages insider trading among promoters.',
        ],
        distractorsHi: [
          'नए अधिनियम 2019 में जिला आयोग की सीमा केवल ₹20 लाख है।',
          'द्वितीयक बाजार (Stock Exchange) में ही पहली बार IPO जारी होता है।',
          'SEBI इंसाइडर ट्रेडिंग को बढ़ावा देता है।',
        ],
      },
    ],
    formulas: [
      { expr: 'Favourable Trading on Equity: ROI > Rate of Interest on Debt', meaningEn: 'When financial leverage raises Earnings Per Share (EPS)', meaningHi: 'समता पर व्यापार के अनुकूल होने की अनिवार्य शर्त' },
      { expr: 'CPA 2019 Limits: District ≤ ₹1 Cr | State ₹1–10 Cr | National > ₹10 Cr', meaningEn: 'Latest pecuniary limits (do NOT write old 1986 limits!)', meaningHi: 'उपभोक्ता संरक्षण अधिनियम 2019 के अद्यतन क्षेत्राधिकार' },
    ],
    commonMistakesEn: [
      'Writing outdated CPA 1986 limits (20L / 1Cr) instead of CPA 2019 limits (1Cr / 10Cr).',
      'Saying Delegation transfers Accountability.',
      'Confusing Unity of Command (one boss) with Unity of Direction (one plan for one common objective).',
    ],
    commonMistakesHi: [
      'उपभोक्ता आयोग की पुरानी 1986 सीमा (20 लाख/1 करोड़) लिख देना (नया: 1 करोड़ / 10 करोड़ / >10 करोड़)।',
      'आदेश की एकता और निर्देश की एकता को आपस में मिला देना।',
      'जवाबदेही (Accountability) को भी अंतरणीय बता देना।',
    ],
    topperTipEn: 'In CBSE/Board Case Studies, ALWAYS quote the exact line from the passage before naming the Principle, Dimension, or Ratio.',
    topperTipHi: 'केस स्टडी प्रश्नों में उत्तर लिखते समय गद्यांश की संबंधित पंक्ति को उद्धृत (Quote) करके सिद्धांत का नाम लिखें।',
    directMcqs: [
      {
        qEn: 'Under Consumer Protection Act 2019, claims exceeding ₹10 Crore are filed before the:',
        qHi: 'उपभोक्ता संरक्षण अधिनियम 2019 के अंतर्गत ₹10 करोड़ से अधिक मूल्य की शिकायत कहाँ दर्ज की जाती है?',
        optsEn: ['District Commission', 'State Commission', 'National Commission', 'SEBI Tribunal'],
        optsHi: ['जिला आयोग', 'राज्य आयोग', 'राष्ट्रीय आयोग', 'SEBI अधिकरण'],
        ansIdx: 2,
        expEn: 'District ≤ ₹1 Cr; State > ₹1 Cr up to ₹10 Cr; National Commission handles > ₹10 Cr.',
        expHi: '₹10 करोड़ से अधिक के मामले सीधे राष्ट्रीय उपभोक्ता विवाद निवारण आयोग में जाते हैं।',
        diff: 'Easy',
      },
      {
        qEn: 'Which element of Delegation can NEVER be delegated downward by a manager?',
        qHi: 'अधिकार अंतरण का कौन-सा तत्व प्रबंधक द्वारा कभी भी अधीनस्थ को हस्तांतरित नहीं किया जा सकता?',
        optsEn: ['Authority', 'Accountability', 'Task Allocation', 'Departmental Tools'],
        optsHi: ['अधिकार', 'जवाबदेही (Accountability)', 'कार्य आवंटन', 'संसाधन'],
        ansIdx: 1,
        expEn: 'Accountability for the final outcome remains strictly with the delegating superior.',
        expHi: 'अंतिम परिणाम के प्रति जवाबदेही सदैव अधिकार देने वाले प्रबंधक की ही रहती है।',
        diff: 'Easy',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Taylor’s Functional Foremanship directly contradicts Fayol’s Principle of Unity of Command.',
        aHi: 'टेलर की क्रियात्मक फोरमैनशिप फयोल के "आदेश की एकता" सिद्धांत के विपरीत है।',
        rEn: 'In Functional Foremanship, each worker receives instructions from eight specialist bosses instead of one superior.',
        rHi: 'क्रियात्मक फोरमैनशिप में एक श्रमिक को एक के बजाय आठ अलग-अलग विशेषज्ञ नायकों से आदेश मिलते हैं।',
        correctType: 0,
        expEn: '4 Planning bosses + 4 Execution bosses give multi-channel direction to a single worker.',
        expHi: '8 विशेषज्ञों से आदेश मिलने से "एक बॉस" वाला सिद्धांत भंग होता है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Distinguish between Unity of Command and Unity of Direction on 4 bases.',
        qHi: 'आदेश की एकता और निर्देश की एकता के बीच 4 आधारों पर अंतर स्पष्ट कीजिए।',
        aEn: '1. Meaning: One subordinate gets orders from one superior vs One unit shares one head & one plan. 2. Aim: Prevents dual subordination vs Prevents overlapping activities. 3. Implication: Affects an individual employee vs Affects entire organisation. 4. Proponent: Both by Fayol.',
        aHi: '1. अर्थ: एक कर्मचारी को एक अधिकारी से आदेश बनाम समान उद्देश्य समूह की एक योजना। 2. उद्देश्य: दोहरे आदेश की भ्रांति रोकना बनाम कार्यों का दोहराव रोकना। 3. प्रभाव: व्यक्तिगत कर्मचारी बनाम संपूर्ण संगठन।',
        marks: 4,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2025,
        qEn: 'Explain the three major functions performed by SEBI in the Indian capital market.',
        qHi: 'भारतीय पूँजी बाजार में SEBI द्वारा किए जाने वाले तीन प्रमुख कार्यों का वर्णन कीजिए।',
        aEn: '1. Regulatory (registering brokers, regulating M&A/takeovers). 2. Development (investor education, electronic trading). 3. Protective (prohibiting insider trading, price rigging & fraud).',
        aHi: '1. नियामक कार्य (पंजीकरण/नियमन), 2. विकासात्मक कार्य (प्रशिक्षण व ऑनलाइन ट्रेडिंग), 3. सुरक्षात्मक कार्य (इंसाइडर ट्रेडिंग पर रोक)।',
        marks: 3,
      },
    ],
  },
  {
    id: 'pack-c12-comm-econ',
    classNum: 12,
    stream: 'Commerce',
    board: 'All Boards',
    subject: 'Economics',
    chapterNumber: 1,
    title: 'National Income, Money/Banking, AD-AS Multiplier & Indian Economy',
    titleHi: 'राष्ट्रीय आय, मुद्रा व बैंकिंग, गुणक सिद्धांत एवं भारतीय अर्थव्यवस्था',
    summaryEn:
      'Class 12 Macroeconomics & Indian Economic Development: GDP/NNP_FC 3 Methods, RBI Credit Control (CRR/SLR/Repo), MPC & Investment Multiplier, Govt Budget (Fiscal Deficit), BoP & LPG 1991.',
    summaryHi:
      'कक्षा 12 अर्थशास्त्र: राष्ट्रीय आय गणना (मूल्यवर्धित/आय/व्यय विधि), RBI साख नियंत्रण, निवेश गुणक (k = 1/(1-MPC)), सरकारी बजट घाटा, भुगतान संतुलन एवं 1991 आर्थिक सुधार।',
    weightageMeta: '50 Marks across Class 12 CBSE, JAC, BSEB & UP Board Economics Exams',
    concepts: [
      {
        titleEn: 'National Income Aggregates & 3 Measurement Methods',
        titleHi: 'राष्ट्रीय आय (NNP_FC) एवं गणना की तीन विधियाँ',
        explanationEn:
          'Gross − Depreciation = Net; Domestic + NFIA = National; Market Price − Net Indirect Tax (NIT) = Factor Cost. National Income = NNP at Factor Cost. Only final goods and factor incomes are included (exclude transfer payments & second-hand sales).',
        explanationHi:
          'सकल − मूल्यह्रास = शुद्ध; घरेलू + NFIA = राष्ट्रीय; बाजार मूल्य − शुद्ध अप्रत्यक्ष कर = साधन लागत। राष्ट्रीय आय सदैव NNP_FC होती है। हस्तांतरण आय (पेंशन/छात्रवृत्ति) शामिल नहीं होती।',
        keyFactEn: 'Nominal GDP uses current-year prices; Real GDP uses base-year constant prices (better welfare indicator). GDP Deflator = (Nominal/Real) × 100.',
        keyFactHi: 'वास्तविक GDP आधार वर्ष की स्थिर कीमतों पर मापी जाती है और आर्थिक कल्याण की बेहतर सूचक है।',
        exampleEn: 'NDP_FC = Compensation of Employees + Operating Surplus (Rent+Interest+Profit) + Mixed Income.',
        exampleHi: 'मूल्यवर्धित विधि (Value Added) में दोहरी गणना से बचने के लिए मध्यवर्ती उपभोग घटाया जाता है।',
        distractorsEn: [
          'Old-age scholarships and pension are counted in National Income.',
          'Gross = Net − Depreciation.',
          'Market Price = Factor Cost − Net Indirect Tax.',
        ],
        distractorsHi: [
          'वृद्धावस्था पेंशन और छात्रवृत्ति राष्ट्रीय आय में जुड़ती है।',
          'सकल = शुद्ध - मूल्यह्रास होता है।',
          'पुराने सेकंड-हैंड स्कूटर की बिक्री चालू GDP में जुड़ती है।',
        ],
      },
      {
        titleEn: 'Money Creation by Commercial Banks & RBI Credit Control',
        titleHi: 'साख सृजन एवं RBI के मौद्रिक नीति उपकरण',
        explanationEn:
          'Money Multiplier = 1 / LRR (Legal Reserve Ratio = CRR + SLR). RBI curbs inflation (excess demand) by RAISING Repo Rate, Bank Rate, CRR/SLR, and SELLING Govt Securities in Open Market Operations (OMO).',
        explanationHi:
          'मुद्रा गुणक = 1 / LRR (CRR + SLR)। मुद्रास्फीति (अधिमाँग) नियंत्रित करने हेतु RBI रेपो दर, CRR/SLR बढ़ाता है और खुले बाजार में प्रतिभूतियाँ बेचता है।',
        keyFactEn: 'Repo Rate is short-term lending rate at which RBI lends to commercial banks against securities.',
        keyFactHi: 'SLR वह न्यूनतम प्रतिशत है जो वाणिज्यिक बैंकों को स्वयं अपने पास तरल रूप में रखना होता है, जबकि CRR RBI के पास रखा जाता है।',
        exampleEn: 'With Initial Deposit = ₹1,000 and LRR = 20%, Money Multiplier = 1/0.2 = 5 ⇒ Total Deposits created = ₹5,000.',
        exampleHi: 'मंदी (न्यून माँग) के समय RBI रेपो दर घटाता है व खुले बाजार में बांड खरीदता है।',
        distractorsEn: [
          'To fight high inflation, RBI drastically lowers Repo Rate and CRR.',
          'Banks hold CRR funds safely inside their own local locker.',
          'Money Multiplier equals 1 × LRR.',
        ],
        distractorsHi: [
          'महँगाई रोकने के लिए RBI रेपो दर को शून्य कर देता है।',
          'CRR बैंक अपने पास नकद रखती है और SLR RBI को देती है।',
          'LRR 10% होने पर मुद्रा गुणक केवल 2 होता है।',
        ],
      },
      {
        titleEn: 'Keynesian Consumption, Saving & Investment Multiplier',
        titleHi: 'कीन्स का उपभोग-बचत फलन एवं निवेश गुणक (k)',
        explanationEn:
          'MPC + MPS = 1; APC + APS = 1. Investment Multiplier k = ΔY / ΔI = 1 / (1 - MPC) = 1 / MPS. Ex-ante Equilibrium: Aggregate Demand (C + I) = Aggregate Supply (Y), equivalently Ex-ante Saving S = Investment I.',
        explanationHi:
          'MPC + MPS = 1। निवेश गुणक k = 1 / (1 − MPC) = 1 / MPS। आय का संतुलन स्तर वहाँ होता है जहाँ प्रत्याशित बचत = प्रत्याशित निवेश (S = I) हो।',
        keyFactEn: 'MPC always lies strictly between 0 and 1, so Multiplier k ranges from 1 to ∞ (varies directly with MPC).',
        keyFactHi: 'MPC जितना अधिक होगा, निवेश गुणक उतना ही बड़ा होगा। यदि MPC = 0.8 तो k = 1/0.2 = 5।',
        exampleEn: 'If MPC = 0.75 and Govt injects ΔI = ₹200 Cr: k = 1/(1-0.75) = 4 ⇒ ΔY = 4 × 200 = ₹800 Cr.',
        exampleHi: 'बचत की विरोधाभास (Paradox of Thrift): सब लोग अधिक बचत करें तो कुल माँग व आय घट सकती है।',
        distractorsEn: [
          'MPC + MPS equals zero at break-even income.',
          'Higher MPS yields a larger Investment Multiplier k.',
          'APS can never become negative even at zero income.',
        ],
        distractorsHi: [
          'MPS बढ़ने पर निवेश गुणक बढ़ जाता है।',
          'MPC + MPS का योग 2 होता है।',
          'APC का मान कभी 1 से अधिक नहीं हो सकता।',
        ],
      },
      {
        titleEn: 'Government Budget: Revenue vs Capital & Fiscal Deficit',
        titleHi: 'सरकारी बजट — राजस्व/पूँजीगत मदें एवं राजकोषीय घाटा',
        explanationEn:
          'Revenue Receipts neither create liability nor reduce assets (GST, Income tax, dividends). Capital Receipts either create liability (borrowings) or reduce assets (disinvestment). Fiscal Deficit = Total Expenditure − Total Receipts excluding borrowings (= Net Borrowing Requirement).',
        explanationHi:
          'राजस्व प्राप्तियाँ न तो दायित्व बढ़ाती हैं न संपत्ति घटाती हैं (कर आय)। पूँजीगत प्राप्तियाँ ऋण बढ़ाती हैं या संपत्ति घटाती हैं (विनिवेश, उधार)। राजकोषीय घाटा सरकार की कुल उधार आवश्यकता दर्शाता है।',
        keyFactEn: 'Primary Deficit = Fiscal Deficit − Interest Payments on past loans.',
        keyFactHi: 'प्राथमिक घाटा = राजकोषीय घाटा − ब्याज भुगतान।',
        exampleEn: 'Subsidies and Salaries are Revenue Expenditure; Metro construction and Loan recovery are Capital items.',
        exampleHi: 'सार्वजनिक उपक्रमों के शेयर बेचना (Disinvestment) पूँजीगत प्राप्ति है क्योंकि इससे सरकारी संपत्ति कम होती है।',
        distractorsEn: [
          'Disinvestment proceeds count as Tax Revenue Receipts.',
          'Primary Deficit adds Interest Payments onto Fiscal Deficit.',
          'Borrowing from World Bank is a Revenue Receipt.',
        ],
        distractorsHi: [
          'विनिवेश एक राजस्व प्राप्ति है।',
          'प्राथमिक घाटा = राजकोषीय घाटा + ब्याज भुगतान।',
          'वेतन एवं पेंशन पूँजीगत व्यय हैं।',
        ],
      },
      {
        titleEn: 'Balance of Payments (Current vs Capital A/c) & Forex',
        titleHi: 'भुगतान संतुलन (चालू व पूँजी खाता) एवं विदेशी विनिमय दर',
        explanationEn:
          'Current Account records trade in Goods (Balance of Trade), Services (Invisibles), and Unilateral Transfers (remittances/gifts)—does NOT alter external asset/liability position. Capital Account records FDI, FPI, and External Borrowings.',
        explanationHi:
          'चालू खाते में दृश्य वस्तुएँ (BoT), अदृश्य सेवाएँ और एकपक्षीय अंतरण आते हैं। पूँजी खाते में विदेशी निवेश (FDI/FII) व ऋण आते हैं।',
        keyFactEn: 'Managed Floating Exchange Rate combines market determination with central bank (RBI) intervention to curb extreme volatility.',
        keyFactHi: 'प्रबंधित तिरती प्रणाली में विनिमय दर बाजार से तय होती है पर आवश्यकता पड़ने पर RBI हस्तक्षेप करता है।',
        exampleEn: 'Export of software by TCS is a Credit item under Invisibles in Current Account.',
        exampleHi: 'रुपये का मूल्यह्रास (Depreciation) होने पर भारतीय निर्यात सस्ते होकर बढ़ते हैं।',
        distractorsEn: [
          'Balance of Trade includes software exports and foreign remittances.',
          'FDI enters Current Account invisibles.',
          'Currency Depreciation is strictly ordered by RBI law while Devaluation is market-driven.',
        ],
        distractorsHi: [
          'व्यापार संतुलन (BoT) में बैंकिंग व पर्यटन सेवाएँ भी जुड़ती हैं।',
          'विदेशी प्रत्यक्ष निवेश (FDI) चालू खाते में लिखा जाता है।',
          'रुपये का अवमूल्यन केवल बाजार द्वारा स्वतः होता है।',
        ],
      },
      {
        titleEn: 'Indian Economic Development: 1991 LPG Reforms, Human Capital & Rural Credit',
        titleHi: 'भारतीय अर्थव्यवस्था — 1991 आर्थिक सुधार (LPG) व मानव पूँजी',
        explanationEn:
          'July 1991 New Economic Policy introduced Liberalisation (abolishing industrial licensing, tax reforms, GST later), Privatisation (disinvestment), and Globalisation (reducing tariffs, WTO integration). NABARD (1982) is apex institution for Rural Credit.',
        explanationHi:
          'जुलाई 1991 की नई आर्थिक नीति के तीन स्तंभ: उदारीकरण (लाइसेंस समाप्ति), निजीकरण (विनिवेश) व वैश्वीकरण। ग्रामीण साख की शीर्ष संस्था नाबार्ड (NABARD — 1982) है।',
        keyFactEn: 'GST ("One Nation One Tax") replaced multiple cascading indirect taxes from July 2017.',
        keyFactHi: 'मानव पूँजी निर्माण शिक्षा, स्वास्थ्य व कौशल प्रशिक्षण में निवेश से होता है।',
        exampleEn: 'India’s 1991 crisis had foreign exchange reserves barely enough for 2 weeks of imports.',
        exampleHi: 'ऑपरेशन फ्लड (श्वेत क्रांति — डॉ. वर्गीज़ कुरियन) ने भारत को विश्व का शीर्ष दूध उत्पादक बनाया।',
        distractorsEn: [
          'NABARD regulates only Mumbai stock market IPOs.',
          '1991 Globalisation sealed all Indian import borders.',
          'Operation Flood increased petroleum drilling.',
        ],
        distractorsHi: [
          'नाबार्ड (NABARD) शेयर बाजार का नियामक है।',
          '1991 में उदारीकरण के तहत सभी व्यवसायों पर नया लाइसेंस लगाया गया।',
          'GST एक प्रत्यक्ष आय कर है।',
        ],
      },
    ],
    formulas: [
      { expr: 'k = ΔY / ΔI = 1 / (1 − MPC) = 1 / MPS  (MPC + MPS = 1)', meaningEn: 'Keynesian Investment Multiplier identity', meaningHi: 'निवेश गुणक व सीमांत उपभोग/बचत प्रवृत्ति संबंध' },
      { expr: 'Fiscal Deficit = Total Exp − Total Receipts (excl. Borrowings) | Primary = FD − Interest', meaningEn: 'Government Budget deficit formulas', meaningHi: 'राजकोषीय एवं प्राथमिक घाटा सूत्र' },
      { expr: 'NNP_FC = GDP_MP − Depreciation + NFIA − Net Indirect Tax', meaningEn: 'Golden conversion bridge for National Income', meaningHi: 'GDP_MP से राष्ट्रीय आय (NNP_FC) निकालने का सूत्र' },
    ],
    commonMistakesEn: [
      'Forgetting to add Depreciation or subtract NIT during GDP_MP → NNP_FC conversion.',
      'Adding Interest Payments instead of subtracting them for Primary Deficit.',
      'Classifying Balance of Trade (Goods only) as identical to Balance on Current Account.',
    ],
    commonMistakesHi: [
      'NNP_FC निकालते समय NFIA जोड़ना या शुद्ध अप्रत्यक्ष कर घटाना भूल जाना।',
      'प्राथमिक घाटे में ब्याज भुगतान जोड़ देना (सही: घटाना)।',
      'चालू खाते और व्यापार संतुलन (केवल दृश्य वस्तुएँ) को एक समझ लेना।',
    ],
    topperTipEn: 'Practice numerical multiplier rounds table (Round 1, 2, 3...) plus 3-method National Income cross-checks to score 95+ in Economics.',
    topperTipHi: 'गुणक की कार्यप्रणाली तालिका और राष्ट्रीय आय के आंकिक प्रश्नों में सूत्र पहले लिखकर मान रखने की आदत डालें।',
    directMcqs: [
      {
        qEn: 'If Marginal Propensity to Consume (MPC) is 0.8, what is the value of Investment Multiplier (k)?',
        qHi: 'यदि सीमांत उपभोग प्रवृत्ति (MPC) = 0.8 है, तो निवेश गुणक (k) का मान क्या होगा?',
        optsEn: ['2', '4', '5', '8'],
        optsHi: ['2', '4', '5', '8'],
        ansIdx: 2,
        expEn: 'k = 1 / (1 - MPC) = 1 / (1 - 0.8) = 1 / 0.2 = 5.',
        expHi: 'k = 1 / (1 - 0.8) = 1 / 0.2 = 5।',
        diff: 'Easy',
      },
      {
        qEn: 'Which deficit measures government borrowing requirement excluding interest obligations on past debt?',
        qHi: 'पिछले ऋणों के ब्याज भुगतान को छोड़कर सरकार की शुद्ध उधार आवश्यकता कौन-सा घाटा दर्शाता है?',
        optsEn: ['Revenue Deficit', 'Fiscal Deficit', 'Primary Deficit', 'Trade Deficit'],
        optsHi: ['राजस्व घाटा', 'राजकोषीय घाटा', 'प्राथमिक घाटा (Primary Deficit)', 'व्यापार घाटा'],
        ansIdx: 2,
        expEn: 'Primary Deficit = Fiscal Deficit − Interest Payments.',
        expHi: 'प्राथमिक घाटा = राजकोषीय घाटा − ब्याज भुगतान।',
        diff: 'Easy',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Scholarships and old-age pensions are excluded while computing India’s National Income.',
        aHi: 'राष्ट्रीय आय की गणना में छात्रवृत्ति और वृद्धावस्था पेंशन को शामिल नहीं किया जाता।',
        rEn: 'They are unilateral Transfer Payments involving no corresponding production of goods or services.',
        rHi: 'ये एकपक्षीय हस्तांतरण भुगतान हैं जिनके बदले कोई चालू उत्पादन या कारक सेवा प्राप्त नहीं होती।',
        correctType: 0,
        expEn: 'Only factor incomes earned for productive services enter National Income.',
        expHi: 'राष्ट्रीय आय में केवल उत्पादक कारक आय ही जोड़ी जाती है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'How does the Reserve Bank of India use Repo Rate and Open Market Operations to control Excess Demand (Inflation)?',
        qHi: 'अधिमाँग (मुद्रास्फीति) नियंत्रित करने हेतु RBI रेपो दर तथा खुले बाजार की क्रियाओं का प्रयोग कैसे करता है?',
        aEn: '1. RBI RAISES Repo Rate, making commercial bank borrowing costlier → higher lending rates → reduced credit & aggregate demand. 2. Under OMO, RBI SELLS government securities to absorb excess liquidity from banks.',
        aHi: '1. RBI रेपो दर बढ़ाकर ऋण महँगा कर देता है जिससे मुद्रा आपूर्ति घटती है। 2. खुले बाजार की क्रियाओं में RBI सरकारी प्रतिभूतियाँ बेचकर अतिरिक्त तरलता सोख लेता है।',
        marks: 4,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2024,
        qEn: 'In an economy, autonomous consumption C̄ = ₹100 Cr, MPC = 0.75, and Investment I = ₹500 Cr. Find Equilibrium Income (Y).',
        qHi: 'C̄ = ₹100 करोड़, MPC = 0.75 व निवेश I = ₹500 करोड़ होने पर संतुलन आय स्तर (Y) ज्ञात करें।',
        aEn: 'Y = C + I = (100 + 0.75Y) + 500 ⇒ 0.25Y = 600 ⇒ Y = ₹2,400 Crore.',
        aHi: 'Y = 100 + 0.75Y + 500 ⇒ 0.25Y = 600 ⇒ Y = ₹2,400 करोड़।',
        marks: 3,
      },
    ],
  },
];
