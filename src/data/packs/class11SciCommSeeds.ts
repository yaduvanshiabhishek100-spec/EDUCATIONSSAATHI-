import type { ChapterPackSeed } from './studyPackTypes.ts';

export const CLASS_11_SCI_COMM_SEEDS: ChapterPackSeed[] = [
  {
    id: 'pack-c11-sci-phy',
    classNum: 11,
    stream: 'Science',
    board: 'All Boards',
    subject: 'Physics',
    chapterNumber: 3,
    title: 'Kinematics, Laws of Motion, Work-Energy & Gravitation',
    titleHi: 'गतिकी, गति के नियम, कार्य-ऊर्जा एवं गुरुत्वाकर्षण (कक्षा 11)',
    summaryEn:
      'Class 11 Science Physics Core: Dimensional analysis, Projectile motion, Friction & Banking of roads, Conservation of momentum, Escape velocity & Thermodynamics basics.',
    summaryHi:
      'कक्षा 11 भौतिक विज्ञान: विमीय विश्लेषण, प्रक्षेप्य गति, घर्षण व सड़क का बंकन, संवेग संरक्षण, पलायन वेग एवं ऊष्मागतिकी।',
    weightageMeta: '38 Marks in Class 11 Final & JEE/NEET Mechanics Foundation',
    concepts: [
      {
        titleEn: 'Projectile Motion & Maximum Range',
        titleHi: 'प्रक्षेप्य गति एवं अधिकतम परास',
        explanationEn:
          'A projectile launched with speed u at angle θ follows parabolic trajectory. Time of flight T = 2u sinθ / g; Max Height H = u² sin²θ / 2g; Horizontal Range R = u² sin 2θ / g.',
        explanationHi:
          'प्रक्षेप्य पथ परवलयाकार होता है। उड्डयन काल T = 2u sinθ / g, अधिकतम ऊँचाई H = u² sin²θ / 2g, क्षैतिज परास R = u² sin 2θ / g।',
        keyFactEn: 'Horizontal Range is maximum at θ = 45° and equals R_max = u²/g.',
        keyFactHi: '45° के प्रक्षेपण कोण पर क्षैतिज परास अधिकतम (R_max = u²/g) होती है।',
        exampleEn: 'Projectiles fired at complementary angles 30° and 60° with equal speed cover identical horizontal range.',
        exampleHi: '30° और 60° के पूरक कोणों पर फेंके गए प्रक्षेप्य समान क्षैतिज दूरी तय करते हैं।',
        distractorsEn: [
          'At highest point of projectile, both velocity and acceleration are zero.',
          'Range is maximum at θ = 60°.',
          'Horizontal acceleration equals g.',
        ],
        distractorsHi: [
          'शीर्ष बिंदु पर वेग और त्वरण दोनों शून्य होते हैं।',
          'परास 60° पर अधिकतम होती है।',
          'क्षैतिज त्वरण g के बराबर होता है।',
        ],
      },
      {
        titleEn: 'Friction, Banking of Roads & Centripetal Force',
        titleHi: 'घर्षण, वृत्तीय गति एवं सड़कों का बंकन',
        explanationEn:
          'Limiting friction f_max = μ_s N. Centripetal force F_c = mv²/r. On a banked curved road of angle θ without friction, safe design speed v = √(rg tanθ).',
        explanationHi:
          'सीमांत घर्षण f_max = μ_s N। बंकित मोड़ पर अधिकतम सुरक्षित चाल (बिना घर्षण) v = √(rg tanθ) होती है।',
        keyFactEn: 'Rolling friction < Kinetic friction < Static limiting friction.',
        keyFactHi: 'लोटनिक घर्षण < गतिक घर्षण < स्थैतिक सीमांत घर्षण।',
        exampleEn: 'Max safe speed on unbanked flat curve of radius 40 m (μ = 0.4, g = 10): v = √(0.4×40×10) = √160 ≈ 12.6 m/s.',
        exampleHi: 'समतल मोड़ पर अधिकतम चाल v = √(μrg) = √(0.4×40×10) ≈ 12.6 m/s।',
        distractorsEn: [
          'Static friction is always greater than kinetic? No—limiting > kinetic; wrong claim: Kinetic friction > Limiting static.',
          'Centripetal force does positive work in uniform circular motion.',
          'Friction depends directly on contact surface area.',
        ],
        distractorsHi: [
          'गतिक घर्षण सदैव स्थैतिक सीमांत घर्षण से अधिक होता है।',
          'एकसमान वृत्तीय गति में अभिकेंद्र बल धनात्मक कार्य करता है।',
          'घर्षण संपर्क क्षेत्रफल पर सीधा निर्भर करता है।',
        ],
      },
      {
        titleEn: 'Work-Energy Theorem & Elastic Collisions',
        titleHi: 'कार्य-ऊर्जा प्रमेय एवं प्रत्यास्थ संघट्ट',
        explanationEn:
          'Work-Energy Theorem: Net work done equals change in kinetic energy (W_net = ΔKE). In elastic collisions both momentum & KE are conserved; in inelastic collisions only momentum is conserved.',
        explanationHi:
          'कार्य-ऊर्जा प्रमेय के अनुसार कुल कार्य गतिज ऊर्जा में परिवर्तन के बराबर होता है। प्रत्यास्थ टक्कर में संवेग व गतिज ऊर्जा दोनों संरक्षित रहते हैं।',
        keyFactEn: 'In 1D head-on elastic collision of equal masses, two bodies simply exchange velocities.',
        keyFactHi: 'समान द्रव्यमान की सीधी प्रत्यास्थ टक्कर में दोनों पिंड अपने वेग आपस में बदल लेते हैं।',
        exampleEn: 'Spring potential energy U = ½kx²; stopping distance for same braking force scales as v².',
        exampleHi: 'स्प्रिंग की स्थितिज ऊर्जा U = ½kx² होती है।',
        distractorsEn: [
          'Inelastic collision conserves kinetic energy.',
          'Conservative force work depends on path followed.',
          'Spring constant has units N·m.',
        ],
        distractorsHi: [
          'अप्रत्यास्थ टक्कर में गतिज ऊर्जा संरक्षित रहती है।',
          'संरक्षी बल का कार्य पथ पर निर्भर करता है।',
          'स्प्रिंग नियतांक का मात्रक N·m है।',
        ],
      },
      {
        titleEn: 'Rotational Dynamics, Moment of Inertia & Gravitation',
        titleHi: 'घूर्णन गति, जड़त्व आघूर्ण एवं पलायन वेग',
        explanationEn:
          'Angular momentum L = Iω is conserved when external torque τ = 0. Escape velocity from Earth v_e = √(2gR) ≈ 11.2 km/s; orbital velocity v_o = √(gR) ≈ 7.9 km/s.',
        explanationHi:
          'बाह्य बल-आघूर्ण शून्य होने पर कोणीय संवेग L = Iω संरक्षित रहता है। पृथ्वी से पलायन वेग v_e = 11.2 km/s होता है।',
        keyFactEn: 'v_e = √2 × v_o; geostationary satellite orbits at ~36,000 km with 24-hour time period.',
        keyFactHi: 'पलायन वेग कक्षीय वेग का √2 गुना होता है; भू-स्थिर उपग्रह का आवर्तकाल 24 घंटे है।',
        exampleEn: 'An ice skater pulling arms inward decreases Moment of Inertia I, causing angular speed ω to increase.',
        exampleHi: 'बर्फ पर नाचते समय हाथ समेटने से जड़त्व आघूर्ण I घटता है और कोणीय चाल ω बढ़ जाती है।',
        distractorsEn: [
          'Escape velocity depends on mass of rocket.',
          'Value of g increases inside a deep mine.',
          'v_e equals 2 × v_o.',
        ],
        distractorsHi: [
          'पलायन वेग प्रक्षेपित रॉकेट के द्रव्यमान पर निर्भर करता है।',
          'खदान के अंदर जाने पर g का मान बढ़ता है।',
          'v_e = 2 × v_o होता है।',
        ],
      },
    ],
    formulas: [
      { expr: 'R = u² sin2θ / g ; H = u² sin²θ / 2g ; T = 2u sinθ / g', meaningEn: '2D Projectile equations', meaningHi: 'प्रक्षेप्य गति सूत्र' },
      { expr: 'v_e = √(2GM/R) = 11.2 km/s | T² ∝ r³ (Kepler 3rd Law)', meaningEn: 'Gravitation & Satellite motion', meaningHi: 'पलायन वेग एवं केप्लर नियम' },
      { expr: 'τ = Iα ; L = Iω ; K_rot = ½Iω²', meaningEn: 'Rotational mechanics analogs', meaningHi: 'घूर्णन गतिकी सूत्र' },
    ],
    commonMistakesEn: [
      'Setting velocity zero at peak of projectile (vertical component v_y = 0, but horizontal u cosθ ≠ 0!).',
      'Using dimensional formula wrong for torque [ML²T⁻²] vs angular momentum [ML²T⁻¹].',
    ],
    commonMistakesHi: [
      'प्रक्षेप्य के उच्चतम बिंदु पर क्षैतिज वेग u cosθ शून्य नहीं होता है।',
      'बल-आघूर्ण [ML²T⁻²] और कोणीय संवेग [ML²T⁻¹] की विमा में अंतर स्पष्ट रखें।',
    ],
    topperTipEn: 'Draw a Free Body Diagram (FBD) resolving mg cosθ and mg sinθ before solving any inclined-plane or banking question.',
    topperTipHi: 'आनत तल व बंकन के प्रश्नों में पहले मुक्त पिंड आरेख (FBD) बनाकर सभी बल दर्शाएँ।',
    directMcqs: [
      {
        qEn: 'Which pair of physical quantities has the SAME dimensional formula?',
        qHi: 'निम्न में से किस युग्म का विमीय सूत्र समान है?',
        optsEn: ['Work and Torque', 'Force and Momentum', 'Power and Energy', 'Impulse and Force'],
        optsHi: ['कार्य और बल-आघूर्ण', 'बल और संवेग', 'शक्ति और ऊर्जा', 'आवेग और बल'],
        ansIdx: 0,
        expEn: 'Both Work (F·d) and Torque (r×F) have dimensions [ML²T⁻²].',
        expHi: 'कार्य और बल-आघूर्ण दोनों की विमा [ML²T⁻²] होती है।',
      },
      {
        qEn: 'Escape velocity from the surface of the Earth is approximately:',
        qHi: 'पृथ्वी की सतह से पलायन वेग लगभग कितना होता है?',
        optsEn: ['7.9 km/s', '9.8 km/s', '11.2 km/s', '16.5 km/s'],
        optsHi: ['7.9 किमी/से', '9.8 किमी/से', '11.2 किमी/से', '16.5 किमी/से'],
        ansIdx: 2,
        expEn: 'v_e = √(2gR) ≈ 11.2 km/s.',
        expHi: 'v_e = √(2gR) ≈ 11.2 किमी/सेकंड।',
      },
      {
        qEn: 'At the highest point of an oblique projectile trajectory, the angle between velocity and acceleration is:',
        qHi: 'प्रक्षेप्य पथ के उच्चतम बिंदु पर वेग और त्वरण के बीच कोण कितना होता है?',
        optsEn: ['0°', '45°', '90°', '180°'],
        optsHi: ['0°', '45°', '90°', '180°'],
        ansIdx: 2,
        expEn: 'Velocity is purely horizontal (u cosθ) while acceleration g points vertically downwards → 90°.',
        expHi: 'उच्चतम बिंदु पर वेग क्षैतिज व त्वरण ऊर्ध्वाधर नीचे होता है ⇒ कोण = 90°।',
      },
      {
        qEn: 'Kepler’s Second Law (Equal areas in equal times) is a consequence of conservation of:',
        qHi: 'केप्लर का द्वितीय नियम (क्षेत्रीय चाल नियत) किसके संरक्षण पर आधारित है?',
        optsEn: ['Linear momentum', 'Energy', 'Angular momentum', 'Mass'],
        optsHi: ['रैखिक संवेग', 'ऊर्जा', 'कोणीय संवेग', 'द्रव्यमान'],
        ansIdx: 2,
        expEn: 'dA/dt = L / 2m = constant because central gravitational torque is zero.',
        expHi: 'केंद्रीय गुरुत्वाकर्षण बल का आघूर्ण शून्य होने से कोणीय संवेग L संरक्षित रहता है।',
      },
    ],
    assertionReasons: [
      {
        aEn: 'It is easier to pull a lawn roller than to push it.',
        aHi: 'लॉन रोलर को धकेलने की तुलना में खींचना आसान होता है।',
        rEn: 'While pulling, the vertical upward component of applied force reduces the effective normal reaction and friction.',
        rHi: 'खींचते समय बल का ऊर्ध्वाधर घटक अभिलंब प्रतिक्रिया और घर्षण बल को कम कर देता है।',
        correctType: 0,
        expEn: 'Pulling lowers N = mg - F sinθ, lowering friction μN.',
        expHi: 'खींचने पर N घटता है जिससे घर्षण कम हो जाता है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Derive expression for maximum safe speed of a car on a banked curved road with friction.',
        qHi: 'घर्षण युक्त बंकित वृत्तीय सड़क पर वाहन की अधिकतम सुरक्षित चाल का सूत्र व्युत्पन्न कीजिए।',
        aEn: 'Resolve Normal N and Friction f into vertical/horizontal components: N cosθ - f sinθ = mg and N sinθ + f cosθ = mv²/r. Using f = μN gives v_max = √[rg (μ + tanθ)/(1 - μ tanθ)].',
        aHi: 'N और f के घटक विभाजित करने पर v_max = √[rg(μ + tanθ)/(1 - μ tanθ)] प्राप्त होता है।',
        marks: 5,
      },
      {
        qEn: 'State First Law of Thermodynamics and derive Cp - Cv = R (Mayer’s Relation).',
        qHi: 'ऊष्मागतिकी का प्रथम नियम लिखिए एवं मेयर संबंध Cp - Cv = R सिद्ध कीजिए।',
        aEn: 'dQ = dU + PdV. At constant volume dQ_v = nCv dT = dU. At constant pressure nCp dT = nCv dT + nR dT (from PV=nRT → PdV=nR dT). Dividing by n dT gives Cp - Cv = R.',
        aHi: 'dQ = dU + PdV से स्थिर आयतन पर dU = nCv dT तथा स्थिर दाब पर Cp - Cv = R सिद्ध होता है।',
        marks: 5,
      },
    ],
    pyqBoardSamples: [
      { board: 'Jharkhand Board', year: 2025, qEn: 'Show that the trajectory of a projectile fired horizontally is parabolic.', qHi: 'सिद्ध करें कि क्षैतिज रूप से छोड़े गए प्रक्षेप्य का पथ परवलयाकार होता है।', aEn: 'x = ut → t = x/u; y = ½gt² = (g/2u²)x² which is y = kx² (parabola).', aHi: 'x = ut व y = ½gt² से y = (g/2u²)x² (परवलय समीकरण)।', marks: 3 },
    ],
  },

  {
    id: 'pack-c11-sci-chem-math-bio',
    classNum: 11,
    stream: 'Science',
    board: 'All Boards',
    subject: 'Chemistry',
    chapterNumber: 1,
    title: 'Mole Concept, Atomic Structure, Bonding & Organic Chemistry',
    titleHi: 'मोल संकल्पना, परमाणु संरचना, रासायनिक आबंधन एवं कार्बनिक रसायन',
    summaryEn:
      'Class 11 Science Chemistry + Maths/Biology Core: Limiting reagent, Quantum numbers, VSEPR & Hybridisation, Le Chatelier Equilibrium & IUPAC GOC.',
    summaryHi:
      'कक्षा 11 रसायन (Science Stream): मोल अवधारणा, क्वांटम संख्याएँ, VSEPR संकरण, रासायनिक साम्य एवं IUPAC नामकरण।',
    weightageMeta: '70 Marks Theory + Practical Class 11 Science Chemistry Blueprint',
    concepts: [
      {
        titleEn: 'Mole Concept, Molarity & Limiting Reagent',
        titleHi: 'मोल संकल्पना, मोलरता एवं सीमांत अभिकर्मक',
        explanationEn:
          'Moles n = Mass / Molar Mass = Volume(L at STP)/22.4. Limiting reagent is consumed completely first and dictates product yield. Molarity M = n_solute / V_solution(L).',
        explanationHi:
          'मोल n = भार / अणुभार। जो अभिकारक अभिक्रिया में पहले समाप्त हो जाए वह सीमांत अभिकर्मक (Limiting Reagent) कहलाता है।',
        keyFactEn: 'Molality (m) uses solvent mass in kg and does NOT vary with temperature.',
        keyFactHi: 'मोललता (m) में विलायक का द्रव्यमान (kg) प्रयुक्त होता है और यह ताप से स्वतंत्र है।',
        exampleEn: 'In N₂ + 3H₂ → 2NH₃, mixing 1 mol N₂ with 1 mol H₂ makes H₂ the limiting reagent yielding only 2/3 mol NH₃.',
        exampleHi: 'N₂ + 3H₂ में 1 मोल N₂ व 1 मोल H₂ लेने पर H₂ सीमांत अभिकर्मक होगा।',
        distractorsEn: [
          'Molarity is temperature independent.',
          '1 mole of CO₂ weighs 22 g.',
          'STP molar volume is 11.2 L.',
        ],
        distractorsHi: [
          'मोलरता ताप से स्वतंत्र है।',
          '1 मोल CO₂ का भार 22 ग्राम है।',
          'STP पर मोलर आयतन 11.2 L है।',
        ],
      },
      {
        titleEn: 'Quantum Numbers & Heisenberg Uncertainty',
        titleHi: 'चार क्वांटम संख्याएँ एवं हाइजेनबर्ग अनिश्चितता सिद्धांत',
        explanationEn:
          'n (shell size), l (0..n-1 subshell shape: s,p,d,f), m_l (-l..+l orientation), m_s (+½ or -½ spin). Pauli Exclusion: No two electrons in an atom have identical 4 quantum numbers.',
        explanationHi:
          'मुख्य (n), द्विगंशी (l), चुंबकीय (m_l) और चक्रण (m_s) चार क्वांटम संख्याएँ हैं। पाउली के अनुसार दो इलेक्ट्रॉनों की चारों क्वांटम संख्याएँ समान नहीं हो सकतीं।',
        keyFactEn: 'Half-filled (d⁵) & full-filled (d¹⁰) stability makes Cr (Z=24: 3d⁵4s¹) and Cu (Z=29: 3d¹⁰4s¹) exceptions.',
        keyFactHi: 'अर्द्ध-पूर्ण व पूर्ण-पूर्ण कक्षक स्थायित्व के कारण Cr (3d⁵4s¹) व Cu (3d¹⁰4s¹) अपवाद विन्यास रखते हैं।',
        exampleEn: 'For 3d orbital: n = 3, l = 2, m_l can take 5 values (-2,-1,0,+1,+2), holding max 10 electrons.',
        exampleHi: '3d कक्षक के लिए n = 3, l = 2 और अधिकतम 10 इलेक्ट्रॉन रहते हैं।',
        distractorsEn: [
          'For n = 2, l = 2 is allowed.',
          'p-subshell holds 10 electrons.',
          's-orbital has dumbbell shape.',
        ],
        distractorsHi: [
          'n = 2 के लिए l = 2 संभव है।',
          'p-उपकोश में 10 इलेक्ट्रॉन आते हैं।',
          's-कक्षक डंबल आकार का होता है।',
        ],
      },
      {
        titleEn: 'VSEPR Theory, Hybridisation & MOT',
        titleHi: 'VSEPR सिद्धांत, संकरण एवं अणु कक्षक सिद्धांत',
        explanationEn:
          'Bond pairs + lone pairs determine molecular shape. CH₄ (sp³, tetrahedral 109.5°), NH₃ (sp³, pyramidal 107°), H₂O (sp³, bent 104.5°). Bond Order = ½(N_b - N_a).',
        explanationHi:
          'एकाकी इलेक्ट्रॉन युग्म प्रतिकर्षण से आबंध कोण घटता है: CH₄ (109.5°) > NH₃ (107°) > H₂O (104.5°)।',
        keyFactEn: 'Paramagnetic O₂ has 2 unpaired electrons in π*2p antibonding orbitals (Bond order = 2).',
        keyFactHi: 'O₂ अणु π*2p में दो अयुग्मित इलेक्ट्रॉनों के कारण अनुचुंबकीय (Paramagnetic) होता है।',
        exampleEn: 'SF₆ has sp³d² hybridisation with Octahedral geometry (90° angles).',
        exampleHi: 'SF₆ में sp³d² संकरण और अष्टफलकीय ज्यामिति होती है।',
        distractorsEn: [
          'Lone pair repulsion is weaker than bond pair repulsion.',
          'CO₂ molecule has bent V-shape.',
          'N₂ bond order is 2.',
        ],
        distractorsHi: [
          'एकाकी युग्म प्रतिकर्षण सबसे कमजोर होता है।',
          'CO₂ का आकार मुड़ा हुआ (Bent) होता है।',
          'N₂ का आबंध कोटि 2 है।',
        ],
      },
      {
        titleEn: 'Le Chatelier’s Equilibrium Principle & GOC',
        titleHi: 'ला-शातेलिए सिद्धांत एवं सामान्य कार्बनिक रसायन (GOC)',
        explanationEn:
          'Disturbing equilibrium (P, T, conc) shifts reaction to counteract stress. In GOC: Carbocation stability 3° > 2° > 1° > CH₃⁺ (hyperconjugation & +I effect); Markovnikov rule adds H⁺ to carbon with more H.',
        explanationHi:
          'साम्य पर ताप, दाब या सांद्रता बदलने पर साम्य प्रभाव कम करने की दिशा में खिसकता है। कार्बधनायन स्थायित्व: 3° > 2° > 1°।',
        keyFactEn: 'Aromaticity follows Hückel Rule: planar conjugated cyclic ring with (4n + 2) π electrons.',
        keyFactHi: 'हकल नियम के अनुसार (4n + 2) π इलेक्ट्रॉन वाले समतलीय चक्रीय यौगिक एरोमैटिक होते हैं।',
        exampleEn: 'In Haber Process N₂ + 3H₂ ⇌ 2NH₃ (ΔH < 0), HIGH pressure and OPTIMAL low temperature favour NH₃ yield.',
        exampleHi: 'हेबर विधि में अमोनिया के लिए उच्च दाब अनुकूल होता है क्योंकि उत्पाद पक्ष में मोल (4→2) कम हैं।',
        distractorsEn: [
          'Catalyst shifts equilibrium constant K.',
          '1° carbocation is more stable than 3°.',
          'Cyclobutadiene (4π) is aromatic.',
        ],
        distractorsHi: [
          'उत्प्रेरक साम्य स्थिरांक K का मान बदलता है।',
          '1° कार्बधनायन 3° से अधिक स्थायी है।',
          '4π इलेक्ट्रॉन यौगिक एरोमैटिक होते हैं।',
        ],
      },
    ],
    formulas: [
      { expr: 'Molarity M = (w × 1000)/(M_w × V_mL) | ΔG = ΔH - TΔS', meaningEn: 'Concentration & Gibbs spontaneity criterion (ΔG < 0)', meaningHi: 'मोलरता एवं गिब्स मुक्त ऊर्जा' },
      { expr: 'λ = h / mv (de Broglie) | Δx · Δp ≥ h / 4π', meaningEn: 'Dual nature & Uncertainty equations', meaningHi: 'डी-ब्रोग्ली व हाइजेनबर्ग समीकरण' },
    ],
    commonMistakesEn: [
      'Confusing Hybridisation (Electron Geometry) vs Molecular Shape (ignores lone pairs when naming shape!).',
      'Applying pH + pOH = 14 at temperatures other than 298 K.',
    ],
    commonMistakesHi: [
      'अणु की आकृति बताते समय एकाकी युग्मों के कारण कोण घटने का ध्यान रखें।',
      'IUPAC अंकन में न्यूनतम योग के बजाय प्रथम अंतर बिंदु नियम लगाएँ।',
    ],
    topperTipEn: 'Draw orbital box diagrams for MOT/Hybridisation and show unpaired electrons clearly for magnetic nature.',
    topperTipHi: 'संकरण व MOT प्रश्नों में कक्षक बॉक्स आरेख बनाकर चुंबकीय प्रकृति अवश्य लिखें।',
    directMcqs: [
      {
        qEn: 'Which electronic configuration represents Chromium (Cr, Z = 24) correctly?',
        qHi: 'क्रोमियम (Cr, Z = 24) का सही इलेक्ट्रॉनिक विन्यास है:',
        optsEn: ['[Ar] 3d⁴ 4s²', '[Ar] 3d⁵ 4s¹', '[Ar] 3d⁶ 4s⁰', '[Ar] 3d³ 4s²'],
        optsHi: ['[Ar] 3d⁴ 4s²', '[Ar] 3d⁵ 4s¹', '[Ar] 3d⁶ 4s⁰', '[Ar] 3d³ 4s²'],
        ansIdx: 1,
        expEn: 'Extra stability of exactly half-filled 3d⁵ subshell shifts one 4s electron into 3d.',
        expHi: 'अर्द्ध-पूर्ण 3d⁵ कक्षक के अतिरिक्त स्थायित्व के कारण विन्यास [Ar] 3d⁵ 4s¹ होता है।',
      },
      {
        qEn: 'What is the conjugate base of H₂SO₄?',
        qHi: 'H₂SO₄ का संयुग्मी क्षार (Conjugate Base) क्या है?',
        optsEn: ['SO₄²⁻', 'HSO₄⁻', 'H₃SO₄⁺', 'H₂O'],
        optsHi: ['SO₄²⁻', 'HSO₄⁻', 'H₃SO₄⁺', 'H₂O'],
        ansIdx: 1,
        expEn: 'Removing one H⁺ proton from acid H₂SO₄ yields conjugate base HSO₄⁻.',
        expHi: 'H₂SO₄ से एक H⁺ निकलने पर संयुग्मी क्षार HSO₄⁻ बनता है।',
      },
      {
        qEn: 'Hybridisation of central carbon in Ethyne (HC≡CH) is:',
        qHi: 'एथाइन (HC≡CH) में कार्बन का संकरण क्या होता है?',
        optsEn: ['sp³', 'sp²', 'sp', 'dsp²'],
        optsHi: ['sp³', 'sp²', 'sp', 'dsp²'],
        ansIdx: 2,
        expEn: 'Triple-bonded linear carbon has 2 sigma bonds + 2 pi bonds → sp hybridised (180°).',
        expHi: 'त्रि-आबंधित कार्बन में 2 सिग्मा बंध होने से sp संकरण (180°) होता है।',
      },
      {
        qEn: 'Which carbocation is the MOST stable?',
        qHi: 'निम्न में से कौन-सा कार्बधनायन सर्वाधिक स्थायी है?',
        optsEn: ['CH₃⁺', 'CH₃CH₂⁺', '(CH₃)₂CH⁺', '(CH₃)₃C⁺'],
        optsHi: ['CH₃⁺', 'CH₃CH₂⁺', '(CH₃)₂CH⁺', '(CH₃)₃C⁺'],
        ansIdx: 3,
        expEn: 'Tertiary carbocation (CH₃)₃C⁺ has 9 hyperconjugating α-H atoms and three +I methyl groups.',
        expHi: 'तृतीयक (3°) कार्बधनायन में 9 अतिसंयुग्मन संरचनाएँ होने से सर्वाधिक स्थायित्व होता है।',
      },
    ],
    assertionReasons: [
      {
        aEn: 'NH₃ has a higher dipole moment than NF₃ even though Fluorine is more electronegative than Hydrogen.',
        aHi: 'NF₃ की तुलना में NH₃ का द्विध्रुव आघूर्ण अधिक होता है।',
        rEn: 'In NH₃, lone pair orbital dipole reinforces N-H bond dipoles, whereas in NF₃ it opposes N-F dipoles.',
        rHi: 'NH₃ में एकाकी युग्म और N-H बंध द्विध्रुव एक ही दिशा में होते हैं, जबकि NF₃ में विपरीत दिशा में होते हैं।',
        correctType: 0,
        expEn: 'Vector addition gives higher net dipole in NH₃ (1.47 D vs 0.24 D).',
        expHi: 'सदिश योग से NH₃ का परिणामी द्विध्रुव अधिक आता है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'State Heisenberg’s Uncertainty Principle and write its mathematical equation.',
        qHi: 'हाइजेनबर्ग का अनिश्चितता सिद्धांत लिखिए एवं इसका गणितीय सूत्र बताइए।',
        aEn: 'It is impossible to determine simultaneously the exact position and exact momentum of a microscopic moving particle like an electron: Δx · Δp ≥ h / (4π).',
        aHi: 'किसी सूक्ष्म गतिशील कण की सटीक स्थिति और सटीक संवेग का एक साथ निर्धारण असंभव है: Δx · Δp ≥ h / 4π।',
        marks: 2,
      },
      {
        qEn: 'Explain why H₂O is liquid at room temperature whereas H₂S is a gas.',
        qHi: 'कमरे के ताप पर H₂O द्रव है जबकि H₂S गैस क्यों है?',
        aEn: 'High electronegativity and small size of Oxygen enable strong intermolecular Hydrogen Bonding between water molecules, whereas H₂S lacks significant H-bonding.',
        aHi: 'ऑक्सीजन की उच्च विद्युत ऋणात्मकता के कारण जल के अणुओं के बीच प्रबल अंतरा-अणुक हाइड्रोजन बंध बनता है।',
        marks: 2,
      },
    ],
    pyqBoardSamples: [
      { board: 'CBSE', year: 2025, qEn: 'Compare geometries of PCl₅ and SF₆ using hybridisation.', qHi: 'संकरण द्वारा PCl₅ व SF₆ की ज्यामिति बताइए।', aEn: 'PCl₅ is sp³d (Trigonal Bipyramidal); SF₆ is sp³d² (Octahedral).', aHi: 'PCl₅: sp³d (त्रिकोणीय द्विपिरामिडी); SF₆: sp³d² (अष्टफलकीय)।', marks: 3 },
    ],
  },

  {
    id: 'pack-c11-sci-math-bio-cs',
    classNum: 11,
    stream: 'Science',
    board: 'All Boards',
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Sets, Trigonometry, Complex Numbers, Conics, Limits & Bio/CS Core',
    titleHi: 'समुच्चय, त्रिकोणमिति, सम्मिश्र संख्या, शांकव, सीमा एवं जीव/कंप्यूटर',
    summaryEn:
      'Class 11 Science Maths + Biology & Python Pack: De Morgan Laws, Compound Trig, Argand Plane, Parabola-Ellipse, Derivatives, Cell Cycle Mitosis/Meiosis & Python Dicts.',
    summaryHi:
      'कक्षा 11 गणित (तथा जीव विज्ञान व पायथन): समुच्चय, त्रिकोणमितीय सूत्र, सम्मिश्र संख्याएँ, अवकलन सीमा, कोशिका विभाजन और पायथन।',
    weightageMeta: '80 Marks Class 11 Science Maths + Bio/CS Foundation',
    concepts: [
      {
        titleEn: 'Sets, Relations & Domain-Range Functions',
        titleHi: 'समुच्चय, संबंध एवं फलन के प्रांत-परिसर',
        explanationEn:
          'Number of subsets of a set with n elements is 2ⁿ. n(A∪B) = n(A) + n(B) - n(A∩B). Domain is valid inputs x; Range is resulting outputs y.',
        explanationHi:
          'n अवयवों वाले समुच्चय के कुल उपसमुच्चय = 2ⁿ। n(A∪B) = n(A) + n(B) - n(A∩B)।',
        keyFactEn: 'De Morgan Laws: (A ∪ B)\' = A\' ∩ B\' and (A ∩ B)\' = A\' ∪ B\'.',
        keyFactHi: 'डी-मॉर्गन नियम: (A ∪ B)\' = A\' ∩ B\' तथा (A ∩ B)\' = A\' ∪ B\'।',
        exampleEn: 'If A has 3 elements and B has 2 elements, number of relations from A to B = 2^(3×2) = 64.',
        exampleHi: 'यदि n(A)=3 व n(B)=2, तो A से B में कुल संबंध = 2⁶ = 64।',
        distractorsEn: [
          'Null set {} has zero subsets.',
          'n(A×B) = n(A) + n(B).',
          '(A∩B)\' = A\' ∩ B\'.',
        ],
        distractorsHi: [
          'रिक्त समुच्चय के 0 उपसमुच्चय होते हैं।',
          'n(A×B) = n(A) + n(B) होता है।',
          '(A∩B)\' = A\' ∩ B\' होता है।',
        ],
      },
      {
        titleEn: 'Complex Numbers, Permutations & Binomial Theorem',
        titleHi: 'सम्मिश्र संख्याएँ, क्रमचय-संचय एवं द्विपद प्रमेय',
        explanationEn:
          'i = √-1, i² = -1, i⁴ = 1. Modulus |a + ib| = √(a² + b²). Permutations ⁿPᵣ = n!/(n-r)!; Combinations ⁿCᵣ = n!/[r!(n-r)!].',
        explanationHi:
          'i² = -1, i⁴ = 1। मापांक |a + ib| = √(a² + b²)। संचय ⁿCᵣ = n!/[r!(n-r)!]।',
        keyFactEn: 'General term in (a + b)ⁿ is T_(r+1) = ⁿCᵣ a^(n-r) b^r.',
        keyFactHi: '(a + b)ⁿ के प्रसार में व्यापक पद T_(r+1) = ⁿCᵣ a^(n-r) b^r होता है।',
        exampleEn: 'Evaluate ⁷C₂ = (7×6)/2 = 21; i⁹ = (i⁴)² · i = i.',
        exampleHi: '⁷C₂ = 21 तथा i⁹ = i होता है।',
        distractorsEn: [
          'i² equals +1.',
          '0! equals 0.',
          'ⁿCᵣ = ⁿC_(n+r).',
        ],
        distractorsHi: [
          'i² = +1 होता है।',
          '0! का मान 0 होता है।',
          'ⁿCᵣ = ⁿC_(n+r) होता है।',
        ],
      },
      {
        titleEn: 'Straight Lines, Parabola, Ellipse & Limits',
        titleHi: 'सरल रेखा, शांकव परिच्छेद, सीमा एवं अवकलज',
        explanationEn:
          'Perpendicular lines satisfy m₁m₂ = -1. Eccentricity e: Parabola e=1, Ellipse e<1, Hyperbola e>1. Standard limits: lim(x→0) sinx/x = 1; d/dx(xⁿ) = nxⁿ⁻¹.',
        explanationHi:
          'लंब रेखाओं की प्रवणता m₁m₂ = -1। उत्केंद्रता: परवलय e=1, दीर्घवृत्त e<1, अतिपरवलय e>1। सीमा lim(x→0) sinx/x = 1।',
        keyFactEn: 'Derivative of sin x is cos x; derivative of cos x is -sin x; Product rule (uv)\' = u\'v + uv\'.',
        keyFactHi: 'sin x का अवकलज cos x तथा cos x का अवकलज -sin x होता है।',
        exampleEn: 'lim(x→2) (x³ - 8)/(x - 2) = 3(2)² = 12 (using formula (xⁿ - aⁿ)/(x - a) → n aⁿ⁻¹).',
        exampleHi: 'lim(x→2) (x³ - 8)/(x - 2) = 3 × 2² = 12।',
        distractorsEn: [
          'Parallel lines have m₁m₂ = -1.',
          'Ellipse has eccentricity e > 1.',
          'Derivative of cos x is +sin x.',
        ],
        distractorsHi: [
          'समानांतर रेखाओं के लिए m₁m₂ = -1 होता है।',
          'दीर्घवृत्त के लिए e > 1 होता है।',
          'cos x का अवकलज +sin x होता है।',
        ],
      },
      {
        titleEn: 'Class 11 Biology & Python Science Highlights',
        titleHi: 'कक्षा 11 जीव विज्ञान (कोशिका चक्र) व कंप्यूटर (Python) सार',
        explanationEn:
          'Biology: Meiosis I Crossing over at Pachytene creates genetic variation; Photosystem II splits H₂O liberating O₂; RuBisCO drives Calvin Cycle. Computer Science: Python lists [] are mutable while tuples () are immutable; Dictionaries store key:value pairs.',
        explanationHi:
          'जीव विज्ञान: अर्धसूत्री विभाजन (Pachytene) में जीन विनिमय होता है। पायथन में List परिवर्तनीय (Mutable) व Tuple अपरिवर्तनीय (Immutable) होते हैं।',
        keyFactEn: 'DNA replicates strictly during S (Synthesis) phase of Interphase.',
        keyFactHi: 'कोशिका चक्र की S-प्रावस्था (Synthesis Phase) में DNA का द्विगुणन होता है।',
        exampleEn: 'In Python: d = {"Class": 11}; d["Stream"] = "Science" updates dictionary cleanly.',
        exampleHi: 'पायथन शब्दकोश key:value जोड़ों में डेटा संग्रहीत करता है।',
        distractorsEn: [
          'Mitosis halves chromosome number.',
          'Python tuples support .append().',
          'Calvin cycle occurs inside mitochondrial matrix.',
        ],
        distractorsHi: [
          'समसूत्री विभाजन में गुणसूत्र आधे हो जाते हैं।',
          'पायथन Tuple में .append() काम करता है।',
          'केल्विन चक्र माइटोकॉन्ड्रिया में होता है।',
        ],
      },
    ],
    formulas: [
      { expr: 'sin(A ± B) = sinA cosB ± cosA sinB | cos2A = 1 - 2sin²A = 2cos²A - 1', meaningEn: 'Compound & Double-angle trigonometry', meaningHi: 'त्रिकोणमितीय योग एवं द्विगुण कोण सूत्र' },
      { expr: 'lim(x→a) (xⁿ - aⁿ)/(x - a) = n·aⁿ⁻¹ | lim(x→0) sinx / x = 1', meaningEn: 'Standard Class 11 Calculus Limits', meaningHi: 'सीमा के मानक सूत्र' },
      { expr: 'Standard Deviation σ = √[∑(xᵢ - x̄)² / N]', meaningEn: 'Statistics Dispersion Formula', meaningHi: 'मानक विचलन सूत्र' },
    ],
    commonMistakesEn: [
      'Taking square root of (-a) × (-b) as √(ab) instead of i²√(ab) = -√(ab).',
      'Applying lim(x→0) (sin x)/x = 1 when angle x is in degrees instead of radians.',
    ],
    commonMistakesHi: [
      '√(-4) × √(-9) = (2i)(3i) = -6 होगा, न कि +6।',
      'त्रिकोणमितीय सीमाओं में कोण x सदैव रेडियन में होना चाहिए।',
    ],
    topperTipEn: 'Memorize cos(2x) in all 4 forms (cos²-sin², 2cos²-1, 1-2sin², (1-tan²)/(1+tan²)) — it solves 60% of Calculus!',
    topperTipHi: 'cos 2x के चारों रूप याद रखें; कक्षा 11 व 12 के अवकलन-समाकलन में ये सबसे ज्यादा काम आते हैं।',
    directMcqs: [
      {
        qEn: 'How many proper subsets does a set with 4 elements have?',
        qHi: '4 अवयवों वाले समुच्चय के कितने उचित उपसमुच्चय (Proper Subsets) होते हैं?',
        optsEn: ['16', '15', '8', '14'],
        optsHi: ['16', '15', '8', '14'],
        ansIdx: 1,
        expEn: 'Total subsets = 2⁴ = 16; excluding the set itself gives 16 - 1 = 15 proper subsets.',
        expHi: 'कुल उपसमुच्चय = 2⁴ = 16; स्वयं को छोड़कर 15 उचित उपसमुच्चय।',
      },
      {
        qEn: 'The multiplicative inverse of complex number z = 3 - 4i is:',
        qHi: 'सम्मिश्र संख्या z = 3 - 4i का गुणात्मक प्रतिलोम क्या है?',
        optsEn: ['(3 + 4i)/25', '(3 - 4i)/25', '(3 + 4i)/5', '(4 + 3i)/25'],
        optsHi: ['(3 + 4i)/25', '(3 - 4i)/25', '(3 + 4i)/5', '(4 + 3i)/25'],
        ansIdx: 0,
        expEn: 'z⁻¹ = z̄ / |z|² = (3 + 4i) / (9 + 16) = (3 + 4i)/25.',
        expHi: 'z⁻¹ = z̄ / |z|² = (3 + 4i)/25।',
      },
      {
        qEn: 'What is the derivative of f(x) = x sin x with respect to x?',
        qHi: 'x के सापेक्ष f(x) = x sin x का अवकलज क्या होगा?',
        optsEn: ['cos x', 'x cos x + sin x', 'x cos x - sin x', 'sin x'],
        optsHi: ['cos x', 'x cos x + sin x', 'x cos x - sin x', 'sin x'],
        ansIdx: 1,
        expEn: 'By Product Rule: x·(cos x) + (1)·sin x = x cos x + sin x.',
        expHi: 'गुणन नियम से: x cos x + sin x।',
      },
      {
        qEn: 'Which phase of Meiosis-I involves Crossing Over between homologous chromosomes?',
        qHi: 'अर्धसूत्री विभाजन-I की किस उप-अवस्था में जीन विनिमय (Crossing Over) होता है?',
        optsEn: ['Leptotene', 'Zygotene', 'Pachytene', 'Diakinesis'],
        optsHi: ['लेप्टोटीन', 'जाइगोटीन', 'पैकीटीन', 'डायाकाइनेसिस'],
        ansIdx: 2,
        expEn: 'Recombinase enzyme catalyzes crossing over during Pachytene.',
        expHi: 'पैकीटीन अवस्था में रिकॉम्बिनेज एंजाइम की मदद से जीन विनिमय होता है।',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Every function is a relation, but every relation is not necessarily a function.',
        aHi: 'प्रत्येक फलन एक संबंध होता है, किंतु प्रत्येक संबंध फलन नहीं होता।',
        rEn: 'A function requires every element in the domain to have one and only one unique image.',
        rHi: 'फलन में प्रांत के प्रत्येक अवयव का केवल एक अद्वितीय प्रतिबिंब होना अनिवार्य है।',
        correctType: 0,
        expEn: 'Uniqueness of output makes functions a special subset of relations.',
        expHi: 'अद्वितीय प्रतिबिंब की शर्त फलन को विशेष संबंध बनाती है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Find the derivative of sin x from First Principle.',
        qHi: 'प्रथम सिद्धांत से sin x का अवकलज ज्ञात कीजिए।',
        aEn: 'f\'(x) = lim(h→0) [sin(x+h) - sin x]/h = lim(h→0) [2 cos(x + h/2) sin(h/2)] / h = cos x · lim(h→0) sin(h/2)/(h/2) = cos x.',
        aHi: 'प्रथम सिद्धांत सूत्र lim(h→0)[f(x+h)-f(x)]/h व sinC - sinD सूत्र लगाने पर cos x प्राप्त होता है।',
        marks: 5,
      },
      {
        qEn: 'Find coordinates of focus and equation of directrix of parabola y² = 12x.',
        qHi: 'परवलय y² = 12x की नाभि के निर्देशांक तथा नियता का समीकरण ज्ञात करें।',
        aEn: 'Compare with y² = 4ax → 4a = 12 → a = 3. Focus = (3, 0); Directrix: x = -3.',
        aHi: 'y² = 4ax से तुलना पर 4a = 12 ⇒ a = 3। नाभि = (3, 0) और नियता x = -3।',
        marks: 2,
      },
    ],
    pyqBoardSamples: [
      { board: 'CBSE', year: 2024, qEn: 'Solve sin 2x - sin 4x + sin 6x = 0.', qHi: 'हल करें: sin 2x - sin 4x + sin 6x = 0।', aEn: 'Group (sin 6x + sin 2x) - sin 4x = 2 sin 4x cos 2x - sin 4x = sin 4x (2cos 2x - 1) = 0 → x = nπ/4 or nπ ± π/6.', aHi: 'sin 4x(2cos 2x - 1) = 0 ⇒ x = nπ/4 या nπ ± π/6।', marks: 5 },
    ],
  },

  {
    id: 'pack-c11-comm-acc-bst',
    classNum: 11,
    stream: 'Commerce',
    board: 'All Boards',
    subject: 'Accountancy',
    chapterNumber: 1,
    title: 'Accounting Principles, Journal, Ledger, Trial Balance & BRS',
    titleHi: 'लेखांकन सिद्धांत, जर्नल, खाता-बही, तलपट एवं बैंक समाधान विवरण',
    summaryEn:
      'Class 11 Commerce Accountancy Core: Double Entry Golden Rules, GAAP Principles (Accrual, Prudence, Going Concern), GST Journal Entries, Cash Book & Depreciation (SLM/WDV).',
    summaryHi:
      'कक्षा 11 कॉमर्स लेखाशास्त्र: दोहरा लेखा प्रणाली के स्वर्णिम नियम, लेखांकन मान्यताएँ, जर्नल प्रविष्टि, रोकड़ बही, बैंक समाधान (BRS) व मूल्यह्रास।',
    weightageMeta: '80 Marks Class 11 Commerce Accountancy Board Blueprint',
    concepts: [
      {
        titleEn: 'Accounting Equation & Three Golden Rules',
        titleHi: 'लेखांकन समीकरण एवं तीन स्वर्णिम नियम',
        explanationEn:
          'Basic Equation: Assets = Liabilities + Capital. Golden Rules: Personal (Dr. Receiver, Cr. Giver); Real (Dr. What comes in, Cr. What goes out); Nominal (Dr. Expenses/Losses, Cr. Incomes/Gains).',
        explanationHi:
          'लेखांकन समीकरण: संपत्तियाँ = दायित्व + पूँजी। व्यक्तिगत (पाने वाला डेबिट, देने वाला क्रेडिट), वास्तविक (आने वाली संपत्ति डेबिट), नाममात्र (व्यय डेबिट, आय क्रेडिट)।',
        keyFactEn: 'Every transaction affects at least two accounts maintaining equality of Debit and Credit.',
        keyFactHi: 'दोहरा लेखा प्रणाली में प्रत्येक लेन-देन के कुल डेबिट व क्रेडिट सदैव बराबर होते हैं।',
        exampleEn: 'Goods sold for ₹10,000 cash: Debit Cash A/c (Real comes in) ₹10,000; Credit Sales A/c (Nominal income) ₹10,000.',
        exampleHi: '₹10,000 की नकद बिक्री: Cash A/c Dr. 10,000; To Sales A/c 10,000।',
        distractorsEn: [
          'Capital is treated as an Asset of the business.',
          'Expenses carry a Credit balance normally.',
          'Creditors are Real Accounts.',
        ],
        distractorsHi: [
          'पूँजी व्यवसाय की संपत्ति होती है।',
          'व्ययों का शेष सामान्यतः क्रेडिट होता है।',
          'लेनदार वास्तविक खाता होते हैं।',
        ],
      },
      {
        titleEn: 'GAAP Accounting Concepts & Conventions',
        titleHi: 'लेखांकन सिद्धांत एवं परंपराएँ (Prudence, Accrual, Entity)',
        explanationEn:
          'Business Entity separates owner from business (hence Capital is internal liability). Prudence/Conservatism: Anticipate no profits but provide for all possible losses. Accrual records revenue/expense when earned/incurred.',
        explanationHi:
          'पृथक अस्तित्व अवधारणा के कारण मालिक व व्यापार अलग हैं। रूढ़िवादिता सिद्धांत: संभावित हानियों का आयोजन करें, पर अप्रत्याशित लाभों की उपेक्षा करें।',
        keyFactEn: 'Closing stock is valued at Cost or Net Realizable Value, WHICHEVER IS LOWER (Conservatism).',
        keyFactHi: 'अंतिम रहतिया (Closing Stock) का मूल्यांकन लागत या बाजार मूल्य में से जो कम हो उस पर होता है।',
        exampleEn: 'Creating Provision for Doubtful Debts applies the Prudence/Conservatism convention.',
        exampleHi: 'संदिग्ध ऋण आयोजन बनाना रूढ़िवादिता सिद्धांत का पालन है।',
        distractorsEn: [
          'Going concern assumes business shuts down next month.',
          'Prudence encourages recording expected future profit early.',
          'Owner personal rent is business office expense.',
        ],
        distractorsHi: [
          'निरंतरता अवधारणा व्यापार के तुरंत बंद होने को मानती है।',
          'रूढ़िवादिता में भावी लाभ पहले दर्ज कर लेते हैं।',
          'मालिक का निजी किराया व्यापार का खर्च है।',
        ],
      },
      {
        titleEn: 'Cash Book, Contra Entries & BRS',
        titleHi: 'रोकड़ बही, कॉन्ट्रा प्रविष्टि एवं बैंक समाधान विवरण (BRS)',
        explanationEn:
          'Double-column Cash Book tracks Cash & Bank. Cash deposited into bank or withdrawn from bank for office use is a Contra Entry marked "C" on both sides. BRS reconciles Cash Book bank balance with Pass Book.',
        explanationHi:
          'जब नकद बैंक में जमा किया जाए या कार्यालय उपयोग हेतु निकाला जाए तो कॉन्ट्रा प्रविष्टि (C) होती है। BRS रोकड़ बही और पासबुक के अंतर का मिलान करता है।',
        keyFactEn: 'Cheques issued but not yet presented for payment are ADDED back when starting from Cash Book Dr. balance.',
        keyFactHi: 'निर्गमित चेक जो भुगतान हेतु प्रस्तुत नहीं हुए, रोकड़ बही के डेबिट शेष में जोड़े जाते हैं।',
        exampleEn: 'Bank charges ₹250 debited in Pass Book only → Deduct ₹250 from Cash Book balance during BRS.',
        exampleHi: 'पासबुक में कटे बैंक शुल्क को मिलान करते समय रोकड़ बही शेष से घटाया जाता है।',
        distractorsEn: [
          'Cash Book never shows a debit balance.',
          'Withdrawing cash for personal use is a Contra Entry.',
          'BRS is prepared by the Bank Manager.',
        ],
        distractorsHi: [
          'रोकड़ बही में कभी डेबिट शेष नहीं होता।',
          'निजी उपयोग हेतु आहरण कॉन्ट्रा प्रविष्टि है।',
          'BRS बैंक द्वारा बनाया जाता है।',
        ],
      },
      {
        titleEn: 'Depreciation Methods (SLM vs WDV) & Trial Balance',
        titleHi: 'मूल्यह्रास (SLM व WDV) एवं तलपट (Trial Balance)',
        explanationEn:
          'Straight Line Method (SLM): Fixed depreciation = (Cost - Scrap) / Life. Written Down Value (WDV): Fixed % on diminishing book value each year. Trial Balance checks arithmetical accuracy of Ledger.',
        explanationHi:
          'स्थायी किश्त विधि (SLM) में ह्रास प्रतिवर्ष समान रहता है; घटती शेष विधि (WDV) में घटते हुए पुस्तक मूल्य पर % लगता है।',
        keyFactEn: 'Errors of Omission (unrecorded voucher) or Compensating errors do NOT disturb Trial Balance agreement.',
        keyFactHi: 'भूल की अशुद्धि (पूर्ण लोप) या क्षतिपूरक अशुद्धि होने पर भी तलपट का योग मिल जाता है।',
        exampleEn: 'Machine ₹1,00,000, Scrap ₹10,000, Life 9 yrs → SLM annual depreciation = (1,00,000 - 10,000)/9 = ₹10,000.',
        exampleHi: '₹1,00,000 की मशीन (अवशिष्ट ₹10,000, जीवन 9 वर्ष) का वार्षिक SLM ह्रास = ₹10,000।',
        distractorsEn: [
          'Land suffers heavy annual wear-and-tear depreciation.',
          'Under WDV, depreciation amount increases yearly.',
          'Trial Balance proves zero omission errors.',
        ],
        distractorsHi: [
          'भूमि पर प्रतिवर्ष भारी मूल्यह्रास लगता है।',
          'WDV में ह्रास राशि प्रतिवर्ष बढ़ती जाती है।',
          'तलपट मिलने का अर्थ है कि कोई भूल नहीं हुई।',
        ],
      },
    ],
    formulas: [
      { expr: 'Assets = Liabilities + Capital', meaningEn: 'Fundamental Accounting Equation', meaningHi: 'मूल लेखांकन समीकरण' },
      { expr: 'SLM Annual Dep = (Cost - Scrap Value) / Useful Life', meaningEn: 'Straight Line Depreciation Formula', meaningHi: 'स्थायी किश्त मूल्यह्रास सूत्र' },
      { expr: 'Gross Profit = Net Sales - COGS | COGS = Opening Stock + Net Purchases + Direct Exp - Closing Stock', meaningEn: 'Trading Account Final Accounts', meaningHi: 'व्यापार खाता व सकल लाभ सूत्र' },
    ],
    commonMistakesEn: [
      'Crediting Capital when owner withdraws cash (use Drawings A/c Dr., To Cash/Bank A/c!).',
      'Forgetting Trade Discount is deducted in invoice but NOT recorded in Journal books, whereas Cash Discount IS recorded.',
    ],
    commonMistakesHi: [
      'व्यापारिक छूट (Trade Discount) की जर्नल प्रविष्टि नहीं की जाती, केवल नकद छूट दर्ज होती है।',
      'निजी खर्च के लिए आहरण खाते (Drawings A/c) को डेबिट करें।',
    ],
    topperTipEn: 'Always write crisp narrations in brackets below every Journal entry and show working notes cleanly.',
    topperTipHi: 'हर जर्नल प्रविष्टि के नीचे संक्षिप्त स्पष्टीकरण (Narration) और कार्य-टिप्पणी अवश्य लिखें।',
    directMcqs: [
      {
        qEn: 'Which principle states that Closing Stock is valued at cost or market price, whichever is lower?',
        qHi: 'अंतिम रहतिया का मूल्यांकन लागत या बाजार मूल्य में से जो कम हो उस पर किस सिद्धांत से होता है?',
        optsEn: ['Going Concern', 'Conservatism (Prudence)', 'Consistency', 'Money Measurement'],
        optsHi: ['निरंतरता सिद्धांत', 'रूढ़िवादिता (सतर्कता) सिद्धांत', 'एकरूपता सिद्धांत', 'मुद्रा माप सिद्धांत'],
        ansIdx: 1,
        expEn: 'Conservatism/Prudence guards against overstating profits and assets.',
        expHi: 'रूढ़िवादिता सिद्धांत लाभ को बढ़ा-चढ़ाकर दिखाने से रोकता है।',
      },
      {
        qEn: 'Bank Reconciliation Statement (BRS) is prepared to reconcile:',
        qHi: 'बैंक समाधान विवरण (BRS) किसके बीच अंतर के मिलान हेतु बनाया जाता है?',
        optsEn: ['Trial Balance & Balance Sheet', 'Cash Book bank column & Bank Pass Book', 'Sales Book & Purchase Book', 'Debtor & Creditor ledgers'],
        optsHi: ['तलपट व चिट्ठा', 'रोकड़ बही के बैंक कॉलम व पासबुक', 'क्रय बही व विक्रय बही', 'देनदार व लेनदार'],
        ansIdx: 1,
        expEn: 'BRS explains timing differences and omissions between Cash Book (bank column) and Pass Book.',
        expHi: 'BRS रोकड़ बही के बैंक शेष और बैंक पासबुक के शेष का मिलान करता है।',
      },
      {
        qEn: 'If Opening Capital is ₹80,000, Drawings ₹10,000, Profit ₹25,000, what is Closing Capital?',
        qHi: 'प्रारंभिक पूँजी ₹80,000, आहरण ₹10,000 व लाभ ₹25,000 होने पर अंतिम पूँजी क्या होगी?',
        optsEn: ['₹1,15,000', '₹95,000', '₹65,000', '₹1,05,000'],
        optsHi: ['₹1,15,000', '₹95,000', '₹65,000', '₹1,05,000'],
        ansIdx: 1,
        expEn: 'Closing Capital = 80,000 + 25,000 - 10,000 = ₹95,000.',
        expHi: '80,000 + 25,000 - 10,000 = ₹95,000।',
      },
      {
        qEn: 'A machine costing ₹50,000 depreciates @ 10% p.a. under WDV. What is depreciation in the 2nd year?',
        qHi: '₹50,000 की मशीन पर 10% वार्षिक घटती शेष विधि (WDV) से दूसरे वर्ष का मूल्यह्रास क्या होगा?',
        optsEn: ['₹5,000', '₹4,500', '₹4,000', '₹5,500'],
        optsHi: ['₹5,000', '₹4,500', '₹4,000', '₹5,500'],
        ansIdx: 1,
        expEn: 'Year 1 dep = 5,000 → Book Value = 45,000 → Year 2 dep = 10% of 45,000 = ₹4,500.',
        expHi: 'प्रथम वर्ष ह्रास ₹5,000 के बाद मूल्य ₹45,000 बचता है, जिसका 10% = ₹4,500।',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Capital introduced by the proprietor is shown on the Liabilities side of the Balance Sheet.',
        aHi: 'व्यापार के स्वामी द्वारा लगाई गई पूँजी चिट्ठे के दायित्व (Liabilities) पक्ष में दिखाई जाती है।',
        rEn: 'According to the Business Entity Concept, business and owner are distinct entities and business owes capital back to the owner.',
        rHi: 'पृथक व्यावसायिक अस्तित्व अवधारणा के अनुसार व्यवसाय व मालिक अलग हैं और पूँजी व्यवसाय पर मालिक का दावा है।',
        correctType: 0,
        expEn: 'Internal liability arises from Business Entity Principle.',
        expHi: 'पृथक अस्तित्व सिद्धांत के कारण पूँजी व्यापार के लिए आंतरिक दायित्व है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Pass Journal entries: (a) Started business with cash ₹1,00,000; (b) Bought goods from Mohan ₹20,000; (c) Paid salary ₹5,000.',
        qHi: 'जर्नल प्रविष्टि करें: (a) नकद ₹1,00,000 से व्यापार शुरू किया; (b) मोहन से ₹20,000 का माल उधार खरीदा; (c) ₹5,000 वेतन दिया।',
        aEn: '(a) Cash A/c Dr. 1,00,000 To Capital A/c 1,00,000; (b) Purchases A/c Dr. 20,000 To Mohan 20,000; (c) Salary A/c Dr. 5,000 To Cash A/c 5,000.',
        aHi: '(a) Cash Dr. 1,00,000 To Capital; (b) Purchases Dr. 20,000 To Mohan; (c) Salary Dr. 5,000 To Cash।',
        marks: 3,
      },
      {
        qEn: 'Distinguish between Straight Line Method (SLM) and Written Down Value (WDV) Method of Depreciation.',
        qHi: 'स्थायी किश्त विधि (SLM) एवं घटती शेष विधि (WDV) में तीन अंतर लिखिए।',
        aEn: '1. Basis: Original cost (SLM) vs Book value (WDV). 2. Annual amount: Constant (SLM) vs Decreases every year (WDV). 3. Zero value: Asset becomes zero in SLM, never zero in WDV.',
        aHi: '1. आधार: मूल लागत (SLM) बनाम घटता शेष (WDV)। 2. वार्षिक राशि: स्थिर बनाम घटती हुई। 3. मान्यता: आयकर अधिनियम द्वारा WDV मान्य है।',
        marks: 3,
      },
    ],
    pyqBoardSamples: [
      { board: 'CBSE', year: 2025, qEn: 'Prepare an Accounting Equation for: Cash ₹50,000 introduced; Goods bought on credit ₹12,000; Goods sold for ₹8,000 (cost ₹6,000).', qHi: 'लेखांकन समीकरण तैयार करें: नकद ₹50,000, उधार क्रय ₹12,000, ₹6,000 का माल ₹8,000 में बेचा।', aEn: 'Cash 58,000 + Stock 6,000 = Creditors 12,000 + Capital 52,000 (64,000 = 64,000).', aHi: 'नकद 58,000 + स्टॉक 6,000 = लेनदार 12,000 + पूँजी 52,000।', marks: 3 },
    ],
  },

  {
    id: 'pack-c11-comm-bst-econ',
    classNum: 11,
    stream: 'Commerce',
    board: 'All Boards',
    subject: 'Business Studies',
    chapterNumber: 1,
    title: 'Forms of Business, MSME & Economics (Statistics + Consumer Eqm)',
    titleHi: 'व्यवसाय संगठन के रूप, MSME एवं अर्थशास्त्र (सांख्यिकी व मांग)',
    summaryEn:
      'Class 11 Commerce Business Studies & Microeconomics/Statistics: Sole Proprietorship, Partnership Deed, Joint Stock Company, Law of Demand, Price Elasticity & Standard Deviation.',
    summaryHi:
      'कक्षा 11 कॉमर्स व्यवसाय अध्ययन व अर्थशास्त्र: एकल स्वामित्व, साझेदारी, कंपनी, मांग का नियम, मांग की लोच तथा सहसंबंध/माध्य।',
    weightageMeta: '80 Marks Class 11 Commerce Business Studies & Economics Combined Pack',
    concepts: [
      {
        titleEn: 'Sole Proprietorship, Partnership & Company',
        titleHi: 'एकल स्वामित्व, साझेदारी एवं संयुक्त पूँजी कंपनी',
        explanationEn:
          'Sole Proprietorship has 1 owner with unlimited liability. Partnership (Indian Partnership Act 1932) allows max 50 partners sharing profits. Company (Companies Act 2013) is an artificial legal person with perpetual succession & limited liability.',
        explanationHi:
          'एकल व्यवसाय में एक स्वामी व असीमित दायित्व होता है। कंपनी अधिनियम 2013 के अनुसार कंपनी कृत्रिम वैधानिक व्यक्ति है जिसका दायित्व सीमित होता है।',
        keyFactEn: 'Public Company requires minimum 7 members; Private Company requires minimum 2 members (max 200).',
        keyFactHi: 'सार्वजनिक कंपनी में न्यूनतम 7 सदस्य तथा निजी कंपनी में न्यूनतम 2 (अधिकतम 200) सदस्य होते हैं।',
        exampleEn: 'Cooperative Society follows democratic rule "One Member, One Vote" regardless of capital share.',
        exampleHi: 'सहकारी समिति में "एक सदस्य, एक मत" का लोकतांत्रिक सिद्धांत लागू होता है।',
        distractorsEn: [
          'Sole proprietor enjoys limited liability.',
          'Private company invites public to buy shares freely.',
          'Partnership requires min 7 partners.',
        ],
        distractorsHi: [
          'एकल स्वामी का दायित्व सीमित होता है।',
          'निजी कंपनी जनता को शेयर बेचती है।',
          'साझेदारी में न्यूनतम 7 सदस्य आवश्यक हैं।',
        ],
      },
      {
        titleEn: 'Public, Private, Global Enterprises & MSME',
        titleHi: 'सार्वजनिक उपक्रम, MNC एवं लघु व्यवसाय (MSME)',
        explanationEn:
          'Departmental Undertakings (Railways), Statutory Corporations (LIC, RBI), Government Companies (BHEL, SAIL with ≥51% Govt equity). MSMEs generate high employment with low capital investment.',
        explanationHi:
          'सरकारी कंपनी (BHEL, SAIL) में सरकार की कम से कम 51% हिस्सेदारी होती है; LIC एक वैधानिक निगम है।',
        keyFactEn: 'MOA (Memorandum of Association) is the Charter defining external company objectives; AOA contains internal rules.',
        keyFactHi: 'पार्षद सीमा नियम (MOA) कंपनी का मुख्य चार्टर है; पार्षद अंतर्नियम (AOA) आंतरिक नियम बताता है।',
        exampleEn: 'NABARD & SIDBI provide credit support to rural industries and MSMEs.',
        exampleHi: 'SIDBI और NABARD लघु एवं ग्रामीण उद्योगों को वित्त प्रदान करते हैं।',
        distractorsEn: [
          'Government holds <25% in Govt Companies.',
          'AOA supersedes MOA.',
          'Indian Railways is a Private MNC.',
        ],
        distractorsHi: [
          'सरकारी कंपनी में सरकार का हिस्सा 25% से कम होता है।',
          'AOA, MOA से ऊपर होता है।',
          'भारतीय रेल एक निजी कंपनी है।',
        ],
      },
      {
        titleEn: 'Consumer Equilibrium, Law of Demand & Elasticity',
        titleHi: 'उपभोक्ता संतुलन, मांग का नियम एवं मांग की लोच',
        explanationEn:
          'Marginal Utility diminishes with extra units (DMU). Consumer Equilibrium: MU_x / P_x = MU_y / P_y and MRS_xy = P_x / P_y (Indifference Curve). Law of Demand shows inverse P–Q relation ceteris paribus.',
        explanationHi:
          'सीमांत उपयोगिता ह्रास नियम से अतिरिक्त इकाई से संतुष्टि घटती है। अन्य बातें समान रहने पर कीमत बढ़ने से मांग घटती है।',
        keyFactEn: 'Price Elasticity E_d = (% change in Qd) / (% change in P); Perfectly Inelastic demand is vertical (E_d = 0).',
        keyFactHi: 'मांग की कीमत लोच E_d = (% मांग परिवर्तन) / (% कीमत परिवर्तन)। पूर्णतः बेलोचदार मांग वक्र Y-अक्ष के समानांतर होता है।',
        exampleEn: 'Necessities like salt & insulin have inelastic demand (E_d < 1); luxuries like ACs have elastic demand (E_d > 1).',
        exampleHi: 'नमक व दवाइयों की मांग बेलोचदार (E_d < 1) तथा विलासिता वस्तुओं की मांग लोचदार (E_d > 1) होती है।',
        distractorsEn: [
          'Budget line slope equals +P_x / P_y? Slope magnitude is P_x/P_y, sign is negative; wrong claim: Demand curve slopes upward normally.',
          'Giffen goods violate consumer income rise.',
          'Substitute goods rise in price reduces other demand.',
        ],
        distractorsHi: [
          'सामान्य वस्तुओं का मांग वक्र ऊपर की ओर उठता है।',
          'प्रतिस्थापन वस्तु (चाय-कॉफी) के मूल्य में विपरीत संबंध होता है।',
          'अधिक उपयोगिता पर सीमांत उपयोगिता बढ़ती जाती है।',
        ],
      },
      {
        titleEn: 'Production, Cost Curves & Statistics Correlation',
        titleHi: 'उत्पादन फलन, लागत वक्र एवं सांख्यिकी सहसंबंध',
        explanationEn:
          'Law of Variable Proportions: TP rises at increasing rate, diminishing rate, then falls (MP becomes negative). Total Cost TC = TFC + TVC; AC = AFC + AVC.',
        explanationHi:
          'कुल लागत TC = कुल स्थिर लागत (TFC) + कुल परिवर्ती लागत (TVC)। सीमांत लागत (MC) AC को उसके न्यूनतम बिंदु पर नीचे से काटती है।',
        keyFactEn: 'Karl Pearson Correlation coefficient r lies strictly between -1 and +1 (-1 ≤ r ≤ +1).',
        keyFactHi: 'कार्ल पियर्सन सहसंबंध गुणांक r का मान सदैव -1 से +1 के बीच रहता है।',
        exampleEn: 'Median graphically corresponds to intersection of Less-Than and More-Than Ogives.',
        exampleHi: 'से कम और से अधिक तोरण (Ogive) के कटान बिंदु से माध्यक प्राप्त होता है।',
        distractorsEn: [
          'TFC rises continuously with output.',
          'Correlation r can equal 1.8.',
          'MC cuts AC at its maximum point.',
        ],
        distractorsHi: [
          'उत्पादन बढ़ने पर स्थिर लागत (TFC) लगातार बढ़ती है।',
          'सहसंबंध गुणांक r = 1.8 हो सकता है।',
          'MC वक्र AC को अधिकतम बिंदु पर काटता है।',
        ],
      },
    ],
    formulas: [
      { expr: 'E_d = -(ΔQ / ΔP) × (P / Q) | Consumer Eqm: MU_x / P_x = MU_m', meaningEn: 'Microeconomics Demand Elasticity & Utility', meaningHi: 'मांग की लोच एवं उपभोक्ता संतुलन सूत्र' },
      { expr: 'TC = TFC + TVC ; MCₙ = TCₙ - TCₙ₋₁ ; AR = TR / Q', meaningEn: 'Cost & Revenue equations', meaningHi: 'लागत व आगम समीकरण' },
    ],
    commonMistakesEn: [
      'Confusing Movement along demand curve (due to own Price) with Shift in demand curve (due to Income, Tastes, Substitutes).',
      'Mixing up Memorandum of Association (MOA) with Prospectus.',
    ],
    commonMistakesHi: [
      'मांग में विस्तार-संकुचन (कीमत के कारण) और मांग में वृद्धि-कमी (अन्य कारकों से खिसकाव) को अलग रखें।',
      'वक्र बनाते समय दोनों अक्षों (X पर मात्रा, Y पर कीमत/लागत) का नाम अवश्य लिखें।',
    ],
    topperTipEn: 'In Economics 4–6 mark answers, always support theory with a neat numerical schedule and labeled X-Y diagram.',
    topperTipHi: 'अर्थशास्त्र के उत्तरों में तालिका (Schedule) और नामांकित रेखाचित्र (Diagram) अवश्य बनाएँ।',
    directMcqs: [
      {
        qEn: 'Which document is called the Charter of a Joint Stock Company?',
        qHi: 'कंपनी का मुख्य चार्टर (अधिकार पत्र) किस दस्तावेज़ को कहा जाता है?',
        optsEn: ['Articles of Association', 'Memorandum of Association', 'Prospectus', 'Statutory Declaration'],
        optsHi: ['पार्षद अंतर्नियम (AOA)', 'पार्षद सीमा नियम (MOA)', 'प्रविवरण (Prospectus)', 'वैधानिक घोषणा'],
        ansIdx: 1,
        expEn: 'Memorandum of Association (MOA) defines company’s scope, powers, and capital clause.',
        expHi: 'पार्षद सीमा नियम (MOA) कंपनी के उद्देश्य और अधिकार क्षेत्र की सीमा तय करता है।',
      },
      {
        qEn: 'What is the maximum number of partners permitted in an ordinary Indian Partnership firm?',
        qHi: 'भारतीय साझेदारी फर्म में अधिकतम कितने साझेदार हो सकते हैं?',
        optsEn: ['10', '20', '50', '100'],
        optsHi: ['10', '20', '50', '100'],
        ansIdx: 2,
        expEn: 'Companies (Misc) Rules 2014 cap maximum partners in a partnership firm at 50.',
        expHi: 'नियमानुसार साझेदारी फर्म में अधिकतम 50 साझेदार हो सकते हैं।',
      },
      {
        qEn: 'When Total Utility (TU) is maximum, Marginal Utility (MU) is:',
        qHi: 'जब कुल उपयोगिता (TU) अधिकतम होती है, तब सीमांत उपयोगिता (MU) कितनी होती है?',
        optsEn: ['Maximum', 'Positive', 'Zero', 'Negative'],
        optsHi: ['अधिकतम', 'धनात्मक', 'शून्य', 'ऋणात्मक'],
        ansIdx: 2,
        expEn: 'TU peaks at the point of satiety where MU touches zero before turning negative.',
        expHi: 'पूर्ण तृप्ति बिंदु पर TU अधिकतम तथा MU शून्य हो जाती है।',
      },
      {
        qEn: 'Which diagram is used to determine Median graphically?',
        qHi: 'ग्राफ द्वारा माध्यक (Median) ज्ञात करने के लिए किस वक्र का उपयोग होता है?',
        optsEn: ['Histogram', 'Pie Chart', 'Ogive (Cumulative Frequency Curve)', 'Bar Diagram'],
        optsHi: ['आयतचित्र', 'पाई चार्ट', 'तोरण (Ogive / संचयी बारंबारता वक्र)', 'दंड आरेख'],
        ansIdx: 2,
        expEn: 'Intersection of less-than and more-than Ogive drops perpendicular on X-axis at Median.',
        expHi: 'से कम व से अधिक तोरण वक्रों के कटान से माध्यक निकलता है।',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Marginal Cost (MC) curve always intersects Average Cost (AC) curve at AC’s minimum point.',
        aHi: 'सीमांत लागत (MC) वक्र सदैव औसत लागत (AC) वक्र को उसके न्यूनतम बिंदु पर काटता है।',
        rEn: 'When MC < AC, AC falls; when MC > AC, AC rises; hence at the turning minimum MC = AC.',
        rHi: 'जब तक MC < AC रहती है AC गिरती है, और MC > AC होने पर AC बढ़ती है; अतः न्यूनतम बिंदु पर MC = AC होता है।',
        correctType: 0,
        expEn: 'Mathematical property of marginal-average relationship.',
        expHi: 'सीमांत व औसत लागत के गणितीय संबंध से यह सदैव सत्य है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Explain four merits and two limitations of a Joint Stock Company.',
        qHi: 'संयुक्त पूँजी कंपनी के चार लाभ और दो सीमाएँ लिखिए।',
        aEn: 'Merits: Limited liability, Perpetual existence, Large financial capital, Transferability of shares. Limitations: Complex legal formation, Lack of secrecy/delayed decisions.',
        aHi: 'लाभ: सीमित दायित्व, स्थायी अस्तित्व, विशाल पूँजी, अंशों का हस्तांतरण। सीमाएँ: जटिल निर्माण व गोपनीयता की कमी।',
        marks: 5,
      },
      {
        qEn: 'State three properties of Indifference Curves (IC).',
        qHi: 'तटस्थता वक्र (Indifference Curve) की तीन प्रमुख विशेषताएँ लिखिए।',
        aEn: '1. Downward sloping from left to right. 2. Strictly convex to the origin (diminishing MRS). 3. Higher IC represents higher satisfaction; two ICs never intersect.',
        aHi: '1. बाएँ से दाएँ नीचे की ओर ढालू। 2. मूल बिंदु की ओर उन्नतोदर (Convex)। 3. दो तटस्थता वक्र कभी एक-दूसरे को नहीं काटते।',
        marks: 3,
      },
    ],
    pyqBoardSamples: [
      { board: 'CBSE', year: 2025, qEn: 'Distinguish between Perfectly Elastic and Perfectly Inelastic Demand.', qHi: 'पूर्णतः लोचदार एवं पूर्णतः बेलोचदार मांग में अंतर स्पष्ट करें।', aEn: 'Perfectly elastic (Ed=∞): horizontal curve, slight price hike drops demand to 0. Perfectly inelastic (Ed=0): vertical curve, price change causes zero quantity change.', aHi: 'Ed=∞ (क्षैतिज वक्र) तथा Ed=0 (ऊर्ध्वाधर वक्र)।', marks: 3 },
    ],
  },
];
