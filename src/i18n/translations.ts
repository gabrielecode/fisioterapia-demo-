import {
  BotanicalEmblemKey,
  PRACTICE_IMAGES,
  ServiceCategory,
} from '../data/practiceData';

export type Locale = 'it' | 'de' | 'fr' | 'en';
export type PageRoute = 'home' | 'services' | 'approach' | 'team' | 'first-visit' | 'contact';

export interface LanguageOption {
  code: Locale;
  shortLabel: string;
  nativeName: string;
}

export const CONTACT_EMAIL = 'info@sititicino.ch';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'it', shortLabel: 'IT', nativeName: 'Italiano' },
  { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch' },
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français' },
  { code: 'en', shortLabel: 'ENG', nativeName: 'English' },
];

export interface LocalizedService {
  id: string;
  name: string;
  subLabel: string;
  category: ServiceCategory;
  emblem: BotanicalEmblemKey;
  duration: string;
  coverage: string;
  summary: string;
  sessionFocus: string;
  idealFor: string[];
  leadSpecialist: string;
}

export interface LocalizedTeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  languages: string;
  experienceYears: string;
  imageUrl: string;
  imageAlt: string;
  bio: string;
  specialties: string[];
  featured?: boolean;
}

export interface LocalizedFirstVisitStep {
  stepNumber: string;
  title: string;
  duration: string;
  summary: string;
  details: string;
  preparation: string[];
}

export interface HomeTopicPreview {
  route: Exclude<PageRoute, 'home' | 'contact'>;
  number: string;
  title: string;
  summary: string;
  cta: string;
}

export interface TranslationBundle {
  metaTitle: string;
  nav: {
    services: string;
    physioCare: string;
    holisticCare: string;
    approach: string;
    team: string;
    firstVisit: string;
    bookVisit: string;
    themeToLight: string;
    themeToDark: string;
    openMenu: string;
    closeMenu: string;
    languageSelectorLabel: string;
    backHome: string;
    homeLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    addressTitle: string;
    addressSub: string;
    imageAlt: string;
  };
  homeOverview: {
    eyebrow: string;
    title: string;
    description: string;
    topics: HomeTopicPreview[];
    closingEyebrow: string;
    closingTitle: string;
    closingDescription: string;
    closingPrimaryCta: string;
    closingEmailCta: string;
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    description: string;
    tabAll: string;
    tabPhysio: string;
    tabHolistic: string;
    categoryPhysio: string;
    categoryHolistic: string;
    oftenChosenFor: string;
    leadLabel: string;
    requestTherapyCta: string;
    items: LocalizedService[];
  };
  approachSection: {
    eyebrow: string;
    title: string;
    description: string;
    band1Eyebrow: string;
    band1Title: string;
    band1Body: string;
    band1Bullet1: string;
    band1Bullet2: string;
    band1ImageAlt: string;
    band2Eyebrow: string;
    band2Title: string;
    band2Body: string;
    band2ImageAlt: string;
    stat1Label: string;
    stat2Label: string;
    stat3Label: string;
  };
  teamSection: {
    eyebrow: string;
    title: string;
    description: string;
    focusLabel: string;
    specialtiesLabel: string;
    languagesLabel: string;
    bookWithPrefix: string;
    members: LocalizedTeamMember[];
  };
  firstVisitSection: {
    eyebrow: string;
    title: string;
    description: string;
    stepPrefix: string;
    goodToKnowLabel: string;
    steps: LocalizedFirstVisitStep[];
  };
  appointmentSection: {
    eyebrow: string;
    title: string;
    description: string;
    successEyebrow: string;
    successTitlePrefix: string;
    successBodyPart1: string;
    successBodyPart2: string;
    successBodyPart3: string;
    openEmailClientCta: string;
    sendAnother: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    therapyLabel: string;
    therapistLabel: string;
    firstAvailableOption: string;
    timeWindowLabel: string;
    timeWindows: string[];
    prescriptionLegend: string;
    prescriptionOptions: { id: 'yes' | 'no' | 'unsure'; label: string }[];
    notesLabel: string;
    notesPlaceholder: string;
    privacyTitle: string;
    privacyBody: string;
    submitCta: string;
    errors: {
      fullName: string;
      contactMissing: string;
      emailInvalid: string;
      phoneInvalid: string;
      privacy: string;
    };
    directEmailTitle: string;
    directEmailSub: string;
    directHoursTitle: string;
    directHoursSub: string;
    directMapTitle: string;
    directMapSub: string;
  };
  footer: {
    tagline: string;
    practiceHeading: string;
    locationHeading: string;
    hours: string;
    recognition: string;
    legal: string;
    portfolioDemoNote: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  it: {
    metaTitle: 'Studio Remorino — Fisioterapia e Terapie Olistiche a Minusio, Ticino',
    nav: {
      services: 'Terapie',
      physioCare: 'Fisioterapia Medica',
      holisticCare: 'Terapie Olistiche',
      approach: 'Approccio',
      team: 'Team',
      firstVisit: 'Prima Visita',
      bookVisit: 'Prenota una visita',
      themeToLight: 'Passa al tema chiaro diurno',
      themeToDark: 'Passa al tema serale caldo',
      openMenu: 'Apri il menu di navigazione',
      closeMenu: 'Chiudi il menu di navigazione',
      languageSelectorLabel: 'Seleziona la lingua',
      backHome: 'Torna alla panoramica',
      homeLabel: 'Home',
    },
    hero: {
      eyebrow: 'Minusio · Ticino',
      title: 'Fisioterapia attenta e cure olistiche per ritrovare libertà di movimento.',
      description:
        'Nel nostro studio tranquillo al pianterreno sul Lago Maggiore accompagniamo adulti e senior di Minusio, Locarno e del Luganese con riabilitazione manuale personalizzata, esercizio per l’equilibrio e ascolto del sistema nervoso.',
      primaryCta: 'Richiedi un appuntamento',
      secondaryCta: 'Come si svolge la prima visita',
      addressTitle: 'Via Remorino 18, 6648 Minusio',
      addressSub: 'A 24 min da Lugano · Accesso senza barriere · info@sititicino.ch',
      imageAlt:
        'Sala trattamenti luminosa allo Studio Remorino di Minusio con vista sul Lago Maggiore, lettino in rovere naturale e tessuti in lino',
    },
    homeOverview: {
      eyebrow: 'Esplora lo Studio',
      title: 'Ogni aspetto della cura, in uno spazio dedicato',
      description:
        'Scegli l’argomento che desideri approfondire oppure contattaci direttamente a info@sititicino.ch.',
      topics: [
        {
          route: 'services',
          number: '01',
          title: 'Terapie & Riabilitazione',
          summary:
            'Otto percorsi individuali da 50–60 minuti tra fisioterapia manuale, mobilità senior, terapia craniosacrale e drenaggio linfatico.',
          cta: 'Scopri le terapie',
        },
        {
          route: 'approach',
          number: '02',
          title: 'Approccio Clinico & Casse Malati',
          summary:
            'Continuità con un unico terapista di riferimento, riconoscimento LAMal / KVG e ASCA / RME, e accesso comodo da Locarno e Lugano.',
          cta: 'Leggi il metodo',
        },
        {
          route: 'team',
          number: '03',
          title: 'La Nostra Équipe',
          summary:
            'Tre specialisti con esperienza ospedaliera e olistica in Ticino, disponibili in italiano, tedesco, francese e inglese.',
          cta: 'Conosci il team',
        },
        {
          route: 'first-visit',
          number: '04',
          title: 'La Tua Prima Visita',
          summary:
            'Come si svolgono i primi 60 minuti in studio, cosa portare con sé e come prepariamo l’ambiente prima del tuo arrivo.',
          cta: 'Vedi le 3 fasi',
        },
      ],
      closingEyebrow: 'Contatto Diretto',
      closingTitle: 'Hai domande prima di fissare un incontro?',
      closingDescription:
        'Scrivici tramite il modulo dedicato oppure direttamente via email: rispondiamo entro un giorno lavorativo.',
      closingPrimaryCta: 'Vai alla pagina appuntamenti',
      closingEmailCta: 'Scrivi a info@sititicino.ch',
    },
    servicesSection: {
      eyebrow: 'Terapie & Riabilitazione',
      title: 'Cure mirate che rispettano i tempi del tuo corpo',
      description:
        'Ogni seduta dura da 50 a 60 minuti in rapporto individuale uno-a-uno, unendo la fisioterapia clinica svizzera a discipline olistiche delicate.',
      tabAll: 'Tutte le terapie',
      tabPhysio: 'Fisioterapia',
      tabHolistic: 'Cure olistiche',
      categoryPhysio: 'Fisioterapia',
      categoryHolistic: 'Cura olistica',
      oftenChosenFor: 'Indicata in particolare per',
      leadLabel: 'Referente',
      requestTherapyCta: 'Richiedi questa terapia',
      items: [
        {
          id: 'manual-physiotherapy',
          name: 'Fisioterapia Manuale',
          subLabel: 'Mobilizzazione articolare e tissutale',
          category: 'physiotherapy',
          emblem: 'manual',
          duration: '50 min',
          coverage: 'LAMal / KVG con prescrizione',
          summary:
            'Mobilizzazione manuale delicata e mirata per sciogliere le articolazioni rigide, calmare l’irritazione nervosa e restituire ampiezza ai movimenti quotidiani.',
          sessionFocus:
            'Palpazione attenta di cervicale, spalla e zona lombare unita a trazioni dolci calibrate sulla tua sensibilità.',
          idealFor: [
            'Rigidità persistente di collo, spalle o bassa schiena',
            'Spalla congelata e dolori artrosici',
            'Tensioni cervicali e cefalee muscolo-tensive',
          ],
          leadSpecialist: 'Marco Fontana',
        },
        {
          id: 'postural-spine-care',
          name: 'Colonna & Postura',
          subLabel: 'Allineamento e stabilità profonda',
          category: 'physiotherapy',
          emblem: 'spine',
          duration: '50 min',
          coverage: 'LAMal / KVG con prescrizione',
          summary:
            'Riabilitazione vertebrale individuale che rinforza la muscolatura stabilizzatrice profonda senza sovraccarichi, per stare in piedi e camminare con meno fatica.',
          sessionFocus:
            'Movimenti segmentari lenti, revisione ergonomica della routine quotidiana e tre semplici esercizi sicuri da ripetere a casa.',
          idealFor: [
            'Sensibilità lombare ricorrente o sciatalgia',
            'Incurvamento posturale legato all’età e rigidità toracica',
            'Protezione della schiena dopo un episodio acuto',
          ],
          leadSpecialist: 'Marco Fontana',
        },
        {
          id: 'senior-mobility',
          name: 'Mobilità Senior & Equilibrio',
          subLabel: 'Cammino sicuro e autonomia',
          category: 'physiotherapy',
          emblem: 'senior',
          duration: '50 min',
          coverage: 'LAMal / KVG con prescrizione',
          summary:
            'Terapia del movimento rispettosa e rassicurante per persone mature che desiderano mantenere sicurezza su scale, acciottolati e lungolago.',
          sessionFocus:
            'Ritmo del passo, reattività di caviglia e anca e passaggi posturali sicuri praticati accanto alla spalliera in rovere.',
          idealFor: [
            'Equilibrio più stabile e prevenzione delle cadute',
            'Tutela di articolazioni dell’anca e del ginocchio',
            'Recupero delle forze dopo un ricovero ospedaliero',
          ],
          leadSpecialist: 'Dr. Elena Bernasconi',
        },
        {
          id: 'post-operative-rehab',
          name: 'Recupero Post-Operatorio',
          subLabel: 'Protesi di ginocchio, anca e spalla',
          category: 'physiotherapy',
          emblem: 'postop',
          duration: '50 min',
          coverage: 'LAMal / KVG con prescrizione',
          summary:
            'Percorso riabilitativo strutturato dopo interventi ortopedici, coordinato direttamente con il tuo chirurgo o medico curante in Ticino.',
          sessionFocus:
            'Riduzione del gonfiore, trattamento dolce della cicatrice, carico progressivo e traguardi settimanali senza forzare i tessuti.',
          idealFor: [
            'Riabilitazione dopo protesi totale d’anca o ginocchio',
            'Interventi alla cuffia dei rotatori e alla colonna',
            'Recupero post-frattura e ritorno graduale al carico',
          ],
          leadSpecialist: 'Dr. Elena Bernasconi',
        },
        {
          id: 'craniosacral-therapy',
          name: 'Terapia Craniosacrale',
          subLabel: 'Calma del sistema nervoso',
          category: 'holistic',
          emblem: 'craniosacral',
          duration: '60 min',
          coverage: 'Riconosciuta ASCA e RME / EMR',
          summary:
            'Contatto sottile e profondamente silenzioso su cranio, colonna e sacro che favorisce il riposo neurovegetativo e scioglie tensioni croniche.',
          sessionFocus:
            'Svolta da vestiti su un lettino riscaldato in lino naturale, ascoltando i micro-movimenti ritmici di fasce e membrane.',
          idealFor: [
            'Emicranie tensive, serramento mandibolare (ATM) e acufeni',
            'Disturbi del sonno ed esaurimento da stress prolungato',
            'Colpo di frusta quando una pressione decisa risulta eccessiva',
          ],
          leadSpecialist: 'Chiara Cattaneo',
        },
        {
          id: 'lymphatic-drainage',
          name: 'Drenaggio Linfatico Manuale',
          subLabel: 'Sollievo ritmico leggero',
          category: 'holistic',
          emblem: 'lymphatic',
          duration: '55 min',
          coverage: 'LAMal (su ricetta) o ASCA',
          summary:
            'Manovre ritmiche leggere e direzionali che stimolano il deflusso dei liquidi, alleggeriscono i tessuti e calmano gli edemi post-operatori.',
          sessionFocus:
            'Sequenze lente di stiramento cutaneo calibrato associate a respirazione diaframmatica per favorire il ritorno linfatico naturale.',
          idealFor: [
            'Gambe pesanti, gonfiore alle caviglie e stasi venosa',
            'Edemi post-chirurgici e comfort delle cicatrici',
            'Fasi infiammatorie che richiedono tocco delicato',
          ],
          leadSpecialist: 'Chiara Cattaneo',
        },
        {
          id: 'myofascial-release',
          name: 'Rilascio Miofasciale',
          subLabel: 'Distensione profonda del connettivo',
          category: 'holistic',
          emblem: 'fascial',
          duration: '50 min',
          coverage: 'Riconosciuta ASCA e RME / EMR',
          summary:
            'Pressione manuale lenta e mantenuta sulle fasce connettivali contratte affinché la muscolatura di difesa possa rilassarsi senza forzature.',
          sessionFocus:
            'Ascolto fasciale senza olio lungo scapole, gabbia toracica e bacino, lasciando ai tessuti il proprio ritmo biologico di distensione.',
          idealFor: [
            'Rigidità cronica di scapole e gabbia toracica',
            'Fascite plantare e tensione del tendine d’Achille',
            'Contratture persistenti da posture o movimenti ripetitivi',
          ],
          leadSpecialist: 'Marco Fontana',
        },
        {
          id: 'breath-autonomic',
          name: 'Respiro & Riequilibrio Viscerale',
          subLabel: 'Mobilità del diaframma e coste',
          category: 'holistic',
          emblem: 'breath',
          duration: '55 min',
          coverage: 'Riconosciuta ASCA e RME / EMR',
          summary:
            'Liberazione manuale dolce di diaframma, torace e fascia addominale per ampliare la capacità respiratoria e alleggerire la postura da stress.',
          sessionFocus:
            'Lavoro coordinato sull’espansione costale e guida al rilassamento vagale per adulti con carichi lavorativi o familiari intensi.',
          idealFor: [
            'Respiro corto e senso di chiusura toracica',
            'Tensioni viscerali legate a rigidità posturale',
            'Recupero di un ritmo calmo nei periodi di sovraffaticamento',
          ],
          leadSpecialist: 'Dr. Elena Bernasconi',
        },
      ],
    },
    approachSection: {
      eyebrow: 'Il Nostro Ritmo Clinico',
      title: 'Attenzione serena, radicata negli standard medici svizzeri',
      description:
        'Il corpo guarisce raramente nella fretta di sedute da venti minuti. A Minusio riserviamo tempo privato e disteso a ogni adulto e senior che ci affida la propria salute.',
      band1Eyebrow: 'Continuità Personale',
      band1Title: 'Un unico terapista di riferimento dalla prima valutazione al recupero',
      band1Body:
        'Lavori sempre con la stessa figura professionale, che ricorda come ha risposto la tua spalla martedì scorso, quale posizione ti aiuta a riposare e quando passare dal trattamento manuale al rinforzo dolce.',
      band1Bullet1:
        'Riconosciuti dalle casse malati di base svizzere (LAMal / KVG) su prescrizione medica',
      band1Bullet2:
        'Certificati ASCA & RME / EMR per Terapia Craniosacrale, Rilascio Miofasciale e Cure Olistiche',
      band1ImageAlt:
        'Fisioterapista durante una mobilizzazione manuale delicata di spalla e collo allo Studio Remorino',
      band2Eyebrow: 'Adulti & Senior in Ticino',
      band2Title: 'Accesso agevole da Locarno, Ascona e dal Luganese',
      band2Body:
        'Che tu arrivi a piedi dal lungolago di Minusio o in auto dal Monte Ceneri partendo da Lugano, il nostro studio al pianterreno elimina ogni ostacolo prima ancora di iniziare: ingresso senza scalini, ambienti caldi e tempi distesi.',
      band2ImageAlt:
        'Fisioterapista che guida con calma un’adulta matura in esercizi di postura ed equilibrio alla spalliera in legno',
      stat1Label: 'Pazienti senior che riferiscono maggiore sicurezza nel cammino entro 6 settimane',
      stat2Label: 'Piani di recupero personalizzati seguiti a Minusio dal 2018',
      stat3Label: 'Durata reale dedicata in rapporto uno-a-uno, senza doppie prenotazioni',
    },
    teamSection: {
      eyebrow: 'La Nostra Équipe',
      title: 'Mani esperte, presenza discreta',
      description:
        'I nostri tre specialisti collaborano sotto lo stesso tetto a Minusio e parlano correntemente italiano, tedesco, francese e inglese.',
      focusLabel: 'Ambiti',
      specialtiesLabel: 'Specialità',
      languagesLabel: 'Lingue',
      bookWithPrefix: 'Prenota con',
      members: [
        {
          id: 'elena-bernasconi',
          name: 'Dr. Elena Bernasconi',
          role: 'Fondatrice & Fisioterapista Responsabile',
          credentials: 'MSc Fisioterapia (SUPSI) · Specializzata in Riabilitazione Geriatrica e Neuro-Ortopedica',
          languages: 'Italiano · Tedesco · Francese · Inglese',
          experienceYears: '16 anni di esperienza clinica in Ticino',
          imageUrl: PRACTICE_IMAGES.elenaPortrait,
          imageAlt: 'Ritratto della Dr. Elena Bernasconi, fisioterapista responsabile allo Studio Remorino di Minusio',
          bio: 'Prima di aprire lo Studio Remorino a Minusio nel 2018, Elena ha diretto reparti di riabilitazione ambulatoriale tra Lugano e Locarno. Segue con particolare dedizione adulti oltre i 60 anni e pazienti post-operatori, convinta che un ascolto senza fretta sia metà della cura.',
          specialties: ['Mobilità Senior & Equilibrio', 'Recupero Post-Operatorio', 'Respiro & Riequilibrio Viscerale'],
          featured: true,
        },
        {
          id: 'marco-fontana',
          name: 'Marco Fontana',
          role: 'Fisioterapista Manuale Senior',
          credentials: 'BSc Fisioterapia · Terapista Manuale OMT & Praticante Miofasciale',
          languages: 'Italiano · Tedesco · Inglese',
          experienceYears: '12 anni di pratica clinica',
          imageUrl: PRACTICE_IMAGES.marcoPortrait,
          imageAlt: 'Ritratto di Marco Fontana, fisioterapista manuale senior',
          bio: 'Marco unisce una valutazione ortopedica precisa a mobilizzazioni manuali calme e calibrate. I pazienti provenienti dal Luganese apprezzano le sue spiegazioni chiare e le brevi sequenze pratiche di tre esercizi per casa.',
          specialties: ['Fisioterapia Manuale', 'Colonna & Postura', 'Rilascio Miofasciale'],
        },
        {
          id: 'chiara-cattaneo',
          name: 'Chiara Cattaneo',
          role: 'Terapista Olistica & Craniosacrale',
          credentials: 'Dipl. Terapista Craniosacrale (Cranio Suisse) · Riconosciuta ASCA & EMR',
          languages: 'Italiano · Francese · Tedesco',
          experienceYears: '18 anni di pratica olistica',
          imageUrl: PRACTICE_IMAGES.chiaraPortrait,
          imageAlt: 'Ritratto di Chiara Cattaneo, terapista olistica e craniosacrale',
          bio: 'Chiara porta un’attenzione silenziosa all’affaticamento del sistema nervoso, alle emicranie e alla stasi linfatica. Le sue sedute offrono un rifugio calmo quando una manipolazione vigorosa risulterebbe eccessiva.',
          specialties: ['Terapia Craniosacrale', 'Drenaggio Linfatico Manuale', 'Recupero Neurovegetativo'],
        },
      ],
    },
    firstVisitSection: {
      eyebrow: 'La Tua Prima Visita',
      title: 'Un inizio sereno di 60 minuti, passo dopo passo',
      description:
        'Sapere cosa aspettarsi aiuta il corpo a rilassarsi già prima di arrivare. Ecco come si svolge il primo incontro a Minusio.',
      stepPrefix: 'Fase',
      goodToKnowLabel: 'Utile sapere prima di arrivare',
      steps: [
        {
          stepNumber: '01',
          title: 'Ascolto & Valutazione Tranquilla',
          duration: 'Primi 20 minuti',
          summary:
            'Iniziamo seduti alla luce naturale, ripercorrendo la tua storia clinica, le abitudini quotidiane e ciò che oggi ti darebbe più sollievo.',
          details:
            'Invece di passare subito al lettino, il terapista osserva come ti muovi, respiri e distribuisci il peso nei gesti quotidiani: alzarsi da una sedia, ruotare il collo o camminare nella sala.',
          preparation: [
            'Porta con te la prescrizione medica di fisioterapia (se coperta da LAMal) ed eventuali referti recenti.',
            'Indossa abiti comodi e morbidi, ad esempio pantaloni in tessuto leggero o maglieria.',
          ],
        },
        {
          stepNumber: '02',
          title: 'Trattamento Manuale Delicato',
          duration: '30 minuti di terapia',
          summary:
            'La prima seduta include sempre un trattamento manuale mirato, regolato su ciò che il tuo corpo accoglie serenamente fin dal primo giorno.',
          details:
            'Adattiamo altezza del lettino, calore dei teli e intensità del tocco in dialogo costante con te. Nulla viene forzato: ogni mobilizzazione o presa craniosacrale rispetta i tuoi tessuti.',
          preparation: [
            'Biancheria in lino, cuscini riscaldati e accesso al pianterreno senza scalini sono già pronti per te.',
            'Le sedute si tengono in stanze private e silenziose affacciate sul giardino.',
          ],
        },
        {
          stepNumber: '03',
          title: 'Piano Chiaro & Ritmo Domestico',
          duration: 'Ultimi 10 minuti',
          summary:
            'Esci dallo studio con un calendario realistico, due o tre semplici gesti quotidiani e piena chiarezza sulle coperture assicurative.',
          details:
            'Quando utile ci coordiniamo direttamente con il tuo medico a Minusio, Locarno o Lugano, modulando la frequenza delle sedute man mano che il benessere si consolida.',
          preparation: [
            'Ricevi un promemoria stampato o via email con i tuoi movimenti dolci da eseguire a casa.',
            'Puoi fissare la visita successiva con calma alla reception o confermarla da casa.',
          ],
        },
      ],
    },
    appointmentSection: {
      eyebrow: 'Richiesta Appuntamento',
      title: 'Inizia secondo il tuo ritmo',
      description:
        'Indicaci i giorni preferiti e il tipo di percorso desiderato. Tutte le richieste di contatto vengono gestite tramite info@sititicino.ch.',
      successEyebrow: 'Richiesta Pronta',
      successTitlePrefix: 'Grazie',
      successBodyPart1: 'Abbiamo preparato la tua richiesta per',
      successBodyPart2: 'nella fascia',
      successBodyPart3:
        'Puoi inviarla subito al nostro recapito info@sititicino.ch oppure attendere la risposta entro un giorno lavorativo.',
      openEmailClientCta: 'Invia a info@sititicino.ch',
      sendAnother: 'Compila un’altra richiesta',
      fullNameLabel: 'Nome e cognome',
      fullNamePlaceholder: 'es. Lucia Mattei',
      emailLabel: 'Indirizzo email',
      emailPlaceholder: 'nome@esempio.ch',
      phoneLabel: 'Numero di telefono (o recapito per essere richiamati)',
      phonePlaceholder: '+41 79 000 00 00',
      therapyLabel: 'Terapia o ambito di interesse',
      therapistLabel: 'Terapista preferito',
      firstAvailableOption: 'Primo specialista disponibile',
      timeWindowLabel: 'Fascia oraria preferita',
      timeWindows: [
        'Mattina (08:00 – 12:00)',
        'Primo pomeriggio (13:30 – 16:00)',
        'Tardo pomeriggio (16:00 – 18:30)',
      ],
      prescriptionLegend: 'Hai una prescrizione medica (LAMal / KVG)?',
      prescriptionOptions: [
        { id: 'yes', label: 'Sì, ce l’ho' },
        { id: 'no', label: 'Privato / ASCA' },
        { id: 'unsure', label: 'Non so ancora' },
      ],
      notesLabel: 'Come possiamo aiutarti? (facoltativo)',
      notesPlaceholder: 'Descrivi brevemente il disturbo, i giorni preferiti o eventuali esigenze di mobilità...',
      privacyTitle: 'Privacy e Segreto Professionale:',
      privacyBody:
        'Acconsento che il mio messaggio verso info@sititicino.ch venga trattato unicamente per organizzare l’appuntamento secondo la Legge federale sulla protezione dei dati (LPD / FADP). I dati non vengono mai ceduti a terzi.',
      submitCta: 'Prepara richiesta per info@sititicino.ch',
      errors: {
        fullName: 'Inserisci nome e cognome così sappiamo a chi rivolgerci.',
        contactMissing:
          'Indica un indirizzo email o un numero di telefono svizzero per poterti rispondere.',
        emailInvalid:
          'Controlla il formato dell’email (es. maria.rossi@bluewin.ch) oppure lascia vuoto e inserisci un telefono.',
        phoneInvalid:
          'Inserisci almeno 7 cifre per il numero di telefono (es. +41 79 000 00 00).',
        privacy:
          'Conferma la casella sulla privacy qui sotto prima di inviare la richiesta.',
      },
      directEmailTitle: 'info@sititicino.ch',
      directEmailSub: 'Recapito unico per appuntamenti e info',
      directHoursTitle: 'Lun – Ven · 08:00 – 18:30',
      directHoursSub: 'Risposta entro 1 giorno lavorativo',
      directMapTitle: 'Via Remorino 18, Minusio',
      directMapSub: 'Pianterreno · Parcheggio riservato',
    },
    footer: {
      tagline:
        'Fisioterapia e cure olistiche a Minusio, Ticino — accogliamo adulti e senior di Locarno, Ascona e del Luganese.',
      practiceHeading: 'Pagine',
      locationHeading: 'Contatti & Sede',
      hours: 'Lunedì – Venerdì · 08:00 – 18:30',
      recognition: 'Riconosciuti LAMal / KVG · ASCA · EMR / RME',
      legal: 'Dati protetti secondo la Legge federale sulla protezione dei dati (LPD / FADP)',
      portfolioDemoNote: 'Sito dimostrativo portfolio · Contatto: info@sititicino.ch',
    },
  },

  de: {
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
      eyebrow: 'Praxis entdecken',
      title: 'Jeder Bereich unserer Betreuung auf einer eigenen Seite',
      description:
        'Wählen Sie das gewünschte Thema oder schreiben Sie uns direkt an info@sititicino.ch.',
      topics: [
        {
          route: 'services',
          number: '01',
          title: 'Therapien & Rehabilitation',
          summary:
            'Acht individuelle 50–60-Minuten-Behandlungen von manueller Physiotherapie und Seniorenmobilität bis Craniosacral- und Lymphtherapie.',
          cta: 'Therapien ansehen',
        },
        {
          route: 'approach',
          number: '02',
          title: 'Klinischer Ansatz & Kassen',
          summary:
            'Feste Bezugsperson, Anerkennung durch KVG / LAMal sowie ASCA / EMR und bequeme Anreise ab Locarno und Lugano.',
          cta: 'Methode entdecken',
        },
        {
          route: 'team',
          number: '03',
          title: 'Unser Behandlungsteam',
          summary:
            'Drei erfahrene Fachpersonen im Tessin, die Sie auf Italienisch, Deutsch, Französisch und Englisch begleiten.',
          cta: 'Team kennenlernen',
        },
        {
          route: 'first-visit',
          number: '04',
          title: 'Ihr Erstbesuch',
          summary:
            'Wie die ersten 60 Minuten ablaufen, was Sie mitbringen sollten und wie wir den Empfang vorbereiten.',
          cta: 'Die 3 Schritte ansehen',
        },
      ],
      closingEyebrow: 'Direkter Kontakt',
      closingTitle: 'Haben Sie vorab eine Frage zu Ihrem Besuch?',
      closingDescription:
        'Nutzen Sie unser Kontaktformular oder schreiben Sie direkt an info@sititicino.ch – wir antworten innert eines Werktags.',
      closingPrimaryCta: 'Zur Terminseite',
      closingEmailCta: 'An info@sititicino.ch schreiben',
    },
    servicesSection: {
      eyebrow: 'Therapien & Rehabilitation',
      title: 'Durchdachte Behandlung im Tempo Ihres Körpers',
      description:
        'Jede Sitzung dauert volle 50 bis 60 Minuten im persönlichen Eins-zu-eins-Setting – evidenzbasierte Schweizer Physiotherapie verbunden mit sanfter Körperarbeit.',
      tabAll: 'Alle Therapien',
      tabPhysio: 'Physiotherapie',
      tabHolistic: 'Ganzheitlich',
      categoryPhysio: 'Physiotherapie',
      categoryHolistic: 'Ganzheitliche Pflege',
      oftenChosenFor: 'Häufig gewählt bei',
      leadLabel: 'Leitung',
      requestTherapyCta: 'Diese Therapie anfragen',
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
            'Sorgfältige Befundung von Nacken, Schulter und Lendenwirbelsäule kombiniert mit sanfter Traktion nach Ihrem Empfinden.',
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
            'Langsame segmentale Bewegungen, ergonomische Tipps für Ihren Alltag sowie drei leicht umsetzbare Heimübungen.',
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
            'Gangsicherheit, Fussgelenk- und Hüftreaktion sowie sicheres Aufstehen, geübt an unserer stabilen Eichen-Sprossenwand.',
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
            'Abschwellung, sanfte Narbenpflege, schrittweise Belastungssteigerung und klare Wochenziele ohne Gewebestress.',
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
            'Federleichte, rhythmische Streichungen regen den Lymphfluss an, entlasten schweres Gewebe und lindern postoperative Schwellungen.',
          sessionFocus:
            'Langsame, fein dosierte Hautdehnungen verbunden mit ruhiger Bauchatmung zur natürlichen Unterstützung des Abflusses.',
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
            'Koordinierte Rippenweitung und ruhige Vagus-Beruhigung für Erwachsene mit hoher beruflicher oder familiärer Verantwortung.',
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
        'Nachhaltige Besserung entsteht selten in gehetzten 20-Minuten-Terminen. In Minusio nehmen wir uns ungestörte Zeit für jeden Menschen.',
      band1Eyebrow: 'Persönliche Kontinuität',
      band1Title: 'Eine feste Bezugsperson vom ersten Gespräch bis zur stabilen Erholung',
      band1Body:
        'Sie arbeiten durchgehend mit derselben Fachperson, die weiss, wie Ihre Schulter letzte Woche reagiert hat, welche Schlafposition entlastet und wann der Übergang zu sanfter Kräftigung passt.',
      band1Bullet1:
        'Von allen Schweizer Grundversicherungen (KVG / LAMal) mit ärztlicher Verordnung anerkannt',
      band1Bullet2:
        'ASCA- & EMR-zertifiziert für Craniosacral-Therapie, Faszienarbeit und ganzheitliche Pflege',
      band1ImageAlt:
        'Physiotherapeutin bei einer ruhigen manuellen Schulter- und Nackenbehandlung im Studio Remorino',
      band2Eyebrow: 'Erwachsene & Senioren im Tessin',
      band2Title: 'Bequem erreichbar aus Locarno, Ascona und der Region Lugano',
      band2Body:
        'Ob Sie zu Fuss vom Seeufer in Minusio kommen oder über den Monte Ceneri aus Lugano anreisen – unsere Erdgeschoss-Praxis vermeidet jede Hürde: stufenloser Eingang, warme Räume und ruhige Übergänge.',
      band2ImageAlt:
        'Physiotherapeutin begleitet eine ältere Dame ruhig bei Haltungs- und Gleichgewichtsübungen an der Eichen-Sprossenwand',
      stat1Label: 'Ältere Patientinnen und Patienten berichten binnen 6 Wochen von sichererem Gehen',
      stat2Label: 'Individuelle Therapiepläne in Minusio seit 2018 begleitet',
      stat3Label: 'Ungestörte Eins-zu-eins-Behandlungszeit ohne Doppelbelegung',
    },
    teamSection: {
      eyebrow: 'Ihr Behandlungsteam',
      title: 'Erfahrene Hände, ruhige Präsenz',
      description:
        'Unsere drei Fachpersonen arbeiten unter einem Dach in Minusio eng zusammen und sprechen fliessend Italienisch, Deutsch, Französisch und Englisch.',
      focusLabel: 'Schwerpunkte',
      specialtiesLabel: 'Fachgebiete',
      languagesLabel: 'Sprachen',
      bookWithPrefix: 'Termin bei',
      members: [
        {
          id: 'elena-bernasconi',
          name: 'Dr. Elena Bernasconi',
          role: 'Gründerin & Leitende Physiotherapeutin',
          credentials: 'MSc Physiotherapie (SUPSI) · Spezialisiert auf Geriatrische & Neuro-Orthopädische Reha',
          languages: 'Italienisch · Deutsch · Französisch · Englisch',
          experienceYears: '16 Jahre klinische Praxis im Tessin',
          imageUrl: PRACTICE_IMAGES.elenaPortrait,
          imageAlt: 'Porträt von Dr. Elena Bernasconi, leitende Physiotherapeutin im Studio Remorino Minusio',
          bio: 'Vor der Gründung des Studio Remorino in Minusio im Jahr 2018 leitete Elena ambulante Reha-Teams in Lugano und Locarno. Sie begleitet besonders gerne Menschen ab 60 Jahren sowie Patientinnen nach Operationen und weiss, dass ruhiges Zuhören die halbe Genesung bedeutet.',
          specialties: ['Seniorenmobilität & Balance', 'Postoperative Rehabilitation', 'Atem & Viszerale Balance'],
          featured: true,
        },
        {
          id: 'marco-fontana',
          name: 'Marco Fontana',
          role: 'Leitender Manualtherapeut',
          credentials: 'BSc Physiotherapie · OMT-Manualtherapeut & Myofaszial-Spezialist',
          languages: 'Italienisch · Deutsch · Englisch',
          experienceYears: '12 Jahre klinische Erfahrung',
          imageUrl: PRACTICE_IMAGES.marcoPortrait,
          imageAlt: 'Porträt von Marco Fontana, Senior Manualphysiotherapeut',
          bio: 'Marco verbindet präzise orthopädische Befundung mit ruhigen, fein dosierten Mobilisationen. Klientinnen aus dem Raum Lugano schätzen seine klaren Erklärungen und kompakten Drei-Übungen-Programme für zu Hause.',
          specialties: ['Manuelle Physiotherapie', 'Wirbelsäule & Haltung', 'Myofasziale Entspannung'],
        },
        {
          id: 'chiara-cattaneo',
          name: 'Chiara Cattaneo',
          role: 'Ganzheitliche Körper- & Craniosacral-Therapeutin',
          credentials: 'Dipl. Craniosacral-Therapeutin (Cranio Suisse) · ASCA & EMR anerkannt',
          languages: 'Italienisch · Französisch · Deutsch',
          experienceYears: '18 Jahre ganzheitliche Praxis',
          imageUrl: PRACTICE_IMAGES.chiaraPortrait,
          imageAlt: 'Porträt von Chiara Cattaneo, Craniosacral- und Ganzheitstherapeutin',
          bio: 'Chiara widmet sich mit ruhiger Achtsamkeit der Erschöpfung des Nervensystems, Migräne und Lymphstauungen. Ihre Sitzungen schenken einen geschützten Raum, wenn kräftige Techniken zu viel wären.',
          specialties: ['Craniosacral-Therapie', 'Manuelle Lymphdrainage', 'Vegetative Erholung'],
        },
      ],
    },
    firstVisitSection: {
      eyebrow: 'Ihr Erstbesuch',
      title: 'Ein ruhiger 60-Minuten-Einstieg, Schritt für Schritt',
      description:
        'Zu wissen, was Sie erwartet, entspannt bereits vor der Ankunft. So gestaltet sich Ihr erster Termin in Minusio.',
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
            'Statt sofort auf die Liege zu eilen, beobachtet Ihre Therapeutin, wie Sie sich bei alltäglichen Bewegungen verhalten – beim Aufstehen, Kopfdrehen oder Gehen durch den Raum.',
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
            'Liegenhöhe, Wärmetücher und Druckstärke stimmen wir laufend mit Ihnen ab. Nichts wird forciert; jede Mobilisation respektiert die Empfindlichkeit Ihres Gewebes.',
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
            'Bei Bedarf tauschen wir uns direkt mit Ihrer Ärztin in Minusio, Locarno oder Lugano aus und passen den Rhythmus behutsam an Ihre Fortschritte an.',
          preparation: [
            'Sie erhalten auf Wunsch eine gedruckte oder digitale Übersicht Ihrer sanften Heimübungen.',
            'Folgetermine können Sie ruhig am Empfang vereinbaren oder später von zu Hause bestätigen.',
          ],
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
  },

  fr: {
    metaTitle: 'Studio Remorino — Physiothérapie & Soins Holistiques à Minusio, Tessin',
    nav: {
      services: 'Thérapies',
      physioCare: 'Physiothérapie Médicale',
      holisticCare: 'Soins Holistiques',
      approach: 'Approche',
      team: 'Équipe',
      firstVisit: 'Première Visite',
      bookVisit: 'Prendre rendez-vous',
      themeToLight: 'Passer au thème clair de jour',
      themeToDark: 'Passer au thème apaisé du soir',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
      languageSelectorLabel: 'Choisir la langue',
      backHome: 'Retour à l’accueil',
      homeLabel: 'Accueil',
    },
    hero: {
      eyebrow: 'Minusio · Tessin',
      title: 'Physiothérapie attentive & soins holistiques pour retrouver le plaisir du mouvement.',
      description:
        'Dans notre cabinet calme au rez-de-chaussée près du lac Majeur, nous accompagnons les adultes et les seniors de Minusio, Locarno et de la région de Lugano par une rééducation manuelle sur mesure, un travail de l’équilibre et une écoute globale.',
      primaryCta: 'Demander un rendez-vous',
      secondaryCta: 'Déroulement de la première visite',
      addressTitle: 'Via Remorino 18, 6648 Minusio',
      addressSub: 'À 24 min de Lugano · Accès de plain-pied · info@sititicino.ch',
      imageAlt:
        'Salle de soin lumineuse au Studio Remorino à Minusio donnant sur le lac Majeur, avec table en chêne naturel et lin',
    },
    homeOverview: {
      eyebrow: 'Découvrir le Cabinet',
      title: 'Chaque aspect du soin sur une page dédiée',
      description:
        'Explorez la rubrique qui vous intéresse ou écrivez-nous directement à info@sititicino.ch.',
      topics: [
        {
          route: 'services',
          number: '01',
          title: 'Thérapies & Rééducation',
          summary:
            'Huit accompagnements individuels de 50 à 60 minutes : physiothérapie manuelle, mobilité senior, craniosacral et drainage lymphatique.',
          cta: 'Voir les thérapies',
        },
        {
          route: 'approach',
          number: '02',
          title: 'Approche Clinique & Assurances',
          summary:
            'Continuité avec un praticien dédié, reconnaissance LAMal et ASCA / RME, et accès facilité depuis Locarno et Lugano.',
          cta: 'Découvrir la méthode',
        },
        {
          route: 'team',
          number: '03',
          title: 'Notre Équipe',
          summary:
            'Trois spécialistes expérimentés au Tessin, vous accueillant en italien, allemand, français et anglais.',
          cta: 'Rencontrer l’équipe',
        },
        {
          route: 'first-visit',
          number: '04',
          title: 'Votre Première Visite',
          summary:
            'Le déroulement complet des 60 premières minutes, les documents utiles et la préparation de votre arrivée.',
          cta: 'Voir les 3 étapes',
        },
      ],
      closingEyebrow: 'Contact Direct',
      closingTitle: 'Une question avant de planifier votre venue ?',
      closingDescription:
        'Utilisez notre page de demande de rendez-vous ou écrivez directement à info@sititicino.ch.',
      closingPrimaryCta: 'Ouvrir la page rendez-vous',
      closingEmailCta: 'Écrire à info@sititicino.ch',
    },
    servicesSection: {
      eyebrow: 'Thérapies & Rééducation',
      title: 'Des soins attentifs accordés au rythme de votre corps',
      description:
        'Chaque séance dure 50 à 60 minutes complètes en tête-à-tête, alliant physiothérapie suisse fondée sur les preuves et toucher thérapeutique apaisant.',
      tabAll: 'Toutes les thérapies',
      tabPhysio: 'Physiothérapie',
      tabHolistic: 'Soins holistiques',
      categoryPhysio: 'Physiothérapie',
      categoryHolistic: 'Soin holistique',
      oftenChosenFor: 'Particulièrement adapté pour',
      leadLabel: 'Référent·e',
      requestTherapyCta: 'Demander cette thérapie',
      items: [
        {
          id: 'manual-physiotherapy',
          name: 'Physiothérapie Manuelle',
          subLabel: 'Mobilisation articulaire et tissulaire',
          category: 'physiotherapy',
          emblem: 'manual',
          duration: '50 min',
          coverage: 'LAMal sur ordonnance médicale',
          summary:
            'Mobilisation manuelle ciblée et posée pour assouplir les articulations raides, apaiser l’irritation nerveuse et redonner de l’aisance aux gestes quotidiens.',
          sessionFocus:
            'Palpation précise des régions cervicale, scapulaire et lombaire associée à de douces tractions adaptées à votre sensibilité.',
          idealFor: [
            'Raideurs persistantes de la nuque, des épaules ou du bas du dos',
            'Épaule gelée et douleurs arthrosiques',
            'Tensions cervicales et céphalées de tension',
          ],
          leadSpecialist: 'Marco Fontana',
        },
        {
          id: 'postural-spine-care',
          name: 'Colonne & Posture',
          subLabel: 'Alignement et stabilité profonde',
          category: 'physiotherapy',
          emblem: 'spine',
          duration: '50 min',
          coverage: 'LAMal sur ordonnance médicale',
          summary:
            'Rééducation vertébrale individualisée qui renforce les muscles stabilisateurs profonds sans surcharge, pour marcher et rester debout avec moins de fatigue.',
          sessionFocus:
            'Mouvements segmentaires lents, conseils ergonomiques pour votre quotidien et trois exercices sûrs à pratiquer chez vous.',
          idealFor: [
            'Sensibilités lombaires récurrentes ou sciatique',
            'Voûte posturale liée à l’âge et raideur thoracique',
            'Protection durable du dos après un épisode aigu',
          ],
          leadSpecialist: 'Marco Fontana',
        },
        {
          id: 'senior-mobility',
          name: 'Mobilité Senior & Équilibre',
          subLabel: 'Marche assurée et autonomie',
          category: 'physiotherapy',
          emblem: 'senior',
          duration: '50 min',
          coverage: 'LAMal sur ordonnance médicale',
          summary:
            'Thérapie par le mouvement respectueuse et rassurante pour les aînés souhaitant préserver leur aisance dans les escaliers, sur les pavés et au bord du lac.',
          sessionFocus:
            'Fluidité du pas, réactivité des chevilles et des hanches, et levers en toute sécurité près de l’espalier en chêne.',
          idealFor: [
            'Équilibre plus stable et prévention des chutes',
            'Préservation des hanches et des genoux',
            'Reprise d’endurance après une hospitalisation',
          ],
          leadSpecialist: 'Dr. Elena Bernasconi',
        },
        {
          id: 'post-operative-rehab',
          name: 'Rééducation Post-Opératoire',
          subLabel: 'Genou, hanche et épaule',
          category: 'physiotherapy',
          emblem: 'postop',
          duration: '50 min',
          coverage: 'LAMal sur ordonnance médicale',
          summary:
            'Accompagnement structuré après une chirurgie orthopédique, en lien direct avec votre chirurgien ou médecin traitant au Tessin.',
          sessionFocus:
            'Diminution de l’œdème, assouplissement doux de la cicatrice, mise en charge progressive et objectifs hebdomadaires respectueux.',
          idealFor: [
            'Rééducation après prothèse totale de hanche ou de genou',
            'Chirurgie de la coiffe des rotateurs et du rachis',
            'Suites de fracture et retour progressif à l’appui',
          ],
          leadSpecialist: 'Dr. Elena Bernasconi',
        },
        {
          id: 'craniosacral-therapy',
          name: 'Thérapie Craniosacrale',
          subLabel: 'Apaisement du système nerveux',
          category: 'holistic',
          emblem: 'craniosacral',
          duration: '60 min',
          coverage: 'Reconnue ASCA & RME / EMR',
          summary:
            'Toucher subtil et profondément silencieux sur le crâne, la colonne et le sacrum invitant le système nerveux autonome au repos et relâchant les tensions anciennes.',
          sessionFocus:
            'Pratiquée habillé sur une table en lin tiède dans le calme complet, à l’écoute des rythmes fins des fascias et membranes.',
          idealFor: [
            'Migraines de tension, serrement de mâchoire (ATM) et acouphènes',
            'Troubles du sommeil et fatigue nerveuse prolongée',
            'Coup du lapin lorsque la pression ferme est mal tolérée',
          ],
          leadSpecialist: 'Chiara Cattaneo',
        },
        {
          id: 'lymphatic-drainage',
          name: 'Drainage Lymphatique Manuel',
          subLabel: 'Décongestion rythmique douce',
          category: 'holistic',
          emblem: 'lymphatic',
          duration: '55 min',
          coverage: 'LAMal (sur ordonnance) ou ASCA',
          summary:
            'Gestes rythmiques très légers et directionnels qui stimulent la circulation lymphatique, allègent les tissus et calment les gonflements post-opératoires.',
          sessionFocus:
            'Séquences lentes d’étirement cutané calibré associées à une respiration diaphragmatique apaisante.',
          idealFor: [
            'Jambes lourdes, œdème des chevilles et stase veineuse',
            'Gonflements post-chirurgicaux et confort cicatriciel',
            'Phases inflammatoires sensibles',
          ],
          leadSpecialist: 'Chiara Cattaneo',
        },
        {
          id: 'myofascial-release',
          name: 'Relâchement Myofascial',
          subLabel: 'Détente durable du tissu conjonctif',
          category: 'holistic',
          emblem: 'fascial',
          duration: '50 min',
          coverage: 'Reconnue ASCA & RME / EMR',
          summary:
            'Pression manuelle lente et soutenue sur les fascias restreints afin que les muscles en défense puissent se détendre sans contrainte.',
          sessionFocus:
            'Écoute fasciale sans huile le long des omoplates, de la cage thoracique et des hanches au rythme biologique naturel des tissus.',
          idealFor: [
            'Raideurs anciennes des omoplates et des côtes',
            'Fasciite plantaire et tension du tendon d’Achille',
            'Tensions musculaires liées à des gestes répétitifs',
          ],
          leadSpecialist: 'Marco Fontana',
        },
        {
          id: 'breath-autonomic',
          name: 'Respiration & Équilibre Viscéral',
          subLabel: 'Mobilité du diaphragme et des côtes',
          category: 'holistic',
          emblem: 'breath',
          duration: '55 min',
          coverage: 'Reconnue ASCA & RME / EMR',
          summary:
            'Libération manuelle douce du diaphragme, de la cage thoracique et du fascia abdominal pour approfondir la respiration et apaiser la posture.',
          sessionFocus:
            'Travail coordonné d’ouverture costale et guidance d’apaisement vagal pour les adultes menant une vie active ou aidante intense.',
          idealFor: [
            'Respiration haute et sensation d’oppression thoracique',
            'Tensions abdominales liées à la raideur posturale',
            'Retrouver un rythme posé en période de surcharge',
          ],
          leadSpecialist: 'Dr. Elena Bernasconi',
        },
      ],
    },
    approachSection: {
      eyebrow: 'Notre Rythme Clinique',
      title: 'Une présence sereine, ancrée dans l’exigence médicale suisse',
      description:
        'Le corps récupère rarement dans la hâte de consultations de vingt minutes. À Minusio, nous réservons un temps privé et attentif à chaque adulte et senior.',
      band1Eyebrow: 'Continuité Personnelle',
      band1Title: 'Un thérapeute dédié du premier bilan jusqu’à votre rétablissement',
      band1Body:
        'Vous êtes suivi·e par le même praticien qui sait comment votre épaule a réagi mardi dernier, quelle posture facilite votre sommeil et quand passer du soin manuel au renforcement doux.',
      band1Bullet1:
        'Reconnu par l’assurance maladie de base suisse (LAMal) sur ordonnance médicale',
      band1Bullet2:
        'Agréé ASCA & RME / EMR pour la thérapie craniosacrale, myofasciale et les soins holistiques',
      band1ImageAlt:
        'Physiothérapeute pratiquant une mobilisation manuelle douce de l’épaule et du cou au Studio Remorino',
      band2Eyebrow: 'Adultes & Seniors au Tessin',
      band2Title: 'Facilement accessible depuis Locarno, Ascona et Lugano',
      band2Body:
        'Que vous veniez à pied de la promenade de Minusio ou en voiture depuis Lugano par le Monte Ceneri, notre cabinet de plain-pied supprime toute contrainte dès l’arrivée : entrée sans marches et salles chaleureuses.',
      band2ImageAlt:
        'Physiothérapeute guidant calmement une patiente senior dans un exercice de posture et d’équilibre près d’un espalier en chêne',
      stat1Label: 'Des patients seniors constatent une marche plus assurée en 6 semaines',
      stat2Label: 'Plans de rétablissement personnalisés suivis à Minusio depuis 2018',
      stat3Label: 'Séance individuelle réelle sans double rendez-vous',
    },
    teamSection: {
      eyebrow: 'Votre Équipe',
      title: 'Des mains expérimentées, une présence calme',
      description:
        'Nos trois spécialistes collaborent étroitement sous le même toit à Minusio et s’expriment en italien, allemand, français et anglais.',
      focusLabel: 'Domaines',
      specialtiesLabel: 'Spécialités',
      languagesLabel: 'Langues',
      bookWithPrefix: 'Consulter avec',
      members: [
        {
          id: 'elena-bernasconi',
          name: 'Dr. Elena Bernasconi',
          role: 'Fondatrice & Physiothérapeute Responsable',
          credentials: 'MSc Physiothérapie (SUPSI) · Spécialisée en Rééducation Gériatrique & Neuro-Orthopédique',
          languages: 'Italien · Allemand · Français · Anglais',
          experienceYears: '16 ans d’expérience clinique au Tessin',
          imageUrl: PRACTICE_IMAGES.elenaPortrait,
          imageAlt: 'Portrait de la Dr. Elena Bernasconi, physiothérapeute responsable au Studio Remorino',
          bio: 'Avant de fonder le Studio Remorino à Minusio en 2018, Elena a dirigé des unités de rééducation ambulatoire entre Lugano et Locarno. Elle accompagne tout particulièrement les personnes de plus de 60 ans et les suites opératoires, convaincue qu’une écoute posée éclaire la moitié du soin.',
          specialties: ['Mobilité Senior & Équilibre', 'Rééducation Post-Opératoire', 'Respiration & Équilibre Viscéral'],
          featured: true,
        },
        {
          id: 'marco-fontana',
          name: 'Marco Fontana',
          role: 'Physiothérapeute Manuel Senior',
          credentials: 'BSc Physiothérapie · Thérapie Manuelle OMT & Praticien Myofascial',
          languages: 'Italien · Allemand · Anglais',
          experienceYears: '12 ans de pratique clinique',
          imageUrl: PRACTICE_IMAGES.marcoPortrait,
          imageAlt: 'Portrait de Marco Fontana, physiothérapeute manuel senior',
          bio: 'Marco associe un bilan orthopédique rigoureux à des mobilisations manuelles douces et mesurées. Les patients venant de Lugano apprécient ses explications limpides et ses routines simples de trois exercices à domicile.',
          specialties: ['Physiothérapie Manuelle', 'Colonne & Posture', 'Relâchement Myofascial'],
        },
        {
          id: 'chiara-cattaneo',
          name: 'Chiara Cattaneo',
          role: 'Thérapeute Holistique & Craniosacrale',
          credentials: 'Dipl. Thérapeute Craniosacrale (Cranio Suisse) · Agréée ASCA & RME',
          languages: 'Italien · Français · Allemand',
          experienceYears: '18 ans de pratique holistique',
          imageUrl: PRACTICE_IMAGES.chiaraPortrait,
          imageAlt: 'Portrait de Chiara Cattaneo, thérapeute holistique et craniosacrale',
          bio: 'Chiara porte une attention silencieuse à l’épuisement nerveux, aux migraines et aux congestions lymphatiques. Ses séances offrent un refuge paisible lorsque les pressions appuyées semblent trop intenses.',
          specialties: ['Thérapie Craniosacrale', 'Drainage Lymphatique Manuel', 'Récupération Neurovégétative'],
        },
      ],
    },
    firstVisitSection: {
      eyebrow: 'Votre Première Visite',
      title: 'Un premier rendez-vous apaisé de 60 minutes, étape par étape',
      description:
        'Savoir comment se déroule la séance permet déjà au corps de se détendre avant votre venue à Minusio.',
      stepPrefix: 'Étape',
      goodToKnowLabel: 'Bon à savoir avant votre venue',
      steps: [
        {
          stepNumber: '01',
          title: 'Écoute & Bilan en Douceur',
          duration: '20 premières minutes',
          summary:
            'Nous débutons assis à la lumière du jour pour parcourir votre dossier médical, vos habitudes et ce qui vous soulagerait le plus aujourd’hui.',
          details:
            'Plutôt que de passer aussitôt sur la table, votre thérapeute observe comment vous bougez, respirez et répartissez votre poids dans les gestes simples du quotidien.',
          preparation: [
            'Apportez votre ordonnance médicale de physiothérapie (si prise en charge LAMal) et vos éventuels examens récents.',
            'Prévoyez une tenue souple et confortable, comme un pantalon léger ou un pull doux.',
          ],
        },
        {
          stepNumber: '02',
          title: 'Soin Manuel Attentif',
          duration: '30 minutes de traitement',
          summary:
            'Votre première visite comprend toujours un véritable soin manuel adapté à ce que votre corps tolère sereinement dès le premier jour.',
          details:
            'Hauteur de table, chaleur des linges et intensité du toucher sont ajustées en continu selon votre ressenti. Rien n’est forcé.',
          preparation: [
            'Draps en lin, coussins chauffés et accès de plain-pied sans marches sont prêts pour votre arrivée.',
            'Les séances ont lieu dans des cabines individuelles calmes donnant sur le jardin.',
          ],
        },
        {
          stepNumber: '03',
          title: 'Plan Clair & Rythme à Domicile',
          duration: '10 dernières minutes',
          summary:
            'Vous repartez avec un calendrier réaliste, deux ou trois mouvements doux pour la maison et une vision claire de la couverture d’assurance.',
          details:
            'Si nécessaire, nous correspondons directement avec votre médecin à Minusio, Locarno ou Lugano et adaptons la fréquence des rendez-vous à votre évolution.',
          preparation: [
            'Recevez une fiche imprimée ou par courriel résumant vos mouvements doux à pratiquer chez vous.',
            'Planifiez votre prochaine visite calmement à la réception ou confirmez-la plus tard depuis chez vous.',
          ],
        },
      ],
    },
    appointmentSection: {
      eyebrow: 'Demande de Rendez-vous',
      title: 'Commencez à votre rythme',
      description:
        'Indiquez vos préférences ci-dessous. Toutes les demandes de contact sont traitées via info@sititicino.ch.',
      successEyebrow: 'Demande Prête',
      successTitlePrefix: 'Merci',
      successBodyPart1: 'Nous avons préparé votre demande pour',
      successBodyPart2: 'sur le créneau',
      successBodyPart3:
        'Vous pouvez l’envoyer directement à info@sititicino.ch ou attendre notre réponse sous un jour ouvrable.',
      openEmailClientCta: 'Envoyer à info@sititicino.ch',
      sendAnother: 'Préparer une autre demande',
      fullNameLabel: 'Nom complet',
      fullNamePlaceholder: 'ex. Lucia Mattei',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'nom@exemple.ch',
      phoneLabel: 'Numéro de téléphone (ou numéro de rappel)',
      phonePlaceholder: '+41 79 000 00 00',
      therapyLabel: 'Thérapie ou motif principal',
      therapistLabel: 'Thérapeute souhaité·e',
      firstAvailableOption: 'Premier·ère spécialiste disponible',
      timeWindowLabel: 'Plage horaire préférée',
      timeWindows: [
        'Matin (08:00 – 12:00)',
        'Début d’après-midi (13:30 – 16:00)',
        'Fin d’après-midi (16:00 – 18:30)',
      ],
      prescriptionLegend: 'Disposez-vous d’une ordonnance médicale (LAMal / KVG) ?',
      prescriptionOptions: [
        { id: 'yes', label: 'Oui, j’en ai une' },
        { id: 'no', label: 'Privé / ASCA' },
        { id: 'unsure', label: 'Pas encore sûr·e' },
      ],
      notesLabel: 'Comment pouvons-nous vous aider ? (facultatif)',
      notesPlaceholder: 'Décrivez brièvement vos douleurs, vos jours préférés ou vos besoins de mobilité...',
      privacyTitle: 'Confidentialité & Secret Médical :',
      privacyBody:
        'J’accepte que ma demande adressée à info@sititicino.ch soit traitée uniquement pour organiser mon rendez-vous conformément à la Loi fédérale sur la protection des données (LPD / FADP). Vos données ne sont jamais transmises à des tiers.',
      submitCta: 'Préparer la demande pour info@sititicino.ch',
      errors: {
        fullName: 'Veuillez indiquer votre nom complet afin que nous sachions à qui nous adresser.',
        contactMissing:
          'Veuillez saisir une adresse e-mail ou un numéro de téléphone suisse pour que nous puissions vous répondre.',
        emailInvalid:
          'Vérifiez le format de votre e-mail (ex. maria.rossi@bluewin.ch) ou laissez ce champ vide et indiquez un téléphone.',
        phoneInvalid:
          'Veuillez entrer au moins 7 chiffres pour votre numéro de téléphone (ex. +41 79 000 00 00).',
        privacy:
          'Veuillez cocher la case de confidentialité ci-dessous avant d’envoyer votre demande.',
      },
      directEmailTitle: 'info@sititicino.ch',
      directEmailSub: 'Contact unique pour rendez-vous & questions',
      directHoursTitle: 'Lun – Ven · 08:00 – 18:30',
      directHoursSub: 'Réponse sous 1 jour ouvrable',
      directMapTitle: 'Via Remorino 18, Minusio',
      directMapSub: 'Rez-de-chaussée · Parking réservé',
    },
    footer: {
      tagline:
        'Physiothérapie et soins holistiques à Minusio, Tessin — accueil des adultes et seniors de Locarno, Ascona et de la région de Lugano.',
      practiceHeading: 'Pages',
      locationHeading: 'Contact & Adresse',
      hours: 'Lundi – Vendredi · 08:00 – 18:30',
      recognition: 'Reconnu LAMal / KVG · ASCA · RME / EMR',
      legal: 'Protégé selon la Loi fédérale suisse sur la protection des données (LPD / FADP)',
      portfolioDemoNote: 'Site démo portfolio · Contact : info@sititicino.ch',
    },
  },

  en: {
    metaTitle: 'Studio Remorino — Physiotherapy & Holistic Care in Minusio, Ticino',
    nav: {
      services: 'Services',
      physioCare: 'Physiotherapy Care',
      holisticCare: 'Holistic Therapies',
      approach: 'Approach',
      team: 'Team',
      firstVisit: 'First Visit',
      bookVisit: 'Book a Visit',
      themeToLight: 'Switch to warm daylight theme',
      themeToDark: 'Switch to calm evening theme',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageSelectorLabel: 'Select language',
      backHome: 'Back to overview',
      homeLabel: 'Home',
    },
    hero: {
      eyebrow: 'Minusio · Ticino',
      title: 'Unhurried physiotherapy & holistic care for lasting ease of movement.',
      description:
        'In our quiet ground-floor studio beside Lake Maggiore, we support adults and older residents from Minusio, Locarno, and the Lugano area with attentive hands-on rehabilitation, balance coaching, and calm nervous-system care.',
      primaryCta: 'Request an Appointment',
      secondaryCta: 'How Your First Visit Works',
      addressTitle: 'Via Remorino 18, 6648 Minusio',
      addressSub: '24 min from Lugano · Step-free ground-floor entrance · info@sititicino.ch',
      imageAlt:
        'Sunlit treatment room at Studio Remorino in Minusio overlooking Lake Maggiore with natural oak plinth and linen',
    },
    homeOverview: {
      eyebrow: 'Explore the Practice',
      title: 'Every part of care on its own dedicated page',
      description:
        'Browse each topic in detail or reach us directly at info@sititicino.ch.',
      topics: [
        {
          route: 'services',
          number: '01',
          title: 'Therapies & Rehabilitation',
          summary:
            'Eight dedicated 50–60 minute treatments spanning manual physiotherapy, senior mobility, craniosacral therapy, and lymphatic care.',
          cta: 'View therapies',
        },
        {
          route: 'approach',
          number: '02',
          title: 'Clinical Rhythm & Insurance',
          summary:
            'Continuity with one dedicated specialist, LAMal / KVG and ASCA / RME recognition, and effortless access from Locarno and Lugano.',
          cta: 'Read our approach',
        },
        {
          route: 'team',
          number: '03',
          title: 'Your Care Team',
          summary:
            'Three experienced Ticino practitioners working under one roof in Italian, German, French, and English.',
          cta: 'Meet the team',
        },
        {
          route: 'first-visit',
          number: '04',
          title: 'Your First Visit',
          summary:
            'How your initial 60-minute session unfolds step by step, what to bring, and how we prepare your arrival.',
          cta: 'See the 3 steps',
        },
      ],
      closingEyebrow: 'Direct Contact',
      closingTitle: 'Questions before booking your first visit?',
      closingDescription:
        'Send an inquiry through our appointment page or write directly to info@sititicino.ch.',
      closingPrimaryCta: 'Open appointment page',
      closingEmailCta: 'Email info@sititicino.ch',
    },
    servicesSection: {
      eyebrow: 'Therapies & Rehabilitation',
      title: 'Thoughtful care matched to how your body heals',
      description:
        'Every session lasts a full 50 to 60 minutes one-on-one—combining Swiss evidence-based physiotherapy with quiet, restorative bodywork.',
      tabAll: 'All Therapies',
      tabPhysio: 'Physiotherapy',
      tabHolistic: 'Holistic Care',
      categoryPhysio: 'Physiotherapy',
      categoryHolistic: 'Holistic Care',
      oftenChosenFor: 'Often chosen for',
      leadLabel: 'Lead',
      requestTherapyCta: 'Request this therapy',
      items: [
        {
          id: 'manual-physiotherapy',
          name: 'Manual Physiotherapy',
          subLabel: 'Joint & tissue mobilization',
          category: 'physiotherapy',
          emblem: 'manual',
          duration: '50 min',
          coverage: 'LAMal / KVG with prescription',
          summary:
            'Targeted, unhurried hands-on mobilization to ease stiff joints, quiet nerve irritation, and restore comfortable everyday range of motion.',
          sessionFocus:
            'Careful palpation of neck, shoulder, and lumbar segments paired with gentle traction and pacing suited to your sensitivity.',
          idealFor: [
            'Persistent neck, shoulder, or lower-back stiffness',
            'Frozen shoulder and osteoarthritis discomfort',
            'Desk-related cervical tension and headaches',
          ],
          leadSpecialist: 'Marco Fontana',
        },
        {
          id: 'postural-spine-care',
          name: 'Spine & Posture Care',
          subLabel: 'Alignment & core stability',
          category: 'physiotherapy',
          emblem: 'spine',
          duration: '50 min',
          coverage: 'LAMal / KVG with prescription',
          summary:
            'Individualized spinal rehabilitation that strengthens deep stabilizing muscles without strain, helping you stand, sit, and walk with less fatigue.',
          sessionFocus:
            'Slow segmental movement coaching, ergonomic review for daily routines, and three simple home movements you can maintain safely.',
          idealFor: [
            'Recurrent lumbar disc or sciatic sensitivity',
            'Age-related postural rounding and thoracic tightness',
            'Long-term back protection after acute episodes',
          ],
          leadSpecialist: 'Marco Fontana',
        },
        {
          id: 'senior-mobility',
          name: 'Senior Mobility & Balance',
          subLabel: 'Steadier walking & confidence',
          category: 'physiotherapy',
          emblem: 'senior',
          duration: '50 min',
          coverage: 'LAMal / KVG with prescription',
          summary:
            'Respectful, confidence-building movement therapy tailored for older adults wishing to preserve independence on stairs, cobblestones, and lakeside paths.',
          sessionFocus:
            'Gait rhythm refinement, ankle and hip responsiveness, and safe sit-to-stand mechanics practiced beside supportive oak wall bars.',
          idealFor: [
            'Steadier balance and fall prevention',
            'Hip and knee joint preservation',
            'Regaining stamina after a hospital stay',
          ],
          leadSpecialist: 'Dr. Elena Bernasconi',
        },
        {
          id: 'post-operative-rehab',
          name: 'Post-Operative Recovery',
          subLabel: 'Knee, hip & shoulder rehab',
          category: 'physiotherapy',
          emblem: 'postop',
          duration: '50 min',
          coverage: 'LAMal / KVG with prescription',
          summary:
            'Structured recovery following orthopedic surgery, coordinated directly with your Ticino surgeon or general practitioner.',
          sessionFocus:
            'Swelling reduction, gentle scar mobilization, progressive weight-bearing, and measurable weekly milestones without rushing tissue healing.',
          idealFor: [
            'Total hip or knee replacement recovery',
            'Rotator cuff and spinal surgery rehabilitation',
            'Fracture recovery and gradual load return',
          ],
          leadSpecialist: 'Dr. Elena Bernasconi',
        },
        {
          id: 'craniosacral-therapy',
          name: 'Craniosacral Therapy',
          subLabel: 'Nervous system & head calm',
          category: 'holistic',
          emblem: 'craniosacral',
          duration: '60 min',
          coverage: 'ASCA & RME / EMR recognized',
          summary:
            'Subtle, profoundly quiet touch along the cranium, spine, and sacrum that invites deep autonomic rest and eases chronic tension patterns.',
          sessionFocus:
            'Performed fully clothed on a heated linen plinth in complete stillness, listening to subtle rhythmic motion across fascia and membranes.',
          idealFor: [
            'Tension migraines, jaw clenching (TMJ), and tinnitus',
            'Sleep disruption and lingering stress exhaustion',
            'Whiplash recovery when firm pressure feels too intense',
          ],
          leadSpecialist: 'Chiara Cattaneo',
        },
        {
          id: 'lymphatic-drainage',
          name: 'Manual Lymphatic Care',
          subLabel: 'Light rhythmic decongestion',
          category: 'holistic',
          emblem: 'lymphatic',
          duration: '55 min',
          coverage: 'LAMal (prescribed) or ASCA',
          summary:
            'Feather-light, directional rhythmic strokes that encourage fluid drainage, soften tissue heaviness, and calm post-surgical swelling.',
          sessionFocus:
            'Slow, calibrated skin-stretch sequences paired with gentle diaphragmatic breathing to support lymphatic return naturally.',
          idealFor: [
            'Heavy legs, ankle edema, and venous sluggishness',
            'Post-operative swelling and scar comfort',
            'Sensitive inflammatory recovery phases',
          ],
          leadSpecialist: 'Chiara Cattaneo',
        },
        {
          id: 'myofascial-release',
          name: 'Myofascial Release',
          subLabel: 'Sustained connective ease',
          category: 'holistic',
          emblem: 'fascial',
          duration: '50 min',
          coverage: 'ASCA & RME / EMR recognized',
          summary:
            'Slow, sustained manual pressure into restricted connective tissue layers so chronically guarded muscles can soften without force.',
          sessionFocus:
            'Warm oil-free fascial listening along shoulder, ribcage, and hip lines, allowing tissues to unwind at their own biological pace.',
          idealFor: [
            'Long-standing shoulder blade and rib stiffness',
            'Plantar fasciitis and Achilles tightness',
            'Muscular guarding after years of repetitive strain',
          ],
          leadSpecialist: 'Marco Fontana',
        },
        {
          id: 'breath-autonomic',
          name: 'Breath & Visceral Ease',
          subLabel: 'Diaphragm & rib mobility',
          category: 'holistic',
          emblem: 'breath',
          duration: '55 min',
          coverage: 'ASCA & RME / EMR recognized',
          summary:
            'Gentle manual release of the diaphragm, ribcage, and abdominal fascia to deepen breathing capacity and settle stress-held posture.',
          sessionFocus:
            'Coordinated rib expansion work and quiet vagal-calming guidance for adults balancing demanding work or caregiving responsibilities.',
          idealFor: [
            'Shallow breathing and upper-chest tightness',
            'Digestive tension linked to postural rigidity',
            'Restoring calm pacing during burnout recovery',
          ],
          leadSpecialist: 'Dr. Elena Bernasconi',
        },
      ],
    },
    approachSection: {
      eyebrow: 'Our Clinical Rhythm',
      title: 'Calm attention, grounded in Swiss medical standards',
      description:
        'Healing rarely responds to rushed 20-minute appointments. We reserve unhurried private time for every adult and senior who walks through our doors in Minusio.',
      band1Eyebrow: 'Personal Continuity',
      band1Title: 'One dedicated therapist from first intake to steady recovery',
      band1Body:
        'You work consistently with the same practitioner who knows how your shoulder reacted last Tuesday, which sleeping position eases your neck, and when to shift from manual release to gentle strength.',
      band1Bullet1:
        'Recognized by basic Swiss health insurance (LAMal / KVG) with a physician’s prescription',
      band1Bullet2:
        'ASCA & RME / EMR certified for Craniosacral Therapy, Myofascial Release, and Holistic Care',
      band1ImageAlt:
        'Physiotherapist performing calm manual shoulder and neck mobilization at Studio Remorino',
      band2Eyebrow: 'Adults & Seniors Across Ticino',
      band2Title: 'Designed for easy arrival from Locarno, Ascona & Lugano',
      band2Body:
        'Whether you walk in from Minusio’s lakeside promenade or drive over Monte Ceneri from Lugano, our ground-floor practice removes friction before treatment even begins: step-free entry, warm rooms, and unhurried transitions.',
      band2ImageAlt:
        'Physiotherapist guiding an older adult in gentle balance and posture alignment beside oak wall bars',
      stat1Label: 'Senior clients reporting steadier daily balance within 6 weeks',
      stat2Label: 'Individualized recovery plans guided in Minusio since 2018',
      stat3Label: 'Dedicated one-on-one session length without double booking',
    },
    teamSection: {
      eyebrow: 'Your Care Team',
      title: 'Experienced hands, quiet presence',
      description:
        'Our three specialists collaborate closely under one roof in Minusio and communicate in Italian, German, French, and English.',
      focusLabel: 'Focus',
      specialtiesLabel: 'Specialties',
      languagesLabel: 'Languages',
      bookWithPrefix: 'Book with',
      members: [
        {
          id: 'elena-bernasconi',
          name: 'Dr. Elena Bernasconi',
          role: 'Founder & Lead Physiotherapist',
          credentials: 'MSc Physiotherapy (SUPSI) · Specialized in Geriatric & Neuro-Orthopedic Rehab',
          languages: 'Italian · German · French · English',
          experienceYears: '16 years in Ticino clinical practice',
          imageUrl: PRACTICE_IMAGES.elenaPortrait,
          imageAlt: 'Portrait of Dr. Elena Bernasconi, Lead Physiotherapist at Studio Remorino in Minusio',
          bio: 'Before opening Studio Remorino in Minusio in 2018, Elena led outpatient rehabilitation units across Lugano and Locarno. She works especially closely with adults over 60 and post-surgical patients, believing that unhurried listening reveals half of every recovery path.',
          specialties: ['Senior Mobility & Balance', 'Post-Operative Recovery', 'Breath & Visceral Ease'],
          featured: true,
        },
        {
          id: 'marco-fontana',
          name: 'Marco Fontana',
          role: 'Senior Manual Physiotherapist',
          credentials: 'BSc Physiotherapy · OMT Manual Therapy & Myofascial Practitioner',
          languages: 'Italian · German · English',
          experienceYears: '12 years clinical practice',
          imageUrl: PRACTICE_IMAGES.marcoPortrait,
          imageAlt: 'Portrait of Marco Fontana, Senior Manual Physiotherapist',
          bio: 'Marco combines precise orthopedic assessment with calm, measured hands-on mobilization. Patients commuting from Lugano appreciate his clear explanations and practical three-movement home routines.',
          specialties: ['Manual Physiotherapy', 'Spine & Posture Care', 'Myofascial Release'],
        },
        {
          id: 'chiara-cattaneo',
          name: 'Chiara Cattaneo',
          role: 'Holistic Bodyworker & Craniosacral Therapist',
          credentials: 'Dipl. Craniosacral Therapist (Cranio Suisse) · ASCA & EMR Registered',
          languages: 'Italian · French · German',
          experienceYears: '18 years holistic practice',
          imageUrl: PRACTICE_IMAGES.chiaraPortrait,
          imageAlt: 'Portrait of Chiara Cattaneo, Craniosacral and Holistic Therapist',
          bio: 'Chiara brings quiet attentiveness to nervous-system exhaustion, migraines, and lymphatic congestion. Her sessions offer a calm refuge when firm physical manipulation feels overwhelming.',
          specialties: ['Craniosacral Therapy', 'Manual Lymphatic Care', 'Autonomic Recovery'],
        },
      ],
    },
    firstVisitSection: {
      eyebrow: 'Your First Visit',
      title: 'A calm 60-minute beginning, step by step',
      description:
        'Knowing what awaits helps the body settle before you arrive. Here is how your initial appointment unfolds in Minusio.',
      stepPrefix: 'Step',
      goodToKnowLabel: 'Good to know before arriving',
      steps: [
        {
          stepNumber: '01',
          title: 'Listening & Quiet Assessment',
          duration: 'First 20 minutes',
          summary:
            'We begin seated in natural daylight, reviewing your medical history, daily routines, and what comfort means to you today.',
          details:
            'Rather than rushing straight to the treatment table, your therapist examines how you move, breathe, and distribute weight during ordinary tasks—standing up, turning your neck, or walking across the room.',
          preparation: [
            'Bring your doctor’s physiotherapy prescription (if claiming via LAMal) and any recent imaging reports.',
            'Wear comfortable, loose clothing such as linen trousers or knitwear.',
          ],
        },
        {
          stepNumber: '02',
          title: 'Gentle Hands-On Care',
          duration: '30 minutes of treatment',
          summary:
            'Your first session always includes thoughtful hands-on treatment tailored to what your body tolerates calmly on day one.',
          details:
            'We adjust plinth height, linen warmth, and pressure continuously with your feedback. Nothing is forced; every mobilization or craniosacral hold respects your tissue sensitivity.',
          preparation: [
            'All linens, warm bolsters, and step-free ground-floor access are prepared ahead of your arrival.',
            'Sessions take place in private, sound-calm rooms overlooking our garden.',
          ],
        },
        {
          stepNumber: '03',
          title: 'Clear Plan & Home Rhythm',
          duration: 'Final 10 minutes',
          summary:
            'You leave with a realistic schedule, two or three simple daily movements, and transparent insurance clarity.',
          details:
            'We coordinate directly with your physician in Minusio, Locarno, or Lugano when needed and adjust session pacing as your comfort steadies over the following weeks.',
          preparation: [
            'Receive a printed or emailed summary of your gentle home exercises.',
            'Book your next visit calmly at reception or take time to confirm at home.',
          ],
        },
      ],
    },
    appointmentSection: {
      eyebrow: 'Appointment Request',
      title: 'Begin at your own pace',
      description:
        'Share your preferred days and therapy focus below. All inquiries are handled directly via info@sititicino.ch.',
      successEyebrow: 'Request Ready',
      successTitlePrefix: 'Thank you',
      successBodyPart1: 'We have prepared your request for',
      successBodyPart2: 'during',
      successBodyPart3:
        'You can send it right away to info@sititicino.ch or expect a reply within one working day.',
      openEmailClientCta: 'Email info@sititicino.ch',
      sendAnother: 'Prepare another inquiry',
      fullNameLabel: 'Full name',
      fullNamePlaceholder: 'e.g. Lucia Mattei',
      emailLabel: 'Email address',
      emailPlaceholder: 'name@example.ch',
      phoneLabel: 'Phone number (or preferred callback number)',
      phonePlaceholder: '+41 79 000 00 00',
      therapyLabel: 'Therapy or focus area',
      therapistLabel: 'Preferred therapist',
      firstAvailableOption: 'First available specialist',
      timeWindowLabel: 'Preferred time of day',
      timeWindows: [
        'Morning (08:00 – 12:00)',
        'Early Afternoon (13:30 – 16:00)',
        'Late Afternoon (16:00 – 18:30)',
      ],
      prescriptionLegend: 'Do you have a medical prescription (LAMal / KVG)?',
      prescriptionOptions: [
        { id: 'yes', label: 'Yes, I have one' },
        { id: 'no', label: 'Self-pay / ASCA' },
        { id: 'unsure', label: 'Not sure yet' },
      ],
      notesLabel: 'How can we support you? (optional)',
      notesPlaceholder: 'Briefly describe your discomfort, preferred days, or mobility needs...',
      privacyTitle: 'Privacy & Medical Confidentiality:',
      privacyBody:
        'I consent to my inquiry to info@sititicino.ch being processed solely to schedule my appointment in accordance with the Swiss Federal Act on Data Protection (FADP / LPD). Your information is never shared with third parties.',
      submitCta: 'Prepare Request for info@sititicino.ch',
      errors: {
        fullName: 'Enter your full name so we know whom to address.',
        contactMissing:
          'Provide an email address or Swiss phone number so we can reply.',
        emailInvalid:
          'Check your email format (for example, maria.rossi@bluewin.ch) or leave it blank and enter a phone number.',
        phoneInvalid:
          'Enter at least 7 digits for your telephone number (for example, +41 79 000 00 00).',
        privacy:
          'Confirm the privacy consent box below before sending your appointment request.',
      },
      directEmailTitle: 'info@sititicino.ch',
      directEmailSub: 'Direct contact for appointments & questions',
      directHoursTitle: 'Mon – Fri · 08:00 – 18:30',
      directHoursSub: 'Replied within 1 working day',
      directMapTitle: 'Via Remorino 18, Minusio',
      directMapSub: 'Ground floor · Reserved parking',
    },
    footer: {
      tagline:
        'Physiotherapy and holistic care in Minusio, Ticino—welcoming adults and seniors from Locarno, Ascona, and the Lugano region.',
      practiceHeading: 'Pages',
      locationHeading: 'Contact & Location',
      hours: 'Monday – Friday · 08:00 – 18:30',
      recognition: 'LAMal / KVG · ASCA · EMR / RME Recognized',
      legal: 'Protected under Swiss Federal Data Protection (FADP / LPD)',
      portfolioDemoNote: 'Portfolio demo website · Contact: info@sititicino.ch',
    },
  },
};
