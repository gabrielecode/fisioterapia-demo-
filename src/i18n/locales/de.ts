import { PRACTICE_IMAGES } from '../../data/practiceData';
import { TranslationBundle } from '../types';

export const de: TranslationBundle = {
  metaTitle: 'Studio Remorino — Physiotherapie & Ganzheitliche Therapie in Minusio, Tessin',
  nav: {
    services: 'Therapien',
    physioCare: 'Medizinische Physiotherapie',
    holisticCare: 'Ganzheitliche Therapien',
    approach: 'Ansatz',
    team: 'Team',
    firstVisit: 'Erstbesuch',
    bookVisit: 'Termin anfragen',
    themeToLight: 'Zum hellen Tages-Design wechseln',
    themeToDark: 'Zum ruhigen Abend-Design wechseln',
    openMenu: 'Navigationsmenü öffnen',
    closeMenu: 'Navigationsmenü schliessen',
    languageSelectorLabel: 'Sprache auswählen',
    backHome: 'Zurück zur Übersicht',
    homeLabel: 'Startseite',
  },
  hero: {
    eyebrow: 'Minusio · Tessin',
    title: 'Achtsame Physiotherapie & ganzheitliche Begleitung für nachhaltige Beweglichkeit.',
    description:
      'In unserer ruhigen Erdgeschoss-Praxis am Lago Maggiore begleiten wir Erwachsene und Seniorinnen und Senioren aus Minusio, Locarno und der Region Lugano mit individueller manueller Therapie, Gleichgewichtstraining und ruhiger Körperarbeit.',
    primaryCta: 'Termin vereinbaren',
    secondaryCta: 'Ablauf des Erstbesuchs',
    addressTitle: 'Via Remorino 18, 6648 Minusio',
    addressSub: '24 Min. ab Lugano · Stufenloser Zugang · info@sititicino.ch',
    imageAlt:
      'Lichtdurchfluteter Behandlungsraum im Studio Remorino in Minusio mit Blick Richtung Lago Maggiore, Eichenliege und Naturleinen',
  },
  homeOverview: {
    trustStrip: [
      { value: '50–60 Min.', label: 'Echte Einzeltermine ohne Doppelbelegung oder Hektik' },
      { value: 'KVG · ASCA', label: 'Anerkannt für Grund- und Zusatzversicherung (EMR)' },
      { value: '0 Stufen', label: 'Ebenerdiger Zugang mit reserviertem Parkplatz vor der Tür' },
      { value: 'IT · DE · FR · ENG', label: 'Betreuung & Arztberichte in vier Sprachen' },
    ],
    eyebrow: 'Praxis entdecken',
    title: 'Jeder Bereich unserer Betreuung auf einer eigenen Seite',
    description:
      'Wählen Sie das gewünschte Thema für vertiefte Informationen zu unseren Therapien, zur medizinischen Arbeitsweise, zu unserem Team und zum ruhigen Start bei uns.',
    topics: [
      {
        route: 'services',
        number: '01',
        title: 'Therapien & Rehabilitation',
        summary:
          'Acht individuelle 50–60-Minuten-Behandlungen von manueller Physiotherapie und postoperativer Reha bis Seniorenmobilität, Craniosacral- und Lymphtherapie.',
        highlight: 'Mit Symptom-Wegweiser und klarer Übersicht zu KVG & Zusatzkassen.',
        cta: 'Alle Therapien entdecken',
      },
      {
        route: 'approach',
        number: '02',
        title: 'Klinischer Ansatz & Kassen',
        summary:
          'Feste Bezugsperson, Schweizer Qualitätsstandards nach KVG / LAMal und ASCA / EMR sowie direkte Abstimmung mit Ärztinnen und Kliniken im Tessin.',
        highlight: 'Erfahren Sie, weshalb ruhige 50-Minuten-Termine Rückfälle verringern.',
        cta: 'Methode kennenlernen',
      },
      {
        route: 'team',
        number: '03',
        title: 'Unser Behandlungsteam',
        summary:
          'Dr. Elena Bernasconi, Marco Fontana und Chiara Cattaneo verbinden unter einem Dach Spitalerfahrung, OMT-Manualtherapie und ganzheitliche Körperarbeit.',
        highlight: 'Diplomierte Fachpersonen (SUPSI, Cranio Suisse, ASCA/EMR) in 4 Sprachen.',
        cta: 'Spezialistinnen kennenlernen',
      },
      {
        route: 'first-visit',
        number: '04',
        title: 'Ihr Erstbesuch & FAQ',
        summary:
          'Vom ruhigen Ankommen bei Tageslicht bis zu den ersten Übungen für zu Hause: Ablauf der ersten 60 Minuten, mitzubringende Unterlagen und häufige Fragen.',
        highlight: 'Mit Checkliste vor der Anreise und Ausblick auf die ersten 6 Wochen.',
        cta: 'Erstbesuch vorbereiten',
      },
    ],
    situationsEyebrow: 'Alltägliche Lebenslagen',
    situationsTitle: 'Wie wir Erwachsene und Senioren im Alltag konkret begleiten',
    situationsDescription:
      'Ob Sie nach einem Eingriff wieder sicher spazieren möchten oder seit Monaten an Nackenverspannungen leiden – jeder Therapieplan beginnt mit realistischen Zielen.',
    situations: [
      {
        eyebrow: 'Nach Operationen & Orthopädie',
        title: 'Sicherer Schritt und Vertrauen nach Prothese oder Fraktur',
        description:
          'In den Wochen nach einer Hüft-, Knie- oder Schulteroperation vermeiden wir schmerzhaftes Überdehnen: Wir lösen Schwellungen, pflegen die Narbe und steigern die Belastung im direkten Austausch mit Ihrer Operateurin im Tessin.',
        recommendedServiceId: 'post-operative-rehab',
        ctaLabel: 'Zur Postoperativen Reha',
      },
      {
        eyebrow: 'Reifere Jahre & Gleichgewicht',
        title: 'Stabilität auf Treppen, Kopfsteinpflaster und am Seeufer',
        description:
          'Wenn Richtungswechsel oder Stufen etwas Unsicherheit wecken, stärken wir Fussgelenkreaktion, Hüftkraft und Schrittfluss in einem ruhigen Raum mit stabiler Eichen-Sprossenwand und ganz ohne Schwellen.',
        recommendedServiceId: 'senior-mobility',
        ctaLabel: 'Zur Seniorenmobilität',
      },
      {
        eyebrow: 'Nacken, Rücken & Kiefer',
        title: 'Tiefsitzende Spannungen lösen, die Schlaf und Fokus stören',
        description:
          'Wir verbinden gezielte Gelenkmobilisation mit ruhiger Faszienlösung und beziehen Brustkorb, Zwerchfell und Alltagsgewohnheiten ein, damit die Erleichterung auch zu Hause anhält.',
        recommendedServiceId: 'manual-physiotherapy',
        ctaLabel: 'Zur Manuellen Physiotherapie',
      },
      {
        eyebrow: 'Nervensystem & Lymphfluss',
        title: 'Beruhigung bei Migräne, Erschöpfung und Schwellungen',
        description:
          'Wenn kräftige Griffe zu intensiv wären, unterstützen Craniosacral-Therapie und Manuelle Lymphdrainage mit stiller, rhythmischer Berührung die vegetative Erholung und spürbare Gewebeentlastung.',
        recommendedServiceId: 'craniosacral-therapy',
        ctaLabel: 'Zur Craniosacral-Therapie',
      },
    ],
    storiesEyebrow: 'Stimmen aus dem Tessin',
    storiesTitle: 'Echte Fortschritte zwischen Minusio, Locarno und Lugano',
    storiesDescription:
      'Schrittweise Genesung, die vertraute Alltagswege wieder selbstverständlich macht.',
    stories: [
      {
        name: 'Silvano Cavalli, 71 Jahre',
        context: 'Ascona · Knie-Totalprothese rechts',
        therapy: 'Postoperative Reha & Seniorenmobilität',
        quote:
          '«Nach dem Spital schaffte ich kaum unsere vier Hausstufen und fürchtete, nicht mehr mit meinem Enkel spazieren zu können. Hier gab es nie Zeitdruck oder übermässigen Schmerz.»',
        outcome: 'Nach 7 Wochen mit Dr. Bernasconi: 115° Kniebeugung zurückgewonnen und freies Gehen ohne Stock an der Seepromenade.',
      },
      {
        name: 'Beatrice Galli, 54 Jahre',
        context: 'Lugano · Bürotätigkeit & chronische Nackenschmerzen',
        therapy: 'Manuelle Physiotherapie & Craniosacral-Therapie',
        quote:
          '«Ich fuhr zweimal pro Woche von Lugano nach Minusio, geplagt von fast täglichen Spannungskopfschmerzen. Die Verbindung aus Marcos Mobilisation und Chiaras Craniosacral-Sitzungen löste ein jahrelanges Muster.»',
        outcome: 'Deutlicher Rückgang der Kopfschmerzen binnen 5 Wochen, stabilisiert durch drei ruhige 6-Minuten-Übungen.',
      },
      {
        name: 'Heidi & Walter Meier, 76 und 79 Jahre',
        context: 'Minusio · Sturzprävention & Lendenbeschwerden',
        therapy: 'Seniorenmobilität & Wirbelsäule & Haltung',
        quote:
          '«Dass hier selbstverständlich Deutsch und Italienisch gesprochen wird und wir ebenerdig direkt vor der Tür parkieren können, nimmt jede Hürde. Man wird als Mensch wahrgenommen.»',
        outcome: 'Mehr Sicherheit auf der Haustreppe und wieder regelmässige leichte Spaziergänge im Verzascatal.',
      },
    ],
    closingEyebrow: 'Direkter Kontakt',
    closingTitle: 'Haben Sie vorab eine Frage zu Ihrem Besuch?',
    closingDescription:
      'Schreiben Sie uns über die Terminseite oder direkt an info@sititicino.ch – wir klären gerne vorab, ob KVG-Verordnung oder Zusatzversicherung ASCA/EMR passt.',
    closingPrimaryCta: 'Zur Terminseite',
    closingEmailCta: 'An info@sititicino.ch schreiben',
  },
  servicesSection: {
    eyebrow: 'Therapien & Rehabilitation',
    title: 'Durchdachte Behandlung im Tempo Ihres Körpers',
    description:
      'Jede Sitzung dauert volle 50 bis 60 Minuten im persönlichen Eins-zu-eins-Setting. Wählen Sie eine Therapie für Details zu Ablauf, Wirkung, empfohlenem Rhythmus und Kassenabrechnung.',
    tabAll: 'Alle Therapien',
    tabPhysio: 'Physiotherapie',
    tabHolistic: 'Ganzheitlich',
    categoryPhysio: 'Physiotherapie',
    categoryHolistic: 'Ganzheitliche Pflege',
    oftenChosenFor: 'Häufig gewählt bei',
    expectedOutcomeLabel: 'Erwarteter Nutzen',
    sessionRhythmLabel: 'Empfohlener Rhythmus',
    leadLabel: 'Leitung',
    requestTherapyCta: 'Diese Therapie anfragen',
    symptomEyebrow: 'Schnelle Orientierung',
    symptomTitle: 'Unsicher, welche Behandlung am besten passt?',
    symptomDescription:
      'Wählen Sie Ihre aktuellen Beschwerden aus, um direkt die empfohlene Therapieform anzuzeigen.',
    symptomMatchPrefix: 'Empfohlener Weg',
    symptomGuides: [
      {
        symptom: 'Steifer Nacken, blockierte Schulter oder Kreuzschmerzen',
        explanation:
          'Gezielte Gelenkmobilisation und sanfte Muskelentlastung ohne ruckartige Griffe.',
        serviceId: 'manual-physiotherapy',
      },
      {
        symptom: 'Unsicheres Gehen, Gleichgewichtssorge oder Kraftverlust',
        explanation:
          'Behutsames Training für Balance, Beinkraft und Vertrauen auf Treppen.',
        serviceId: 'senior-mobility',
      },
      {
        symptom: 'Aufbau nach Knie-, Hüft-, Schulter- oder Rückenoperation',
        explanation:
          'Strukturierte Nachbehandlung gemäss den Vorgaben Ihrer Operateurin.',
        serviceId: 'post-operative-rehab',
      },
      {
        symptom: 'Spannungsmigräne, Kieferpressen, Schlafstörung oder Stress',
        explanation:
          'Stille Craniosacral-Begleitung zur tiefen Beruhigung des Nervensystems.',
        serviceId: 'craniosacral-therapy',
      },
      {
        symptom: 'Schwere Beine, geschwollene Knöchel oder Ödeme nach OP',
        explanation:
          'Rhythmische, federleichte Lymphdrainage zur spürbaren Entlastung.',
        serviceId: 'lymphatic-drainage',
      },
      {
        symptom: 'Flache Atmung, Druck im Brustkorb oder verspanntes Zwerchfell',
        explanation:
          'Sanfte Lösung von Rippenbögen, Zwerchfell und Bauchfaszie.',
        serviceId: 'breath-autonomic',
      },
    ],
    insuranceEyebrow: 'Krankenkassen & Transparenz',
    insuranceTitle: 'So werden unsere Leistungen in der Schweiz vergütet',
    insuranceDescription:
      'Wir beraten Sie bereits bei der Anmeldung transparent zur passenden Abrechnungsart.',
    insurancePaths: [
      {
        label: 'Grundversicherung',
        title: 'KVG / LAMal & UVG (Unfall)',
        details:
          'Mit einer ärztlichen Physiotherapie-Verordnung (9 Sitzungen, erneuerbar) übernehmen alle Schweizer Grundversicherungen Manuelle Physiotherapie, Rückenreha, Postoperative Therapie und Seniorenmobilität nach Tessiner Tarif.',
        notes: [
          'Direkte Abrechnung (Tiers payant) mit den meisten Krankenkassen.',
          'Gültig auch bei SUVA / UVG-Unfällen sowie Militärversicherung.',
        ],
      },
      {
        label: 'Zusatzversicherung',
        title: 'ASCA- & EMR / RME-Anerkennung',
        details:
          'Craniosacral-Therapie, Myofasziale Entspannung, Atem & Viszerale Balance sowie ganzheitliche Lymphdrainage sind ohne ärztliche Überweisung bei den meisten Zusatzversicherungen rückerstattungsfähig.',
        notes: [
          'Rückforderungsbelege nach Schweizer Tarifstandard 590.',
          'Unkomplizierte Vorabklärung bei Ihrer Zusatzkasse möglich.',
        ],
      },
    ],
    insuranceActionNote:
      'Fragen zu Verordnung oder Zusatzversicherung? Schreiben Sie uns einfach an info@sititicino.ch.',
    items: [
      {
        id: 'manual-physiotherapy',
        name: 'Manuelle Physiotherapie',
        subLabel: 'Gelenk- & Gewebemobilisation',
        category: 'physiotherapy',
        emblem: 'manual',
        duration: '50 Min.',
        coverage: 'KVG / Grundversicherung mit Verordnung',
        summary:
          'Gezielte, ruhige Handgriffe lösen steife Gelenke, beruhigen gereizte Nervenbahnen und geben alltäglichen Bewegungen wieder Weite.',
        sessionFocus:
          'Sorgfältige Befundung von Nacken, Schulter und Lendenwirbelsäule kombiniert mit sanfter Traktion nach Ihrem Empfinden, ganz ohne ruckartiges Einrenken.',
        expectedOutcome:
          'Freiere Kopfdrehung, Nachlassen stechender Gelenkschmerzen und spürbar leichtere Alltagsgriffe meist ab der 3. Sitzung.',
        sessionRhythm: 'Anfangs 1–2 Mal wöchentlich, danach grössere Abstände',
        idealFor: [
          'Anhaltende Nacken-, Schulter- oder Kreuzsteifigkeit',
          'Schultersteife (Frozen Shoulder) und Arthrosebeschwerden',
          'Spannungskopfschmerzen aus dem Nackenbereich',
        ],
        leadSpecialist: 'Marco Fontana',
      },
      {
        id: 'postural-spine-care',
        name: 'Wirbelsäule & Haltung',
        subLabel: 'Aufrichtung & tiefe Stabilität',
        category: 'physiotherapy',
        emblem: 'spine',
        duration: '50 Min.',
        coverage: 'KVG / Grundversicherung mit Verordnung',
        summary:
          'Individuelle Rückenrehabilitation zur Stärkung der tiefen Haltemuskulatur ohne Überlastung – für ermüdungsfreies Stehen und Gehen.',
        sessionFocus:
          'Langsame segmentale Bewegungen, ergonomische Prüfung Ihres Alltags (Sitzen, Gartenarbeit, Schlafposition) und drei sichere Heimübungen.',
        expectedOutcome:
          'Weniger wiederkehrende Hexenschüsse und eine aufrechtere, entspanntere Haltung über den Tag.',
        sessionRhythm: '1 Sitzung pro Woche plus 5 Minuten tägliche Routine zu Hause',
        idealFor: [
          'Wiederkehrende Lenden- oder Ischiasbeschwerden',
          'Altersbedingte Rundrücken-Tendenz und Brustkorb-Enge',
          'Langfristiger Rückenschutz nach akuten Phasen',
        ],
        leadSpecialist: 'Marco Fontana',
      },
      {
        id: 'senior-mobility',
        name: 'Seniorenmobilität & Balance',
        subLabel: 'Sicheres Gehen & Selbstständigkeit',
        category: 'physiotherapy',
        emblem: 'senior',
        duration: '50 Min.',
        coverage: 'KVG / Grundversicherung mit Verordnung',
        summary:
          'Respektvolle, sicherheitsgebende Bewegungstherapie für ältere Erwachsene, die sich auf Treppen, Kopfsteinpflaster und Seepromenaden sicher fühlen möchten.',
        sessionFocus:
          'Gangsicherheit, Fussgelenk- und Hüftreaktion, ruhige Blickstabilisation sowie sicheres Aufstehen an unserer stabilen Eichen-Sprossenwand.',
        expectedOutcome:
          'Stabileres Gleichgewicht, weniger Unsicherheit auf unebenem Boden und spürbar mehr Ausdauer im Alltag.',
        sessionRhythm: '1–2 Mal wöchentlich mit Fortschrittsmessung alle 3 Wochen',
        idealFor: [
          'Stabileres Gleichgewicht und Sturzprävention',
          'Erhalt der Hüft- und Kniebeweglichkeit',
          'Aufbau von Kraft und Ausdauer nach einem Spitalaufenthalt',
        ],
        leadSpecialist: 'Dr. Elena Bernasconi',
      },
      {
        id: 'post-operative-rehab',
        name: 'Postoperative Rehabilitation',
        subLabel: 'Knie-, Hüft- & Schulteraufbau',
        category: 'physiotherapy',
        emblem: 'postop',
        duration: '50 Min.',
        coverage: 'KVG / Grundversicherung mit Verordnung',
        summary:
          'Strukturierter Aufbau nach orthopädischen Eingriffen in direkter Abstimmung mit Ihrer Operateurin, Ihrem Operateur oder Hausarzt im Tessin.',
        sessionFocus:
          'Abschwellung, sanfte Narbenpflege, behutsame Bewegungssteigerung, schrittweise Belastung und klare Wochenziele ohne Gewebestress.',
        expectedOutcome:
          'Planmässige Rückkehr zu Treppen, Autofahren und längeren Spaziergängen im Einklang mit dem Operationsbericht.',
        sessionRhythm: '2 Termine wöchentlich in den ersten 4–6 Wochen nach OP',
        idealFor: [
          'Rehabilitation nach Hüft- oder Knie-Totalprothese',
          'Rotatorenmanschetten- und Wirbelsäulenoperationen',
          'Erholung nach Knochenbrüchen und behutsamer Belastungsaufbau',
        ],
        leadSpecialist: 'Dr. Elena Bernasconi',
      },
      {
        id: 'craniosacral-therapy',
        name: 'Craniosacral-Therapie',
        subLabel: 'Ruhe für Kopf & Nervensystem',
        category: 'holistic',
        emblem: 'craniosacral',
        duration: '60 Min.',
        coverage: 'ASCA & EMR anerkannt',
        summary:
          'Feine, zutiefst ruhige Berührung an Schädel, Wirbelsäule und Kreuzbein, die das vegetative Nervensystem entlastet und tiefe Spannungsmuster löst.',
        sessionFocus:
          'Findet bekleidet auf einer warmen Leinenliege in voller Stille statt, orientiert am feinen Rhythmus von Faszien und Membranen.',
        expectedOutcome:
          'Entspannung von Kiefer und Hinterkopf, seltener auftretende Migränen und erholsamerer Schlaf.',
        sessionRhythm: '1 Sitzung alle 10–14 Tage zur nachhaltigen Regulation',
        idealFor: [
          'Spannungsmigräne, Kieferpressen (CMD) und Tinnitus',
          'Schlafunruhe und anhaltende Erschöpfung',
          'Schleudertrauma, wenn kräftiger Druck unangenehm ist',
        ],
        leadSpecialist: 'Chiara Cattaneo',
      },
      {
        id: 'lymphatic-drainage',
        name: 'Manuelle Lymphdrainage',
        subLabel: 'Sanfte rhythmische Entstauung',
        category: 'holistic',
        emblem: 'lymphatic',
        duration: '55 Min.',
        coverage: 'KVG (mit Verordnung) oder ASCA',
        summary:
          'Federleichte, rhythmische Streichungen regen den Lymphfluss an, entlasten schweres Gewebe und lindern postoperative oder saisonale Schwellungen.',
        sessionFocus:
          'Langsame, fein dosierte Hautdehnungen verbunden mit ruhiger Bauchatmung zur natürlichen Unterstützung des Abflusses.',
        expectedOutcome:
          'Sofort leichteres Bein- und Gewebegefühl, geringere Schwellung und weicheres Narbengewebe.',
        sessionRhythm: 'Intensivphase mit 2 Sitzungen pro Woche oder monatliche Pflege',
        idealFor: [
          'Schwere Beine, Knöchelödeme und venöse Stauung',
          'Schwellungen nach Operationen und Narbenkomfort',
          'Empfindliche entzündliche Erholungsphasen',
        ],
        leadSpecialist: 'Chiara Cattaneo',
      },
      {
        id: 'myofascial-release',
        name: 'Myofasziale Entspannung',
        subLabel: 'Nachhaltige Bindegewebslösung',
        category: 'holistic',
        emblem: 'fascial',
        duration: '50 Min.',
        coverage: 'ASCA & EMR anerkannt',
        summary:
          'Langsamer, gehaltener manueller Kontakt in verklebten Faszien-Schichten, damit chronisch schützende Muskulatur ohne Gewalt nachgeben kann.',
        sessionFocus:
          'Ölfreies fasziales Arbeiten entlang von Schulterblatt, Brustkorb und Hüfte – ganz im eigenen biologischen Tempo des Gewebes.',
        expectedOutcome:
          'Lösung chronischer Enge zwischen den Schulterblättern und geschmeidigere Muskulatur bei Bewegungen.',
        sessionRhythm: 'Alle 1–2 Wochen, oft ideal kombiniert mit Physiotherapie',
        idealFor: [
          'Langjährige Schulterblatt- und Rippensteifigkeit',
          'Plantarfasziitis und Achillessehnen-Spannung',
          'Muskelverspannungen durch einseitige Alltagsbelastung',
        ],
        leadSpecialist: 'Marco Fontana',
      },
      {
        id: 'breath-autonomic',
        name: 'Atem & Viszerale Balance',
        subLabel: 'Zwerchfell- & Rippenmobilität',
        category: 'holistic',
        emblem: 'breath',
        duration: '55 Min.',
        coverage: 'ASCA & EMR anerkannt',
        summary:
          'Sanfte manuelle Lösung von Zwerchfell, Brustkorb und Bauchfaszie für freieres Durchatmen und eine entspanntere Haltung.',
        sessionFocus:
          'Koordinierte Rippenweitung, sanfte viszerale Mobilisation und ruhige Vagus-Beruhigung für Erwachsene in intensiven Lebensphasen.',
        expectedOutcome:
          'Tieferer, ruhigerer Atemzug, weniger Druckgefühl am Brustbein und natürlich aufrechtere Haltung.',
        sessionRhythm: '3–5 Termine im Abstand von 10 Tagen mit Abend-Atemübung',
        idealFor: [
          'Flache Atmung und Engegefühl im oberen Brustkorb',
          'Verdauungsspannungen bei steifer Körperhaltung',
          'Wiederfinden eines ruhigen Rhythmus in Belastungszeiten',
        ],
        leadSpecialist: 'Dr. Elena Bernasconi',
      },
    ],
  },
  approachSection: {
    eyebrow: 'Unser Klinischer Rhythmus',
    title: 'Ruhige Zuwendung nach Schweizer Qualitätsstandards',
    description:
      'Nachhaltige Besserung entsteht selten in gehetzten 20-Minuten-Terminen. In Minusio schenken wir jedem Menschen ungestörte Zeit, Ruhe und echte Kontinuität.',
    band1Eyebrow: 'Persönliche Kontinuität',
    band1Title: 'Eine feste Bezugsperson vom ersten Gespräch bis zur stabilen Erholung',
    band1Body:
      'Sie arbeiten durchgehend mit derselben Fachperson, die weiss, wie Ihre Schulter letzte Woche reagiert hat, welche Schlafposition entlastet und wann der Übergang zu sanfter Kräftigung passt.',
    band1BodySecond:
      'Wir arbeiten ohne parallele Kabinen und ohne Personalwechsel zwischen Ihren Terminen – jede volle Stunde gilt ungeteilt Ihrem Heilungsverlauf.',
    band1Bullet1:
      'Von allen Schweizer Grundversicherungen (KVG / LAMal) mit ärztlicher Verordnung anerkannt',
    band1Bullet2:
      'ASCA- & EMR-zertifiziert für Craniosacral-Therapie, Faszienarbeit und ganzheitliche Pflege',
    band1ImageAlt:
      'Physiotherapeutin bei einer ruhigen manuellen Schulter- und Nackenbehandlung im Studio Remorino',
    band2Eyebrow: 'Erwachsene & Senioren im Tessin',
    band2Title: 'Bequem erreichbar aus Locarno, Ascona und der Region Lugano',
    band2Body:
      'Ob Sie zu Fuss vom Seeufer in Minusio kommen oder über den Monte Ceneri aus Lugano anreisen – unsere Erdgeschoss-Praxis vermeidet jede Hürde: stufenloser Eingang, reservierter Parkplatz und warme Räume.',
    band2BodySecond:
      'Viele Klientinnen schätzen die ruhige 24-Minuten-Anfahrt ab Lugano bewusst als bewussten Abstand zur Hektik grosser Ambulatorien.',
    band2ImageAlt:
      'Physiotherapeutin begleitet eine ältere Dame ruhig bei Haltungs- und Gleichgewichtsübungen an der Eichen-Sprossenwand',
    stat1Label: 'Ältere Patientinnen und Patienten berichten binnen 6 Wochen von sichererem Gehen',
    stat2Label: 'Individuelle Therapiepläne in Minusio seit 2018 begleitet',
    stat3Label: 'Ungestörte Eins-zu-eins-Behandlungszeit ohne Doppelbelegung',
    pillarsEyebrow: 'Drei Grundpfeiler',
    pillarsTitle: 'Wie wir orthopädische Präzision und Achtsamkeit verbinden',
    pillarsDescription:
      'Wir trennen das lokale Symptom nicht von der Gesamtspannung Ihres Körpers. Drei Prinzipien leiten jede Behandlung.',
    pillars: [
      {
        number: '01',
        title: 'Ganzheitliche Befundung statt reinem Symptom-Fokus',
        body: 'Ein Knie- oder Nackenschmerz hängt oft mit einem veränderten Gangbild, einer festen Narbe oder monatelanger Schonhaltung zusammen. Wir betrachten erst das Ganze.',
      },
      {
        number: '02',
        title: 'Dosierung, die das Nervensystem beruhigt',
        body: 'Überlastetes Gewebe spannt gegen Druck automatisch an. Durch ruhiges Tempo, Wärme und präzise Handgriffe lässt Schutzspannung von selbst los.',
      },
      {
        number: '03',
        title: 'Selbstständigkeit mit wenigen alltagstauglichen Übungen',
        body: 'Statt langer Übungsblätter wählen wir gemeinsam zwei bis drei klare Bewegungen aus, die problemlos in Ihren Alltag am Morgen oder Abend passen.',
      },
    ],
    networkEyebrow: 'Medizinisches Netzwerk & Räume',
    networkTitle: 'Enge Zusammenarbeit im Tessin & ruhige Praxisgestaltung',
    networkDescription:
      'Verlässliche Genesung entsteht durch den Austausch mit Ihren Ärztinnen sowie durch eine Umgebung, in der Sie sofort aufatmen.',
    networkCards: [
      {
        eyebrow: 'Ärztliche Koordination',
        title: 'Direkter Austausch mit Hausärzten, Orthopäden & Spitälern',
        body: 'Bei Operationen oder komplexeren Beschwerden senden wir klare Verlaufsberichte an Ihre Ärztin oder Ihr Spital (EOC Locarno, Lugano oder Privatkliniken im Kanton Tessin).',
        points: [
          'Zeitnahe Verlaufsnotizen für Folgeverordnungen der Grundversicherung',
          'Konsequente Beachtung chirurgischer Belastungslimiten',
          'Korrekte Belege für Zusatzversicherungen nach ASCA / EMR',
        ],
      },
      {
        eyebrow: 'Praxisatmosphäre',
        title: 'Ein ebenerdiger Rückzugsort aus natürlichen Materialien',
        body: 'Naturholz, warmes Licht und ruhige Akustik nehmen die kühle Spitalstimmung, während alle hygienischen und ergonomischen Anforderungen vollumfänglich erfüllt sind.',
        points: [
          'Breite beheizte Eichenliegen mit hautfreundlichem Naturleinen',
          'Schallgeschützte Einzelräume mit Blick ins ruhige Grün von Minusio',
          'Schwellenloser Zugang für Rollator, Gehstock oder Rollstuhl',
        ],
      },
    ],
  },
  teamSection: {
    eyebrow: 'Ihr Behandlungsteam',
    title: 'Erfahrene Hände, ruhige Präsenz',
    description:
      'Unsere drei Fachpersonen arbeiten unter einem Dach in Minusio eng zusammen und sprechen fliessend Italienisch, Deutsch, Französisch und Englisch.',
    focusLabel: 'Schwerpunkte',
    specialtiesLabel: 'Fachgebiete',
    languagesLabel: 'Sprachen',
    educationLabel: 'Ausbildung',
    scheduleLabel: 'Praxistage',
    bookWithPrefix: 'Termin bei',
    collaborationEyebrow: 'Interdisziplinäre Zusammenarbeit',
    collaborationTitle: 'Wie sich unsere Kompetenzen sinnvoll ergänzen',
    collaborationDescription:
      'Unter einem Dach tauschen wir uns direkt aus und kombinieren bei Bedarf orthopädische Physiotherapie mit sanften ganzheitlichen Methoden.',
    collaborations: [
      {
        title: 'Manuelle Therapie + Craniosacral',
        pair: 'Marco Fontana & Chiara Cattaneo',
        summary:
          'Ideal bei chronischen Nackenbeschwerden, Kieferpressen und Kopfschmerzen: Gelenkmobilisation schafft mechanischen Raum, Craniosacral beruhigt das Spannungsmuster.',
      },
      {
        title: 'Postoperative Reha + Lymphdrainage',
        pair: 'Dr. Elena Bernasconi & Chiara Cattaneo',
        summary:
          'Nach Knie-, Hüft- oder Schultereingriffen lässt sanfte Entstauung Schwellungen schneller abklingen und erleichtert die aktive Bewegung.',
      },
      {
        title: 'Wirbelsäule + Zwerchfellatmung',
        pair: 'Marco Fontana & Dr. Elena Bernasconi',
        summary:
          'Für Erwachsene mit Brustkorbenge und Stressbelastung: Rückenstabilität verbindet sich mit freierer Rippen- und Atembewegung.',
      },
    ],
    members: [
      {
        id: 'elena-bernasconi',
        name: 'Dr. Elena Bernasconi',
        role: 'Gründerin & Leitende Physiotherapeutin',
        credentials: 'MSc Physiotherapie (SUPSI) · Spezialisiert auf Geriatrische & Neuro-Ortopädische Reha',
        education: 'Master of Science in Physiotherapie SUPSI Manno · CAS Geriatrische Rehabilitation ZHAW Winterthur · Viszerale Therapie nach Barral',
        schedule: 'Montag – Freitag (Vormittag & Nachmittag)',
        languages: 'Italienisch · Deutsch · Französisch · Englisch',
        experienceYears: '16 Jahre klinische Praxis im Tessin',
        imageUrl: PRACTICE_IMAGES.elenaPortrait,
        imageAlt: 'Porträt von Dr. Elena Bernasconi, leitende Physiotherapeutin im Studio Remorino Minusio',
        quote: '«Wenn ältere Menschen wieder ohne Angst alleine einkaufen gehen oder am See spazieren, gewinnt ihr ganzer Alltag an Leichtigkeit.»',
        bio: 'Vor der Gründung des Studio Remorino in Minusio im Jahr 2018 leitete Elena ambulante Reha-Teams in Lugano und Locarno. Sie begleitet besonders gerne Menschen ab 60 Jahren sowie Patientinnen nach Operationen und weiss, dass ruhiges Zuhören die halbe Genesung bedeutet.',
        bioExtended:
          'Sie stimmt Behandlungspläne regelmässig mit Tessiner Hausärzten, Orthopädinnen und Geriatern ab und verbindet gezielte Gang- und Kraftschulung mit sanfter Zwerchfelllösung nach längeren Spitalaufenthalten.',
        specialties: ['Seniorenmobilität & Balance', 'Postoperative Rehabilitation', 'Atem & Viszerale Balance'],
        featured: true,
      },
      {
        id: 'marco-fontana',
        name: 'Marco Fontana',
        role: 'Leitender Manualtherapeut',
        credentials: 'BSc Physiotherapie · OMT-Manualtherapeut & Myofaszial-Spezialist',
        education: 'BSc Physiotherapie (SUPSI) · Internationales Diplom Orthopädische Manualtherapie OMT-svomp · Zertifikat Myofasziale Therapie ASCA',
        schedule: 'Montag, Dienstag, Donnerstag & Freitag',
        languages: 'Italienisch · Deutsch · Englisch',
        experienceYears: '12 Jahre klinische Erfahrung',
        imageUrl: PRACTICE_IMAGES.marcoPortrait,
        imageAlt: 'Porträt von Marco Fontana, Senior Manualphysiotherapeut',
        quote: '«Klar zu verstehen, was in der eigenen Schulter oder im Rücken geschieht, löst oft schon vor der ersten Übung die halbe Anspannung.»',
        bio: 'Marco verbindet präzise orthopädische Befundung mit ruhigen, fein dosierten Mobilisationen. Klientinnen aus dem Raum Lugano schätzen seine klaren Erklärungen und kompakten Drei-Übungen-Programme für zu Hause.',
        bioExtended:
          'Nach klinischen Jahren zwischen orthopädischen Praxen in Zürich und dem Tessin spezialisierte er sich auf schmerzfreie fasziale und gelenkbezogene Techniken für Rücken, Plantarfaszie und Schulter.',
        specialties: ['Manuelle Physiotherapie', 'Wirbelsäule & Haltung', 'Myofasziale Entspannung'],
      },
      {
        id: 'chiara-cattaneo',
        name: 'Chiara Cattaneo',
        role: 'Ganzheitliche Körper- & Craniosacral-Therapeutin',
        credentials: 'Dipl. Craniosacral-Therapeutin (Cranio Suisse) · ASCA & EMR anerkannt',
        education: 'Branchenzertifikat KomplementärTherapie Methode Craniosacral-Therapie (Cranio Suisse) · Diplom Manuelle Lymphdrainage nach Dr. Vodder',
        schedule: 'Dienstag, Mittwoch & Freitag',
        languages: 'Italienisch · Französisch · Deutsch',
        experienceYears: '18 Jahre ganzheitliche Praxis',
        imageUrl: PRACTICE_IMAGES.chiaraPortrait,
        imageAlt: 'Porträt von Chiara Cattaneo, Craniosacral- und Ganzheitstherapeutin',
        quote: '«Stille während der Behandlung bedeutet nicht Stillstand – sie ist der Raum, in dem das Nervensystem seine Schutzspannung ablegt.»',
        bio: 'Chiara widmet sich mit ruhiger Achtsamkeit der Erschöpfung des Nervensystems, Migräne und Lymphstauungen. Ihre Sitzungen schenken einen geschützten Raum, wenn kräftige Techniken zu viel wären.',
        bioExtended:
          'Sie arbeitet eng mit unseren Physiotherapeutinnen in sensiblen Nachbehandlungen zusammen und begleitet zudem Erwachsene mit Kieferbeschwerden, Tinnitus und chronischer Schlafunruhe.',
        specialties: ['Craniosacral-Therapie', 'Manuelle Lymphdrainage', 'Vegetative Erholung'],
      },
    ],
  },
  firstVisitSection: {
    eyebrow: 'Ihr Erstbesuch',
    title: 'Ein ruhiger 60-Minuten-Einstieg, Schritt für Schritt',
    description:
      'Zu wissen, was Sie erwartet, entspannt bereits vor der Ankunft. So gestaltet sich Ihr erster Termin in Minusio und so bereiten Sie sich mühelos vor.',
    stepPrefix: 'Schritt',
    goodToKnowLabel: 'Gut zu wissen vor der Anreise',
    steps: [
      {
        stepNumber: '01',
        title: 'Zuhören & Ruhige Bestandsaufnahme',
        duration: 'Erste 20 Minuten',
        summary:
          'Wir beginnen im Sitzen bei Tageslicht und besprechen Ihre Krankengeschichte, Ihren Alltag und was Ihnen heute am meisten Erleichterung bringt.',
        details:
          'Statt sofort auf die Liege zu eilen, beobachtet Ihre Therapeutin, wie Sie sich bei alltäglichen Bewegungen verhalten – beim Aufstehen, Kopfdrehen oder Gehen durch den Raum. So vermeiden wir Standardabläufe und treffen den eigentlichen Auslöser präzise.',
        preparation: [
          'Bringen Sie Ihre ärztliche Physiotherapie-Verordnung (für die KVG-Abrechnung) und allfällige Berichte mit.',
          'Tragen Sie bequeme, lockere Kleidung wie Stoffhosen oder weichen Strick.',
        ],
      },
      {
        stepNumber: '02',
        title: 'Sanfte Manuelle Behandlung',
        duration: '30 Minuten Therapie',
        summary:
          'Bereits der erste Termin beinhaltet eine einfühlsame Behandlung – genau so dosiert, wie es Ihr Körper am ersten Tag gut aufnimmt.',
        details:
          'Liegenhöhe, Wärmetücher und Druckstärke stimmen wir laufend mit Ihnen ab. Nichts wird forciert; jede Gelenkmobilisation, Faszienlösung oder Craniosacral-Berührung respektiert die Empfindlichkeit Ihres Gewebes.',
        preparation: [
          'Frische Leinenwäsche, warme Lagerungskissen und der stufenlose Zugang sind vor Ihrer Ankunft vorbereitet.',
          'Alle Behandlungen finden in ruhigen Einzelräumen mit Blick ins Grüne statt.',
        ],
      },
      {
        stepNumber: '03',
        title: 'Klarer Plan & Alltagsrhythmus',
        duration: 'Letzte 10 Minuten',
        summary:
          'Sie gehen mit einem realistischen Zeitplan, zwei bis drei einfachen Alltagsbewegungen und transparenter Versicherungsinfo nach Hause.',
        details:
          'Bei Bedarf tauschen wir uns direkt mit Ihrer Ärztin in Minusio, Locarno oder Lugano aus und passen den Rhythmus behutsam an Ihre Fortschritte an, damit Sie zwischen den Terminen sicher bleiben.',
        preparation: [
          'Sie erhalten auf Wunsch eine gedruckte oder per E-Mail gesendete Übersicht Ihrer Heimübungen.',
          'Folgetermine können Sie ruhig vor Ort oder später über info@sititicino.ch vereinbaren.',
        ],
      },
    ],
    checklistEyebrow: 'Praktische Checkliste',
    checklistTitle: 'Was Sie mitbringen – und was bei uns schon bereitsteht',
    checklistDescription:
      'Damit der organisatorische Teil kurz bleibt und die volle Stunde Ihrer Gesundheit gewidmet ist.',
    checklistGroups: [
      {
        title: 'Bitte mitbringen',
        items: [
          'Ärztliche Physiotherapie-Verordnung (nur bei KVG- oder Unfall-Abrechnung erforderlich)',
          'Krankenkassenkarte sowie falls vorhanden Röntgen-, MRI- oder Spitalaustrittsberichte',
          'Bequeme, dehnbare Alltagskleidung (Handtücher stellen wir vollständig)',
        ],
      },
      {
        title: 'Für Sie in der Praxis vorbereitet',
        items: [
          'Reservierter Patientenparkplatz direkt vor dem Erdgeschoss-Eingang an der Via Remorino 18',
          'Frisches Naturleinen, vorgewärmte Kissen sowie Wasser oder Kräutertee im ruhigen Wartebereich',
          'Viel Platz ohne Türschwellen für Rollator, Gehstock oder Begleitpersonen',
        ],
      },
    ],
    timelineEyebrow: 'Nach dem Ersttermin',
    timelineTitle: 'Wie sich Ihr Weg in den ersten sechs Wochen entwickelt',
    timelineMilestones: [
      {
        phase: 'Woche 1',
        title: 'Erste Entlastung & sichere Alltagsgriffe',
        body: 'Wir beruhigen akute Reizzustände und erkennen, welche Bewegungen im Alltag entlasten statt neu zu reizen.',
      },
      {
        phase: 'Woche 3',
        title: 'Stabilisierung & aktiver Bewegungsaufbau',
        body: 'Wir prüfen Gelenkumfang und Gleichgewicht erneut und ergänzen behutsam gezielte Kräftigung oder Atemarbeit.',
      },
      {
        phase: 'Woche 6',
        title: 'Selbstständigkeit & Rückfallschutz',
        body: 'Grössere Terminabstände, ein schlankes Pflegeprogramm für zu Hause und auf Wunsch ein Abschlussbericht für Ihre Ärztin.',
      },
    ],
  },
  appointmentSection: {
    eyebrow: 'Terminanfrage',
    title: 'Beginnen Sie in Ihrem eigenen Tempo',
    description:
      'Teilen Sie uns unten Ihre Wunschtage und Ihren Behandlungsschwerpunkt mit. Alle Kontaktanfragen laufen über info@sititicino.ch.',
    successEyebrow: 'Anfrage Bereit',
    successTitlePrefix: 'Vielen Dank',
    successBodyPart1: 'Wir haben Ihre Anfrage vorbereitet für',
    successBodyPart2: 'im Zeitfenster',
    successBodyPart3:
      'Sie können die Anfrage direkt an info@sititicino.ch senden oder unsere Antwort innert eines Werktags abwarten.',
    openEmailClientCta: 'An info@sititicino.ch senden',
    sendAnother: 'Weitere Anfrage ausfüllen',
    fullNameLabel: 'Vor- und Nachname',
    fullNamePlaceholder: 'z. B. Lucia Mattei',
    emailLabel: 'E-Mail-Adresse',
    emailPlaceholder: 'name@beispiel.ch',
    phoneLabel: 'Telefonnummer (oder gewünschte Rückrufnummer)',
    phonePlaceholder: '+41 79 000 00 00',
    therapyLabel: 'Gewünschte Therapie oder Schwerpunkt',
    therapistLabel: 'Bevorzugte Fachperson',
    firstAvailableOption: 'Nächste verfügbare Fachperson',
    timeWindowLabel: 'Bevorzugte Tageszeit',
    timeWindows: [
      'Vormittag (08:00 – 12:00)',
      'Früher Nachmittag (13:30 – 16:00)',
      'Später Nachmittag (16:00 – 18:30)',
    ],
    prescriptionLegend: 'Liegt eine ärztliche Verordnung (KVG / LAMal) vor?',
    prescriptionOptions: [
      { id: 'yes', label: 'Ja, liegt vor' },
      { id: 'no', label: 'Selbstzahler / ASCA' },
      { id: 'unsure', label: 'Noch unsicher' },
    ],
    notesLabel: 'Wie dürfen wir Sie unterstützen? (optional)',
    notesPlaceholder: 'Beschreiben Sie kurz Ihre Beschwerden, Wunschtage oder Mobilitätsbedürfnisse...',
    privacyTitle: 'Datenschutz & Schweigepflicht:',
    privacyBody:
      'Ich bin einverstanden, dass meine Anfrage an info@sititicino.ch ausschliesslich zur Terminkoordination gemäss Schweizer Datenschutzgesetz (DSG / FADP) verarbeitet wird. Eine Weitergabe an Dritte erfolgt niemals.',
    submitCta: 'Anfrage für info@sititicino.ch vorbereiten',
    errors: {
      fullName: 'Bitte geben Sie Ihren vollständigen Namen an.',
      contactMissing:
        'Bitte geben Sie eine E-Mail-Adresse oder eine Schweizer Telefonnummer für die Rückmeldung an.',
      emailInvalid:
        'Bitte prüfen Sie das E-Mail-Format (z. B. maria.rossi@bluewin.ch) oder tragen Sie eine Telefonnummer ein.',
      phoneInvalid:
        'Bitte geben Sie mindestens 7 Ziffern für Ihre Telefonnummer ein (z. B. +41 79 000 00 00).',
      privacy:
        'Bitte bestätigen Sie unten die Datenschutzerklärung vor dem Absenden.',
    },
    directEmailTitle: 'info@sititicino.ch',
    directEmailSub: 'Zentraler Kontakt für Termine & Fragen',
    directHoursTitle: 'Mo – Fr · 08:00 – 18:30',
    directHoursSub: 'Antwort innert 1 Werktag',
    directMapTitle: 'Via Remorino 18, Minusio',
    directMapSub: 'Erdgeschoss · Reservierte Parkplätze',
    reassuranceEyebrow: 'Nach Ihrer Anfrage',
    reassuranceTitle: 'So planen wir Ihren ersten Termin',
    reassuranceSteps: [
      {
        number: '01',
        title: 'Persönliche Sichtung innert 24 Std.',
        body: 'Jede Nachricht an info@sititicino.ch wird direkt von unserem Team gelesen, damit Sie gleich zur passenden Fachperson kommen.',
      },
      {
        number: '02',
        title: '2–3 ruhige Terminvorschläge',
        body: 'Wir richten uns nach Ihrer bevorzugten Tageszeit sowie den Bus- und Zugverbindungen ab Locarno oder Tenero.',
      },
      {
        number: '03',
        title: 'Klare Info zu Kasse & Anfahrt',
        body: 'Vorab erhalten Sie alle Angaben zu reserviertem Parkplatz, KVG-Verordnung oder ASCA/EMR-Vergütung.',
      },
    ],
  },
  footer: {
    tagline:
      'Physiotherapie & ganzheitliche Betreuung in Minusio, Tessin — für Erwachsene und Senioren aus Locarno, Ascona und der Region Lugano.',
    practiceHeading: 'Seiten',
    locationHeading: 'Kontakt & Standort',
    hours: 'Montag – Freitag · 08:00 – 18:30',
    recognition: 'KVG / LAMal · ASCA · EMR anerkannt',
    legal: 'Geschützt gemäss Schweizer Bundesgesetz über den Datenschutz (DSG / FADP)',
    portfolioDemoNote: 'Portfolio-Demoseite · Kontakt: info@sititicino.ch',
  },
  faqSection: {
    eyebrow: 'Häufige Fragen',
    title: 'Praktische Klarheit vor Ihrem Start',
    description:
      'Antworten auf die Fragen, die uns Erwachsene und Senioren vor ihrem ersten Besuch in Minusio am häufigsten stellen.',
    items: [
      {
        question: 'Was ist der Unterschied zwischen KVG-Verordnung und Zusatzversicherung?',
        answer:
          'Mit einer ärztlichen Physiotherapie-Verordnung werden manuelle Physiotherapie, Haltungsaufbau, postoperative Reha und Seniorenmobilität über die Grundversicherung (KVG / LAMal) abgerechnet. Craniosacral-Therapie, Myofasziale Entspannung und Viszerale Balance werden dank ASCA- und EMR-Anerkennung von den meisten Zusatzversicherungen vergütet.',
      },
      {
        question: 'Ist die Praxis stufenlos zugänglich und gibt es Parkplätze?',
        answer:
          'Ja. Die gesamten Praxisräume liegen im Erdgeschoss an der Via Remorino 18 in Minusio – völlig schwellenfrei mit breiten Türen sowie reservierten Patientenparkplätzen direkt vor dem Eingang.',
      },
      {
        question: 'Was soll ich zum Ersttermin anziehen oder mitbringen?',
        answer:
          'Tragen Sie bequeme, lockere Kleidung wie Stoffhosen oder ein weiches Shirt. Bringen Sie für KVG-Leistungen bitte die ärztliche Verordnung sowie allfällige Röntgen- oder Arztberichte mit.',
      },
      {
        question: 'Kann ich einen Termin verschieben, falls etwas dazwischenkommt?',
        answer:
          'Selbstverständlich. Bitte geben Sie uns mindestens 24 Stunden vorher per E-Mail an info@sititicino.ch Bescheid, damit wir den Termin ruhig neu vergeben können.',
      },
      {
        question: 'Behandeln Sie auch Patientinnen aus dem Raum Lugano?',
        answer:
          'Ja, viele Klientinnen reisen aus Lugano und dem Sottoceneri in rund 24 Minuten bequem durch den Ceneri-Basistunnel oder über die Ausfahrt Tenero zu uns an den Lago Maggiore.',
      },
    ],
  },
  vectorMap: {
    eyebrow: 'Anfahrt & Lage',
    title: 'Via Remorino 18 · Minusio',
    subtitle: 'Ruhiges Erdgeschoss nahe der Seepromenade',
    routes: [
      {
        id: 'locarno',
        label: 'Ab Locarno',
        duration: '6 Min.',
        description: 'Über die Via Verbano Richtung Minusio, Abzweigung Via Remorino mit Parkplätzen direkt vor dem Haus.',
      },
      {
        id: 'lugano',
        label: 'Ab Lugano',
        duration: '24 Min.',
        description: 'Via A2 / Monte Ceneri – Ausfahrt Tenero – danach 5 Minuten dem See entlang bis Minusio.',
      },
      {
        id: 'bus',
        label: 'Bus FART 311',
        duration: '2 Min. zu Fuss',
        description: 'Haltestelle «Minusio, Remorino» ab Bahnhof Locarno alle 15 Minuten, ebener Fussweg.',
      },
    ],
    directionsCta: 'In externer Karte öffnen',
    lakeLabel: 'Lago Maggiore',
    studioMarkerLabel: 'Studio Remorino',
  },
  portfolioBadge: {
    pillLabel: 'Demo · sititicino.ch',
    popoverTitle: 'Portfolio-Demo von sititicino.ch',
    popoverBody:
      'Diese Website ist eine Demo aus dem Portfolio von sititicino.ch für Praxen und Gesundheitsbetriebe im Tessin. Möchten Sie eine ähnliche Website?',
    cta: 'Kontakt an info@sititicino.ch',
    closeLabel: 'Portfolio-Hinweis schliessen',
  },
};
