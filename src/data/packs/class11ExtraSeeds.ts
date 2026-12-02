import type { ChapterPackSeed } from './studyPackTypes.ts';

export const CLASS_11_EXTRA_SEEDS: ChapterPackSeed[] = [
  {
    id: 'pack-c11-sci-bio',
    classNum: 11,
    stream: 'Science',
    board: 'All Boards',
    subject: 'Biology',
    chapterNumber: 1,
    title: 'Biological Classification, Cell Cycle & Plant Physiology',
    titleHi: 'जीव जगत का वर्गीकरण, कोशिका चक्र एवं पादप कार्यिकी',
    summaryEn:
      'Class 11 Science (PCB/NEET + Board Foundation): Five Kingdom classification, Mitosis vs Meiosis, DNA replication phase, Photosynthesis (C3/C4) & Cellular Respiration.',
    summaryHi:
      'कक्षा 11 जीव विज्ञान: व्हिटेकर का पाँच जगत वर्गीकरण, समसूत्री व अर्धसूत्री विभाजन, प्रकाश संश्लेषण (C3/C4 चक्र) व कोशिकीय श्वसन।',
    weightageMeta: '30 Marks in Class 11 Science Board & NEET Foundation Exams',
    concepts: [
      {
        titleEn: 'Five Kingdom Classification (R.H. Whittaker)',
        titleHi: 'पाँच जगत वर्गीकरण (आर.एच. व्हिटेकर, 1969)',
        explanationEn:
          'Whittaker classified living organisms into Monera, Protista, Fungi, Plantae, and Animalia based on cell structure, body organization, mode of nutrition, reproduction, and phylogenetic relationships.',
        explanationHi:
          'व्हिटेकर ने कोशिका संरचना, पोषण विधि, शारीरिक संगठन और जातिवृत्तीय संबंधों के आधार पर जीवों को मोनेरा, प्रोटिस्टा, फंजाई, प्लांटी और एनिमेलिया में बाँटा।',
        keyFactEn: 'All prokaryotic bacteria belong to Monera; unicellular eukaryotes belong to Protista.',
        keyFactHi: 'सभी प्रोकैरियोटिक जीव मोनेरा में तथा एककोशिकीय यूकैरियोट्स प्रोटिस्टा में रखे गए हैं।',
        exampleEn: 'Fungal cell walls contain chitin, whereas plant cell walls are made of cellulose.',
        exampleHi: 'कवक (Fungi) की कोशिका भित्ति काइटिन की तथा पादपों की सेलुलोज की बनी होती है।',
        distractorsEn: [
          'Cyanobacteria belong to Kingdom Protista.',
          'Fungi perform autotrophic photosynthesis using chlorophyll.',
          'Viruses were placed inside Kingdom Monera.',
        ],
        distractorsHi: [
          'विषाणुओं (Viruses) को मोनेरा जगत में स्थान दिया गया है।',
          'कवक स्वपोषी प्रकाश-संश्लेषण करते हैं।',
          'यूकैरियोटिक एककोशिकीय जीव मोनेरा में आते हैं।',
        ],
      },
      {
        titleEn: 'Cell Cycle: G1, S, G2 & M Phase',
        titleHi: 'कोशिका चक्र (G1, S, G2 व विभाजन प्रावस्था)',
        explanationEn:
          'Interphase constitutes over 95% of cell cycle duration. DNA replication takes place strictly during S (Synthesis) phase; chromosome number remains 2n while DNA content doubles (2C → 4C).',
        explanationHi:
          'अंतरावस्था (Interphase) कोशिका चक्र का 95% से अधिक समय लेती है। S-प्रावस्था में DNA की मात्रा दोगुनी (2C से 4C) होती है, किंतु गुणसूत्र संख्या समान रहती है।',
        keyFactEn: 'In quiescent stage (G0), cells remain metabolically active but do not proliferate unless triggered.',
        keyFactHi: 'G0 (प्रशांत अवस्था) में कोशिका उपापचयी रूप से सक्रिय रहती है पर विभाजित नहीं होती।',
        exampleEn: 'If diploid cell has 2n = 16 and 2C DNA in G1, after S-phase it has 2n = 16 and 4C DNA.',
        exampleHi: 'हृदय की कोशिकाएँ प्रायः G0 अवस्था में रहती हैं।',
        distractorsEn: [
          'Chromosome count doubles from 2n to 4n in S-phase.',
          'M-phase lasts longer than 90% of the total cycle.',
          'G1 follows M-phase only after crossing over.',
        ],
        distractorsHi: [
          'S-प्रावस्था में गुणसूत्रों की संख्या 2n से 4n हो जाती है।',
          'M-प्रावस्था पूरे चक्र का 95% समय लेती है।',
          'G0 अवस्था में कोशिका पूर्णतः मृत हो जाती है।',
        ],
      },
      {
        titleEn: 'Meiosis I — Crossing Over (Pachytene)',
        titleHi: 'अर्धसूत्री विभाजन I — जीन विनिमय (पैकीटीन)',
        explanationEn:
          'Prophase I has 5 sub-stages: Leptotene, Zygotene (synapsis of homologous chromosomes), Pachytene (crossing over mediated by recombinase), Diplotene (chiasmata visible), Diakinesis (terminalisation).',
        explanationHi:
          'प्रोफेज-I की पैकीटीन उप-अवस्था में समजात गुणसूत्रों के बीच रिकॉम्बिनेज़ एंजाइम द्वारा जीन विनिमय (Crossing Over) होता है, जिससे आनुवंशिक विविधता आती है।',
        keyFactEn: 'Meiosis halves chromosome number (2n → n) in gametes, maintaining constant species count.',
        keyFactHi: 'अर्धसूत्री विभाजन से युग्मकों में गुणसूत्र संख्या आधी (n) रह जाती है।',
        exampleEn: 'Synaptonemal complex forms during Zygotene and dissolves during Diplotene.',
        exampleHi: 'जाइगोटीन में सूत्रयुग्मन (Synapsis) तथा डिप्लोटीन में काएज्मेटा दिखाई देते हैं।',
        distractorsEn: [
          'Crossing over occurs during Metaphase II.',
          'Mitosis produces four genetically varied haploid cells.',
          'Synapsis occurs in Diakinesis.',
        ],
        distractorsHi: [
          'जीन विनिमय समसूत्री विभाजन में होता है।',
          'लेप्टोटीन में समजात गुणसूत्र अलग हो जाते हैं।',
          'अर्धसूत्री विभाजन से कायिक कोशिकाएँ बढ़ती हैं।',
        ],
      },
      {
        titleEn: 'C3 (Calvin) vs C4 (Hatch–Slack) Photosynthesis',
        titleHi: 'प्रकाश संश्लेषण — C3 एवं C4 चक्र',
        explanationEn:
          'In C3 plants, RuBisCO fixes CO2 into 3-carbon PGA. In C4 plants (maize, sugarcane) with Kranz anatomy, mesophyll cells use PEPcase to form 4-carbon OAA, avoiding photorespiration.',
        explanationHi:
          'C3 पादपों में प्रथम स्थायी उत्पाद 3-कार्बन PGA है। गन्ना व मक्का जैसे C4 पादपों में क्रांज़ शारीर पाई जाती है और प्रकाश-श्वसन (Photorespiration) नहीं होता।',
        keyFactEn: 'C4 plants are twice as efficient in fixing CO2 and tolerate higher temperatures without photorespiration loss.',
        keyFactHi: 'C4 पौधों में PEPcase द्वारा CO2 स्थिरीकरण होने से उत्पादकता अधिक होती है।',
        exampleEn: 'Bundle sheath chloroplasts in C4 leaves are rich in RuBisCO and lack grana.',
        exampleHi: 'केल्विन चक्र के प्रति CO2 अणु स्थिरीकरण में 3 ATP और 2 NADPH खर्च होते हैं।',
        distractorsEn: [
          'C3 plants exhibit zero photorespiration at high heat.',
          'First stable product in C4 pathway is 3-PGA.',
          'RuBisCO is absent in C4 plants.',
        ],
        distractorsHi: [
          'C4 पौधों में प्रकाश-श्वसन सर्वाधिक होता है।',
          'C3 चक्र में प्रथम उत्पाद ऑक्सैलोऐसीटिक अम्ल है।',
          'क्रांज़ शारीर केवल जलीय शैवाल में मिलती है।',
        ],
      },
      {
        titleEn: 'Glycolysis, Krebs Cycle & RQ',
        titleHi: 'ग्लाइकोलाइसिस, क्रेब्स चक्र एवं श्वसन गुणांक (RQ)',
        explanationEn:
          'Glycolysis (EMP pathway) occurs in cytoplasm converting 1 glucose (6C) into 2 pyruvate (3C) without O2. Krebs cycle occurs in mitochondrial matrix. RQ = Volume of CO2 evolved / Volume of O2 consumed.',
        explanationHi:
          'ग्लाइकोलाइसिस कोशिकाद्रव्य में ऑक्सीजन की अनुपस्थिति में भी होता है (1 ग्लूकोज़ से 2 पाइरुवेट)। क्रेब्स चक्र माइटोकॉन्ड्रिया के मैट्रिक्स में चलता है।',
        keyFactEn: 'RQ is 1.0 for carbohydrates, ~0.7 for fats, ~0.9 for proteins, and >1 for organic acids.',
        keyFactHi: 'कार्बोहाइड्रेट का श्वसन गुणांक (RQ) 1 तथा वसा का 0.7 होता है।',
        exampleEn: 'Substrate-level phosphorylation yields net 2 ATP + 2 NADH during glycolysis.',
        exampleHi: 'ऑक्सीजन की उपस्थिति में एक ग्लूकोज़ के पूर्ण ऑक्सीकरण से लगभग 38 ATP बनते हैं।',
        distractorsEn: [
          'Glycolysis happens inside mitochondrial cristae.',
          'Carbohydrates have RQ equal to 0.7.',
          'Krebs cycle needs zero NAD+ molecules.',
        ],
        distractorsHi: [
          'ग्लाइकोलाइसिस केवल हरितलवक में होता है।',
          'वसा का RQ मान 1 से अधिक होता है।',
          'क्रेब्स चक्र कोशिकाद्रव्य में संपन्न होता है।',
        ],
      },
      {
        titleEn: 'Plant Growth Regulators (PGRs)',
        titleHi: 'पादप वृद्धि नियामक हार्मोन',
        explanationEn:
          'Auxin (IAA) promotes apical dominance and rooting; Gibberellins induce bolting and stem elongation; Cytokinin delays senescence; Ethylene causes fruit ripening; Abscisic Acid (ABA) induces stomatal closure under stress.',
        explanationHi:
          'ऑक्सिन शीर्ष प्रमुखता व जड़ निर्माण, जिबरेलिन तने की वृद्धि, साइटोकाइनिन कोशिका विभाजन, एथिलीन फल पकाने तथा एब्सिसिक अम्ल (ABA) तनाव में रंध्र बंद करने का कार्य करता है।',
        keyFactEn: 'ABA is known as the Stress Hormone; Ethylene is the only gaseous plant hormone.',
        keyFactHi: 'एब्सिसिक अम्ल को "तनाव हार्मोन" तथा एथिलीन को एकमात्र गैसीय पादप हार्मोन कहते हैं।',
        exampleEn: '2,4-D is a synthetic auxin widely used to eliminate dicot weeds without harming monocot crops.',
        exampleHi: 'चाय की झाड़ियों में शीर्ष कलिका काटकर साइटोकाइनिन/पार्श्व शाखा वृद्धि बढ़ाई जाती है।',
        distractorsEn: [
          'Auxin speeds up premature leaf fall in mature crops.',
          'Gibberellins act strictly as stomatal closing agents.',
          'Cytokinin is a gaseous ripening agent.',
        ],
        distractorsHi: [
          'एब्सिसिक अम्ल बीजों के अंकुरण को तेजी से बढ़ाता है।',
          'एथिलीन एक ठोस खनिज लवण है।',
          'ऑक्सिन मुख्यतः फल पकाने वाला गैस हार्मोन है।',
        ],
      },
    ],
    formulas: [
      { expr: 'RQ = Volume of CO2 evolved / Volume of O2 consumed', meaningEn: 'Carbohydrates = 1.0 | Fats = 0.7 | Proteins = 0.9', meaningHi: 'श्वसन गुणांक सूत्र व विभिन्न पदार्थों के मान' },
      { expr: '1 Glucose → 2 Pyruvate + 2 ATP + 2 NADH (Glycolysis)', meaningEn: 'Universal cytoplasmic anaerobic/aerobic first pathway', meaningHi: 'ग्लाइकोलाइसिस की शुद्ध ऊर्जा लब्धि' },
      { expr: 'Calvin Cycle per Glucose: 6 CO2 + 18 ATP + 12 NADPH', meaningEn: 'Dark reaction ATP/NADPH budget', meaningHi: 'एक ग्लूकोज़ निर्माण हेतु केल्विन चक्र ऊर्जा खपत' },
    ],
    commonMistakesEn: [
      'Confusing DNA content doubling (2C→4C) with chromosome count doubling in S phase.',
      'Placing crossing over in Zygotene instead of Pachytene.',
      'Forgetting that bundle sheath cells in C4 plants lack grana.',
    ],
    commonMistakesHi: [
      'S-प्रावस्था में DNA की मात्रा के साथ गुणसूत्र संख्या को भी दोगुना लिख देना।',
      'जीन विनिमय (Crossing over) को जाइगोटीन में लिख देना (सही: पैकीटीन)।',
      'ABA और एथिलीन के मुख्य कार्यों को आपस में बदल देना।',
    ],
    topperTipEn: 'Draw crisp labelled diagrams of Meiosis Pachytene chiasmata and Kranz Anatomy to get full marks in 5M answers.',
    topperTipHi: 'जीव विज्ञान में क्रांज़ शारीर और कोशिका चक्र का नामांकित चित्र बनाने से पूरे अंक सुनिश्चित होते हैं।',
    directMcqs: [
      {
        qEn: 'During which sub-stage of Prophase I does crossing over take place?',
        qHi: 'अर्धसूत्री विभाजन प्रोफेज-I की किस उप-अवस्था में जीन विनिमय होता है?',
        optsEn: ['Leptotene', 'Zygotene', 'Pachytene', 'Diplotene'],
        optsHi: ['लेप्टोटीन', 'जाइगोटीन', 'पैकीटीन', 'डिप्लोटीन'],
        ansIdx: 2,
        expEn: 'Recombinase-mediated crossing over between non-sister chromatids happens during Pachytene.',
        expHi: 'पैकीटीन अवस्था में रिकॉम्बिनेज़ एंजाइम की सहायता से जीन विनिमय होता है।',
        diff: 'Easy',
      },
      {
        qEn: 'Which plant hormone is known as the "Stress Hormone" causing stomatal closure during drought?',
        qHi: 'सूखे की स्थिति में रंध्र बंद करने के कारण किसे "तनाव हार्मोन" कहा जाता है?',
        optsEn: ['Auxin', 'Gibberellin', 'Cytokinin', 'Abscisic Acid (ABA)'],
        optsHi: ['ऑक्सिन', 'जिबरेलिन', 'साइटोकाइनिन', 'एब्सिसिक अम्ल (ABA)'],
        ansIdx: 3,
        expEn: 'ABA stimulates closure of stomata in epidermis and increases tolerance to abiotic stresses.',
        expHi: 'ABA जल संकट के समय रंध्रों को बंद कर वाष्पोत्सर्जन रोकता है।',
        diff: 'Easy',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Photorespiration is practically absent in C4 plants such as maize and sugarcane.',
        aHi: 'मक्का व गन्ना जैसे C4 पौधों में प्रकाश-श्वसन लगभग अनुपस्थित होता है।',
        rEn: 'C4 plants pump CO2 internally into bundle sheath cells where RuBisCO works at high CO2 concentration.',
        rHi: 'C4 पौधे पूलाच्छद कोशिकाओं में CO2 सांद्रता बढ़ा देते हैं जिससे RuBisCO केवल कार्बोक्सिलेज़ की तरह कार्य करता है।',
        correctType: 0,
        expEn: 'PEPcase concentrates CO2 around RuBisCO inside bundle sheath, suppressing oxygenase activity.',
        expHi: 'उच्च CO2 सांद्रता के कारण RuBisCO ऑक्सीजन से नहीं जुड़ता।',
      },
    ],
    directImpQas: [
      {
        qEn: 'List three differences between C3 and C4 plants.',
        qHi: 'C3 एवं C4 पौधों में तीन प्रमुख अंतर लिखिए।',
        aEn: '1. Kranz anatomy absent in C3, present in C4. 2. Primary acceptor RuBP (5C) in C3 vs PEP (3C) in C4. 3. High photorespiration in C3 vs negligible in C4.',
        aHi: '1. C4 में क्रांज़ शारीर होती है, C3 में नहीं। 2. C3 में प्रथम उत्पाद 3-PGA व C4 में OAA है। 3. C4 में प्रकाश-श्वसन नहीं होता।',
        marks: 3,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2024,
        qEn: 'Why is the S-phase of interphase critical? How does DNA content change if initial DNA is 2C?',
        qHi: 'कोशिका चक्र की S-प्रावस्था क्यों महत्वपूर्ण है? इसमें 2C DNA में क्या परिवर्तन होता है?',
        aEn: 'DNA synthesis and centriole duplication occur in S-phase; DNA increases from 2C to 4C while chromosome number remains constant.',
        aHi: 'S-प्रावस्था में DNA प्रतिकृति द्वारा मात्रा 2C से 4C हो जाती है पर गुणसूत्र संख्या अपरिवर्तित रहती है।',
        marks: 3,
      },
    ],
  },
  {
    id: 'pack-c11-sci-cs',
    classNum: 11,
    stream: 'Science',
    board: 'All Boards',
    subject: 'Computer Science',
    chapterNumber: 1,
    title: 'Computer Systems, Number Systems & Python Data Structures',
    titleHi: 'कंप्यूटर प्रणाली, संख्या पद्धति एवं पायथन डेटा संरचनाएँ',
    summaryEn:
      'Class 11 Computer Science / IP: Binary/Octal/Hex conversion, Boolean Logic Gates & De Morgan laws, Python Flow Control, Strings, Lists, Tuples & Dictionaries.',
    summaryHi:
      'कक्षा 11 कंप्यूटर विज्ञान: बाइनरी-हेक्साडेसिमल रूपांतरण, बूलियन लॉजिक गेट्स, डी-मॉर्गन नियम तथा पायथन स्ट्रिंग, लिस्ट, टपल व डिक्शनरी।',
    weightageMeta: '35 Marks across Class 11 Annual Computer Science Papers',
    concepts: [
      {
        titleEn: 'Number Conversions: Binary, Octal, Decimal, Hex',
        titleHi: 'संख्या पद्धति रूपांतरण (बाइनरी, ऑक्टल, हेक्साडेसिमल)',
        explanationEn:
          'Computers store data in Binary (base 2). Decimal to binary divides repeatedly by 2 taking remainders upwards. Hexadecimal (base 16: 0–9, A–F) maps neatly in 4-bit nibbles.',
        explanationHi:
          'बाइनरी (आधार 2) से हेक्साडेसिमल (आधार 16) में बदलने के लिए 4-बिट के समूह बनते हैं और ऑक्टल (आधार 8) के लिए 3-बिट के समूह बनते हैं।',
        keyFactEn: '(25)₁₀ = (11001)₂ = (31)₈ = (19)₁₆.',
        keyFactHi: 'हेक्साडेसिमल में A=10, B=11, C=12, D=13, E=14 और F=15 होता है।',
        exampleEn: 'Convert (101110)₂ to Hex: Group from right as 0010 1110 → 2 and E → (2E)₁₆.',
        exampleHi: '(1010)₂ का दशमलव मान = 1×8 + 0×4 + 1×2 + 0×1 = 10 = (A)₁₆।',
        distractorsEn: [
          'Octal digits range from 0 to 8.',
          'Each Hex digit corresponds to 3 binary bits.',
          '(15)₁₀ in hexadecimal is represented as G.',
        ],
        distractorsHi: [
          'ऑक्टल संख्या में अंक 8 और 9 भी आते हैं।',
          'एक हेक्साडेसिमल अंक 3 बिट के बराबर होता है।',
          'हेक्साडेसिमल में 12 को C के बजाय B लिखते हैं।',
        ],
      },
      {
        titleEn: 'Logic Gates & De Morgan’s Laws',
        titleHi: 'लॉजिक गेट्स एवं डी-मॉर्गन के नियम',
        explanationEn:
          'AND gives 1 iff all inputs are 1; OR gives 1 if any input is 1; NOT inverts; NAND & NOR are Universal Gates. De Morgan: (A + B)\' = A\' · B\' and (A · B)\' = A\' + B\'.',
        explanationHi:
          'NAND और NOR को सार्वत्रिक (Universal) गेट कहते हैं क्योंकि इनसे कोई भी अन्य गेट बनाया जा सकता है। डी-मॉर्गन नियम से जोड़-गुणा का पूरक उलट जाता है।',
        keyFactEn: 'XOR outputs 1 only when its two inputs differ (A ≠ B).',
        keyFactHi: 'XOR गेट दोनों इनपुट असमान होने पर ही 1 आउटपुट देता है।',
        exampleEn: 'By De Morgan Law: NOT(A OR B) = (NOT A) AND (NOT B).',
        exampleHi: '(X · Y)\' बराबर X\' + Y\' होता है।',
        distractorsEn: [
          '(A + B)\' equals A\' + B\'.',
          'AND gate is classified as a Universal Gate.',
          'XOR outputs 1 when both inputs are 1.',
        ],
        distractorsHi: [
          '(A + B)\' बराबर A\' + B\' होता है।',
          'OR गेट को सार्वत्रिक गेट कहा जाता है।',
          'दोनों इनपुट 1 होने पर XOR 1 देता है।',
        ],
      },
      {
        titleEn: 'Python Lists vs Tuples vs Dictionaries',
        titleHi: 'पायथन List, Tuple एवं Dictionary अंतर',
        explanationEn:
          'Lists [] are ordered and mutable (append, pop, sort). Tuples () are ordered and immutable. Dictionaries {k: v} store unordered/insertion-ordered key-value pairs where keys must be immutable and unique.',
        explanationHi:
          'List परिवर्तनीय [] है, Tuple अपरिवर्तनीय () है तथा Dictionary {} कुंजी-मान (key: value) जोड़ों में डेटा रखती है जहाँ कुंजी अद्वितीय होना अनिवार्य है।',
        keyFactEn: 'List slicing L[start:stop:step] creates a shallow copy; L[::-1] reverses any sequence cleanly.',
        keyFactHi: 'L[::-1] किसी भी स्ट्रिंग, लिस्ट या टपल को उल्टा (Reverse) कर देता है।',
        exampleEn: 'd = {"phy": 92, "chem": 89}; d.get("math", 0) safely returns 0 without KeyError.',
        exampleHi: 'a = (10,) एकल-तत्व (Single-element) टपल बनाने का सही तरीका है।',
        distractorsEn: [
          'Tuple (5) without comma is a tuple type.',
          'Dictionary keys can be Python lists.',
          'list.sort() returns a brand new sorted list leaving original unchanged.',
        ],
        distractorsHi: [
          'Dictionary की key के रूप में List का उपयोग हो सकता है।',
          '(5) बिना कॉमा के भी Tuple ही होता है।',
          'Tuple में append() मेथड काम करता है।',
        ],
      },
      {
        titleEn: 'String Manipulation & Built-in Methods',
        titleHi: 'स्ट्रिंग स्लाइसिंग एवं मुख्य फंक्शन्स',
        explanationEn:
          'Strings in Python are immutable sequences supporting positive (0..n-1) and negative (-n..-1) indexing. Common methods: split(), join(), upper(), isdigit(), count().',
        explanationHi:
          'पायथन स्ट्रिंग अपरिवर्तनीय (Immutable) होती है। नकारात्मक इंडेक्स -1 अंतिम अक्षर को दर्शाता है।',
        keyFactEn: 'Attempting s[0] = "A" raises TypeError because Python strings cannot be modified in-place.',
        keyFactHi: 's[0] = "X" लिखने पर TypeError आता है क्योंकि स्ट्रिंग बदली नहीं जा सकती।',
        exampleEn: '"CBSE Board".split() returns ["CBSE", "Board"]; "-".join(["11", "Sci"]) gives "11-Sci".',
        exampleHi: '"INDIA"[1:4] का आउटपुट "NDI" होगा।',
        distractorsEn: [
          's[0] = "a" modifies the string in-place.',
          '"ABC".split() raises error without separator.',
          'Negative index -1 accesses the first character.',
        ],
        distractorsHi: [
          'इंडेक्स -1 स्ट्रिंग के पहले अक्षर को दिखाता है।',
          'स्ट्रिंग सीधे इंडेक्स से बदली जा सकती है।',
          'join() केवल संख्याओं को जोड़ता है।',
        ],
      },
      {
        titleEn: 'Iteration Loops, Break, Continue & Nesting',
        titleHi: 'पायथन लूप्स — for, while, break व continue',
        explanationEn:
          'break terminates the innermost loop immediately; continue skips the current iteration and jumps to the next cycle. An optional loop "else" block executes only if loop completes normally without break.',
        explanationHi:
          'break लूप को तुरंत समाप्त करता है, जबकि continue वर्तमान चक्र को छोड़कर अगले चक्र पर जाता है।',
        keyFactEn: 'Loop else block runs ONLY when the loop did not exit via a break statement.',
        keyFactHi: 'यदि लूप break से समाप्त न हो तभी उसका else ब्लॉक चलता है।',
        exampleEn: 'Prime checker uses loop-else: break if divisible, else print "Prime".',
        exampleHi: 'नेस्टेड लूप का उपयोग पैटर्न प्रिंटिंग व बबल सॉर्ट में होता है।',
        distractorsEn: [
          'continue exits the entire function immediately.',
          'Loop else runs only when break is executed.',
          'while loops always run at least once regardless of condition.',
        ],
        distractorsHi: [
          'continue पूरे लूप को हमेशा के लिए बंद कर देता है।',
          'break होने पर ही else ब्लॉक चलता है।',
          'while लूप बिना शर्त जाँचे एक बार अवश्य चलता है।',
        ],
      },
      {
        titleEn: 'ASCII vs UTF-8 Character Encoding',
        titleHi: 'ASCII बनाम Unicode (UTF-8) एन्कोडिंग',
        explanationEn:
          'ASCII uses 7 bits (128 English characters: "A"=65, "a"=97, "0"=48). Unicode UTF-8 supports over a million characters including Devanagari (Hindi) and global scripts cleanly.',
        explanationHi:
          'ASCII केवल 128 अंग्रेजी अक्षरों का समर्थन करता है ("A"=65, "a"=97), जबकि UTF-8 हिंदी देवनागरी सहित विश्व की सभी लिपियों को संभालता है।',
        keyFactEn: 'In Python, ord("A") returns 65 and chr(97) returns "a".',
        keyFactHi: 'ord() अक्षर का कोड और chr() कोड का अक्षर लौटाता है।',
        exampleEn: 'Difference between lowercase and uppercase ASCII code is always +32.',
        exampleHi: '1 KB = 1024 Bytes तथा 1 MB = 1024 KB होता है।',
        distractorsEn: [
          'ASCII assigns code 97 to uppercase "A".',
          'UTF-8 cannot represent Devanagari Hindi script.',
          '1 Kilobyte equals exactly 512 bits.',
        ],
        distractorsHi: [
          'अंग्रेजी बड़े "A" का ASCII मान 97 होता है।',
          'ASCII में सभी भारतीय भाषाएँ शामिल हैं।',
          '1 बाइट में 16 बिट होते हैं।',
        ],
      },
    ],
    formulas: [
      { expr: 'De Morgan: (A + B)\' = A\' · B\'  |  (A · B)\' = A\' + B\'', meaningEn: 'Simplifying Boolean expressions & logic circuits', meaningHi: 'बूलियन व्यंजक सरल करने के प्रमुख नियम' },
      { expr: 'Slicing: seq[start : stop : step] (stop excluded)', meaningEn: 'List, Tuple & String sub-sequence extraction', meaningHi: 'स्लाइसिंग में stop इंडेक्स शामिल नहीं होता' },
      { expr: 'ASCII Anchors: "0"=48 | "A"=65 | "a"=97', meaningEn: 'Character comparisons and ord()/chr() outputs', meaningHi: 'प्रमुख ASCII कोड मान' },
    ],
    commonMistakesEn: [
      'Creating a 1-item tuple as (10) instead of (10,) — Python evaluates (10) as integer.',
      'Forgetting that dictionary keys cannot be lists (unhashable type).',
      'Misreading 4-bit grouping direction during Binary-to-Hex conversion (always group from RIGHT to LEFT).',
    ],
    commonMistakesHi: [
      'एक तत्व वाला टपल (10,) के बजाय (10) लिखना।',
      'बाइनरी से हेक्साडेसिमल बनाते समय दाएँ के बजाय बाएँ से 4-बिट समूह बनाना।',
      'स्लाइसिंग में अंतिम इंडेक्स (stop) को भी आउटपुट में शामिल मान लेना।',
    ],
    topperTipEn: 'Trace Python output questions line-by-line in a neat variable dry-run table before writing final output.',
    topperTipHi: 'पायथन आउटपुट प्रश्नों में प्रत्येक लूप चरण के वेरिएबल मान किनारे तालिका में लिखकर जाँचें।',
    directMcqs: [
      {
        qEn: 'What is the hexadecimal equivalent of binary (11011010)₂?',
        qHi: 'बाइनरी संख्या (11011010)₂ का हेक्साडेसिमल मान क्या होगा?',
        optsEn: ['CA', 'DA', 'DB', 'E9'],
        optsHi: ['CA', 'DA', 'DB', 'E9'],
        ansIdx: 1,
        expEn: 'Split into 4-bit nibbles from right: 1101 (=13=D) and 1010 (=10=A) → DA.',
        expHi: 'दाएँ से 4-बिट समूह: 1101 (13=D) और 1010 (10=A) ⇒ DA।',
        diff: 'Medium',
      },
      {
        qEn: 'What will be printed by: x = (50) ; print(type(x)) in Python?',
        qHi: 'पायथन में x = (50); print(type(x)) का आउटपुट क्या होगा?',
        optsEn: ["<class 'tuple'>", "<class 'list'>", "<class 'int'>", 'SyntaxError'],
        optsHi: ["<class 'tuple'>", "<class 'list'>", "<class 'int'>", 'SyntaxError'],
        ansIdx: 2,
        expEn: 'Without a trailing comma, (50) is evaluated as an integer. A single-element tuple requires (50,).',
        expHi: 'कॉमा के बिना (50) साधारण int माना जाता है; टपल के लिए (50,) आवश्यक है।',
        diff: 'Medium',
      },
    ],
    assertionReasons: [
      {
        aEn: 'NAND and NOR gates are called Universal Gates.',
        aHi: 'NAND और NOR गेट्स को सार्वत्रिक (Universal) गेट कहा जाता है।',
        rEn: 'Any Boolean function (NOT, AND, OR, XOR) can be constructed using only NAND or only NOR gates.',
        rHi: 'केवल NAND या केवल NOR गेट की सहायता से सभी अन्य तार्किक गेट निर्मित किए जा सकते हैं।',
        correctType: 0,
        expEn: 'Universality allows chip makers to fabricate complete digital circuits with a single gate type.',
        expHi: 'इनसे किसी भी बूलियन सर्किट का निर्माण संभव है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Differentiate between Python List and Tuple with examples.',
        qHi: 'पायथन में List और Tuple के बीच तीन अंतर उदाहरण सहित लिखिए।',
        aEn: '1. Lists use [] and are mutable; Tuples use () and are immutable. 2. Lists allow append()/remove() whereas Tuples do not. 3. Tuples consume less memory and can serve as dictionary keys when elements are immutable.',
        aHi: '1. List [] परिवर्तनीय है जबकि Tuple () अपरिवर्तनीय है। 2. Tuple तेज़ और कम मेमोरी लेता है। 3. Tuple dictionary key बन सकता है।',
        marks: 3,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2024,
        qEn: 'Apply De Morgan’s Theorem to simplify (A + B\')\' · (C\' + D)\'.',
        qHi: 'डी-मॉर्गन प्रमेय का उपयोग कर (A + B\')\' सरल कीजिए और सत्य सारणी बनाइए।',
        aEn: '(A + B\')\' = A\' · (B\')\' = A\' · B.',
        aHi: 'डी-मॉर्गन नियम से (A + B\')\' = A\' · B प्राप्त होता है।',
        marks: 2,
      },
    ],
  },
  {
    id: 'pack-c11-comm-econ',
    classNum: 11,
    stream: 'Commerce',
    board: 'All Boards',
    subject: 'Economics',
    chapterNumber: 1,
    title: 'Consumer Equilibrium, Demand Elasticity & Statistics Mean/Median',
    titleHi: 'उपभोक्ता संतुलन, माँग की लोच एवं सांख्यिकी (माध्य, माध्यिका)',
    summaryEn:
      'Class 11 Commerce Microeconomics & Statistics: PPC, Marginal Utility (MU), Indifference Curves, Elasticity of Demand, and Arithmetic Mean / Median / Standard Deviation.',
    summaryHi:
      'कक्षा 11 अर्थशास्त्र (व्यष्टि एवं सांख्यिकी): उत्पादन संभावना वक्र (PPC), सीमांत उपयोगिता, उदासीनता वक्र, माँग की कीमत लोच व केंद्रीय प्रवृत्ति की माप।',
    weightageMeta: '35 Marks in Class 11 Commerce Board & State Economics Exams',
    concepts: [
      {
        titleEn: 'Production Possibility Curve (PPC) & Opportunity Cost',
        titleHi: 'उत्पादन संभावना वक्र (PPC) एवं अवसर लागत',
        explanationEn:
          'PPC shows combinations of two goods an economy can produce using given resources and technology fully and efficiently. It slopes downward and is concave to origin due to increasing Marginal Opportunity Cost (MOC).',
        explanationHi:
          'PPC दिए गए संसाधनों व तकनीक के पूर्ण उपयोग से दो वस्तुओं के संभावित उत्पादन संयोग दिखाता है। बढ़ती सीमांत अवसर लागत के कारण यह मूल बिंदु की ओर नतोदर (Concave) होता है।',
        keyFactEn: 'Points inside PPC represent underutilization of resources; outward shift occurs due to growth of resources or better technology.',
        keyFactHi: 'PPC के अंदर स्थित बिंदु संसाधनों के अपूर्ण उपयोग को दर्शाते हैं।',
        exampleEn: 'Skill India training shifts the PPC rightward/outward because human capital productivity increases.',
        exampleHi: 'नई तकनीक या प्रशिक्षण कार्यक्रम आने पर PPC दाईं ओर खिसकता है।',
        distractorsEn: [
          'PPC is convex to origin when MOC rises.',
          'Points inside PPC signify impossible production targets.',
          'Opportunity cost means total explicit cash spent.',
        ],
        distractorsHi: [
          'बढ़ती अवसर लागत होने पर PPC उन्नतोदर (Convex) होता है।',
          'PPC के अंदर के बिंदु अप्राप्य होते हैं।',
          'संसाधन घटने पर PPC दाईं ओर खिसकता है।',
        ],
      },
      {
        titleEn: 'Law of Diminishing Marginal Utility & Equilibrium',
        titleHi: 'सीमांत उपयोगिता ह्रास नियम एवं उपभोक्ता संतुलन',
        explanationEn:
          'As a consumer consumes more units of a commodity continuously, MU derived from each successive unit falls. One-commodity equilibrium occurs when MUₓ / Pₓ = MUₘ (or MU in ₹ equals Price).',
        explanationHi:
          'एक ही वस्तु की उत्तरोत्तर इकाइयों के उपभोग से प्रत्येक अगली इकाई से मिलने वाली सीमांत उपयोगिता (MU) घटती जाती है। एक वस्तु की स्थिति में संतुलन MUₓ = Pₓ पर होता है।',
        keyFactEn: 'Total Utility (TU) is maximum when Marginal Utility (MU) becomes ZERO.',
        keyFactHi: 'जब सीमांत उपयोगिता (MU) शून्य होती है तब कुल उपयोगिता (TU) अधिकतम होती है।',
        exampleEn: 'If MU = 20 utils, MU of ₹1 = 2 utils, and Price = ₹10: MU in ₹ = 20/2 = ₹10 = Price (Equilibrium).',
        exampleHi: 'यदि MU ऋणत्मक हो जाए तो TU घटने लगती है।',
        distractorsEn: [
          'TU keeps increasing even when MU is negative.',
          'Consumer equilibrium occurs where MU is zero for expensive goods.',
          'TU equals zero when MU is maximum.',
        ],
        distractorsHi: [
          'MU ऋणात्मक होने पर भी कुल उपयोगिता बढ़ती रहती है।',
          'जब MU अधिकतम होती है तब TU शून्य होती है।',
          'दो वस्तुओं के संतुलन में MUx / Px > MUy / Py होना चाहिए।',
        ],
      },
      {
        titleEn: 'Indifference Curve (IC) & Budget Line',
        titleHi: 'उदासीनता वक्र (IC) एवं बजट रेखा',
        explanationEn:
          'An Indifference Curve represents bundles of two goods providing equal satisfaction. It is convex to origin due to diminishing Marginal Rate of Substitution (MRS).',
        explanationHi:
          'उदासीनता वक्र पर स्थित सभी संयोग समान संतुष्टि देते हैं। घटती प्रतिस्थापन की सीमांत दर (MRS) के कारण यह मूल बिंदु की ओर उन्नतोदर (Convex) होता है।',
        keyFactEn: 'Consumer reaches ordinal equilibrium where Budget Line is tangent to highest possible IC: MRSₓᵧ = Pₓ / Pᵧ.',
        keyFactHi: 'संतुलन बिंदु पर बजट रेखा उदासीनता वक्र को स्पर्श करती है: MRSₓᵧ = Pₓ / Pᵧ।',
        exampleEn: 'Two indifference curves can NEVER intersect each other because higher IC always shows greater satisfaction.',
        exampleHi: 'दो उदासीनता वक्र कभी एक-दूसरे को नहीं काट सकते।',
        distractorsEn: [
          'Two indifference curves intersect at consumer equilibrium.',
          'Indifference curve is concave to origin.',
          'Lower IC gives higher satisfaction than upper IC.',
        ],
        distractorsHi: [
          'दो उदासीनता वक्र संतुलन बिंदु पर अवश्य काटते हैं।',
          'उदासीनता वक्र मूल बिंदु की ओर नतोदर होता है।',
          'निचला IC अधिक संतुष्टि दर्शाता है।',
        ],
      },
      {
        titleEn: 'Price Elasticity of Demand (Ed)',
        titleHi: 'माँग की कीमत लोच एवं माप विधियाँ',
        explanationEn:
          'Ed = (-) (% Change in Quantity Demanded) / (% Change in Price) = (-) (ΔQ/ΔP) × (P/Q). Ed > 1 is elastic (luxuries), Ed < 1 is inelastic (necessities/salt), Ed = ∞ is perfectly elastic.',
        explanationHi:
          'माँग की लोच Ed = (-) (ΔQ/ΔP) × (P/Q)। अनिवार्य वस्तुओं (नमक/दवा) की माँग बेलोचदार (Ed < 1) तथा विलासिता वस्तुओं की लोचदार (Ed > 1) होती है।',
        keyFactEn: 'More available close substitutes mean higher Price Elasticity of Demand.',
        keyFactHi: 'जितने अधिक स्थानापन्न उपलब्ध होंगे, माँग की लोच उतनी ही अधिक होगी।',
        exampleEn: 'If price drops from ₹10 to ₹8 (-20%) and quantity rises from 100 to 130 (+30%), Ed = 30/20 = 1.5 (Elastic).',
        exampleHi: 'पूर्णतः बेलोचदार (Ed = 0) माँग वक्र Y-अक्ष के समानांतर ऊर्ध्वाधर रेखा होता है।',
        distractorsEn: [
          'Necessities like medicines have elastic demand (Ed > 1).',
          'Perfectly elastic demand curve is vertical.',
          'Total expenditure rises when price falls for inelastic demand.',
        ],
        distractorsHi: [
          'दवाइयों व नमक की माँग अत्यधिक लोचदार होती है।',
          'पूर्णतः लोचदार माँग वक्र ऊर्ध्वाधर रेखा होती है।',
          'अधिक स्थानापन्न होने पर माँग बेलोचदार हो जाती है।',
        ],
      },
      {
        titleEn: 'Statistics: Mean, Median & Mode',
        titleHi: 'सांख्यिकी — माध्य, माध्यिका एवं बहुलक',
        explanationEn:
          'Arithmetic Mean (x̄ = Σfx / N) is affected by extreme values, whereas Median is positional middle value unaffected by outliers. Mode is most frequent value. Empirical rule: Mode = 3 Median - 2 Mean.',
        explanationHi:
          'समांतर माध्य चरम मूल्यों से प्रभावित होता है, जबकि माध्यिका स्थिति-आधारित माप है। संबंध सूत्र: बहुलक = 3 माध्यिका - 2 माध्य।',
        keyFactEn: 'Sum of deviations from Arithmetic Mean Σ(x - x̄) is always strictly ZERO.',
        keyFactHi: 'समांतर माध्य से लिए गए विचलनों का योग सदैव शून्य होता है।',
        exampleEn: 'If Mean = 20 and Median = 22, then Mode = 3(22) - 2(20) = 66 - 40 = 26.',
        exampleHi: 'माध्यिका ग्राफ़ीय रूप से ओजाइव (Ogive) वक्र द्वारा और बहुलक आयतचित्र (Histogram) द्वारा ज्ञात किया जाता है।',
        distractorsEn: [
          'Sum of deviations from Mean equals 1.',
          'Mean = 3 Median - 2 Mode.',
          'Median is heavily distorted by one extreme outlier.',
        ],
        distractorsHi: [
          'माध्य से विचलनों का योग 1 होता है।',
          'बहुलक ओजाइव वक्र से ज्ञात किया जाता है।',
          'बहुलक = 2 माध्यिका - 3 माध्य होता है।',
        ],
      },
      {
        titleEn: 'Correlation (Karl Pearson & Spearman)',
        titleHi: 'सहसंबंध — कार्ल पियर्सन एवं स्पीयरमैन गुणांक',
        explanationEn:
          'Correlation coefficient r ranges strictly between -1 and +1. r = +1 shows perfect positive relation, r = -1 perfect negative, and r = 0 no linear relation.',
        explanationHi:
          'सहसंबंध गुणांक (r) का मान सदैव -1 और +1 के बीच होता है। कार्ल पियर्सन का गुणांक मूल और पैमाने के परिवर्तन से स्वतंत्र होता है।',
        keyFactEn: 'Spearman Rank Correlation uses R = 1 - [6 ΣD² / (N³ - N)].',
        keyFactHi: 'स्पीयरमैन कोटि सहसंबंध गुणात्मक डेटा (जैसे सौंदर्य, ईमानदारी) के लिए श्रेष्ठ है।',
        exampleEn: 'Since r is unit-free, changing ₹ to paise or kg to grams does not alter correlation r.',
        exampleHi: 'यदि सभी D = 0 हों तो कोटि सहसंबंध R = +1 होगा।',
        distractorsEn: [
          'Correlation coefficient r can reach +2.5 for strong trends.',
          'Karl Pearson r changes when values are multiplied by 10.',
          'Spearman formula requires continuous ratio variables only.',
        ],
        distractorsHi: [
          'सहसंबंध गुणांक का मान 2.5 या -3 भी हो सकता है।',
          'इकाइयाँ बदलने पर कार्ल पियर्सन सहसंबंध बदल जाता है।',
          'r = 0 का अर्थ पूर्ण ऋणात्मक सहसंबंध है।',
        ],
      },
    ],
    formulas: [
      { expr: 'Ed = (-) (ΔQ / ΔP) × (P / Q)', meaningEn: 'Percentage/Proportionate Price Elasticity of Demand', meaningHi: 'माँग की कीमत लोच गणना सूत्र' },
      { expr: 'Consumer Equilibrium: MRSₓᵧ = Pₓ / Pᵧ  |  MUₓ / Pₓ = MUᵧ / Pᵧ', meaningEn: 'Ordinal and Cardinal equilibrium conditions', meaningHi: 'क्रमवाचक व गणनावाचक संतुलन शर्तें' },
      { expr: 'Mode = 3 Median − 2 Mean', meaningEn: 'Empirical relationship among averages', meaningHi: 'माध्य, माध्यिका और बहुलक का संबंध सूत्र' },
      { expr: 'Spearman R = 1 − [6 ΣD² / (N³ − N)]', meaningEn: 'Rank correlation coefficient (when ranks untied)', meaningHi: 'स्पीयरमैन कोटि अंतर सहसंबंध सूत्र' },
    ],
    commonMistakesEn: [
      'Using negative sign incorrectly inside Elasticity answers (state Ed = 1.5 rather than letting inverse sign cause confusion).',
      'Saying Indifference Curve is concave instead of convex.',
      'Forgetting cumulative frequency (cf) precedes the median class inside Median formula.',
    ],
    commonMistakesHi: [
      'माँग की लोच में ऋणात्मक चिह्न का उल्टा अर्थ निकाल लेना।',
      'उदासीनता वक्र को नतोदर (Concave) लिख देना (सही: उन्नतोदर/Convex)।',
      'माध्यिका सूत्र में माध्यिका वर्ग के ठीक पहले वाली संचयी बारंबारता (cf) की जगह उसी वर्ग की cf रख देना।',
    ],
    topperTipEn: 'Label both axes clearly (Good X / Good Y or Price / Quantity) on every Microeconomics diagram.',
    topperTipHi: 'व्यष्टि अर्थशास्त्र के प्रत्येक रेखाचित्र में दोनों अक्षों और संतुलन बिंदु E को स्पष्ट नामांकित करें।',
    directMcqs: [
      {
        qEn: 'When Marginal Utility (MU) becomes zero, Total Utility (TU) is:',
        qHi: 'जब सीमांत उपयोगिता (MU) शून्य हो जाती है, तब कुल उपयोगिता (TU) क्या होती है?',
        optsEn: ['Zero', 'Minimum', 'Maximum', 'Negative'],
        optsHi: ['शून्य', 'न्यूनतम', 'अधिकतम', 'ऋणात्मक'],
        ansIdx: 2,
        expEn: 'TU increases at a diminishing rate while MU > 0, reaches its peak at MU = 0, and drops when MU < 0.',
        expHi: 'MU = 0 होने पर कुल उपयोगिता अपने उच्चतम (संतृप्ति) बिंदु पर होती है।',
        diff: 'Easy',
      },
      {
        qEn: 'Which diagram is used to determine Median graphically?',
        qHi: 'माध्यिका (Median) को ग्राफ़ द्वारा ज्ञात करने के लिए किस वक्र का उपयोग होता है?',
        optsEn: ['Histogram', 'Frequency Polygon', 'Ogive (Cumulative Frequency Curve)', 'Bar Diagram'],
        optsHi: ['आयतचित्र', 'आवृत्ति बहुभुज', 'ओजाइव (संचयी बारंबारता वक्र)', 'दंड आरेख'],
        ansIdx: 2,
        expEn: 'Intersection of "Less than" and "More than" Ogives projected onto X-axis locates the exact Median.',
        expHi: '"से कम" और "से अधिक" ओजाइव वक्रों के कटान बिंदु से माध्यिका ज्ञात होती है।',
        diff: 'Medium',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Two Indifference Curves can never intersect each other.',
        aHi: 'दो उदासीनता वक्र कभी एक-दूसरे को नहीं काट सकते।',
        rEn: 'If they intersected, the common bundle would yield two inconsistent levels of satisfaction simultaneously.',
        rHi: 'यदि वे काटेंगे तो एक ही संयोग दो असमान संतुष्टि स्तर दर्शाएगा जो असंभव है।',
        correctType: 0,
        expEn: 'By transitivity and monotonicity assumptions, higher IC strictly dominates lower IC everywhere.',
        expHi: 'ऊपरी उदासीनता वक्र सदैव अधिक संतुष्टि देता है, अतः प्रतिच्छेदन असंगत है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Explain why PPC is concave to the origin.',
        qHi: 'उत्पादन संभावना वक्र (PPC) मूल बिंदु की ओर नतोदर (Concave) क्यों होता है?',
        aEn: 'PPC is concave because of increasing Marginal Opportunity Cost (MOC): shifting resources from Good Y to Good X sacrifices progressively more units of Y since resources are not equally efficient in all uses.',
        aHi: 'संसाधन सभी प्रयोगों में समान कुशल नहीं होते; अतः एक वस्तु का उत्पादन बढ़ाने पर दूसरी वस्तु का त्याग (सीमांत अवसर लागत) बढ़ता जाता है।',
        marks: 3,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2024,
        qEn: 'Price falls from ₹10 to ₹8 and quantity demanded rises from 100 to 125 units. Calculate Price Elasticity of Demand.',
        qHi: 'कीमत ₹10 से घटकर ₹8 होने पर माँग 100 से बढ़कर 125 इकाई हो जाती है। माँग की कीमत लोच निकालें।',
        aEn: 'ΔP = -2, ΔQ = +25. Ed = (-) (25/-2) × (10/100) = 1.25 (Elastic Demand).',
        aHi: 'Ed = (-) (25 / -2) × (10 / 100) = 1.25 (इकाई से अधिक लोचदार माँग)।',
        marks: 3,
      },
    ],
  },
  {
    id: 'pack-c11-arts-geo',
    classNum: 11,
    stream: 'Arts',
    board: 'All Boards',
    subject: 'Geography',
    chapterNumber: 1,
    title: 'Earth’s Interior, Plate Tectonics & Indian Physiography',
    titleHi: 'पृथ्वी की आंतरिक संरचना, प्लेट विवर्तनिकी एवं भारत का भौतिक स्वरूप',
    summaryEn:
      'Class 11 Arts Geography (Physical + India): Crust/Mantle/Core, P & S seismic waves, Wegener’s Continental Drift, Plate Boundaries, Himalayas & Northern Plains.',
    summaryHi:
      'कक्षा 11 भूगोल: भूकंपीय तरंगें, महाद्वीपीय विस्थापन, प्लेट विवर्तनिकी, हिमालय व भारत के प्रमुख भू-आकृतिक प्रदेश।',
    weightageMeta: '30 Marks across CBSE, JAC, BSEB & UP Board Arts Geography Exams',
    concepts: [
      {
        titleEn: 'Interior of the Earth & Discontinuities',
        titleHi: 'पृथ्वी की आंतरिक परतें एवं असांतत्य (Discontinuities)',
        explanationEn:
          'Earth has three concentric layers: Crust (SiAl/SiMa), Mantle (reaching 2900 km; Asthenosphere is source of magma), and Core (NiFe — liquid outer core, solid inner core).',
        explanationHi:
          'पृथ्वी की तीन परतें हैं: भूपर्पटी (Crust), मेंटल (Mantle — 2900 किमी तक) व क्रोड (Core — निकेल व लोहा, बाह्य क्रोड तरल और आंतरिक ठोस)।',
        keyFactEn: 'Mohorovicic (Moho) discontinuity separates Crust from Mantle; Gutenberg separates Mantle from Outer Core.',
        keyFactHi: 'मोहो असांतत्य भूपर्पटी व मेंटल को तथा गुटेनबर्ग मेंटल व क्रोड को अलग करता है।',
        exampleEn: 'S-waves cannot travel through liquids, so their shadow zone beyond 105° proves the Outer Core is liquid.',
        exampleHi: 'S-तरंगें केवल ठोस में चलती हैं, जिससे बाह्य क्रोड के द्रव होने की पुष्टि हुई।',
        distractorsEn: [
          'P-waves are completely stopped by liquid outer core.',
          'Inner core of the Earth is purely liquid gas.',
          'Gutenberg discontinuity separates Crust and Lithosphere.',
        ],
        distractorsHi: [
          'S-तरंगें पृथ्वी के केंद्र से होकर सीधे पार निकल जाती हैं।',
          'आंतरिक क्रोड पूर्णतः तरल अवस्था में है।',
          'मोहो असांतत्य आंतरिक और बाह्य क्रोड के बीच है।',
        ],
      },
      {
        titleEn: 'Plate Tectonics & Plate Boundaries',
        titleHi: 'प्लेट विवर्तनिकी सिद्धांत एवं सीमाएँ',
        explanationEn:
          'Lithospheric slabs move over weak Asthenosphere in three ways: Divergent (constructive, mid-ocean ridges), Convergent (destructive, fold mountains/trenches), and Transform (shear earthquakes without crust creation).',
        explanationHi:
          'प्लेट सीमाएँ तीन प्रकार की होती हैं: अपसारी (नई पर्पटी निर्माण), अभिसारी (वलित पर्वत व भूकंप) और रूपांतर (केवल क्षैतिज घर्षण)।',
        keyFactEn: 'Indian Plate colliding northward with Eurasian Plate formed the Himalayan Fold Mountains.',
        keyFactHi: 'भारतीय और यूरेशियाई प्लेटों के अभिसरण (टकराव) से हिमालय पर्वत का निर्माण हुआ।',
        exampleEn: 'Mid-Atlantic Ridge exemplifies a Divergent plate boundary.',
        exampleHi: 'सैन एंड्रियास भ्रंश रूपांतर (Transform) सीमा का उदाहरण है।',
        distractorsEn: [
          'Divergent boundaries create deep Himalayan fold peaks.',
          'Transform boundaries produce massive volcanic islands continuously.',
          'Eurasian plate subducted beneath Antarctica to form Andes.',
        ],
        distractorsHi: [
          'अपसारी प्लेट सीमा पर हिमालय जैसा वलित पर्वत बनता है।',
          'रूपांतर सीमा पर नई महासागरीय क्रस्ट लगातार बनती है।',
          'टेथिस सागर के सूखने में कोई प्लेट गति शामिल नहीं थी।',
        ],
      },
      {
        titleEn: 'Atmosphere Layers & Temperature Inversion',
        titleHi: 'वायुमंडल की परतें (क्षोभमंडल से बहिर्मंडल)',
        explanationEn:
          'Troposphere holds ~90% air and ALL weather events (height ~8 km poles, ~18 km equator). Stratosphere contains Ozone layer (good for jets). Mesosphere burns meteors; Ionosphere reflects radio waves.',
        explanationHi:
          'क्षोभमंडल में सभी मौसमी घटनाएँ होती हैं; समतापमंडल में ओजोन परत UV किरणों से बचाती है; आयनमंडल रेडियो तरंगों को परावर्तित करता है।',
        keyFactEn: 'Normal Lapse Rate in Troposphere: temperature drops by 6.5°C per 1000 m ascent.',
        keyFactHi: 'क्षोभमंडल में प्रति 165 मीटर ऊँचाई पर तापमान 1°C (या 1000 मी. पर 6.5°C) घटता है।',
        exampleEn: 'Long winter nights with clear skies and calm winds create Temperature Inversion.',
        exampleHi: 'जेट विमान उड़ाने के लिए समतापमंडल सबसे आदर्श परत है।',
        distractorsEn: [
          'All clouds and cyclones form inside the Thermosphere.',
          'Ozone layer is concentrated inside the Troposphere floor.',
          'Mesosphere increases linearly in temperature upward.',
        ],
        distractorsHi: [
          'सभी बादल व आँधी समतापमंडल में आते हैं।',
          'ओजोन परत क्षोभमंडल की निचली सतह पर पाई जाती है।',
          'आयनमंडल में तापमान सदैव -100°C रहता है।',
        ],
      },
      {
        titleEn: 'Indian Drainage: Himalayan vs Peninsular Rivers',
        titleHi: 'भारत का अपवाह तंत्र — हिमालयी बनाम प्रायद्वीपीय नदियाँ',
        explanationEn:
          'Himalayan rivers (Indus, Ganga, Brahmaputra) are perennial (fed by glaciers + rain), carve V-shaped gorges, and meander across plains. Peninsular rivers (Godavari, Krishna, Narmada) are seasonal with fixed shallow valleys.',
        explanationHi:
          'हिमालयी नदियाँ बारहमासी होती हैं व विसर्प (Meander) बनाती हैं। प्रायद्वीपीय नदियाँ मौसमी हैं; नर्मदा व तापी भ्रंश घाटी से पश्चिम की ओर बहकर ज्वारनदमुख (Estuary) बनाती हैं।',
        keyFactEn: 'Godavari is the largest Peninsular river, often called "Dakshin Ganga".',
        keyFactHi: 'गोदावरी प्रायद्वीपीय भारत की सबसे लंबी नदी (दक्षिण गंगा) है।',
        exampleEn: 'Narmada and Tapi drain into the Arabian Sea forming estuaries instead of deltas.',
        exampleHi: 'गंगा-ब्रह्मपुत्र का सुंदरबन विश्व का सबसे बड़ा डेल्टा है।',
        distractorsEn: [
          'Narmada river flows eastward into the Bay of Bengal.',
          'Peninsular rivers depend mainly on Himalayan snowmelt.',
          'Kaveri forms a desert lake without reaching any sea.',
        ],
        distractorsHi: [
          'नर्मदा और तापी बंगाल की खाड़ी में डेल्टा बनाती हैं।',
          'गोदावरी हिमालय के गंगोत्री ग्लेशियर से निकलती है।',
          'ब्रह्मपुत्र भारत के पश्चिमी घाट से निकलती है।',
        ],
      },
      {
        titleEn: 'Indian Monsoon Mechanism & ITCZ',
        titleHi: 'भारतीय मानसून की क्रियाविधि एवं ITCZ',
        explanationEn:
          'Differential heating of Indian landmass and Indian Ocean, northward shift of Inter-Tropical Convergence Zone (ITCZ) over Ganga plains, Tibetan Plateau heating, and Westerly/Tropical Easterly Jet Streams drive SW Monsoon.',
        explanationHi:
          'ग्रीष्मकाल में थल व जल के असमान तापन, ITCZ के गंगा मैदान की ओर खिसकने, तिब्बत पठार के गर्म होने और जेट स्ट्रीम के कारण दक्षिण-पश्चिम मानसून भारत आता है।',
        keyFactEn: 'Tamil Nadu (Coromandel coast) receives its maximum rainfall during winter from Retreating NE Monsoon.',
        keyFactHi: 'तमिलनाडु का कोरोमंडल तट शीत ऋतु में लौटते उत्तर-पूर्वी मानसून से वर्षा प्राप्त करता है।',
        exampleEn: 'El Niño weakens Indian monsoon, whereas strong Tibetan low pressure strengthens monsoon rains.',
        exampleHi: 'मावठ (पश्चिमी विक्षोभ) से उत्तर भारत में रबी फसलों को शीतकालीन लाभकारी वर्षा मिलती है।',
        distractorsEn: [
          'Coromandel coast gets 90% rain in June from Arabian Sea branch.',
          'ITCZ moves south of Australia during July.',
          'El Niño always produces record floods across Rajasthan.',
        ],
        distractorsHi: [
          'चेन्नई में सर्वाधिक वर्षा जून के दक्षिण-पश्चिम मानसून से होती है।',
          'एल-नीनो सदैव भारत में भारी बाढ़ लाता है।',
          'तिब्बत के पठार का मानसून से कोई संबंध नहीं है।',
        ],
      },
      {
        titleEn: 'Bhabar, Terai, Bhangar & Khadar Plains',
        titleHi: 'उत्तरी मैदान के चार भौतिक भाग (भाबर, तराई, बांगर, खादर)',
        explanationEn:
          'Bhabar is 8–10 km pebble belt along Shiwalik foothills where streams disappear. Terai is marshy re-emergence belt south of Bhabar. Bhangar is old alluvial terrace with Kankar; Khadar is fertile new flood-plain alluvium.',
        explanationHi:
          'भाबर शिवालिक तलहटी की कंकड़ीली पट्टी है जहाँ नदियाँ लुप्त हो जाती हैं। तराई दलदली क्षेत्र है। बांगर पुरानी जलोढ़ तथा खादर हर वर्ष बाढ़ से बनी नवीन उपजाऊ मिट्टी है।',
        keyFactEn: 'Khadar is renewed almost every monsoon flood, making it India’s most fertile agricultural belt.',
        keyFactHi: 'खादर में प्रतिवर्ष नई जलोढ़ जमा होने से यह सर्वाधिक उपजाऊ क्षेत्र है।',
        exampleEn: 'Kankar (calcareous nodules) is a diagnostic feature of Bhangar soil.',
        exampleHi: 'भाबर में छोटी नदियाँ पत्थरों के नीचे बहती हैं और तराई में पुनः सतह पर प्रकट होती हैं।',
        distractorsEn: [
          'Streams disappear in Khadar and flood over Bhabar boulders.',
          'Bhangar represents newly deposited coastal sand dunes.',
          'Terai lies north of the Greater Himadri peaks.',
        ],
        distractorsHi: [
          'भाबर सबसे उपजाऊ नवीन जलोढ़ मैदान है।',
          'खादर को पुरानी कंकड़ युक्त मिट्टी कहते हैं।',
          'तराई क्षेत्र राजस्थान के थार मरुस्थल का भाग है।',
        ],
      },
    ],
    formulas: [
      { expr: 'Normal Lapse Rate = −6.5°C per 1000 m height in Troposphere', meaningEn: 'Altitude–temperature relation in lower atmosphere', meaningHi: 'ऊँचाई के साथ तापमान घटने की मानक दर' },
      { expr: 'Crust → (Moho) → Mantle → (Gutenberg) → Core (NiFe)', meaningEn: 'Earth interior order and major seismic discontinuities', meaningHi: 'पृथ्वी की परतें और प्रमुख असांतत्य' },
      { expr: 'Standard Meridian of India = 82°30′ E (Mirzapur, UP — UTC +5:30)', meaningEn: 'IST longitude reference across India', meaningHi: 'भारतीय मानक समय (IST) देशांतर रेखा' },
    ],
    commonMistakesEn: [
      'Confusing Bhangar (old) with Khadar (new alluvium).',
      'Writing that Narmada forms a delta (both Narmada & Tapi form estuaries).',
      'Mixing up Moho (Crust–Mantle) and Gutenberg (Mantle–Core).',
    ],
    commonMistakesHi: [
      'बांगर (पुरानी जलोढ़) और खादर (नई जलोढ़) को उल्टा लिख देना।',
      'नर्मदा को बंगाल की खाड़ी में डेल्टा बनाने वाली नदी लिख देना।',
      'क्षोभमंडल व समतापमंडल की विशेषताएँ आपस में बदल देना।',
    ],
    topperTipEn: 'Practice outlining India’s map cleanly to mark 82°30′E, Himalayas, Narmada, Godavari, and Coromandel coast for easy full marks.',
    topperTipHi: 'भारत के मानचित्र पर नर्मदा, गोदावरी, कर्क रेखा (23°30′N) और मानक समय रेखा दर्शाने का अभ्यास अवश्य करें।',
    directMcqs: [
      {
        qEn: 'Which seismic waves cannot travel through liquids, proving Earth’s outer core is molten?',
        qHi: 'कौन-सी भूकंपीय तरंगें तरल माध्यम से नहीं गुज़र पातीं जिससे बाह्य क्रोड के द्रव होने की पुष्टि हुई?',
        optsEn: ['P-waves', 'S-waves', 'Sound waves', 'Tidal waves'],
        optsHi: ['P-तरंगें', 'S-तरंगें', 'ध्वनि तरंगें', 'ज्वारीय तरंगें'],
        ansIdx: 1,
        expEn: 'Secondary (S) transverse waves require rigidity and cannot propagate through liquids, creating a shadow zone past 105°.',
        expHi: 'S-तरंगें अनुप्रस्थ होने के कारण केवल ठोस में चलती हैं और द्रव बाह्य क्रोड से पार नहीं जा पातीं।',
        diff: 'Easy',
      },
      {
        qEn: 'What is the Normal Lapse Rate of temperature in the Troposphere?',
        qHi: 'क्षोभमंडल में तापमान की सामान्य ह्रास दर क्या है?',
        optsEn: ['2°C per 1000 m', '6.5°C per 1000 m', '12°C per 1000 m', '0°C per 1000 m'],
        optsHi: ['2°C प्रति 1000 मीटर', '6.5°C प्रति 1000 मीटर', '12°C प्रति 1000 मीटर', '0°C प्रति 1000 मीटर'],
        ansIdx: 1,
        expEn: 'Temperature decreases roughly 1°C every 165 meters (~6.5°C per km) upward in the Troposphere.',
        expHi: 'क्षोभमंडल में प्रति 1 किलोमीटर ऊँचाई पर औसतन 6.5°C तापमान कम होता है।',
        diff: 'Medium',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Narmada and Tapi rivers form estuaries instead of deltas on the western coast.',
        aHi: 'नर्मदा और तापी नदियाँ पश्चिमी तट पर डेल्टा के स्थान पर ज्वारनदमुख (Estuary) बनाती हैं।',
        rEn: 'They flow swiftly through narrow hard-rock rift valleys over a steep western slope, carrying little alluvial silt.',
        rHi: 'ये नदियाँ कठोर चट्टानों की संकीर्ण भ्रंश घाटी से तीव्र ढाल पर बहती हैं जिससे गाद कम जमा होता है।',
        correctType: 0,
        expEn: 'Steep rift slopes prevent deposition of wide fan-shaped deltas.',
        expHi: 'तीव्र ढाल व कम अवसाद के कारण मुहाने पर डेल्टा नहीं बन पाता।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Distinguish between Bhangar and Khadar plains.',
        qHi: 'बांगर और खादर जलोढ़ मृदा में तीन प्रमुख अंतर लिखिए।',
        aEn: '1. Bhangar is older alluvium lying above flood limits; Khadar is newer alluvium deposited annually by floods. 2. Bhangar has calcareous Kankar nodules; Khadar is fine silt. 3. Khadar is significantly more fertile.',
        aHi: '1. बांगर पुरानी जलोढ़ व खादर नवीन जलोढ़ है। 2. बांगर में कंकड़ मिलते हैं। 3. प्रतिवर्ष नवीकरण के कारण खादर अधिक उपजाऊ होती है।',
        marks: 3,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2024,
        qEn: 'Name the three types of tectonic plate boundaries with one geological feature formed at each.',
        qHi: 'तीन प्रकार की प्लेट सीमाओं के नाम व प्रत्येक से बनने वाली एक स्थलाकृति लिखिए।',
        aEn: '1. Divergent (Mid-Atlantic Ridge), 2. Convergent (Himalayan Fold Mountains / Trenches), 3. Transform (San Andreas Fault & earthquakes).',
        aHi: '1. अपसारी (मध्य-अटलांटिक कटक), 2. अभिसारी (हिमालय पर्वत), 3. रूपांतर (सैन एंड्रियास भ्रंश)।',
        marks: 3,
      },
    ],
  },
];
