import type { ChapterPackSeed } from './studyPackTypes.ts';

export const CLASS_12_SCI_SEEDS: ChapterPackSeed[] = [
  {
    id: 'pack-c12-sci-phy',
    classNum: 12,
    stream: 'Science',
    board: 'All Boards',
    subject: 'Physics',
    chapterNumber: 1,
    title: 'Electrostatics, Current Electricity & Electromagnetic Induction',
    titleHi: 'स्थिरवैद्युतिकी, धारा विद्युत एवं विद्युतचुंबकीय प्रेरण',
    summaryEn:
      'Class 12 Physics Core (CBSE, JAC, BSEB, UP & ICSE): Coulomb’s Law, Gauss’s Law, Capacitance, Kirchhoff’s Laws & Wheatstone Bridge, Biot–Savart Law, Faraday/Lenz Law & AC Transformers.',
    summaryHi:
      'कक्षा 12 भौतिक विज्ञान (विज्ञान संकाय): कूलॉम नियम, गाउस प्रमेय, संधारित्र, किरचॉफ नियम व व्हीटस्टोन सेतु, बायो-सावर्ट नियम तथा फैराडे-लेंज़ प्रेरण।',
    weightageMeta: '38 Marks in Class 12 Board Physics (Sections I & II — Highest Scoring Units)',
    concepts: [
      {
        titleEn: 'Coulomb’s Law, Electric Dipole & Gauss’s Theorem',
        titleHi: 'कूलॉम का नियम, वैद्युत द्विध्रुव एवं गाउस का प्रमेय',
        explanationEn:
          'Electrostatic force F = (1 / 4πε₀) q₁q₂ / r². By Gauss’s Law, net electric flux Φ = ∮E·dA = q_in / ε₀. Inside a charged spherical shell, E = 0 everywhere; outside E = kQ/r².',
        explanationHi:
          'कूलॉम बल माध्यम के परावैद्युतांक K के व्युत्क्रमानुपाती होता है। गाउस प्रमेय के अनुसार बंद पृष्ठ से गुजरने वाला कुल फ्लक्स Φ = q_in / ε₀ होता है तथा खोखले गोले के भीतर क्षेत्र शून्य होता है।',
        keyFactEn: 'On axial line E_axial = 2kp / r³; on equatorial line E_eq = kp / r³ (opposite to dipole moment p).',
        keyFactHi: 'वैद्युत द्विध्रुव की अक्षीय स्थिति में तीव्रता निरक्षीय स्थिति की ठीक दोगुनी (E_axial = 2 E_eq) होती है।',
        exampleEn: 'Torque on dipole in uniform electric field: τ = pE sinθ (stable equilibrium at θ = 0°).',
        exampleHi: 'एक घन के केंद्र पर q आवेश रखने पर प्रत्येक फलक से गुजरने वाला फ्लक्स q / (6ε₀) होगा।',
        distractorsEn: [
          'Electric field inside a uniform charged hollow sphere is infinite.',
          'Electric flux depends strongly on the size/radius of Gaussian sphere.',
          'Equatorial dipole field is double the axial dipole field.',
        ],
        distractorsHi: [
          'खोखले आवेशित गोले के केंद्र पर विद्युत क्षेत्र अधिकतम होता है।',
          'निरक्षीय क्षेत्र अक्षीय क्षेत्र से दोगुना होता है।',
          'गॉसियन पृष्ठ की त्रिज्या दोगुनी करने पर कुल फ्लक्स 4 गुना हो जाता है।',
        ],
      },
      {
        titleEn: 'Electrostatic Potential & Parallel Plate Capacitor',
        titleHi: 'स्थिरवैद्युत विभव एवं समांतर प्लेट संधारित्र',
        explanationEn:
          'Electric field relates to potential via E = -dV/dr. Capacitance C = ε₀A/d increases K times on inserting a dielectric slab completely. Energy stored U = ½CV² = Q²/(2C).',
        explanationHi:
          'समांतर प्लेट संधारित्र की धारिता C = Kε₀A/d होती है। परावैद्युत पदार्थ डालने पर धारिता K गुना बढ़ जाती है। संचित ऊर्जा U = ½CV²।',
        keyFactEn: 'Equipotential surfaces are always perpendicular to electric field lines and never intersect.',
        keyFactHi: 'समविभव पृष्ठ सदैव विद्युत क्षेत्र रेखाओं के लंबवत होते हैं तथा इन पर आवेश ले जाने में कार्य शून्य होता है।',
        exampleEn: 'In series: 1/C_eq = 1/C₁ + 1/C₂; In parallel: C_eq = C₁ + C₂.',
        exampleHi: 'श्रेणीक्रम में सभी संधारित्रों पर आवेश Q समान रहता है और समांतर क्रम में विभव V समान रहता है।',
        distractorsEn: [
          'Inserting a dielectric reduces capacitance by K times.',
          'Work done moving a charge on equipotential surface equals qV.',
          'Total energy stored in capacitor equals CV².',
        ],
        distractorsHi: [
          'परावैद्युत पट्टी रखने से संधारित्र की धारिता घट जाती है।',
          'समविभव पृष्ठ पर एकांक आवेश चलाने में अधिकतम कार्य करना पड़ता है।',
          'श्रेणीक्रम में तुल्य धारिता सबसे बड़ी धारिता से भी अधिक होती है।',
        ],
      },
      {
        titleEn: 'Drift Velocity, Kirchhoff’s Rules & Wheatstone Bridge',
        titleHi: 'अनुगमन वेग, किरचॉफ के नियम एवं व्हीटस्टोन सेतु',
        explanationEn:
          'Current I = n e A v_d. Kirchhoff’s Junction Rule (ΣI = 0) expresses Charge Conservation; Loop Rule (ΣΔV = 0) expresses Energy Conservation. Balanced Wheatstone Bridge obeys R₁/R₂ = R₃/R₄ (null galvanometer deflection).',
        explanationHi:
          'किरचॉफ का प्रथम नियम (संधि नियम) आवेश संरक्षण पर तथा द्वितीय नियम (पाश नियम) ऊर्जा संरक्षण पर आधारित है। संतुलित व्हीटस्टोन सेतु में P/Q = R/S होता है।',
        keyFactEn: 'Terminal voltage V = E - Ir during discharging, and V = E + Ir during charging.',
        keyFactHi: 'सेल से धारा लेते समय टर्मिनल विभवांतर V = E - Ir होता है।',
        exampleEn: 'Copper wire area doubled keeps resistivity ρ unchanged (ρ depends ONLY on material & temperature).',
        exampleHi: 'विशिष्ट प्रतिरोध (प्रतिरोधकता ρ) चालक की लंबाई या क्षेत्रफल पर निर्भर नहीं करता, केवल पदार्थ व ताप पर निर्भर है।',
        distractorsEn: [
          'Kirchhoff’s First Law enforces Energy Conservation.',
          'Stretching a wire keeps resistance R unchanged while ρ doubles.',
          'Wheatstone bridge galvanometer shows maximum deflection at balance.',
        ],
        distractorsHi: [
          'किरचॉफ का प्रथम नियम ऊर्जा संरक्षण पर आधारित है।',
          'तार की लंबाई दोगुनी करने पर प्रतिरोधकता दोगुनी हो जाती है।',
          'संतुलित सेतु में गैल्वेनोमीटर से अधिकतम धारा बहती है।',
        ],
      },
      {
        titleEn: 'Biot–Savart Law, Ampere’s Law & Moving Coil Galvanometer',
        titleHi: 'बायो-सावर्ट नियम, ऐम्पियर नियम एवं चल कुंडली धारामापी',
        explanationEn:
          'Magnetic force on moving charge: F = q(v × B). At centre of circular coil radius R carrying current I: B = μ₀NI / (2R). Galvanometer converts to Ammeter via small parallel Shunt and to Voltmeter via large series resistance.',
        explanationHi:
          'धारामापी को अमीटर बनाने हेतु समांतर क्रम में कम प्रतिरोध (शंट) तथा वोल्टमीटर बनाने हेतु श्रेणीक्रम में उच्च प्रतिरोध जोड़ा जाता है।',
        keyFactEn: 'Magnetic Lorentz force does ZERO work on a free moving charge because F is always perpendicular to velocity v.',
        keyFactHi: 'चुंबकीय बल गतिमान आवेश की चाल या गतिज ऊर्जा नहीं बदलता केवल दिशा मोड़ता है।',
        exampleEn: 'Two parallel conductors carrying currents in the SAME direction ATTRACT each other.',
        exampleHi: 'समान दिशा में धारा प्रवाहित होने पर दो समांतर तार एक-दूसरे को आकर्षित करते हैं।',
        distractorsEn: [
          'Ideal Ammeter has infinite resistance.',
          'Parallel wires with same current direction repel each other.',
          'Shunt is connected in series to make an ammeter.',
        ],
        distractorsHi: [
          'आदर्श अमीटर का प्रतिरोध अनंत होना चाहिए।',
          'वोल्टमीटर बनाने के लिए समांतर क्रम में शंट जोड़ते हैं।',
          'समान दिशा में धारा वाले दो तार परस्पर प्रतिकर्षण करते हैं।',
        ],
      },
      {
        titleEn: 'Faraday’s Laws, Lenz’s Law & Self-Induction',
        titleHi: 'फैराडे के नियम, लेंज़ नियम एवं स्वप्रेरण',
        explanationEn:
          'Induced EMF ε = -N (dΦ_B / dt). Lenz’s Law states induced current opposes the change in magnetic flux that produces it—a direct consequence of Conservation of Energy. Motional EMF ε = Blv.',
        explanationHi:
          'फैराडे नियम ε = -N dΦ/dt। लेंज़ का नियम ऊर्जा संरक्षण का पालन करता है क्योंकि प्रेरित धारा उस कारण का विरोध करती है जिससे वह उत्पन्न होती है।',
        keyFactEn: 'Self-inductance energy stored in magnetic field U = ½ L I².',
        keyFactHi: 'प्रेरकत्व में संचित चुंबकीय ऊर्जा U = ½ L I² होती है।',
        exampleEn: 'Dropping a bar magnet through a closed copper pipe slows down because eddy currents oppose downward fall.',
        exampleHi: 'तांबे के छल्ले की ओर चुंबक का N-ध्रुव लाने पर छल्ले का ऊपरी तल N-ध्रुव बन जाता है।',
        distractorsEn: [
          'Lenz’s law violates Conservation of Energy.',
          'Transformers easily step up constant DC voltage.',
          'Eddy currents reduce heating in induction stoves.',
        ],
        distractorsHi: [
          'लेंज़ का नियम संवेग संरक्षण पर आधारित है।',
          'ट्रांसफॉर्मर केवल DC वोल्टता को बढ़ाने में कार्य करता है।',
          'चुंबकीय फ्लक्स का मात्रक टेस्ला-प्रति-मीटर है।',
        ],
      },
      {
        titleEn: 'AC Circuits: LCR Resonance, Power Factor & Transformers',
        titleHi: 'प्रत्यावर्ती धारा — LCR अनुनाद, शक्ति गुणांक एवं ट्रांसफॉर्मर',
        explanationEn:
          'Peak I₀ = √2 I_rms. In series LCR, Impedance Z = √[R² + (X_L − X_C)²]. At Resonance (X_L = X_C), ω₀ = 1/√(LC), current is maximum and purely resistive (cos φ = 1). Step-up transformer has N_s > N_p.',
        explanationHi:
          'अनुनाद अवस्था में X_L = X_C होने से प्रतिबाधा Z न्यूनतम (= R) और धारा अधिकतम हो जाती है तथा अनुनाद आवृत्ति f₀ = 1 / [2π√(LC)] होती है।',
        keyFactEn: 'Average AC Power P = V_rms I_rms cosφ; purely inductive/capacitive circuits consume zero average power (Wattless Current).',
        keyFactHi: 'शुद्ध प्रेरक या संधारित्र में कलांतर 90° होने से औसत शक्ति क्षय शून्य (वाटहीन धारा) होता है।',
        exampleEn: 'In transformer: V_s / V_p = N_s / N_p = I_p / I_s (ideal power V_p I_p = V_s I_s).',
        exampleHi: 'लामिनेटेड सॉफ्ट आयरन कोर भँवर धारा (Eddy current) हानि कम करने के लिए प्रयुक्त होती है।',
        distractorsEn: [
          'At LCR resonance, power factor cos φ equals zero.',
          'Impedance is maximum at resonant frequency.',
          'Step-up transformer increases output current above input current.',
        ],
        distractorsHi: [
          'LCR अनुनाद पर शक्ति गुणांक (cos φ) शून्य होता है।',
          'वाटहीन धारा शुद्ध प्रतिरोध में प्रवाहित होती है।',
          'उच्चायी ट्रांसफॉर्मर वोल्टेज के साथ धारा भी बढ़ाता है।',
        ],
      },
    ],
    formulas: [
      { expr: 'Φ = ∮E·dA = q_in / ε₀  |  E_axial = 2kp/r³  |  E_eq = kp/r³', meaningEn: 'Gauss’s Law and Electric Dipole fields', meaningHi: 'गाउस प्रमेय व वैद्युत द्विध्रुव सूत्र' },
      { expr: 'C = Kε₀A / d  |  U = ½CV² = Q² / (2C)', meaningEn: 'Capacitor geometry & electrostatic energy', meaningHi: 'संधारित्र धारिता व संचित ऊर्जा सूत्र' },
      { expr: 'V = E − Ir  |  I = n e A v_d  |  P/Q = R/S', meaningEn: 'Cell EMF, drift velocity, Wheatstone condition', meaningHi: 'विद्युत धारा के अनिवार्य बोर्ड सूत्र' },
      { expr: 'Z = √[R² + (X_L − X_C)²]  |  f₀ = 1 / (2π√LC)  |  P = Vrms·Irms·cosφ', meaningEn: 'Series LCR resonance & AC power factor', meaningHi: 'प्रत्यावर्ती धारा अनुनाद एवं औसत शक्ति' },
    ],
    commonMistakesEn: [
      'Using θ = 0° between dipole and field for U = 0 (actually U = -pE at θ = 0°, minimum energy).',
      'Saying Transformer works on DC (it strictly requires changing flux from AC).',
      'Assuming stretching a wire to double length doubles R (correct: R becomes 4 times since volume is constant).',
    ],
    commonMistakesHi: [
      'तार को खींचकर लंबाई 2 गुनी करने पर प्रतिरोध 2 गुना लिख देना (सही: 4 गुना क्योंकि क्षेत्रफल आधा हो जाता है)।',
      'ट्रांसफॉर्मर को DC सप्लाई पर कार्यशील बता देना।',
      'वाटहीन धारा के लिए कलांतर 0° लिख देना (सही: 90°)।',
    ],
    topperTipEn: 'Write "According to Gauss’s Theorem..." and always state the unit (N·m²/C, Weber, Henry, Tesla) after every numerical answer.',
    topperTipHi: 'प्रत्येक व्युत्पत्ति में स्पष्ट गाउसियन पृष्ठ या परिपथ आरेख बनाएँ तथा अंत में SI मात्रक अवश्य लिखें।',
    directMcqs: [
      {
        qEn: 'A wire of resistance R is stretched uniformly to double its original length. Its new resistance becomes:',
        qHi: 'R प्रतिरोध वाले तार को खींचकर उसकी लंबाई दोगुनी कर दी जाती है। नया प्रतिरोध क्या होगा?',
        optsEn: ['2R', '4R', 'R/2', '8R'],
        optsHi: ['2R', '4R', 'R/2', '8R'],
        ansIdx: 1,
        expEn: 'Volume A·L remains constant, so when L → 2L, A → A/2. Hence R_new = ρ(2L)/(A/2) = 4R.',
        expHi: 'आयतन नियत रहने से लंबाई 2 गुनी होने पर क्षेत्रफल आधा हो जाता है, अतः नया प्रतिरोध 4R होगा।',
        diff: 'Medium',
      },
      {
        qEn: 'Which physical conservation law forms the basis of Lenz’s Law?',
        qHi: 'विद्युतचुंबकीय प्रेरण में लेंज़ का नियम किस भौतिक संरक्षण सिद्धांत पर आधारित है?',
        optsEn: ['Conservation of Mass', 'Conservation of Linear Momentum', 'Conservation of Energy', 'Conservation of Charge'],
        optsHi: ['द्रव्यमान संरक्षण', 'रेखीय संवेग संरक्षण', 'ऊर्जा संरक्षण', 'आवेश संरक्षण'],
        ansIdx: 2,
        expEn: 'Mechanical work must be done against the opposing induced magnetic pole to generate electrical energy.',
        expHi: 'यांत्रिक कार्य ही विद्युत ऊर्जा में रूपांतरित होता है, अतः लेंज़ नियम ऊर्जा संरक्षण का पालन करता है।',
        diff: 'Easy',
      },
    ],
    assertionReasons: [
      {
        aEn: 'A transformer cannot step up or step down steady direct current (DC).',
        aHi: 'ट्रांसफॉर्मर का उपयोग दिष्ट धारा (DC) की वोल्टता बदलने के लिए नहीं किया जा सकता।',
        rEn: 'Constant DC produces zero rate of change of magnetic flux (dΦ/dt = 0) across the secondary coil.',
        rHi: 'स्थिर DC से चुंबकीय फ्लक्स में कोई परिवर्तन (dΦ/dt = 0) नहीं होता जिससे प्रेरित वि.वा.ब. शून्य रहता है।',
        correctType: 0,
        expEn: 'Mutual induction strictly requires time-varying magnetic flux.',
        expHi: 'अन्योन्य प्रेरण केवल परिवर्ती चुंबकीय फ्लक्स (AC) से ही संभव है।',
      },
    ],
    directImpQas: [
      {
        qEn: 'State Gauss’s Theorem and derive electric field due to an infinitely long straight uniformly charged wire.',
        qHi: 'गाउस का प्रमेय लिखिए तथा अनंत लंबाई के एकसमान आवेशित सीधे तार के कारण विद्युत क्षेत्र ज्ञात कीजिए।',
        aEn: 'Gauss’s Law: ∮E·dA = q_in/ε₀. Taking cylindrical Gaussian surface of radius r and length l around line charge density λ: E(2πrl) = (λl)/ε₀ ⇒ E = λ / (2πε₀r).',
        aHi: 'r त्रिज्या व l लंबाई के बेलनाकार गाउसीय पृष्ठ के लिए E × 2πrl = λl/ε₀ ⇒ E = λ / (2πε₀r)।',
        marks: 5,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2025,
        qEn: 'Obtain the condition for a balanced Wheatstone bridge using Kirchhoff’s Laws.',
        qHi: 'किरचॉफ के नियमों से संतुलित व्हीटस्टोन सेतु की शर्त (P/Q = R/S) सिद्ध कीजिए।',
        aEn: 'Apply KVL to loops ABDA and BCDB with Ig = 0: I₁P - I₂R = 0 and I₁Q - I₂S = 0. Dividing yields P/Q = R/S.',
        aHi: 'बंद पाश ABDA तथा BCDB में Ig = 0 रखकर किरचॉफ का द्वितीय नियम लगाने पर P/Q = R/S प्राप्त होता है।',
        marks: 3,
      },
    ],
  },
  {
    id: 'pack-c12-sci-chem',
    classNum: 12,
    stream: 'Science',
    board: 'All Boards',
    subject: 'Chemistry',
    chapterNumber: 1,
    title: 'Solutions, Electrochemistry, Chemical Kinetics & Organic Named Reactions',
    titleHi: 'विलयन, वैद्युतरसायन, रासायनिक बलगतिकी एवं मुख्य नाम अभिक्रियाएँ',
    summaryEn:
      'Class 12 Chemistry High-Weightage Pack: Raoult’s Law & Colligative Properties, Nernst Equation & Kohlrausch Law, First-Order Kinetics, Coordination IUPAC & Aldol/Cannizzaro/Reimer-Tiemann.',
    summaryHi:
      'कक्षा 12 रसायन विज्ञान: राउल्ट का नियम व अणुसंख्य गुणधर्म, नर्नस्ट समीकरण व कोलराउश नियम, प्रथम कोटि बलगतिकी, उपसहसंयोजन यौगिक व कार्बनिक नाम अभिक्रियाएँ।',
    weightageMeta: '40 Marks across Class 12 CBSE, JAC, BSEB, UP & ICSE Chemistry Papers',
    concepts: [
      {
        titleEn: 'Raoult’s Law, Azeotropes & Colligative Properties',
        titleHi: 'राउल्ट नियम, एजियोट्रॉप एवं अणुसंख्य गुणधर्म',
        explanationEn:
          'Colligative properties depend strictly on solute particle count (not nature): ΔP/P° = χ₂, ΔT_b = i K_b m, ΔT_f = i K_f m, Osmotic pressure π = i C R T. Positive deviation solutions form minimum boiling azeotropes (ethanol + water).',
        explanationHi:
          'अणुसंख्य गुणधर्म विलेय के कणों की संख्या पर निर्भर करते हैं (न कि प्रकृति पर): परासरण दाब π = iCRT, क्वथनांक उन्नयन व हिमांक अवनमन। वांट हॉफ गुणांक i वियोजन/संगुणन को दर्शाता है।',
        keyFactEn: 'Osmotic pressure method is preferred for molar mass of polymers/proteins because π is measurable at room temp even in dilute solutions.',
        keyFactHi: 'बृहदाणुओं (प्रोटीन/बहुलक) का मोलर द्रव्यमान ज्ञात करने के लिए परासरण दाब विधि सर्वश्रेष्ठ है।',
        exampleEn: 'Van’t Hoff factor i for 100% dissociated K₂SO₄ = 3; for urea/glucose i = 1.',
        exampleHi: '100% वियोजित NaCl के लिए i = 2 तथा Al₂(SO₄)₃ के लिए i = 5 होता है।',
        distractorsEn: [
          'Colligative properties depend solely on molar mass colour.',
          'Ideal solutions exhibit positive ΔH_mix.',
          'Minimum boiling azeotropes show negative deviation.',
        ],
        distractorsHi: [
          'अणुसंख्य गुणधर्म विलेय के रासायनिक रंग पर निर्भर करते हैं।',
          'ग्लूकोज़ के लिए वांट हॉफ गुणांक i = 2 होता है।',
          'आदर्श विलयन में ΔH_mix सदैव धनात्मक होता है।',
        ],
      },
      {
        titleEn: 'Nernst Equation, Gibbs Energy & Kohlrausch Law',
        titleHi: 'नर्नस्ट समीकरण, गिब्स ऊर्जा एवं कोलराउश का नियम',
        explanationEn:
          'At 298 K: E_cell = E°_cell - (0.0591 / n) log Q. Gibbs Energy ΔG° = -n F E°_cell (spontaneous when E°_cell > 0). By Kohlrausch’s Law, limiting molar conductivity Λ°_m equals sum of ionic conductivities.',
        explanationHi:
          'नर्नस्ट समीकरण (298 K): E = E° - (0.0591/n) log Q। स्वतः प्रवर्तित सेल के लिए E°_cell > 0 और ΔG° < 0 होना चाहिए। कोलराउश नियम दुर्बल विद्युत-अपघट्यों की सीमांत मोलर चालकता निकालने में उपयोगी है।',
        keyFactEn: 'Molar conductivity Λ_m increases sharply on dilution for weak electrolytes (like CH₃COOH) because degree of dissociation α rises.',
        keyFactHi: 'तनुता बढ़ाने पर विलयन की मोलर चालकता बढ़ती है जबकि विशिष्ट चालकता (κ) घटती है।',
        exampleEn: 'Daniell cell Zn|Zn²⁺||Cu²⁺|Cu has E° = +1.10 V (n = 2); ΔG° = -2 × 96500 × 1.10 J.',
        exampleHi: '1 फैराडे = 96500 कूलॉम/मोल (1 मोल इलेक्ट्रॉन का आवेश)।',
        distractorsEn: [
          'Specific conductivity κ rises sharply as solution is diluted with infinite water.',
          'Positive ΔG° gives a spontaneous galvanic battery.',
          'At equilibrium, E_cell equals +1.10 V.',
        ],
        distractorsHi: [
          'तनुकरण से विशिष्ट चालकता (κ) बढ़ जाती है।',
          'साम्यावस्था पर E_cell अधिकतम होता है।',
          'स्वतः अभिक्रिया के लिए E°_cell ऋणात्मक होना चाहिए।',
        ],
      },
      {
        titleEn: 'Order vs Molecularity & First-Order Half-Life',
        titleHi: 'अभिक्रिया की कोटि, आण्विकता एवं प्रथम कोटि अर्ध-आयु',
        explanationEn:
          'Order is an experimental sum of concentration powers in rate law (can be zero/fractional); Molecularity is a theoretical positive integer for elementary steps. For First-Order: k = (2.303/t) log([R]₀/[R]) and t₁/₂ = 0.693/k.',
        explanationHi:
          'कोटि एक प्रायोगिक मान है जो शून्य या भिन्नात्मक हो सकती है; आण्विकता सदैव एक पूर्णांक होती है। प्रथम कोटि अभिक्रिया की अर्ध-आयु t₁/₂ = 0.693/k प्रारंभिक सांद्रता पर निर्भर नहीं करती।',
        keyFactEn: 'Units of rate constant k: Zero order → mol L⁻¹ s⁻¹; First order → s⁻¹; Second order → L mol⁻¹ s⁻¹.',
        keyFactHi: 'प्रथम कोटि के वेग स्थिरांक k का मात्रक s⁻¹ (समय⁻¹) होता है।',
        exampleEn: 'If first-order k = 0.00693 s⁻¹, then half-life t₁/₂ = 0.693 / 0.00693 = 100 s.',
        exampleHi: 'छद्म प्रथम कोटि (Pseudo First-Order): एस्टर का अम्लीय जल-अपघटन (जल आधिक्य में)।',
        distractorsEn: [
          'First-order half-life doubles when initial reactant concentration doubles.',
          'Molecularity of a reaction can easily be zero or -1.',
          'Rate constant unit for First-Order is mol L⁻¹ s⁻¹.',
        ],
        distractorsHi: [
          'प्रथम कोटि अभिक्रिया की अर्ध-आयु प्रारंभिक सांद्रता के समानुपाती होती है।',
          'आण्विकता का मान शून्य या भिन्नात्मक हो सकता है।',
          'शून्य कोटि अभिक्रिया के वेग स्थिरांक का मात्रक s⁻¹ है।',
        ],
      },
      {
        titleEn: 'Coordination Compounds — Werner, CFT & IUPAC',
        titleHi: 'उपसहसंयोजन यौगिक — वर्नर, CFT एवं IUPAC नामकरण',
        explanationEn:
          'Werner distinguished ionisable Primary Valency (oxidation state) from non-ionisable directional Secondary Valency (coordination number). Strong-field ligands (CN⁻, CO, NH₃) cause pairing (Δ_o > P) forming low-spin complexes.',
        explanationHi:
          'वर्नर सिद्धांत में प्राथमिक संयोजकता ऑक्सीकरण संख्या व द्वितीयक संयोजकता उपसहसंयोजन संख्या दर्शाती है। CN⁻, CO प्रबल क्षेत्र लिगैंड हैं जो निम्न-चक्रण संकुल बनाते हैं।',
        keyFactEn: '[Co(NH₃)₅Cl]Cl₂ produces 3 ions in water and precipitates 2 moles of AgCl with AgNO₃.',
        keyFactHi: 'द्विदंतुर लिगैंड (जैसे en, C₂O₄²⁻) केंद्रीय धातु के साथ कीलेट वलय (Chelate ring) बनाकर स्थायित्व बढ़ाते हैं।',
        exampleEn: 'IUPAC name of K₄[Fe(CN)₆] is Potassium hexacyanidoferrate(II).',
        exampleHi: '[Ni(CO)₄] में Ni की ऑक्सीकरण संख्या 0 तथा संकरण sp³ (चतुष्फलकीय) है।',
        distractorsEn: [
          'CN⁻ is a weak-field spectrochemical ligand causing high-spin complexes.',
          'Coordination number changes simply by diluting in water.',
          'Tetrahedral splitting Δ_t exceeds octahedral Δ_o.',
        ],
        distractorsHi: [
          'CO एक दुर्बल क्षेत्र लिगैंड है।',
          '[Fe(CN)₆]⁴⁻ एक उच्च-चक्रण (High-spin) संकुल है।',
          'K₄[Fe(CN)₆] में आयरन की ऑक्सीकरण संख्या +4 है।',
        ],
      },
      {
        titleEn: 'Haloalkanes: SN1 vs SN2 Mechanisms',
        titleHi: 'हैलोऐल्केन — SN1 बनाम SN2 क्रियाविधि',
        explanationEn:
          'SN1 is 2-step via carbocation intermediate (reactivity: 3° > 2° > 1°) giving racemisation. SN2 is 1-step concerted backside attack (reactivity: 1° > 2° > 3°) giving 100% Walden inversion.',
        explanationHi:
          'SN1 दो चरणों में कार्बधनायन द्वारा होती है (3° > 2° > 1°) और रेसिमीकरण देती है। SN2 एक चरण में पृष्ठ आक्रमण द्वारा होती है (1° > 2° > 3°) व विन्यास प्रतिलोमन (Inversion) देती है।',
        keyFactEn: 'Chiral molecule lacks any plane/centre of symmetry and rotates plane-polarised light.',
        keyFactHi: 'सैंडमायर, वुर्ट्ज़ व फिंकेलस्टाइन हैलोऐल्केन की प्रमुख बोर्ड अभिक्रियाएँ हैं।',
        exampleEn: 'Boiling point: R-I > R-Br > R-Cl > R-F for same alkyl chain due to higher molar mass & van der Waals forces.',
        exampleHi: 'क्लोरोफॉर्म सूर्यप्रकाश व वायु में ऑक्सीकृत होकर विषैली फॉस्जीन (COCl₂) गैस बनाता है।',
        distractorsEn: [
          'Tertiary haloalkanes react fastest via SN2 mechanism.',
          'SN1 produces 100% pure configuration inversion.',
          'Chloroform converts harmlessly to pure O₂ in sunlight.',
        ],
        distractorsHi: [
          '3° हैलोऐल्केन SN2 अभिक्रिया सबसे तेज़ी से देते हैं।',
          'SN2 अभिक्रिया में दो चरण होते हैं और कार्बधनायन बनता है।',
          'C-F बंध C-I से अधिक लंबा व कमजोर होता है।',
        ],
      },
      {
        titleEn: 'Aldehydes & Ketones: Aldol, Cannizzaro, Lucas & Hinsberg',
        titleHi: 'प्रमुख कार्बनिक नाम अभिक्रियाएँ व परीक्षण',
        explanationEn:
          'Aldehydes/ketones WITH α-hydrogen undergo Aldol condensation with dilute NaOH; those WITHOUT α-H (HCHO, C₆H₅CHO) undergo Cannizzaro reaction with conc. NaOH. Lucas reagent (conc. HCl + ZnCl₂) distinguishes 3° (immediate turbidity), 2° (5 min), 1° alcohols.',
        explanationHi:
          'α-हाइड्रोजन युक्त कार्बोनिल यौगिक एल्डोल संघनन देते हैं, जबकि α-H रहित (HCHO) सांद्र NaOH से कैनिज़ारो अभिक्रिया देते हैं। रीमर-टीमन से फिनॉल सैलिसिलैल्डिहाइड में बदलता है।',
        keyFactEn: 'Gabriel Phthalimide synthesis prepares ONLY pure 1° aliphatic amines (never aryl amines).',
        keyFactHi: 'गैब्रियल थैलिमाइड संश्लेषण से केवल शुद्ध प्राथमिक ऐलिफैटिक ऐमीन (1°) प्राप्त होती है।',
        exampleEn: 'Tollens’ test (ammoniacal AgNO₃) gives silver mirror with aldehydes (including aromatic C₆H₅CHO) but NOT ketones.',
        exampleHi: 'कार्बिलऐमीन परीक्षण (दुर्गंधयुक्त आइसोसायनाइड) केवल प्राथमिक ऐमीन (R-NH₂) देती हैं।',
        distractorsEn: [
          'Formaldehyde HCHO undergoes rapid Aldol condensation.',
          'Gabriel synthesis easily prepares Aniline.',
          'Ketones readily yield silver mirror with Tollens reagent.',
        ],
        distractorsHi: [
          'फॉर्मेल्डिहाइड (HCHO) एल्डोल संघनन देता है।',
          'गैब्रियल संश्लेषण द्वारा एनिलीन बनाई जाती है।',
          'टॉलेन अभिकर्मक के साथ कीटोन तुरंत रजत दर्पण देते हैं।',
        ],
      },
    ],
    formulas: [
      { expr: 'E_cell = E°_cell − (0.0591 / n) log Q  |  ΔG° = −nFE°', meaningEn: 'Nernst Equation & standard thermodynamic work at 298 K', meaningHi: 'नर्नस्ट समीकरण व मानक गिब्स ऊर्जा' },
      { expr: 'k = (2.303 / t) log([R]₀ / [R])  |  t₁/₂ = 0.693 / k', meaningEn: 'First-Order Rate Constant & Concentration-independent Half-life', meaningHi: 'प्रथम कोटि वेग स्थिरांक एवं अर्ध-आयु' },
      { expr: 'π = iCRT  |  ΔT_f = i K_f m  |  ΔT_b = i K_b m', meaningEn: 'Abnormal molar mass colligative formulas', meaningHi: 'वांट हॉफ गुणांक सहित अणुसंख्य गुणधर्म सूत्र' },
    ],
    commonMistakesEn: [
      'Forgetting Van’t Hoff factor i for electrolyte solutes like BaCl₂ or NaCl.',
      'Reversing SN1 (3° > 2° > 1°) and SN2 (1° > 2° > 3°) reactivity orders.',
      'Forgetting water in excess makes ester hydrolysis Pseudo First-Order.',
    ],
    commonMistakesHi: [
      'विद्युत-अपघट्य विलेय में वांट हॉफ गुणांक i से गुणा करना भूल जाना।',
      'कैनिज़ारो और एल्डोल की α-हाइड्रोजन शर्त को उल्टा लिख देना।',
      'K₂[Zn(OH)₄] जैसे नामकरण में जटिल ऋणायन के धातु नाम के अंत में "-ate" न जोड़ना।',
    ],
    topperTipEn: 'Write exact reagents above reaction arrows (e.g., CHCl₃ + aq. KOH for Reimer-Tiemann, conc. NaOH for Cannizzaro).',
    topperTipHi: 'नाम अभिक्रियाओं में तीर के ऊपर अभिकर्मक व ताप स्पष्ट लिखें तथा मुख्य उत्पाद का IUPAC नाम अंकित करें।',
    directMcqs: [
      {
        qEn: 'Which of the following aldehydes undergoes Cannizzaro reaction (no α-hydrogen)?',
        qHi: 'निम्नलिखित में से कौन-सा ऐल्डिहाइड α-H के अभाव में कैनिज़ारो अभिक्रिया देता है?',
        optsEn: ['CH₃CHO (Ethanal)', 'CH₃CH₂CHO (Propanal)', 'HCHO (Methanal)', 'CH₃COCH₃ (Propanone)'],
        optsHi: ['एथेनल (CH₃CHO)', 'प्रोपेनल (CH₃CH₂CHO)', 'फॉर्मेल्डिहाइड (HCHO)', 'एसीटोन (CH₃COCH₃)'],
        ansIdx: 2,
        expEn: 'Methanal (HCHO) lacks α-hydrogen, so it undergoes self-oxidation/reduction (Cannizzaro) in conc. NaOH.',
        expHi: 'HCHO में α-हाइड्रोजन नहीं होता, अतः यह सांद्र क्षार के साथ कैनिज़ारो अभिक्रिया देता है।',
        diff: 'Easy',
      },
      {
        qEn: 'For a first-order reaction, how much time is needed to reduce reactant from 100% to 25% if t₁/₂ = 20 min?',
        qHi: 'प्रथम कोटि अभिक्रिया में t₁/₂ = 20 मिनट है। अभिकारक को 100% से घटकर 25% होने में कितना समय लगेगा?',
        optsEn: ['20 min', '40 min', '60 min', '80 min'],
        optsHi: ['20 मिनट', '40 मिनट', '60 मिनट', '80 मिनट'],
        ansIdx: 1,
        expEn: '100% → 50% (1 half-life = 20m) → 25% (2nd half-life = 20m) = 40 minutes total.',
        expHi: 'दो अर्ध-आयु (100%→50%→25%) अर्थात 2 × 20 = 40 मिनट लगेंगे।',
        diff: 'Easy',
      },
    ],
    assertionReasons: [
      {
        aEn: 'Gabriel phthalimide synthesis cannot prepare aromatic primary amines like Aniline.',
        aHi: 'गैब्रियल थैलिमाइड संश्लेषण से ऐरोमैटिक प्राथमिक ऐमीन (एनिलीन) नहीं बनाई जा सकती।',
        rEn: 'Aryl halides resist nucleophilic substitution by the potassium phthalimide anion due to partial double-bond C–X character.',
        rHi: 'ऐरिल हैलाइड में आंशिक द्वि-आबंध गुण के कारण थैलिमाइड ऋणायन द्वारा नाभिकरागी प्रतिस्थापन नहीं हो पाता।',
        correctType: 0,
        expEn: 'Aryl C-X bonds are stabilized by resonance, blocking SN2 displacement.',
        expHi: 'अनुनाद के कारण ऐरिल हैलाइड आसानी से C–X बंध नहीं तोड़ते।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Explain why molar conductivity increases while specific conductivity decreases on dilution.',
        qHi: 'तनुकरण करने पर मोलर चालकता (Λm) बढ़ती है जबकि विशिष्ट चालकता (κ) घटती है, क्यों?',
        aEn: 'Specific conductivity κ depends on number of ions per unit volume, which decreases on dilution. Molar conductivity Λm = κ × V increases because total volume V increases faster (plus greater α in weak electrolytes).',
        aHi: 'तनुकरण से प्रति इकाई आयतन में आयनों की संख्या घटती है इसलिए κ घटती है; किंतु कुल आयतन V में वृद्धि अधिक होने से Λm = κ×V बढ़ जाती है।',
        marks: 3,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2024,
        qEn: 'Calculate EMF of cell at 298 K: Mg(s) | Mg²⁺(0.001 M) || Cu²⁺(0.0001 M) | Cu(s), given E°_cell = 2.71 V.',
        qHi: '298 K पर सेल विभव ज्ञात करें: Mg(s)|Mg²⁺(0.001 M)||Cu²⁺(0.0001 M)|Cu(s), E°_cell = 2.71 V।',
        aEn: 'E = 2.71 - (0.0591/2) log(10⁻³ / 10⁻⁴) = 2.71 - 0.02955 × log(10) = 2.71 - 0.02955 = 2.68 V.',
        aHi: 'E = 2.71 - (0.0591/2) log(0.001/0.0001) = 2.71 - 0.02955 = 2.68 V।',
        marks: 3,
      },
    ],
  },
  {
    id: 'pack-c12-sci-math',
    classNum: 12,
    stream: 'Science',
    board: 'All Boards',
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Matrices, Determinants, Calculus (Differentiation & Integrals) & Vectors',
    titleHi: 'आव्यूह, सारणिक, अवकलन, समाकलन एवं सदिश बीजगणित',
    summaryEn:
      'Class 12 Mathematics Power Pack (CBSE, JAC, BSEB, UP & ICSE): Relations/Functions, Matrix Inverse, Chain Rule/Maxima-Minima, Definite Integrals, Differential Equations, 3D Lines & Bayes’ Theorem.',
    summaryHi:
      'कक्षा 12 गणित संपूर्ण बोर्ड पैक: संबंध-फलन, आव्यूह व्युत्क्रम, उच्चिष्ठ-निम्निष्ठ, निश्चित समाकलन गुणधर्म, अवकल समीकरण, सदिश व बेज़ प्रमेय।',
    weightageMeta: '45 Marks across Class 12 Board Maths (Calculus + Algebra + Vectors/3D)',
    concepts: [
      {
        titleEn: 'Equivalence Relations & Bijective Functions',
        titleHi: 'तुल्यता संबंध एवं एकैकी-आच्छादक फलन',
        explanationEn:
          'A relation R on set A is Equivalence iff it is Reflexive ((a,a) ∈ R), Symmetric ((a,b)∈R ⇒ (b,a)∈R), and Transitive ((a,b),(b,c)∈R ⇒ (a,c)∈R). A function is invertible iff it is both One-One (Injective) and Onto (Surjective).',
        explanationHi:
          'कोई संबंध तुल्यता संबंध कहलाता है यदि वह स्वतुल्य, सममित और संक्रामक तीनों हो। फलन व्युत्क्रमणीय (Invertible) तभी होता है जब वह एकैकी (1-1) व आच्छादक (Onto) दोनों हो।',
        keyFactEn: 'Number of equivalence relations on a 3-element set = 5; number of reflexive relations = 2^(n² - n).',
        keyFactHi: 'व्युत्क्रम त्रिकोणमिति मुख्य मान शाखाएँ: sin⁻¹(x) ∈ [-π/2, π/2], cos⁻¹(x) ∈ [0, π]।',
        exampleEn: 'sin⁻¹(-1/2) = -π/6, whereas cos⁻¹(-1/2) = π - π/3 = 2π/3.',
        exampleHi: 'tan⁻¹(x) + cot⁻¹(x) = π/2 सभी वास्तविक x के लिए सत्य है।',
        distractorsEn: [
          'cos⁻¹(-1/2) equals -π/3 in principal branch.',
          'Any injective function into a larger set is automatically surjective.',
          'Symmetric relation requires (a,a) to exist.',
        ],
        distractorsHi: [
          'cos⁻¹(-1/2) का मुख्य मान -π/3 होता है।',
          'संक्रामक संबंध में (a, a) होना अनिवार्य है।',
          'एकैकी फलन सदैव आच्छादक भी होता है।',
        ],
      },
      {
        titleEn: 'Matrices, Symmetric/Skew-Symmetric & Inverse A⁻¹',
        titleHi: 'आव्यूह, सममित/विषम सममित आव्यूह व व्युत्क्रम A⁻¹',
        explanationEn:
          'A is symmetric if A\' = A and skew-symmetric if A\' = -A (all diagonal elements of a skew-symmetric matrix are ZERO). Matrix is invertible iff |A| ≠ 0: A⁻¹ = (adj A) / |A|. For k·A of order n, |kA| = k^n |A|.',
        explanationHi:
          'विषम सममित आव्यूह (A\' = -A) के मुख्य विकर्ण के सभी अवयव शून्य होते हैं। वर्ग आव्यूह A व्युत्क्रमणीय तभी है जब |A| ≠ 0 तथा A⁻¹ = adj(A) / |A|।',
        keyFactEn: '|adj A| = |A|^(n - 1) and (AB)⁻¹ = B⁻¹ A⁻¹ (reversal law).',
        keyFactHi: 'यदि A क्रम n का आव्यूह है, तो |kA| = kⁿ |A| तथा |adj A| = |A|ⁿ⁻¹ होता है।',
        exampleEn: 'If 3×3 matrix has |A| = 5, then |2A| = 2³(5) = 40 and |adj A| = 5² = 25.',
        exampleHi: 'किसी भी वर्ग आव्यूह A को ½(A + A\') सममित तथा ½(A - A\') विषम सममित के योग के रूप में लिखा जा सकता है।',
        distractorsEn: [
          'Diagonal elements of a skew-symmetric matrix equal 1.',
          'For 3×3 matrix A, |2A| = 2|A|.',
          '(AB)⁻¹ equals A⁻¹B⁻¹.',
        ],
        distractorsHi: [
          '3×3 आव्यूह में |2A| = 2|A| होता है।',
          'विषम सममित आव्यूह के विकर्ण अवयव 1 होते हैं।',
          '(AB)⁻¹ बराबर A⁻¹ B⁻¹ होता है।',
        ],
      },
      {
        titleEn: 'Differentiation, Chain Rule & Maxima/Minima',
        titleHi: 'अवकलन, श्रृंखला नियम एवं उच्चिष्ठ-निम्निष्ठ',
        explanationEn:
          'Differentiability implies continuity (converse is false: |x| is continuous at x=0 but NOT differentiable there). For extrema: find critical points where f\'(x) = 0; Second Derivative test gives Local Minimum if f"(c) > 0 and Local Maximum if f"(c) < 0.',
        explanationHi:
          'प्रत्येक अवकलनीय फलन संतत होता है, किंतु प्रत्येक संतत फलन अवकलनीय हो यह आवश्यक नहीं (जैसे |x| बिंदु 0 पर संतत है पर अवकलनीय नहीं)। f\'(c)=0 पर यदि f"(c)<0 तो उच्चिष्ठ तथा f"(c)>0 तो निम्निष्ठ।',
        keyFactEn: 'Derivative of logarithmic functions uses ln y on x^x: d/dx(x^x) = x^x(1 + ln x).',
        keyFactHi: 'फलन की घात फलन (जैसे x^sin x) का अवकलन दोनों पक्षों का लघुगणक (log) लेकर किया जाता है।',
        exampleEn: 'If y = sin(log x), dy/dx = cos(log x) · (1/x).',
        exampleHi: 'वृत्त के क्षेत्रफल वृद्धि दर dA/dt = 2πr (dr/dt)।',
        distractorsEn: [
          'f"(c) > 0 indicates a Local Maximum.',
          'Continuity automatically guarantees differentiability everywhere.',
          'd/dx(a^x) equals x a^(x-1).',
        ],
        distractorsHi: [
          'f"(c) > 0 होने पर बिंदु c पर फलन उच्चिष्ठ होता है।',
          'f(x) = |x| बिंदु x = 0 पर अवकलनीय है।',
          'd/dx(logₐ x) बराबर 1/x है।',
        ],
      },
      {
        titleEn: 'Indefinite & Definite Integration (King’s Property)',
        titleHi: 'अनिश्चित व निश्चित समाकलन (किंग गुणधर्म)',
        explanationEn:
          'Integration by parts follows ILATE rule: ∫u·v dx = u∫v dx - ∫(u\' ∫v dx)dx. Essential Board form: ∫e^x [f(x) + f\'(x)] dx = e^x f(x) + C. King’s Property: ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a - x) dx.',
        explanationHi:
          'खंडशः समाकलन ILATE क्रम से होता है। ∫eˣ[f(x)+f\'(x)]dx = eˣf(x) + C अत्यंत महत्वपूर्ण सूत्र है। निश्चित समाकलन गुणधर्म P4: ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a-x)dx।',
        keyFactEn: 'For odd functions (f(-x) = -f(x)), ∫₋ₐᵃ f(x) dx = 0 directly without integration!',
        keyFactHi: 'यदि f(-x) = -f(x) (विषम फलन) हो, तो ∫₋ₐᵃ f(x) dx = 0 होता है।',
        exampleEn: 'I = ∫₀^(π/2) √sin x / (√sin x + √cos x) dx → adding f(x) + f(π/2 - x) gives 2I = π/2 ⇒ I = π/4.',
        exampleHi: '∫₀¹ x(1-x)ⁿ dx में गुणधर्म P4 लगाने पर सरल उत्तर मिलता है।',
        distractorsEn: [
          '∫₋ₐᵃ sin³(x) dx equals 2∫₀ᵃ sin³(x) dx.',
          '∫ (1/x) dx equals -1/x² + C.',
          'ILATE places Algebraic before Logarithmic.',
        ],
        distractorsHi: [
          'विषम फलन के लिए ∫₋ₐᵃ f(x) dx सदैव 2∫₀ᵃ f(x) dx होता है।',
          '∫eˣ(sinx + cosx)dx बराबर eˣ cosx + C होता है।',
          '∫(1/√(1-x²))dx बराबर cos⁻¹x है।',
        ],
      },
      {
        titleEn: 'Differential Equations (Order, Degree & Linear DE)',
        titleHi: 'अवकल समीकरण (कोटि, घात एवं रैखिक समीकरण)',
        explanationEn:
          'Order is the highest derivative order present; Degree is its positive integer power once the equation is polynomial in derivatives. Linear DE: dy/dx + Py = Q uses Integrating Factor IF = e^(∫P dx); Solution: y·IF = ∫(Q·IF)dx + C.',
        explanationHi:
          'अवकल समीकरण की कोटि उच्चतम अवकलज की कोटि होती है, तथा घात (बहुपद रूप में होने पर) उस उच्चतम अवकलज की घात है। रैखिक समीकरण dy/dx + Py = Q में समाकलन गुणांक IF = e^(∫P dx)।',
        keyFactEn: 'Order is always defined; Degree is NOT defined if any derivative lies inside sin(dy/dx), log(y\'), or e^(y\').',
        keyFactHi: 'यदि समीकरण अवकलजों में बहुपद न हो (जैसे sin(dy/dx)), तो उसकी घात परिभाषित नहीं होती।',
        exampleEn: 'For (d²y/dx²)³ + cos(dy/dx) = 0 → Order = 2, Degree = Not Defined.',
        exampleHi: 'y\' + y/x = x² में P = 1/x, अतः IF = e^(ln x) = x होगा।',
        distractorsEn: [
          'Degree of sin(dy/dx) + y = 0 is 1.',
          'Integrating Factor of dy/dx + Py = Q is ∫P dx.',
          'Order of a differential equation can be fractional.',
        ],
        distractorsHi: [
          'sin(dy/dx) + y = 0 की घात 1 होती है।',
          'रैखिक अवकल समीकरण का IF केवल ∫P dx होता है।',
          'अवकल समीकरण की कोटि ऋणात्मक हो सकती है।',
        ],
      },
      {
        titleEn: 'Vectors, 3D Shortest Distance & Bayes’ Theorem',
        titleHi: 'सदिश बीजगणित, 3D न्यूनतम दूरी एवं बेज़ प्रमेय',
        explanationEn:
          'Dot product a·b = |a||b|cosθ (perpendicular iff a·b = 0). Cross product |a × b| = area of parallelogram. Shortest distance between skew lines r = a₁ + λb₁ and r = a₂ + μb₂ is |(a₂-a₁)·(b₁×b₂)| / |b₁×b₂|.',
        explanationHi:
          'दो सदिशों के लंबवत होने की शर्त a·b = 0 है। समांतर चतुर्भुज का क्षेत्रफल |a × b| (तथा त्रिभुज का ½|a × b|) होता है। बेज़ प्रमेय (Bayes’ Theorem) से 5 अंक का एक प्रश्न निश्चित आता है।',
        keyFactEn: 'Bayes’ Theorem: P(Eᵢ|A) = [P(Eᵢ) P(A|Eᵢ)] / Σ P(Eⱼ) P(A|Eⱼ).',
        keyFactHi: 'यदि रेखा के दिक्-कोसाइन l, m, n हों, तो l² + m² + n² = 1 सदैव सत्य है।',
        exampleEn: 'Projection of vector a on vector b = (a · b) / |b|.',
        exampleHi: 'समांतर रेखाओं r = a₁ + λb तथा r = a₂ + μb के बीच दूरी = |b × (a₂ - a₁)| / |b|।',
        distractorsEn: [
          'Two non-zero perpendicular vectors have cross product zero.',
          'Sum of squares of direction cosines equals zero.',
          'Area of triangle with adjacent sides a, b is |a × b|.',
        ],
        distractorsHi: [
          'दो लंबवत सदिशों का डॉट गुणनफल अधिकतम होता है।',
          'त्रिभुज का क्षेत्रफल |a × b| के बराबर (बिना ½ के) होता है।',
          'l² + m² + n² का मान सदैव 3 होता है।',
        ],
      },
    ],
    formulas: [
      { expr: '|kA| = kⁿ |A|  |  |adj A| = |A|ⁿ⁻¹  |  A⁻¹ = adj(A) / |A|', meaningEn: 'Determinant scaling & adjoint matrix inverse formulas', meaningHi: 'आव्यूह व सारणिक के सर्वाधिक पूछे जाने वाले सूत्र' },
      { expr: '∫₀ᵃ f(x)dx = ∫₀ᵃ f(a-x)dx  |  ∫eˣ[f(x)+f\'(x)]dx = eˣf(x)+C', meaningEn: 'Golden integration shortcuts for Board exams', meaningHi: 'निश्चित व विशिष्ट समाकलन सूत्र' },
      { expr: 'IF = e^(∫P dx)  |  y·IF = ∫(Q·IF)dx + C', meaningEn: 'Linear Differential Equation solution method', meaningHi: 'प्रथम कोटि रैखिक अवकल समीकरण हल' },
      { expr: 'SD = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|', meaningEn: 'Shortest distance between skew lines in 3D space', meaningHi: 'दो विषमतलीय रेखाओं के बीच न्यूनतम दूरी' },
    ],
    commonMistakesEn: [
      'Using |kA| = k|A| instead of kⁿ|A| in 1-mark MCQs.',
      'Forgetting + C (constant of integration) in indefinite integrals.',
      'Dividing by zero or omitting modulus sign in 3D Shortest Distance.',
    ],
    commonMistakesHi: [
      '|2A| को 2ⁿ|A| के बजाय गलती से 2|A| लिख देना।',
      'अनिश्चित समाकलन के उत्तर में समाकलन अचर "+ C" छोड़ देना।',
      '3D न्यूनतम दूरी में |b₁ × b₂| से भाग या मापांक चिह्न न लगाना।',
    ],
    topperTipEn: 'Practice solving the "5-Mark Matrix System (AX=B)", "King’s Property Integral", and "Bayes’ Theorem Table" cleanly—these alone fetch 15+ guaranteed marks.',
    topperTipHi: 'आव्यूह विधि से समीकरण हल (AX=B), बेज़ प्रमेय तालिका और किंग गुणधर्म समाकलन का अभ्यास 15+ अंक पक्के करता है।',
    directMcqs: [
      {
        qEn: 'If A is a square matrix of order 3 such that |A| = 4, find the value of |adj A|:',
        qHi: 'यदि A क्रम 3 का वर्ग आव्यूह है और |A| = 4 है, तो |adj A| का मान क्या होगा?',
        optsEn: ['4', '12', '16', '64'],
        optsHi: ['4', '12', '16', '64'],
        ansIdx: 2,
        expEn: 'Using |adj A| = |A|^(n - 1) = 4^(3 - 1) = 4² = 16.',
        expHi: 'सूत्र |adj A| = |A|ⁿ⁻¹ = 4³⁻¹ = 4² = 16।',
        diff: 'Easy',
      },
      {
        qEn: 'Evaluate the definite integral ∫₋₂² (x⁵ + sin x) dx:',
        qHi: 'निश्चित समाकलन ∫₋₂² (x⁵ + sin x) dx का मान ज्ञात करें:',
        optsEn: ['0', '4', '32', '2 cos 2'],
        optsHi: ['0', '4', '32', '2 cos 2'],
        ansIdx: 0,
        expEn: 'Since both x⁵ and sin x are odd functions (f(-x) = -f(x)), integrating over symmetric limits [-2, 2] gives 0.',
        expHi: 'x⁵ व sin x दोनों विषम फलन हैं, अतः [-a, a] सीमा पर समाकलन शून्य होगा।',
        diff: 'Easy',
      },
    ],
    assertionReasons: [
      {
        aEn: 'The function f(x) = |x| is continuous at x = 0 but not differentiable at x = 0.',
        aHi: 'फलन f(x) = |x| बिंदु x = 0 पर संतत है किंतु अवकलनीय नहीं है।',
        rEn: 'At x = 0, Left-Hand Derivative (-1) does not equal Right-Hand Derivative (+1) due to a sharp corner.',
        rHi: 'x = 0 पर बायाँ अवकलज (-1) और दायाँ अवकलज (+1) बराबर नहीं हैं।',
        correctType: 0,
        expEn: 'Sharp corners have continuous limits (LHL = RHL = 0) but distinct left and right slopes.',
        expHi: 'तीखे मोड़ के कारण सीमा बराबर होने पर भी दायाँ व बायाँ अवकलज भिन्न होते हैं।',
      },
    ],
    directImpQas: [
      {
        qEn: 'Evaluate ∫₀^(π/2) [sin³x / (sin³x + cos³x)] dx.',
        qHi: '∫₀^(π/2) [sin³x / (sin³x + cos³x)] dx का मान ज्ञात कीजिए।',
        aEn: 'Let I = ∫₀^(π/2) sin³x / (sin³x + cos³x) dx. Apply ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a-x)dx: I = ∫₀^(π/2) cos³x / (cos³x + sin³x) dx. Adding both equations gives 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4.',
        aHi: 'गुणधर्म P4 से x → π/2 - x रखने पर नया समाकलन जोड़ें: 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4।',
        marks: 4,
      },
    ],
    pyqBoardSamples: [
      {
        board: 'CBSE',
        year: 2025,
        qEn: 'Solve the linear differential equation: dy/dx + (2/x)y = x² (x > 0).',
        qHi: 'रैखिक अवकल समीकरण हल करें: dy/dx + (2/x)y = x² (x > 0)।',
        aEn: 'P = 2/x, Q = x². IF = e^(∫(2/x)dx) = e^(2 ln x) = x². Multiply: y·x² = ∫(x²·x²)dx = ∫x⁴ dx = x⁵/5 + C ⇒ y = x³/5 + C/x².',
        aHi: 'IF = x²। अतः हल: y·x² = ∫x⁴ dx = x⁵/5 + C ⇒ y = x³/5 + C/x²।',
        marks: 3,
      },
    ],
  },
];
