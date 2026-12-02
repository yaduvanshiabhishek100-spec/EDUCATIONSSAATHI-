import type { ChapterPackSeed } from './studyPackTypes.ts';

export const CLASS_12_COMM_EXTRA_SEEDS: ChapterPackSeed[] = [
  {
    id: 'pack-c12-comm-appmath',
    classNum: 12,
    stream: 'Commerce',
    board: 'All Boards',
    subject: 'Applied Mathematics',
    chapterNumber: 1,
    title: 'Modular Arithmetic, Financial Math (EMI/CAGR), LPP & Time Series',
    titleHi: 'मॉड्यूलर अंकगणित, वित्तीय गणित (EMI/CAGR), LPP एवं काल श्रेणी',
    summaryEn:
      'Class 12 Applied Mathematics (CBSE Code 241 & Commerce Stream): Modulo arithmetic, Alligation & Mixtures, Probability Distributions, EMI & Sinking Fund, Linear Programming, and Time Series Moving Averages.',
    summaryHi:
      'कक्षा 12 अनुप्रयुक्त गणित (वाणिज्य संकाय): मॉड्यूलो अंकगणित, मिश्रण व नाव-धारा, EMI व सिंकिंग फंड, रैखिक प्रोग्रामिंग (LPP) एवं काल श्रेणी विश्लेषण।',
    weightageMeta: '45 Marks across Class 12 Applied Mathematics CBSE & State Boards',
    concepts: [
      {
        titleEn: 'Modular Arithmetic & Congruence Relations',
        titleHi: 'मॉड्यूलर अंकगणित एवं सर्वांगसमता (Congruence)',
        explanationEn:
          'a ≡ b (mod m) means m divides (a - b) leaving equal remainder. Addition & Multiplication preserve congruence: if a ≡ b (mod m) and c ≡ d (mod m), then a + c ≡ b + d (mod m) and ac ≡ bd (mod m).',
        explanationHi:
          'a ≡ b (mod m) का अर्थ है कि (a - b) संख्या m से पूर्णतः विभाज्य है। घड़ी अंकगणित (12/24 घंटे), सप्ताह के दिन और अंतिम अंक निकालने में मॉड्यूलो उपयोगी है।',
        keyFactEn: 'To find the last two digits of N, compute N (mod 100); last digit uses N (mod 10).',
        keyFactHi: 'किसी संख्या का अंतिम अंक निकालने हेतु mod 10 तथा अंतिम दो अंकों हेतु mod 100 लिया जाता है।',
        exampleEn: 'Find 7²⁰ mod 10: 7² = 49 ≡ -1 (mod 10), so 7²⁰ = (7²)¹⁰ ≡ (-1)¹⁰ = 1 (mod 10).',
        exampleHi: '12-घंटे की घड़ी में 9 बजे के 8 घंटे बाद समय: (9 + 8) mod 12 = 17 mod 12 = 5 बजे।',
        distractorsEn: [
          'a ≡ b (mod m) means a/b = m always.',
          'Remainder of mod 7 can be 9.',
          'Negative integers cannot appear in modular congruence.',
        ],
        distractorsHi: [
          'mod 5 का शेषफल 6 भी हो सकता है।',
          'मॉड्यूलो केवल ऋणात्मक संख्याओं के बिना चलता है।',
          'अंतिम अंक ज्ञात करने के लिए mod 2 उपयोग होता है।',
        ],
      },
      {
        titleEn: 'Alligation Rule, Boats-Streams & Pipes',
        titleHi: 'मिश्रण (Alligation), नाव-धारा एवं पाइप-टंकी',
        explanationEn:
          'Weighted average rule: Ratio (Cheaper : Dearer) = (Dearer Price − Mean Price) : (Mean Price − Cheaper Price). For boats in stream speed v and still-water speed u: Downstream = u + v, Upstream = u - v.',
        explanationHi:
          'मिश्रण नियम: (सस्ती मात्रा / महँगी मात्रा) = (महँगा मूल्य − औसत मूल्य) / (औसत मूल्य − सस्ता मूल्य)। अनुप्रवाह चाल = u + v, ऊर्ध्वप्रवाह चाल = u − v।',
        keyFactEn: 'Still-water boat speed u = (Downstream + Upstream) / 2; Stream speed v = (Downstream - Upstream) / 2.',
        keyFactHi: 'शांत जल में नाव की चाल = (अनुप्रवाह + ऊर्ध्वप्रवाह) / 2 होती है।',
        exampleEn: 'If Boat goes 20 km downstream in 2 hr (10 km/h) and returns in 5 hr (4 km/h): u = 7 km/h, v = 3 km/h.',
        exampleHi: '₹60/किग्रा और ₹90/किग्रा की चाय को ₹72/किग्रा के औसत में मिलाने का अनुपात = (90-72):(72-60) = 18:12 = 3:2।',
        distractorsEn: [
          'Upstream speed equals u + v.',
          'Still water speed equals (Downstream − Upstream)/2.',
          'Alligation yields negative quantities normally.',
        ],
        distractorsHi: [
          'धारा के विपरीत चाल u + v होती है।',
          'शांत जल में चाल (D − U)/2 से निकाली जाती है।',
          'नल-टंकी प्रश्नों में कार्य दर T के सीधे समानुपाती होती है।',
        ],
      },
      {
        titleEn: 'Probability Distributions: Binomial & Poisson',
        titleHi: 'प्रायिकता बंटन — द्विपद (Binomial) एवं पॉइसन (Poisson)',
        explanationEn:
          'Binomial B(n, p): P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ where p + q = 1; Mean = np, Variance = npq. Poisson (rare events, small p): P(X = r) = (e^(-λ) λ^r) / r! where Mean = Variance = λ.',
        explanationHi:
          'द्विपद बंटन में माध्य = np व प्रसरण = npq होता है (अतः माध्य सदैव प्रसरण से बड़ा होता है)। पॉइसन बंटन में माध्य = प्रसरण = λ होता है।',
        keyFactEn: 'In any Binomial distribution, Variance (npq) is ALWAYS less than Mean (np) since q < 1.',
        keyFactHi: 'द्विपद बंटन में सदैव माध्य > प्रसरण होता है।',
        exampleEn: 'In Normal Distribution, Mean = Median = Mode (symmetric bell curve); ~68.2% data lies within μ ± σ.',
        exampleHi: 'सामान्य बंटन वक्र (Normal Curve) पूर्णतः सममित घंटी के आकार का होता है।',
        distractorsEn: [
          'In Binomial distribution, Variance exceeds Mean.',
          'Poisson Mean equals λ².',
          'Normal curve is completely asymmetric.',
        ],
        distractorsHi: [
          'द्विपद बंटन में प्रसरण सदैव माध्य से अधिक होता है।',
          'पॉइसन बंटन में प्रसरण माध्य का वर्ग होता है।',
          'सामान्य बंटन में माध्य व माध्यिका भिन्न होते हैं।',
        ],
      },
      {
        titleEn: 'Financial Mathematics: EMI, Perpetuity, Sinking Fund & CAGR',
        titleHi: 'वित्तीय गणित — EMI, अनंत वार्षिकी, सिंकिंग फंड एवं CAGR',
        explanationEn:
          'Equated Monthly Instalment (Reducing Balance): EMI = [P · i · (1+i)ⁿ] / [(1+i)ⁿ - 1] where i = r / (12×100). Flat Rate EMI = (P + P·r·t) / n. Sinking Fund accumulates future corpus A = R [(1+i)ⁿ - 1] / i.',
        explanationHi:
          'घटती शेष विधि से EMI = [P · i · (1+i)ⁿ] / [(1+i)ⁿ - 1] जहाँ i मासिक ब्याज दर है। भविष्य में बड़ी संपत्ति खरीदने या ऋण चुकाने हेतु नियमित बचत को सिंकिंग फंड कहते हैं।',
        keyFactEn: 'CAGR (Compound Annual Growth Rate) = (Ending Value / Beginning Value)^(1/n) − 1.',
        keyFactHi: 'चक्रवृद्धि वार्षिक वृद्धि दर CAGR = (अंतिम मूल्य / प्रारंभिक मूल्य)^(1/n) − 1।',
        exampleEn: 'Investment grows from ₹1,00,000 to ₹1,21,000 in 2 years → CAGR = √1.21 − 1 = 10% p.a.',
        exampleHi: 'पर्पेचुइटी (Perpetuity) का वर्तमान मूल्य PV = R / i होता है (तत्काल या अंत भुगतान अनुसार)।',
        distractorsEn: [
          'Flat-rate EMI ignores total loan principal.',
          'CAGR multiplies Beginning and Ending values linearly.',
          'Perpetuity payments end strictly after 10 years.',
        ],
        distractorsHi: [
          'CAGR में समय n से गुणा किया जाता है, घात 1/n नहीं।',
          'सिंकिंग फंड वर्तमान में तुरंत एकमुश्त भुगतान है।',
          'घटती शेष विधि में हर महीने पूरे मूलधन पर ब्याज लगता है।',
        ],
      },
      {
        titleEn: 'Linear Programming (LPP) — Corner Point Theorem',
        titleHi: 'रैखिक प्रोग्रामिंग समस्या (LPP) एवं कोणीय बिंदु विधि',
        explanationEn:
          'Maximise or Minimise linear Objective Function Z = ax + by subject to linear inequality constraints and non-negativity (x ≥ 0, y ≥ 0). Optimal value (if exists) always occurs at a Corner Point (vertex) of the Feasible Region.',
        explanationHi:
          'उद्देश्य फलन Z = ax + by का अधिकतम या न्यूनतम मान सदैव सुसंगत क्षेत्र (Feasible Region) के कोणीय बिंदुओं पर प्राप्त होता है। x ≥ 0, y ≥ 0 के कारण क्षेत्र प्रथम चतुर्थांश में रहता है।',
        keyFactEn: 'For UNBOUNDED feasible regions, verify open half-plane ax + by > M (for Max) has NO point common with feasible region!',
        keyFactHi: 'अपारिबद्ध (Unbounded) सुसंगत क्षेत्र में अधिकतम/न्यूनतम की पुष्टि हेतु खुली अर्ध-तल जाँच अनिवार्य है।',
        exampleEn: 'If constraints yield vertices (0,0), (0,4), (3,2), (5,0) and Z = 4x + 3y → Max at (5,0) = 20.',
        exampleHi: 'यदि दो कोणीय बिंदुओं पर Z समान अधिकतम मान दे, तो उन दोनों बिंदुओं को जोड़ने वाले पूरे रेखाखंड पर इष्टतम हल होगा।',
        distractorsEn: [
          'Optimal LPP value always lies strictly inside the center, never on boundaries.',
          'Non-negativity puts feasible region in Quadrant III.',
          'Unbounded regions never possess a minimum value.',
        ],
        distractorsHi: [
          'LPP का इष्टतम मान सदैव केंद्र में होता है, कोनों पर नहीं।',
          'अपारिबद्ध क्षेत्र में कभी न्यूनतम मान नहीं निकल सकता।',
          'x ≥ 0, y ≥ 0 तृतीय चतुर्थांश दर्शाता है।',
        ],
      },
      {
        titleEn: 'Inferential Statistics & Time Series (Least Squares)',
        titleHi: 'अनुमानित सांख्यिकी (t-test) एवं काल श्रेणी (न्यूनतम वर्ग विधि)',
        explanationEn:
          'Time Series has 4 components: Secular Trend (T), Seasonal (S), Cyclical (C), Irregular (I). Method of Least Squares fits linear trend y = a + bx using Σy = na + bΣx and Σxy = aΣx + bΣx² (choosing origin so Σx = 0 simplifies a = Σy/n, b = Σxy/Σx²).',
        explanationHi:
          'काल श्रेणी के 4 घटक: दीर्घकालीन प्रवृत्ति (T), मौसमी (S), चक्रीय (C) व अनियमित (I)। न्यूनतम वर्ग विधि में यदि Σx = 0 लिया जाए तो a = Σy/n तथा ढाल b = Σxy/Σx² आसानी से निकल आते हैं।',
        keyFactEn: 'Degrees of freedom for two-sample independent t-test is (n₁ + n₂ - 2); one-sample is (n - 1).',
        keyFactHi: 'एक-प्रतिदर्श t-परीक्षण में स्वतंत्रता की कोटि (df) = n − 1 होती है।',
        exampleEn: '3-year moving average smooths short fluctuations by averaging (y₁ + y₂ + y₃)/3 sequentially.',
        exampleHi: 'शून्य परिकल्पना H₀ समानता/कोई अंतर नहीं का कथन होती है।',
        distractorsEn: [
          'Secular trend covers hourly lunch breaks only.',
          'When Σx = 0, slope b equals Σy / Σx².',
          'Moving averages accentuate random daily noise spikes.',
        ],
        distractorsHi: [
          'दीर्घकालीन प्रवृत्ति केवल एक सप्ताह की मौसम घटना दर्शाती है।',
          'Σx = 0 लेने पर b = Σy/n होता है।',
          'एक-प्रतिदर्श t-test में df = n + 2 होता है।',
        ],
      },
    ],
    formulas: [
      { expr: 'EMI = [P · i · (1+i)ⁿ] / [(1+i)ⁿ − 1]  |  CAGR = (EV / BV)^(1/n) − 1', meaningEn: 'Loan EMI & multi-year investment growth formulas', meaningHi: 'वित्तीय गणित EMI एवं CAGR सूत्र' },
      { expr: 'Binomial: Mean = np, Var = npq  |  Poisson: Mean = Var = λ', meaningEn: 'Moments of discrete probability distributions', meaningHi: 'द्विपद एवं पॉइसन बंटन माध्य व प्रसरण' },
      { expr: 'Least Squares (Σx = 0): y = a + bx  where a = Σy/n, b = Σxy/Σx²', meaningEn: 'Time series straight-line trend fitting', meaningHi: 'काल श्रेणी प्रवृत्ति रेखा समीकरण' },
    ],
    commonMistakesEn: [
      'Dividing annual rate r directly by 100 instead of 1200 for monthly EMI.',
      'Forgetting open half-plane verification on unbounded LPP feasible regions.',
    ],
    commonMistakesHi: [
      'मासिक EMI में वार्षिक ब्याज दर को 12 से भाग देना भूल जाना।',
      'LPP के अपारिबद्ध क्षेत्र में जाँच के बिना सीधे कोणीय मान को उत्तर मान लेना।',
    ],
    topperTipEn: 'In Least Squares Time Series, shift X origin to middle year so Σx = 0—this cuts calculation time by half!',
    topperTipHi: 'न्यूनतम वर्ग विधि में मध्य वर्ष को शून्य (Σx = 0) मानने से गणना आधी और त्रुटिरहित हो जाती है।',
    directMcqs: [
      {
        qEn: 'What is the remainder when (15 × 17 + 4) is divided by 7 (mod 7)?',
        qHi: '(15 × 17 + 4) mod 7 का मान क्या होगा?',
        optsEn: ['0', '1', '3', '5'],
        optsHi: ['0', '1', '3', '5'],
        ansIdx: 0,
        expEn: '15 ≡ 1 (mod 7) and 17 ≡ 3 (mod 7). Thus (1 × 3 + 4) mod 7 = 7 mod 7 = 0.',
        expHi: '15 ≡ 1 (mod 7), 17 ≡ 3 (mod 7) ⇒ (1×3 + 4) mod 7 = 7 mod 7 = 0।',
        diff: 'Medium',
      },
      {
        qEn: 'An investment grows from ₹20,000 to ₹28,800 in 2 years. What is its CAGR?',
        qHi: 'एक निवेश 2 वर्षों में ₹20,000 से ₹28,800 हो जाता है। इसका CAGR क्या है?',
        optsEn: ['15%', '20%', '22%', '44%'],
        optsHi: ['15%', '20%', '22%', '44%'],
        ansIdx: 1,
        expEn: 'EV/BV = 28800/20000 = 1.44. CAGR = (1.44)^(1/2) - 1 = 1.2 - 1 = 0.20 = 20%.',
        expHi: 'CAGR = (28800/20000)^(1/2) - 1 = √1.44 - 1 = 1.2 - 1 = 20%।',
        diff: 'Easy',
      },
    ],
    assertionReasons: [
      {
        aEn: 'A Binomial random variable can never have Variance equal to twice its Mean.',
        aHi: 'किसी द्विपद बंटन का प्रसरण कभी उसके माध्य का दोगुना नहीं हो सकता।',
        rEn: 'Since probability q = 1 - p lies in [0, 1], Variance (npq) is always strictly less than or equal to Mean (np).',
        rHi: 'प्रायिकता q सदैव 1 से कम होने के कारण प्रसरण (npq) सदैव माध्य (np) से छोटा होता है।',
        correctType: 0,
        expEn: 'Variance ≤ Mean is a defining test property of Binomial distributions.',
        expHi: 'द्विपद बंटन की जाँच में सदैव माध्य > प्रसरण होना चाहिए।',
      },
    ],
    directImpQas: [
      {
        qEn: 'A machine costing ₹5,00,000 has useful life 10 years and scrap value ₹50,000. How much quarterly deposit is needed in a Sinking Fund at 8% p.a. compounded quarterly?',
        qHi: 'सिंकिंग फंड (Sinking Fund) क्या है तथा यह ऋण शोधन व मशीन प्रतिस्थापन में कैसे सहायक है?',
        aEn: 'Net replacement needed = 5,00,000 - 50,000 = ₹4,50,000. Set A = ₹4,50,000, i = 0.08/4 = 0.02, n = 40 quarters inside R = A·i / [(1+i)ⁿ - 1]. This builds a guaranteed replacement reserve smoothly over asset life.',
        aHi: 'सिंकिंग फंड एक नियोजित कोष है जिसमें भविष्य के बड़े व्यय (मशीन बदलना या डिबेंचर भुगतान) हेतु नियमित किस्त जमा की जाती है। सूत्र: R = A·i / [(1+i)ⁿ - 1]।',
        marks: 4,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2024,
        qEn: 'A boat takes 4 hours to row 16 km upstream and 2 hours to row the same distance downstream. Find boat speed in still water and stream speed.',
        qHi: 'एक नाव धारा के प्रतिकूल 16 किमी जाने में 4 घंटे तथा अनुकूल 2 घंटे लेती है। शांत जल में नाव व धारा की चाल निकालें।',
        aEn: 'Upstream = 16/4 = 4 km/h, Downstream = 16/2 = 8 km/h. Still water speed u = (8+4)/2 = 6 km/h; Stream speed v = (8-4)/2 = 2 km/h.',
        aHi: 'ऊर्ध्वप्रवाह = 4 km/h, अनुप्रवाह = 8 km/h ⇒ नाव की चाल = 6 km/h, धारा की चाल = 2 km/h।',
        marks: 3,
      },
    ],
  },
  {
    id: 'pack-c12-comm-ent',
    classNum: 12,
    stream: 'Commerce',
    board: 'All Boards',
    subject: 'Entrepreneurship',
    chapterNumber: 1,
    title: 'Opportunity Sensing, Franchising/Mergers & Capital Raising (IPO/VC)',
    titleHi: 'उद्यमी अवसर पहचान, फ्रैंचाइज़िंग/विलय एवं पूँजी बाजार (IPO/VC)',
    summaryEn:
      'Class 12 Commerce Entrepreneurship: PESTEL Macro Scan, Enterprise Growth Strategies (Franchising, Merger, Acquisition), EOQ & Working Capital, and Equity/Venture Capital/Angel Finance.',
    summaryHi:
      'कक्षा 12 उद्यमिता: व्यावसायिक अवसर व PESTEL विश्लेषण, विस्तार रणनीतियाँ (फ्रैंचाइज़िंग, विलय, अधिग्रहण), आर्थिक आदेश मात्रा (EOQ) एवं उद्यम पूँजी वित्तपोषण।',
    weightageMeta: '35 Marks across Class 12 CBSE, JAC & Bihar Board Entrepreneurship Boards',
    concepts: [
      {
        titleEn: 'PESTEL Macro Environment & Opportunity Sensing',
        titleHi: 'PESTEL विश्लेषण एवं व्यावसायिक अवसर की पहचान',
        explanationEn:
          'Scanning macro factors—Political, Economic, Social, Technological, Ecological/Environmental, Legal—identifies unmet customer needs and market trends before converting ideas into viable business opportunities.',
        explanationHi:
          'बाह्य व्यावसायिक वातावरण के 6 स्तंभ—राजनीतिक, आर्थिक, सामाजिक, तकनीकी, पारिस्थितिक और कानूनी (PESTEL)—नए व्यावसायिक अवसर खोजने में मदद करते हैं।',
        keyFactEn: 'Every idea is NOT an opportunity; an opportunity must have market demand, attractive ROI, and durability.',
        keyFactHi: 'हर विचार व्यावसायिक अवसर नहीं होता; अवसर में पर्याप्त माँग और लाभप्रदता होनी आवश्यक है।',
        exampleEn: 'EV tax subsidies (Political/Ecological) plus lithium battery breakthroughs (Technological) created EV scooter startups.',
        exampleHi: 'ऑनलाइन शिक्षा मांग (सामाजिक) व सस्ता 4G/5G डेटा (तकनीकी) से एडटेक अवसर उत्पन्न हुए।',
        distractorsEn: [
          'PESTEL evaluates strictly internal employee attendance records.',
          'Legal factor checks personal hobbies of the founder.',
          'Every daydream is automatically an actionable business opportunity.',
        ],
        distractorsHi: [
          'PESTEL केवल कंपनी के अंदर की मशीनरी जाँचता है।',
          'E का अर्थ केवल इलेक्ट्रॉनिक्स होता है।',
          'बाजार माँग के बिना भी प्रत्येक विचार सफल अवसर है।',
        ],
      },
      {
        titleEn: 'Franchising vs Mergers & Acquisitions (M&A)',
        titleHi: 'फ्रैंचाइज़िंग बनाम विलय (Merger) एवं अधिग्रहण (Acquisition)',
        explanationEn:
          'Franchising licenses an established brand, operating format, and trademark to a franchisee for an upfront fee + royalty. Merger combines two similar-sized firms into one; Horizontal Merger unites competitors, Vertical unites supplier-buyer, Conglomerate unites unrelated businesses.',
        explanationHi:
          'फ्रैंचाइज़िंग में स्थापित ब्रांड (Franchisor) अपना नाम व प्रणाली रॉयल्टी के बदले देता है। विलय दो कंपनियों का एकीकरण है (समान उद्योग = क्षैतिज विलय; पूर्तिकर्ता-ग्राहक = ऊर्ध्वाधर विलय)।',
        keyFactEn: 'Synergy (1 + 1 > 2) is the economic driving force behind Mergers & Acquisitions.',
        keyFactHi: 'विलय का प्रमुख लाभ "सिनर्जी" (Synergy) अर्थात् संयुक्त कार्यक्षमता और लागत बचत है।',
        exampleEn: 'Amul parlour outlets and Domino’s outlets expand rapidly across cities using Franchising.',
        exampleHi: 'दो बैंकों का एक बड़ी इकाई में मिलना क्षैतिज विलय (Horizontal Merger) का उदाहरण है।',
        distractorsEn: [
          'Horizontal merger joins completely unrelated industries like steel and ice cream.',
          'Franchisee owns the parent brand’s global trademark forever.',
          'Vertical merger happens strictly between fierce rival airlines.',
        ],
        distractorsHi: [
          'क्षैतिज विलय में दो बिल्कुल अलग उद्योग मिलाए जाते हैं।',
          'फ्रैंचाइज़ी लेने पर ब्रांड का वैश्विक स्वामित्व मिल जाता है।',
          'ऊर्ध्वाधर विलय एक ही चरण के दो प्रतिस्पर्धियों में होता है।',
        ],
      },
      {
        titleEn: 'Inventory Control: Economic Order Quantity (EOQ) & Working Capital',
        titleHi: 'आर्थिक आदेश मात्रा (EOQ) एवं कार्यशील पूँजी चक्र',
        explanationEn:
          'EOQ balances Ordering Cost against Carrying/Holding Cost: EOQ = √(2PD / C) where D = annual demand, P = ordering cost per order, C = annual carrying cost per unit. Working Capital Cycle tracks Cash → Raw Materials → WIP → Finished Goods → Debtors → Cash.',
        explanationHi:
          'आर्थिक आदेश मात्रा EOQ = √(2PD / C) जहाँ लागत न्यूनतम रहती है। कार्यशील पूँजी नकद परिचालन चक्र के माध्यम से दिन-प्रतिदिन का व्यवसाय चलाती है।',
        keyFactEn: 'Reorder Point = Daily Usage × Lead Time (in days) ensures zero stockout.',
        keyFactHi: 'Reorder Level = उपयोग दर × लीड समय से माल खत्म होने से पहले नया ऑर्डर लग जाता है।',
        exampleEn: 'If D = 2000 units, P = ₹400, C = ₹10: EOQ = √(2×400×2000 / 10) = √160000 = 400 units per order.',
        exampleHi: 'EOQ पर कुल आदेश लागत और भंडारण लागत आपस में बराबर होती हैं।',
        distractorsEn: [
          'Reorder point equals zero units when stock finishes completely.',
          'Higher carrying cost C increases optimal EOQ size.',
          'Working capital finances 25-year factory land purchases.',
        ],
        distractorsHi: [
          'EOQ में भंडारण लागत (C) अंश (Numerator) में आती है।',
          'लीड समय का Reorder बिंदु से कोई संबंध नहीं है।',
          'स्थायी भूमि खरीदना कार्यशील पूँजी है।',
        ],
      },
      {
        titleEn: 'Venture Capital, Angel Investors & Capital Market IPO',
        titleHi: 'वेंचर कैपिटल, एंजल निवेशक एवं पूँजी बाजार (IPO)',
        explanationEn:
          'Angel investors provide seed capital early with flexible terms. Venture Capital (VC) funds high-growth scaling ventures in stages (Seed → Early → Expansion) taking equity + board seat. Primary Capital Market raises public money via IPO (Book Building), Rights Issue, or Private Placement.',
        explanationHi:
          'एंजल निवेशक प्रारंभिक चरण में निजी धन लगाते हैं। वेंचर कैपिटल (VC) तीव्र वृद्धि वाले स्टार्टअप में चरणबद्ध निवेश कर इक्विटी हिस्सा लेती है। IPO द्वारा कंपनी पहली बार आम जनता से पूँजी जुटाती है।',
        keyFactEn: 'Rights Issue offers fresh shares first to existing shareholders in proportion to their holdings.',
        keyFactHi: 'अधिकार निर्गमन (Rights Issue) में नए अंश सर्वप्रथम वर्तमान अंशधारकों को प्रस्तावित किए जाते हैं।',
        exampleEn: 'NSE Emerge and BSE SME platforms allow growing Indian MSMEs to list shares publicly.',
        exampleHi: 'e-IPO ऑनलाइन प्रणाली द्वारा निवेशक ASBA माध्यम से आवेदन करते हैं।',
        distractorsEn: [
          'Rights Issue excludes all existing company shareholders.',
          'Venture Capital strictly gives interest-only bank overdrafts.',
          'IPO happens inside the Secondary Stock Exchange trading floor only.',
        ],
        distractorsHi: [
          'अधिकार निर्गमन केवल बाहरी नए लोगों के लिए होता है।',
          'वेंचर कैपिटल बिना किसी हिस्सेदारी के दान देता है।',
          'IPO द्वितीयक बाजार की प्रक्रिया है।',
        ],
      },
      {
        titleEn: 'Return on Equity (ROE) & Return on Investment (ROI)',
        titleHi: 'निवेश पर प्रतिफल (ROI) एवं समता पर प्रतिफल (ROE)',
        explanationEn:
          'ROI = (Net Profit / Total Capital Invested) × 100 measures overall efficiency of ALL funds deployed. ROE = (Net Income after tax & preference dividend / Equity Shareholders’ Fund) × 100 measures return strictly to equity owners.',
        explanationHi:
          'ROI कुल विनियोजित पूँजी की लाभप्रदता मापता है, जबकि ROE केवल समता अंशधारकों की पूँजी पर अर्जित प्रतिफल प्रतिशत बताता है।',
        keyFactEn: 'Pricing strategies: Cost-Plus, Penetration (low entry price), Skimming (high launch price for innovation), Variable Pricing.',
        keyFactHi: 'अच्छी उद्यम योजना में ROI उद्योग के औसत ब्याज दर से अधिक होना चाहिए।',
        exampleEn: 'Net Profit ₹3,00,000 on Total Capital ₹15,00,000 gives ROI = 20%.',
        exampleHi: 'यदि ROI = 25% और समता पूँजी ₹5 लाख व 10% ऋण ₹5 लाख हो, तो ROE बढ़कर 40% हो जाएगा।',
        distractorsEn: [
          'ROI ignores fixed capital invested inside machinery.',
          'ROE measures employee attendance rate.',
          'Skimming pricing starts lowest to kill margins forever.',
        ],
        distractorsHi: [
          'ROE में बैंक ऋण की पूँजी को हर में जोड़ा जाता है।',
          'कीमत मलाई उतारना (Skimming) कम मूल्य से शुरू होता है।',
          'ROI लाभ को बिक्री से भाग देकर (बिना पूँजी के) निकाला जाता है।',
        ],
      },
      {
        titleEn: 'Intellectual Property Rights: Patent, Copyright & Trademark',
        titleHi: 'बौद्धिक संपदा — पेटेंट, कॉपीराइट एवं ट्रेडमार्क',
        explanationEn:
          'Patents protect novel inventions/processes (20 years in India); Copyrights protect original literary, artistic, music, and software expressions; Trademarks protect distinctive brand names, logos, and slogans (renewable indefinitely every 10 years).',
        explanationHi:
          'पेटेंट नए आविष्कार की सुरक्षा करता है (20 वर्ष); कॉपीराइट साहित्य, पुस्तक व सॉफ्टवेयर कोड की रक्षा करता है; ट्रेडमार्क ब्रांड नाम व लोगो की पहचान सुरक्षित करता है।',
        keyFactEn: 'Trade Secrets (like Coca-Cola formula or search algorithms) stay protected indefinitely as long as kept confidential.',
        keyFactHi: 'व्यापार रहस्य (Trade Secret) बिना सार्वजनिक पंजीकरण के गोपनीयता से सुरक्षित रहता है।',
        exampleEn: 'Registering "EducationSaathi" brand logo falls under Trademark, while study books/notes enjoy Copyright protection.',
        exampleHi: 'नया सौर बैटरी डिजाइन पेटेंट और कंपनी लोगो ट्रेडमार्क के अंतर्गत आता है।',
        distractorsEn: [
          'Patents in India last forever without expiry.',
          'Trademark protects secret chemical synthesis machines only.',
          'Copyright covers industrial diesel engine inventions.',
        ],
        distractorsHi: [
          'भारत में पेटेंट आजीवन बिना अवधि समाप्ति के रहता है।',
          'लोगो और ब्रांड नाम कॉपीराइट के बजाय पेटेंट में आते हैं।',
          'पुस्तक लेखन का संरक्षण ट्रेडमार्क से होता है।',
        ],
      },
    ],
    formulas: [
      { expr: 'EOQ = √(2 · P · D / C)  |  Reorder Level = Daily Usage × Lead Time', meaningEn: 'Optimal batch sizing & stock reorder point', meaningHi: 'आर्थिक आदेश मात्रा (EOQ) व पुनः आदेश बिंदु सूत्र' },
      { expr: 'ROI = (Net Profit / Capital Invested) × 100  |  ROE = (EAT / Equity) × 100', meaningEn: 'Financial return benchmarks for business plans', meaningHi: 'ROI एवं ROE प्रतिशत गणना सूत्र' },
    ],
    commonMistakesEn: [
      'Confusing Patent (inventions) with Copyright (written/creative works) and Trademark (logos/names).',
      'Mixing up Horizontal Merger (same industry) with Vertical Merger (supply-chain stage).',
    ],
    commonMistakesHi: [
      'पेटेंट, कॉपीराइट और ट्रेडमार्क के संरक्षण क्षेत्रों को आपस में मिला देना।',
      'EOQ सूत्र में √(2PD/C) के वर्गमूल चिह्न को भूल जाना।',
    ],
    topperTipEn: 'Quote real Indian examples (Amul Franchising, Tata-Corus Acquisition, Zomato IPO) inside 3M/5M Entrepreneurship answers.',
    topperTipHi: 'उत्तरों में भारतीय उदाहरण (Amul फ्रैंचाइज़, Flipkart-Myntra अधिग्रहण, SME IPO) देने से उत्तर अत्यंत प्रभावशाली बनता है।',
    directMcqs: [
      {
        qEn: 'Notice the fixed mistake prevention check: What is EOQ if Annual Demand D = 1,800 units, Ordering Cost P = ₹100, and Carrying Cost C = ₹4 per unit?',
        qHi: 'यदि वार्षिक माँग D = 1,800, आदेश लागत P = ₹100 तथा भंडारण लागत C = ₹4 प्रति इकाई हो, तो EOQ क्या होगा?',
        optsEn: ['150 units', '300 units', '450 units', '600 units'],
        optsHi: ['150 इकाइयाँ', '300 इकाइयाँ', '450 इकाइयाँ', '600 इकाइयाँ'],
        ansIdx: 1,
        expEn: 'EOQ = √(2 × 100 × 1800 / 4) = √(360000 / 4) = √90000 = 300 units.',
        expHi: 'EOQ = √(2 × 100 × 1800 / 4) = √90000 = 300 इकाइयाँ।',
        diff: 'Easy',
      },
      {
        qEn: 'Which form of Intellectual Property protects a company’s distinctive brand logo and tagline?',
        qHi: 'कंपनी के विशिष्ट ब्रांड नाम, लोगो और नारा (Tagline) की सुरक्षा कौन-सा अधिकार करता है?',
        optsEn: ['Patent', 'Copyright', 'Trademark', 'Industrial Design'],
        optsHi: ['पेटेंट', 'कॉपीराइट', 'ट्रेडमार्क (Trademark)', 'औद्योगिक डिज़ाइन'],
        ansIdx: 2,
        expEn: 'Trademarks protect logos, brand names, symbols, and slogans identifying origin of goods/services.',
        expHi: 'ट्रेडमार्क व्यावसायिक पहचान चिह्नों, नाम व लोगो को कानूनी सुरक्षा देता है।',
        diff: 'Easy',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Angel Investors typically enter startups much earlier than Venture Capital funds.',
        aHi: 'एंजल निवेशक सामान्यतः वेंचर कैपिटल फंड की तुलना में बहुत प्रारंभिक चरण में निवेश करते हैं।',
        rEn: 'Angel investors deploy personal capital at seed/ideation stage alongside mentorship, whereas VCs invest larger institutional funds during scaling.',
        rHi: 'एंजल निवेशक शुरुआती विचार/सीड चरण में निजी पूँजी लगाते हैं जबकि VC विस्तार चरण में बड़ा संस्थागत निवेश करते हैं।',
        correctType: 0,
        expEn: 'Stages follow Bootstrapping → Angel Investors → Venture Capital → IPO.',
        expHi: 'सीड चरण में एंजल निवेशक और विस्तार चरण में VC प्रमुख भूमिका निभाते हैं।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Differentiate between Horizontal Merger and Vertical Merger with examples.',
        qHi: 'क्षैतिज विलय और ऊर्ध्वाधर विलय में उदाहरण सहित अंतर लिखिए।',
        aEn: 'Horizontal Merger combines two competing firms in the SAME industry & stage (e.g., two telecom networks merging to gain market share). Vertical Merger joins firms at DIFFERENT stages of the supply chain (e.g., an apparel brand acquiring a cotton spinning mill).',
        aHi: 'क्षैतिज विलय एक ही उद्योग की दो प्रतिस्पर्धी कंपनियों का मिलन है, जबकि ऊर्ध्वाधर विलय उत्पादन श्रृंखला के विभिन्न स्तरों (जैसे कच्चा माल आपूर्तिकर्ता व निर्माता) का एकीकरण है।',
        marks: 3,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2024,
        qEn: 'Explain the elements of PESTEL environment analysis for sensing business opportunities.',
        qHi: 'व्यावसायिक अवसर पहचान के लिए PESTEL वातावरण विश्लेषण के सभी छः तत्वों की व्याख्या कीजिए।',
        aEn: 'P = Political (policies/stability), E = Economic (GDP/inflation/interest rates), S = Social (demographics/lifestyle), T = Technological (AI/automation), E = Ecological (sustainability), L = Legal (laws/taxation).',
        aHi: 'राजनीतिक (P), आर्थिक (E), सामाजिक (S), तकनीकी (T), पारिस्थितिक (E) और कानूनी (L) कारकों का समग्र विश्लेषण।',
        marks: 5,
      },
    ],
  },
];
