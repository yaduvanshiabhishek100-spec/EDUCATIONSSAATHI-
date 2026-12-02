import type { ChapterPackSeed } from './studyPackTypes.ts';

export const CLASS_12_SCI_BIO_CS_SEEDS: ChapterPackSeed[] = [
  {
    id: 'pack-c12-sci-bio',
    classNum: 12,
    stream: 'Science',
    board: 'All Boards',
    subject: 'Biology',
    chapterNumber: 1,
    title: 'Genetics, DNA Replication, Biotechnology & Ecology',
    titleHi: 'आनुवंशिकी, आण्विक वंशागति, जैव प्रौद्योगिकी एवं पारिस्थितिकी',
    summaryEn:
      'Class 12 Biology High-Yield Units: Double Fertilization, Mendelian & Sex-Linked Inheritance, DNA vs RNA, Lac Operon, PCR & Bt-Cotton, and Ecological Pyramids (10% Energy Law).',
    summaryHi:
      'कक्षा 12 जीव विज्ञान (बोर्ड + NEET): द्विनिषेचन, मेंडल वंशागति, DNA प्रतिकृति व लैक ऑपेरॉन, PCR व Bt-कपास तथा पारिस्थितिक पिरामिड (10% ऊर्जा नियम)।',
    weightageMeta: '45 Marks across Class 12 CBSE, JAC, BSEB & UP Board Biology Papers',
    concepts: [
      {
        titleEn: 'Double Fertilization in Angiosperms',
        titleHi: 'आवृतबीजी पादपों में द्विनिषेचन (Double Fertilization)',
        explanationEn:
          'Pollen tube releases two male gametes into synergid: one fuses with egg cell (Syngamy → diploid Zygote 2n) and the second fuses with two polar nuclei (Triple Fusion → triploid Primary Endosperm Nucleus PEN 3n).',
        explanationHi:
          'पराग नलिका द्वारा मुक्त दो नर युग्मकों में से एक अंड कोशिका से जुड़कर युग्मनज (2n) बनाता है (सत्य निषेचन), तथा दूसरा दो ध्रुवीय केंद्रकों से जुड़कर त्रिगुणित प्राथमिक भ्रूणपोष केंद्रक (PEN 3n) बनाता है।',
        keyFactEn: 'Triple fusion produces triploid (3n) endosperm which nourishes the developing embryo.',
        keyFactHi: 'त्रिसंलयन से बना त्रिगुणित भ्रूणपोष (3n) विकसित होते भ्रूण को पोषण प्रदान करता है।',
        exampleEn: 'Coconut liquid endosperm (free-nuclear) and white kernel (cellular endosperm).',
        exampleHi: 'नारियल का पानी मुक्त-केंद्रकीय भ्रूणपोष और सफेद गिरी कोशिकीय भ्रूणपोष है।',
        distractorsEn: [
          'Endosperm in angiosperms is always haploid (n).',
          'Both male gametes fuse with the single egg cell.',
          'Syngamy forms the triploid endosperm nucleus.',
        ],
        distractorsHi: [
          'आवृतबीजी पादपों में भ्रूणपोष अगुणित (n) होता है।',
          'दोनों नर युग्मक अंड कोशिका से ही संलयित होते हैं।',
          'त्रिसंलयन से द्विगुणित युग्मनज बनता है।',
        ],
      },
      {
        titleEn: 'Mendel’s Laws, Linkage & Genetic Disorders',
        titleHi: 'मेंडल के नियम, सहलग्नता एवं आनुवंशिक विकार',
        explanationEn:
          'Incomplete dominance (Snapdragon flower 1:2:1), Codominance (AB blood group), and Pleiotropy modify classic 3:1/9:3:3:1 ratios. Haemophilia and colour blindness are X-linked recessive disorders; Down Syndrome is Trisomy 21 (47 chromosomes).',
        explanationHi:
          'अपूर्ण प्रभाविता में F2 अनुपात 1:2:1 मिलता है। हीमोफीलिया व वर्णांधता X-सहलग्न अप्रभावी रोग हैं। डाउन सिंड्रोम 21वें गुणसूत्र की एकाधिसूत्रता (Trisomy — 47 गुणसूत्र) से होता है।',
        keyFactEn: 'Klinefelter Syndrome is 47, XXY (sterile male with gynaecomastia); Turner Syndrome is 45, XO (sterile female).',
        keyFactHi: 'क्लाइनफेल्टर सिंड्रोम (47, XXY) तथा टर्नर सिंड्रोम (45, XO) प्रमुख गुणसूत्रीय विकार हैं।',
        exampleEn: 'Sickle-cell anaemia substitutes Valine for Glutamic acid at 6th position of β-globin chain (GAG → GUG).',
        exampleHi: 'सिकल सेल एनीमिया बिंदु उत्परिवर्तन का उदाहरण है जहाँ ग्लूटामिक अम्ल की जगह वैलीन आ जाता है।',
        distractorsEn: [
          'Down Syndrome results from deletion of X chromosome (45, XO).',
          'Haemophilia is an autosomal dominant disorder.',
          'F2 phenotypic ratio of Incomplete Dominance is 3:1.',
        ],
        distractorsHi: [
          'डाउन सिंड्रोम 45, XO गुणसूत्र के कारण होता है।',
          'हीमोफीलिया Y-गुणसूत्र से संबंधित विकार है।',
          'अपूर्ण प्रभाविता का फीनोटाइप अनुपात 9:3:3:1 होता है।',
        ],
      },
      {
        titleEn: 'Semiconservative DNA Replication & Transcription',
        titleHi: 'DNA की अर्धसंरक्षी प्रतिकृति एवं अनुलेखन',
        explanationEn:
          'Meselson and Stahl (1958, N¹⁵ E. coli) proved DNA replication is semiconservative. DNA polymerase synthesizes exclusively in 5\' → 3\' direction (leading strand continuous; lagging strand discontinuous Okazaki fragments joined by DNA Ligase).',
        explanationHi:
          'मेसल्सन व स्टाल (1958) ने N¹⁵ समस्थानिक द्वारा DNA की अर्धसंरक्षी प्रतिकृति सिद्ध की। DNA पॉलीमरेज़ केवल 5\' → 3\' दिशा में संश्लेषण करता है।',
        keyFactEn: 'Chargaff’s Rule: In double-stranded DNA, [A] = [T] and [G] = [C]; total Purines (A+G) = Pyrimidines (C+T).',
        keyFactHi: 'चारगाफ नियम के अनुसार द्विरज्जुक DNA में A = T तथा G = C होता है (प्यूरीन = पिरिमिडीन)।',
        exampleEn: 'During transcription, template strand is read 3\' → 5\' to synthesize mRNA in 5\' → 3\' using Uracil instead of Thymine.',
        exampleHi: 'ओकाज़ाकी खंडों को DNA लाइगेज एंजाइम आपस में जोड़ता है।',
        distractorsEn: [
          'DNA polymerase elongates new strands in 3\' → 5\' direction.',
          'RNA contains Thymine paired to Adenine.',
          'Okazaki fragments form on the continuous leading strand.',
        ],
        distractorsHi: [
          'DNA पॉलीमरेज़ 3\' → 5\' दिशा में नया सूत्र बनाता है।',
          'mRNA में यूरेसिल के स्थान पर थायमिन पाया जाता है।',
          'चारगाफ नियम एकरज्जुक RNA पर लागू होता है।',
        ],
      },
      {
        titleEn: 'Genetic Code & Lac Operon Regulation',
        titleHi: 'आनुवंशिक कूट (Genetic Code) एवं लैक ऑपेरॉन',
        explanationEn:
          'Genetic code is triplet, universal, comma-less, unambiguous, and degenerate (AUG = Start/Methionine; UAA, UAG, UGA = Stop codons). In Jacob–Monod’s Lac Operon, lactose acts as an Inducer binding the repressor to switch ON z, y, a genes.',
        explanationHi:
          'आनुवंशिक कूट त्रिक (Triplet), सर्वव्यापी और अपहासित होता है। AUG प्रारंभन कूट है तथा UAA, UAG, UGA समापन (Stop) कूट हैं। लैक ऑपेरॉन में लैक्टोज़ प्रेरक (Inducer) की तरह दमनकारी को निष्क्रिय कर जीन चालू करता है।',
        keyFactEn: 'Gene z codes β-galactosidase (splits lactose → glucose + galactose), y for permease, a for transacetylase.',
        keyFactHi: 'लैक ऑपेरॉन के z जीन से β-गैलेक्टोसिडेज़ एंजाइम बनता है।',
        exampleEn: 'UAA (Ochre), UAG (Amber), and UGA (Opal) do not code any amino acid.',
        exampleHi: 'RNA स्प्लाइसिंग में अवांछित इंट्रॉन (Introns) हटाकर एक्सॉन (Exons) जोड़े जाते हैं।',
        distractorsEn: [
          'AUG acts as a universal chain termination stop codon.',
          'In Lac Operon, glucose acts as direct inducer.',
          'Introns remain translated inside final mature polypeptide.',
        ],
        distractorsHi: [
          'AUG एक समापन (Stop) कूट है।',
          'स्प्लाइसिंग प्रक्रिया में एक्सॉन को काटकर फेंक दिया जाता है।',
          'लैक ऑपेरॉन यूकैरियोटिक पौधों में मिलता है।',
        ],
      },
      {
        titleEn: 'Biotechnology: Restriction Enzymes, PCR & Bt-Cotton',
        titleHi: 'जैव प्रौद्योगिकी — प्रतिबंध एंजाइम, PCR एवं Bt-कपास',
        explanationEn:
          'Restriction endonucleases (e.g., EcoRI) cut DNA at specific palindromic sites producing sticky ends; Gel Electrophoresis separates DNA fragments by size (negative DNA moves toward positive Anode). PCR amplifies DNA exponentially in 3 steps: Denaturation (94°C) → Annealing → Extension (Taq polymerase).',
        explanationHi:
          'प्रतिबंध एंडोन्यूक्लिएज़ (जैसे EcoRI) पलिंड्रोम अनुक्रम पर DNA काटते हैं। जेल वैद्युत कण संचलन में ऋणावेशित DNA धनात्मक एनोड की ओर बढ़ता है। PCR के 3 चरण: निष्क्रियकरण (Denaturation), तापानुशीलन (Annealing) व प्रसार (Extension)।',
        keyFactEn: 'Taq DNA polymerase comes from thermophilic bacterium Thermus aquaticus; cryIAc/cryIIAb genes in Bt-cotton kill bollworms.',
        keyFactHi: 'टैक पॉलीमरेज़ उच्च तापमान पर भी सक्रिय रहता है; Bt-कपास में cry जीन बोलवर्म से रक्षा करता है।',
        exampleEn: 'First clinical gene therapy (1990) treated 4-year-old girl with ADA deficiency.',
        exampleHi: 'pBR322 क्लोनिंग संवाहक में amp^R और tet^R प्रतिजैविक प्रतिरोधी चिह्न होते हैं।',
        distractorsEn: [
          'Negatively charged DNA migrates toward the cathode in electrophoresis.',
          'Taq polymerase denatures permanently at 72°C.',
          'EcoRI cuts DNA at totally random non-palindromic bases.',
        ],
        distractorsHi: [
          'इलेक्ट्रोफोरेसिस में DNA कैथोड (ऋणायन) की ओर गति करता है।',
          'PCR में एंजाइम ठंडे बर्फ के पानी से निकाला जाता है।',
          'Bt विष सूखे पादप की जड़ में पहले से सक्रिय विष होता है।',
        ],
      },
      {
        titleEn: 'Ecosystem: Lindeman 10% Law & Ecological Pyramids',
        titleHi: 'पारिस्थितिकी — लिंडमैन का 10% नियम एवं पिरामिड',
        explanationEn:
          'Gross Primary Productivity minus respiration loss gives Net Primary Productivity (NPP = GPP - R). By Lindeman’s 10% Law, only 10% of energy transfers from one trophic level to the next.',
        explanationHi:
          'शुद्ध प्राथमिक उत्पादकता NPP = GPP - R। लिंडमैन के 10% नियम के अनुसार प्रत्येक पोषी स्तर पर ऊर्जा का केवल 10% भाग ही अगले स्तर तक पहुँचता है।',
        keyFactEn: 'Pyramid of Energy is ALWAYS upright in every ecosystem; Pyramid of Biomass in sea is generally inverted.',
        keyFactHi: 'ऊर्जा का पिरामिड सदैव सीधा (Upright) होता है, जबकि समुद्र में जैवभार का पिरामिड उल्टा हो सकता है।',
        exampleEn: 'If producers capture 10,000 J, primary consumers get 1,000 J, secondary 100 J, tertiary 10 J.',
        exampleHi: 'जैव-आवर्धन (Biomagnification) में DDT की सांद्रता उच्च पोषी स्तरों में बढ़ती जाती है।',
        distractorsEn: [
          'Energy pyramid can invert inside deep oceans.',
          '90% of solar chemical energy transfers to herbivores.',
          'NPP exceeds GPP in green plants.',
        ],
        distractorsHi: [
          'ऊर्जा का पिरामिड जलीय पारिस्थितिकी में उल्टा बनता है।',
          'एक पोषी स्तर से अगले में 90% ऊर्जा स्थानांतरित होती है।',
          'GPP = NPP - R होता है।',
        ],
      },
    ],
    formulas: [
      { expr: 'Chargaff: [A] = [T], [G] = [C]  |  NPP = GPP − R', meaningEn: 'DNA base pairing identity & ecosystem net productivity', meaningHi: 'चारगाफ नियम एवं शुद्ध प्राथमिक उत्पादकता सूत्र' },
      { expr: 'Hardy–Weinberg Equilibrium: p² + 2pq + q² = 1  (p + q = 1)', meaningEn: 'Genetic population allele vs genotype equilibrium', meaningHi: 'हार्डी–वीनबर्ग जनसंख्या आनुवंशिकी समीकरण' },
      { expr: 'PCR amplification after n cycles = 2ⁿ copies', meaningEn: 'Exponential DNA amplification yield in PCR', meaningHi: 'PCR के n चक्रों के बाद DNA प्रतियों की संख्या' },
    ],
    commonMistakesEn: [
      'Calling Pyramid of Energy inverted in ponds (ONLY Pyramid of Biomass in sea / Pyramid of Number on single tree can invert).',
      'Forgetting directionality of DNA synthesis (always 5\' → 3\').',
      'Confusing Trisomy 21 (Down: 47) with Monosomy XO (Turner: 45).',
    ],
    commonMistakesHi: [
      'ऊर्जा के पिरामिड को समुद्र में उल्टा बता देना (ऊर्जा पिरामिड सदैव सीधा रहता है)।',
      'DNA प्रतिकृति की दिशा 3\' → 5\' लिख देना (सही: 5\' → 3\')।',
      'टर्नर सिंड्रोम (45, XO) व क्लाइनफेल्टर (47, XXY) के गुणसूत्र मिला देना।',
    ],
    topperTipEn: 'Draw labelled pBR322 plasmid, Embryo Sac (7-celled 8-nucleated), and PCR cycle steps cleanly for 5-mark Bio questions.',
    topperTipHi: '7-कोशिकीय 8-केंद्रकीय भ्रूणकोष, pBR322 प्लाज्मिड व PCR के तीनों चरणों का चित्र बनाकर लिखें।',
    directMcqs: [
      {
        qEn: 'Which triplet codon serves as the universal start codon coding for Methionine?',
        qHi: 'मेथियोनिन को कोड करने वाला सार्वभौमिक प्रारंभन कूट (Start Codon) कौन-सा है?',
        optsEn: ['UAA', 'UAG', 'AUG', 'UGA'],
        optsHi: ['UAA', 'UAG', 'AUG', 'UGA'],
        ansIdx: 2,
        expEn: 'AUG has dual role: initiates translation and codes Methionine. UAA, UAG, UGA are Stop codons.',
        expHi: 'AUG प्रारंभन कूट है जो मेथियोनिन अमीनो अम्ल बनाता है; अन्य तीन समापन कूट हैं।',
        diff: 'Easy',
      },
      {
        qEn: 'Which ecological pyramid is ALWAYS upright across every natural ecosystem?',
        qHi: 'प्रत्येक पारिस्थितिकी तंत्र में कौन-सा पिरामिड सदैव सीधा (Always Upright) होता है?',
        optsEn: ['Pyramid of Biomass', 'Pyramid of Number', 'Pyramid of Energy', 'Both Biomass and Number'],
        optsHi: ['जैवभार का पिरामिड', 'संख्या का पिरामिड', 'ऊर्जा का पिरामिड', 'जैवभार और संख्या दोनों'],
        ansIdx: 2,
        expEn: 'Energy always flows unidirectionally from lower to higher trophic level with ~90% heat loss at every step.',
        expHi: 'प्रत्येक पोषी स्तर पर ऊर्जा का क्षय होने से ऊर्जा का पिरामिड सदैव सीधा रहता है।',
        diff: 'Easy',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Endosperm formed in angiosperms is typically triploid (3n).',
        aHi: 'आवृतबीजी पौधों का भ्रूणपोष सामान्यतः त्रिगुणित (3n) होता है।',
        rEn: 'It results from Triple Fusion of one haploid male gamete (n) with two haploid polar nuclei (n + n).',
        rHi: 'यह एक अगुणित नर युग्मक (n) और दो अगुणित ध्रुवीय केंद्रकों (n + n) के त्रिसंलयन से बनता है।',
        correctType: 0,
        expEn: 'n + n + n fusion gives triploid PEN developing into nutritive endosperm.',
        expHi: 'तीन अगुणित केंद्रकों के संलयन से त्रिगुणित (3n) भ्रूणपोष बनता है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Explain the three steps of Polymerase Chain Reaction (PCR) and role of Taq polymerase.',
        qHi: 'पॉलीमरेज़ श्रृंखला अभिक्रिया (PCR) के तीनों चरण एवं टैक पॉलीमरेज़ की भूमिका समझाइए।',
        aEn: '1. Denaturation (~94°C): separates dsDNA into two strands. 2. Annealing (~55°C): two oligonucleotide primers bind complementary strands. 3. Extension (72°C): thermostable Taq DNA polymerase synthesizes new complementary strands.',
        aHi: '1. निष्क्रियकरण (94°C पर सूत्र अलग), 2. तापानुशीलन (प्राइमर जुड़ना), 3. प्रसार (Thermus aquaticus से प्राप्त Taq पॉलीमरेज़ द्वारा नई श्रृंखला निर्माण)।',
        marks: 3,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2024,
        qEn: 'If an autosomal DNA molecule has 22% Adenine bases, calculate the percentages of Cytosine, Guanine, and Thymine.',
        qHi: 'यदि द्विरज्जुक DNA में एडेनीन (A) 22% है, तो साइटोसिन, ग्वानीन व थायमिन का प्रतिशत ज्ञात करें।',
        aEn: 'By Chargaff rule: T = A = 22%. Remaining G + C = 100 - 44 = 56%. Since G = C, Guanine = 28% and Cytosine = 28%.',
        aHi: 'चारगाफ नियम: T = A = 22%, शेष 56% में G = 28% तथा C = 28% होगा।',
        marks: 2,
      },
    ],
  },
  {
    id: 'pack-c12-sci-cs',
    classNum: 12,
    stream: 'Science',
    board: 'All Boards',
    subject: 'Computer Science',
    chapterNumber: 1,
    title: 'Python Functions, File Handling, Stacks, SQL Joins & Networking',
    titleHi: 'पायथन फंक्शन, फ़ाइल हैंडलिंग, स्टैक (LIFO), SQL एवं कंप्यूटर नेटवर्क',
    summaryEn:
      'Class 12 Computer Science Complete Board Prep: User functions & LEGB scope, Text/Binary/CSV file handling (pickle), Stack Push/Pop (LIFO), SQL Aggregate/GROUP BY/Joins, and Networking topologies.',
    summaryHi:
      'कक्षा 12 कंप्यूटर विज्ञान: पायथन फंक्शन व स्कोप, फ़ाइल हैंडलिंग (Text/Binary/CSV), स्टैक (LIFO), SQL GROUP BY/HAVING/JOIN एवं नेटवर्किंग।',
    weightageMeta: '70 Marks Complete Class 12 CBSE / State Board Computer Science Blueprint',
    concepts: [
      {
        titleEn: 'Python Functions, Default Arguments & LEGB Scope',
        titleHi: 'पायथन फंक्शन, डिफ़ॉल्ट आर्ग्यूमेंट एवं LEGB स्कोप',
        explanationEn:
          'Parameters receive arguments positionally, by keyword, or via default values (all non-default parameters MUST precede default parameters). Name lookup follows Local → Enclosing → Global → Built-in (LEGB); use "global" to mutate global variables inside a function.',
        explanationHi:
          'फंक्शन परिभाषा में डिफ़ॉल्ट आर्ग्यूमेंट सदैव दाईं ओर (नॉन-डिफ़ॉल्ट के बाद) लिखे जाते हैं। वेरिएबल खोजने का क्रम LEGB है।',
        keyFactEn: 'def calc(a, b=10) is valid; def calc(a=10, b) raises a SyntaxError.',
        keyFactHi: 'गैर-डिफ़ॉल्ट पैरामीटर से पहले डिफ़ॉल्ट मान रखने पर SyntaxError आता है।',
        exampleEn: 'Passing a mutable list updates caller’s list in-place unless sliced or copied.',
        exampleHi: 'बिना return कथन वाला फंक्शन स्वतः None मान लौटाता है।',
        distractorsEn: [
          'Default parameters must always come before required positional parameters.',
          'Functions without return crash with TypeError.',
          'LEGB searches Global namespace before Local variables.',
        ],
        distractorsHi: [
          'डिफ़ॉल्ट पैरामीटर सदैव पहले लिखे जाते हैं।',
          'बिना return वाला फंक्शन 0 लौटाता है।',
          'Global वेरिएबल स्वतः फंक्शन के भीतर बिना global कीवर्ड बदल सकते हैं।',
        ],
      },
      {
        titleEn: 'Text, Binary (pickle) & CSV File Handling',
        titleHi: 'पायथन फ़ाइल हैंडलिंग — Text, Binary (pickle) व CSV',
        explanationEn:
          'Open modes: r (read), w (overwrite/create), a (append), rb+/wb+ (binary read/write). pickle.dump(obj, file) serializes Python objects and pickle.load(file) reads them back. csv.writer & writerow() handle tabular CSV rows; use newline="" on Windows.',
        explanationHi:
          'टेक्स्ट फ़ाइल के लिए read()/readline()/readlines(), बाइनरी के लिए pickle.dump() व pickle.load(), तथा CSV फ़ाइल के लिए csv मॉड्यूल उपयोग होता है।',
        keyFactEn: 'with open("notes.txt", "r") as f: automatically closes the file even if exceptions occur.',
        keyFactHi: 'with open() ब्लॉक फ़ाइल कार्य समाप्त होते ही उसे स्वतः सुरक्षित बंद कर देता है।',
        exampleEn: 'readlines() returns a Python list where each element is one line ending in "\\n".',
        exampleHi: 'f.tell() वर्तमान फ़ाइल पॉइंटर स्थिति बताता है और f.seek(0) शुरुआत में ले जाता है।',
        distractorsEn: [
          'Mode "w" preserves all old text inside an existing file.',
          'pickle.load() writes dictionaries directly onto CSV sheets.',
          'readline() returns every single word inside a tuple.',
        ],
        distractorsHi: [
          'मोड "w" पुरानी सामग्री को सुरक्षित रखता है।',
          'readlines() संपूर्ण फ़ाइल को एक स्ट्रिंग में लौटाता है।',
          'pickle का उपयोग सामान्य टेक्स्ट फ़ाइल के लिए होता है।',
        ],
      },
      {
        titleEn: 'Stack Data Structure (LIFO — Push & Pop)',
        titleHi: 'स्टैक (Stack) डेटा संरचना — LIFO (Push व Pop)',
        explanationEn:
          'A Stack follows Last-In, First-Out (LIFO): insertions (Push) and deletions (Pop) both happen at one open end called Top. Implemented via Python list using stack.append(item) and stack.pop() after checking for Underflow (len == 0).',
        explanationHi:
          'स्टैक LIFO (अंतिम प्रवेश, प्रथम निकास) सिद्धांत पर काम करता है। पायथन लिस्ट में append() से Push और pop() से Pop किया जाता है। खाली स्टैक से Pop करना Underflow त्रुटि है।',
        keyFactEn: 'Stack applications: function call recursion stack, Undo/Redo, and infix-to-postfix expression evaluation.',
        keyFactHi: 'फंक्शन कॉल स्टैक, Undo बटन व कोष्ठक मिलान स्टैक के प्रमुख अनुप्रयोग हैं।',
        exampleEn: 'If Push(10), Push(20), Pop(), Push(30) execute in sequence, remaining stack from bottom to top is [10, 30].',
        exampleHi: 'Underflow से बचने हेतु pop() से पहले "if not stack:" जांच अवश्य करें।',
        distractorsEn: [
          'Stack obeys FIFO (First-In, First-Out) like a ticket queue.',
          'Popping from an empty stack triggers Overflow.',
          'Insertion and removal occur at opposite ends of a Stack.',
        ],
        distractorsHi: [
          'स्टैक FIFO (प्रथम प्रवेश, प्रथम निकास) सिद्धांत पर चलता है।',
          'खाली स्टैक से तत्व निकालने को Overflow कहते हैं।',
          'स्टैक में दोनों सिरों से डेटा डाला व निकाला जाता है।',
        ],
      },
      {
        titleEn: 'SQL Grouping, WHERE vs HAVING & Equi-Joins',
        titleHi: 'SQL — Aggregate, GROUP BY, HAVING एवं Join',
        explanationEn:
          'Aggregate functions: COUNT(*), SUM(), AVG(), MAX(), MIN() (COUNT(col) ignores NULL; COUNT(*) counts all rows). WHERE filters individual rows BEFORE grouping, whereas HAVING filters grouped buckets AFTER GROUP BY.',
        explanationHi:
          'WHERE समूहीकरण (GROUP BY) से पहले व्यक्तिगत पंक्तियों को छांटता है, जबकि HAVING समूहीकरण के बाद समूह शर्तों (जैसे HAVING COUNT(*) > 2) पर लागू होता है।',
        keyFactEn: 'Cartesian Product (CROSS JOIN) of tables with m rows and n rows produces m × n rows and (c1 + c2) columns.',
        keyFactHi: 'Degree = स्तंभों की संख्या; Cardinality = पंक्तियों की संख्या।',
        exampleEn: 'SELECT stream, AVG(marks) FROM Students GROUP BY stream HAVING AVG(marks) >= 75;',
        exampleHi: 'COUNT(*) NULL पंक्तियों को भी गिनता है, जबकि COUNT(col) NULL को छोड़ देता है।',
        distractorsEn: [
          'WHERE accepts aggregate functions like WHERE SUM(marks) > 100.',
          'COUNT(column) counts NULL values twice.',
          'Cardinality means total vertical columns in a table.',
        ],
        distractorsHi: [
          'WHERE क्लॉज में SUM() व AVG() का सीधा प्रयोग हो सकता है।',
          'Cardinality का अर्थ स्तंभों की संख्या है।',
          'CROSS JOIN में पंक्तियाँ जुड़कर m + n हो जाती हैं।',
        ],
      },
      {
        titleEn: 'Computer Networks: Topologies, Devices & Transmission',
        titleHi: 'कंप्यूटर नेटवर्क — टोपोलॉजी, उपकरण (Router/Switch) व केबल',
        explanationEn:
          'Switch forwards frames intelligently to target MAC port inside LAN (unlike Hub which broadcasts to all). Router connects distinct networks via IP routing. Fiber optic cable transmits light pulses with highest bandwidth and zero EMI.',
        explanationHi:
          'Switch डेटा को केवल लक्षित पोर्ट पर भेजता है जबकि Hub सभी को ब्रॉडकास्ट करता है। Router दो अलग नेटवर्कों को IP द्वारा जोड़ता है। ऑप्टिकल फाइबर में सर्वाधिक गति व न्यूनतम विद्युतचुंबकीय व्यवधान होता है।',
        keyFactEn: 'Circuit Switching sets a dedicated path beforehand (telephone); Packet Switching breaks data into independent routed packets (Internet).',
        keyFactHi: 'स्टार टोपोलॉजी में केंद्रीय Switch सबसे अधिक विश्वसनीय और दोष-निदान में सरल होता है।',
        exampleEn: 'VOIP (Voice over IP), SMTP (mail send), POP3/IMAP (mail retrieve), and Telnet/SSH (remote login).',
        exampleHi: 'Gateway दो असमान प्रोटोकॉल वाले नेटवर्कों के बीच सेतु का कार्य करता है।',
        distractorsEn: [
          'Hub filters packets strictly by destination MAC address.',
          'Twisted-pair Ethernet outpaces Fiber Optics over 50 km.',
          'SMTP retrieves incoming mail into phone apps.',
        ],
        distractorsHi: [
          'हब केवल लक्षित कंप्यूटर को डेटा भेजता है।',
          'ऑप्टिकल फाइबर केबल पर विद्युतचुंबकीय शोर का सर्वाधिक असर होता है।',
          'POP3 का उपयोग वेबपेज सजाने में होता है।',
        ],
      },
      {
        titleEn: 'Python-MySQL Connectivity (cursor, fetchall, commit)',
        titleHi: 'पायथन–MySQL डेटाबेस कनेक्टिविटी चरण',
        explanationEn:
          'Import mysql.connector → connect(host, user, passwd, database) → cursor = con.cursor() → cursor.execute(query) → fetchone()/fetchall() for SELECT or con.commit() for INSERT/UPDATE/DELETE → con.close().',
        explanationHi:
          'SELECT प्रश्नों का परिणाम fetchall() / fetchone() से प्राप्त होता है, जबकि INSERT/UPDATE/DELETE में स्थायी बदलाव हेतु con.commit() अनिवार्य है।',
        keyFactEn: 'cursor.rowcount gives number of rows affected or fetched so far.',
        keyFactHi: 'बिना con.commit() चलाए DML बदलाव डेटाबेस में स्थायी रूप से सेव नहीं होते।',
        exampleEn: 'Parameterized query cur.execute("SELECT * FROM Batch WHERE class=%s", (12,)) prevents SQL Injection.',
        exampleHi: 'fetchall() टपल की सूची (list of tuples) लौटाता है।',
        distractorsEn: [
          'SELECT queries require mandatory con.commit() or data disappears.',
          'fetchone() returns all million table rows at once.',
          'SQL queries are executed directly on connection without cursor().',
        ],
        distractorsHi: [
          'SELECT चलाने के बाद con.commit() चलाना अनिवार्य है।',
          'fetchall() एक समय में केवल पहली पंक्ति लौटाता है।',
          'cursor.close() के बिना कोई डेटा पढ़ा ही नहीं जा सकता।',
        ],
      },
    ],
    formulas: [
      { expr: 'Degree = Columns | Cardinality = Rows | Cartesian Product = R₁ × R₂ rows', meaningEn: 'Relational Algebra table metrics', meaningHi: 'SQL तालिका डिग्री, कार्डिनैलिटी व क्रॉस जॉइन' },
      { expr: 'Stack: LIFO → Push: lst.append(x) | Pop: lst.pop() (check len > 0)', meaningEn: 'Python Stack implementation pattern', meaningHi: 'पायथन स्टैक कार्यान्वयन नियम' },
      { expr: 'SQL Order: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY', meaningEn: 'Correct clause sequencing rule in SQL queries', meaningHi: 'SQL कथन में क्लॉज़ लिखने का सही क्रम' },
    ],
    commonMistakesEn: [
      'Putting HAVING before GROUP BY in SQL answers.',
      'Forgetting newline="" when opening CSV for writing in Python.',
      'Forgetting to check empty stack before calling pop().',
    ],
    commonMistakesHi: [
      'SQL में WHERE और GROUP BY का क्रम उल्टा कर देना।',
      'बाइनरी फ़ाइल में dump/load के बजाय write()/read() लिख देना।',
      'नेटवर्किंग केस-स्टडी में रिपीटर (70–100m से अधिक दूरी) व स्विच स्थान की व्याख्या न लिखना।',
    ],
    topperTipEn: 'In 5-mark Networking case studies, always place the Server in the building with MAXIMUM computers and recommend Switch inside every block.',
    topperTipHi: 'नेटवर्किंग केस-स्टडी में सर्वर सदैव सर्वाधिक कंप्यूटर वाले भवन में रखें तथा 100 मी. से अधिक दूरी पर रिपीटर सुझाएँ।',
    directMcqs: [
      {
        qEn: 'Which SQL clause filters groups created by GROUP BY based on aggregate conditions?',
        qHi: 'GROUP BY से बने समूहों को फ़िल्टर करने के लिए किस SQL क्लॉज़ का प्रयोग होता है?',
        optsEn: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
        optsHi: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
        ansIdx: 1,
        expEn: 'WHERE filters rows prior to grouping; HAVING filters aggregated groups after GROUP BY.',
        expHi: 'समूहीकरण के बाद एग्रीगेट शर्त लगाने हेतु HAVING क्लॉज़ उपयोग होता है।',
        diff: 'Easy',
      },
      {
        qEn: 'Which Python module serializes Python objects (like dictionaries or lists) into binary .dat files?',
        qHi: 'पायथन ऑब्जेक्ट को बाइनरी .dat फ़ाइल में सहेजने (Serialization) के लिए कौन-सा मॉड्यूल उपयोग होता है?',
        optsEn: ['csv', 'math', 'pickle', 'random'],
        optsHi: ['csv', 'math', 'pickle', 'random'],
        ansIdx: 2,
        expEn: 'The pickle module provides dump() and load() for binary object serialization/deserialization.',
        expHi: 'बाइनरी फ़ाइलों में डेटा लिखने व पढ़ने हेतु pickle मॉड्यूल (dump/load) उपयोग होता है।',
        diff: 'Easy',
      },
    ],
    assertionReasons: [
      {
        aEn: 'A Stack is ideal for reversing a string or checking balanced parentheses.',
        aHi: 'स्ट्रिंग को उल्टा करने या कोष्ठकों के संतुलन की जाँच के लिए स्टैक सर्वोत्तम डेटा संरचना है।',
        rEn: 'Stack operates on LIFO (Last-In, First-Out), returning the most recently pushed character first.',
        rHi: 'स्टैक LIFO (अंतिम प्रवेश, प्रथम निकास) नियम से कार्य करता है।',
        correctType: 0,
        expEn: 'LIFO automatically reverses the sequence order when characters are pushed then popped.',
        expHi: 'LIFO गुण के कारण अंतिम अक्षर सबसे पहले बाहर आता है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Write Python functions PUSH(Book) and POP(Book) to maintain a stack of Book titles using a list.',
        qHi: 'पायथन लिस्ट का उपयोग कर पुस्तक शीर्षकों के स्टैक हेतु PUSH(Book) और POP(Book) फंक्शन लिखिए।',
        aEn: 'def PUSH(Book, title): Book.append(title)\ndef POP(Book):\n  if len(Book) == 0: print("Underflow")\n  else: return Book.pop()',
        aHi: 'def PUSH(Book, title): Book.append(title)\ndef POP(Book):\n  return "Underflow" if not Book else Book.pop()',
        marks: 3,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2024,
        qEn: 'Differentiate between WHERE and HAVING clauses in SQL with an example.',
        qHi: 'SQL में WHERE और HAVING क्लॉज़ के बीच उदाहरण सहित अंतर लिखिए।',
        aEn: 'WHERE filters individual rows before grouping (e.g., WHERE marks > 60); HAVING filters aggregated groups after GROUP BY (e.g., GROUP BY stream HAVING AVG(marks) > 75).',
        aHi: 'WHERE पंक्तियों पर व GROUP BY से पहले लगता है; HAVING समूहों पर व GROUP BY के बाद लगता है।',
        marks: 2,
      },
    ],
  },
];
