import { PRACTICE_IMAGES } from '../../data/practiceData';
import { TranslationBundle } from '../types';

export const it: TranslationBundle = {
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
    trustStrip: [
      { value: '50–60 min', label: 'Sedute individuali uno-a-uno senza doppie prenotazioni' },
      { value: 'LAMal · ASCA', label: 'Riconoscimento cassa malati base e complementari EMR' },
      { value: '0 scalini', label: 'Ingresso piano al pianterreno con parcheggio riservato' },
      { value: 'IT · DE · FR · ENG', label: 'Accoglienza e referti medici in quattro lingue' },
    ],
    eyebrow: 'Esplora lo Studio',
    title: 'Ogni aspetto della cura, in uno spazio dedicato',
    description:
      'Scegli l’argomento che desideri approfondire: abbiamo suddiviso terapie, metodo clinico, équipe e preparazione alla prima visita per permetterti di orientarti con calma.',
    topics: [
      {
        route: 'services',
        number: '01',
        title: 'Terapie & Riabilitazione',
        summary:
          'Otto percorsi individuali da 50–60 minuti tra fisioterapia manuale, riabilitazione post-operatoria, mobilità senior, terapia craniosacrale e drenaggio linfatico.',
        highlight: 'Con guida interattiva per sintomo e dettagli sulle coperture assicurative.',
        cta: 'Esplora tutte le terapie',
      },
      {
        route: 'approach',
        number: '02',
        title: 'Approccio Clinico & Casse Malati',
        summary:
          'Continuità con un unico terapista di riferimento, standard medici svizzeri LAMal / KVG e ASCA / RME e collegamento diretto con medici e cliniche del Ticino.',
        highlight: 'Scopri perché 50 minuti di ascolto riducono le ricadute rispetto a sedute brevi.',
        cta: 'Scopri il metodo clinico',
      },
      {
        route: 'team',
        number: '03',
        title: 'La Nostra Équipe',
        summary:
          'Dr. Elena Bernasconi, Marco Fontana e Chiara Cattaneo collaborano nello stesso studio a Minusio unendo esperienza ospedaliera, terapia manuale OMT e cura olistica.',
        highlight: 'Formazione certificata SUPSI, Cranio Suisse e ASCA/EMR in 4 lingue.',
        cta: 'Conosci gli specialisti',
      },
      {
        route: 'first-visit',
        number: '04',
        title: 'La Tua Prima Visita & FAQ',
        summary:
          'Dall’accoglienza alla luce naturale fino ai tre movimenti semplici per casa: cosa succede nei primi 60 minuti, quali documenti portare e tutte le risposte pratiche.',
        highlight: 'Include checklist pre-visita e domande frequenti su prescrizioni e parcheggio.',
        cta: 'Prepara il primo incontro',
      },
    ],
    situationsEyebrow: 'Situazioni Quotidiane',
    situationsTitle: 'Come accompagniamo adulti e senior nella vita di ogni giorno',
    situationsDescription:
      'Che si tratti di riprendere a camminare sul lungolago dopo un intervento o di sciogliere un collo bloccato da mesi, ogni percorso nasce da obiettivi concreti e misurabili.',
    situations: [
      {
        eyebrow: 'Post-Chirurgia & Ortopedia',
        title: 'Riprendere passo e fiducia dopo protesi o fratture',
        description:
          'Nelle settimane successive a una protesi d’anca, di ginocchio o a una riparazione della cuffia dei rotatori, evitiamo forzature dolorose: lavoriamo su edema, cicatrice e recupero progressivo del carico coordinandoci con il tuo ortopedico in Ticino.',
        recommendedServiceId: 'post-operative-rehab',
        ctaLabel: 'Vedi Recupero Post-Operatorio',
      },
      {
        eyebrow: 'Anni Maturi & Equilibrio',
        title: 'Stabilità su scale, acciottolati e passeggiate sul lago',
        description:
          'Quando compare una lieve esitazione nei cambi di direzione o sulle scale, alleniamo la reattività delle caviglie, la forza delle anche e la sicurezza del passo in un ambiente luminoso con spalliera in rovere e nessun ostacolo architettonico.',
        recommendedServiceId: 'senior-mobility',
        ctaLabel: 'Vedi Mobilità Senior',
      },
      {
        eyebrow: 'Cervicale, Schiena & Mandibola',
        title: 'Sciogliere tensioni croniche che disturbano sonno e concentrazione',
        description:
          'Uniamo la mobilizzazione articolare precisa al rilascio miofasciale lento, intervenendo non solo sul punto dolente ma su gabbia toracica, diaframma e postura quotidiana affinché il sollievo duri oltre l’uscita dallo studio.',
        recommendedServiceId: 'manual-physiotherapy',
        ctaLabel: 'Vedi Fisioterapia Manuale',
      },
      {
        eyebrow: 'Sistema Nervoso & Linfa',
        title: 'Calmare emicranie, stanchezza profonda e gonfiore',
        description:
          'Quando il corpo reagisce male a manipolazioni intense, la terapia craniosacrale e il drenaggio linfatico manuale agiscono attraverso un contatto silenzioso e ritmico, favorendo il recupero neurovegetativo e la leggerezza dei tessuti.',
        recommendedServiceId: 'craniosacral-therapy',
        ctaLabel: 'Vedi Terapia Craniosacrale',
      },
    ],
    storiesEyebrow: 'Esperienze dei Pazienti',
    storiesTitle: 'Storie reali di ripresa tra Minusio, Locarno e Lugano',
    storiesDescription:
      'Piccoli progressi settimanali che restituiscono gesti quotidiani ritenuti ormai difficili.',
    stories: [
      {
        name: 'Silvano Cavalli, 71 anni',
        context: 'Ascona · Protesi totale al ginocchio destro',
        therapy: 'Recupero Post-Operatorio & Mobilità Senior',
        quote:
          '«Uscito dalla clinica faticavo a salire i quattro gradini di casa e temevo di dover rinunciare alle passeggiate con mio nipote. Qui non ho mai trovato fretta né dolore forzato.»',
        outcome: 'Dopo 7 settimane di lavoro graduale con la Dr. Bernasconi: flessione recuperata a 115° e cammino fluido senza bastone sul lungolago.',
      },
      {
        name: 'Beatrice Galli, 54 anni',
        context: 'Lugano · Lavoro amministrativo & cervicalgia cronica',
        therapy: 'Fisioterapia Manuale & Terapia Craniosacrale',
        quote:
          '«Arrivavo da Lugano due volte a settimana con mal di testa tensionali quasi quotidiani. Combinare la mobilizzazione cervicale di Marco con due sedute craniosacrali di Chiara ha sbloccato ciò che trascinavo da anni.»',
        outcome: 'Riduzione netta degli episodi di cefalea entro 5 settimane e autonomia mantenuta con tre esercizi da 6 minuti al giorno.',
      },
      {
        name: 'Heidi & Walter Meier, 76 e 79 anni',
        context: 'Minusio · Prevenzione cadute e dolore lombare',
        therapy: 'Mobilità Senior & Colonna & Postura',
        quote:
          '«Parlare tedesco e italiano nello stesso studio e avere il parcheggio davanti alla porta senza scale ci ha tolto subito ogni preoccupazione. Ci sentiamo ascoltati come persone, non come numeri.»',
        outcome: 'Maggiore sicurezza sulle scale di casa e ripresa regolare delle escursioni leggere in Val Verzasca.',
      },
    ],
    closingEyebrow: 'Contatto Diretto',
    closingTitle: 'Hai domande prima di fissare un incontro?',
    closingDescription:
      'Scrivici tramite il modulo dedicato oppure direttamente a info@sititicino.ch: valutiamo insieme se iniziare con una prescrizione LAMal o con un percorso complementare ASCA/RME.',
    closingPrimaryCta: 'Vai alla pagina appuntamenti',
    closingEmailCta: 'Scrivi a info@sititicino.ch',
  },
  servicesSection: {
    eyebrow: 'Terapie & Riabilitazione',
    title: 'Cure mirate che rispettano i tempi del tuo corpo',
    description:
      'Ogni seduta dura da 50 a 60 minuti effettivi in rapporto individuale uno-a-uno. Seleziona una disciplina per leggerne obiettivi, durata, frequenza consigliata e indicazioni cliniche.',
    tabAll: 'Tutte le terapie',
    tabPhysio: 'Fisioterapia',
    tabHolistic: 'Cure olistiche',
    categoryPhysio: 'Fisioterapia',
    categoryHolistic: 'Cura olistica',
    oftenChosenFor: 'Indicata in particolare per',
    expectedOutcomeLabel: 'Beneficio atteso',
    sessionRhythmLabel: 'Ritmo consigliato',
    leadLabel: 'Referente',
    requestTherapyCta: 'Richiedi questa terapia',
    symptomEyebrow: 'Orientamento Rapido',
    symptomTitle: 'Non sai da quale terapia iniziare?',
    symptomDescription:
      'Scegli il disturbo più vicino alla tua situazione attuale per vedere immediatamente il percorso clinico più indicato.',
    symptomMatchPrefix: 'Percorso consigliato',
    symptomGuides: [
      {
        symptom: 'Collo rigido, spalla bloccata o mal di schiena',
        explanation:
          'Mobilizzazione articolare mirata e decompressione muscolare senza manovre brusche.',
        serviceId: 'manual-physiotherapy',
      },
      {
        symptom: 'Paura di cadere, instabilità o recupero dopo un ricovero',
        explanation:
          'Allenamento progressivo di equilibrio, forza delle gambe e sicurezza del passo.',
        serviceId: 'senior-mobility',
      },
      {
        symptom: 'Convalescenza dopo protesi d’anca, ginocchio o spalla',
        explanation:
          'Protocollo post-chirurgico graduale in accordo con il medico operatore.',
        serviceId: 'post-operative-rehab',
      },
      {
        symptom: 'Emicranie tensive, bruxismo, insonnia o stress prolungato',
        explanation:
          'Contatto craniosacrale silenzioso per riportare calma al sistema nervoso autonomo.',
        serviceId: 'craniosacral-therapy',
      },
      {
        symptom: 'Gambe pesanti, caviglie gonfie o edema post-operatorio',
        explanation:
          'Drenaggio linfatico leggero e ritmico per alleggerire i tessuti congestionati.',
        serviceId: 'lymphatic-drainage',
      },
      {
        symptom: 'Respiro corto, nodo al diaframma o postura chiusa',
        explanation:
          'Riequilibrio di diaframma, coste e fascia addominale per respirare con ampiezza.',
        serviceId: 'breath-autonomic',
      },
    ],
    insuranceEyebrow: 'Casse Malati & Trasparenza',
    insuranceTitle: 'Come vengono coperte le sedute in Svizzera',
    insuranceDescription:
      'Ti aiutiamo fin dal primo contatto a scegliere il canale assicurativo più corretto, evitando sorprese amministrative.',
    insurancePaths: [
      {
        label: 'Assicurazione di Base',
        title: 'LAMal / KVG & LAINF (Infortuni)',
        details:
          'Con una prescrizione medica di fisioterapia (9 sedute rinnovabili), tutte le casse malati svizzere rimborsano le prestazioni di fisioterapia manuale, riabilitazione post-operatoria, postura e mobilità senior secondo il tariffario cantonale ticinese.',
        notes: [
          'Fatturazione diretta (tiers payant) con la maggior parte delle casse malati.',
          'Valida anche per infortuni SUVA / LAINF e assicurazione militare.',
        ],
      },
      {
        label: 'Assicurazioni Complementari',
        title: 'Riconoscimento ASCA & RME / EMR',
        details:
          'Terapia Craniosacrale, Rilascio Miofasciale, Riequilibrio Viscerale e Drenaggio Linfatico olistico non richiedono prescrizione medica e sono rimborsati dalla maggior parte delle assicurazioni complementari svizzere.',
        notes: [
          'Rilasciamo giustificativi conformi allo standard tariffario 590.',
          'Verifica preventiva semplice presso la tua cassa complementare.',
        ],
      },
    ],
    insuranceActionNote:
      'Hai dubbi sulla tua prescrizione o polizza complementare? Scrivici a info@sititicino.ch prima di prenotare.',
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
          'Palpazione attenta di cervicale, spalla e zona lombare unita a trazioni dolci calibrate sulla tua sensibilità, senza manipolazioni forzate.',
        expectedOutcome:
          'Maggiore rotazione cervicale, sollievo dal dolore puntiforme e movimenti quotidiani più fluidi già nelle prime 3–4 sedute.',
        sessionRhythm: '1–2 volte a settimana all’inizio, poi diradamento progressivo',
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
          'Movimenti segmentari lenti, revisione ergonomica della routine quotidiana (scrivania, poltrona, riposo notturno) e tre semplici esercizi sicuri per casa.',
        expectedOutcome:
          'Riduzione dei blocchi lombari ricorrenti e postura più aperta durante le attività domestiche e lavorative.',
        sessionRhythm: '1 seduta settimanale abbinata a 5 minuti di esercizi a casa',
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
          'Ritmo del passo, reattività di caviglia e anca, orientamento visivo-vestibolare e passaggi posturali sicuri praticati accanto alla spalliera in rovere.',
        expectedOutcome:
          'Cammino più stabile, minor timore su terreni irregolari e maggiore autonomia negli spostamenti quotidiani.',
        sessionRhythm: '1–2 sedute settimanali con verifica dei progressi ogni 3 settimane',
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
          'Riduzione del gonfiore, trattamento dolce della cicatrice, ripristino articolare passivo e attivo, carico progressivo e traguardi settimanali senza forzare i tessuti.',
        expectedOutcome:
          'Recupero graduale dell’ampiezza articolare e ritorno sereno a scale, guida e passeggiate secondo il protocollo chirurgico.',
        sessionRhythm: '2 sedute a settimana nelle prime 4–6 settimane post-intervento',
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
          'Contatto sottile e profondamente silenzioso su cranio, colonna e sacro che favorisce il riposo neurovegetativo e scioglie tensioni croniche profonde.',
        sessionFocus:
          'Svolta da vestiti su un lettino riscaldato in lino naturale, ascoltando i micro-movimenti ritmici di fasce e membrane in un ambiente acusticamente protetto.',
        expectedOutcome:
          'Distensione profonda di mandibola e nuca, riduzione di frequenza degli attacchi emicranici e sonno più continuo.',
        sessionRhythm: '1 seduta ogni 10–14 giorni per consolidare la regolazione nervosa',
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
          'Manovre ritmiche leggere e direzionali che stimolano il deflusso dei liquidi, alleggeriscono i tessuti e calmano gli edemi post-operatori o stagionali.',
        sessionFocus:
          'Sequenze lente di stiramento cutaneo calibrato associate a respirazione diaframmatica per favorire il ritorno linfatico naturale senza irritare i capillari.',
        expectedOutcome:
          'Sensazione immediata di leggerezza agli arti, diminuzione del gonfiore locale e tessuto cicatriziale più elastico.',
        sessionRhythm: 'Cicli intensivi di 2 sedute settimanali oppure mantenimento mensile',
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
          'Ascolto fasciale senza olio lungo scapole, gabbia toracica e bacino, lasciando ai tessuti il proprio ritmo biologico di distensione e idratazione.',
        expectedOutcome:
          'Scomparsa della sensazione di «corazza» dorsale e recupero dell’elasticità muscolare nei gesti quotidiani.',
        sessionRhythm: '1 seduta ogni 1–2 settimane, spesso integrata alla fisioterapia',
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
          'Lavoro coordinato sull’espansione costale, mobilità viscerale delicata e guida al rilassamento vagale per adulti con carichi lavorativi o familiari intensi.',
        expectedOutcome:
          'Respiro più profondo e silenzioso, minore oppressione allo sterno e postura spontaneamente più eretta.',
        sessionRhythm: '3–5 sedute distanziate di 10 giorni con esercizi respiratori serali',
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
      'Il corpo guarisce raramente nella fretta di sedute da venti minuti. A Minusio riserviamo tempo privato, silenzio e continuità clinica a ogni adulto e senior.',
    band1Eyebrow: 'Continuità Personale',
    band1Title: 'Un unico terapista di riferimento dalla prima valutazione al recupero',
    band1Body:
      'Lavori sempre con la stessa figura professionale, che ricorda come ha risposto la tua spalla martedì scorso, quale posizione ti aiuta a riposare la notte e quando passare dal trattamento manuale al rinforzo dolce.',
    band1BodySecond:
      'Non pratichiamo turni frenetici né doppie prenotazioni in cabine separate da tende: la porta si chiude e quei cinquanta o sessanta minuti appartengono interamente al tuo percorso.',
    band1Bullet1:
      'Riconosciuti dalle casse malati di base svizzere (LAMal / KVG) su prescrizione medica',
    band1Bullet2:
      'Certificati ASCA & RME / EMR per Terapia Craniosacrale, Rilascio Miofasciale e Cure Olistiche',
    band1ImageAlt:
      'Fisioterapista durante una mobilizzazione manuale delicata di spalla e collo allo Studio Remorino',
    band2Eyebrow: 'Adulti & Senior in Ticino',
    band2Title: 'Accesso agevole da Locarno, Ascona e dal Luganese',
    band2Body:
      'Che tu arrivi a piedi dal lungolago di Minusio o in auto dal Monte Ceneri partendo da Lugano, il nostro studio al pianterreno elimina ogni ostacolo prima ancora di iniziare: ingresso senza scalini, parcheggio davanti all’entrata e ambienti caldi.',
    band2BodySecond:
      'Molti pazienti scelgono di percorrere i 24 minuti da Lugano proprio per evitare il traffico dei grandi poliambulatori e concedersi un’ora di cura reale in un contesto raccolto.',
    band2ImageAlt:
      'Fisioterapista che guida con calma un’adulta matura in esercizi di postura ed equilibrio alla spalliera in legno',
    stat1Label: 'Pazienti senior che riferiscono maggiore sicurezza nel cammino entro 6 settimane',
    stat2Label: 'Piani di recupero personalizzati seguiti a Minusio dal 2018',
    stat3Label: 'Durata reale dedicata in rapporto uno-a-uno, senza doppie prenotazioni',
    pillarsEyebrow: 'I Tre Pilastri del Metodo',
    pillarsTitle: 'Come uniamo precisione ortopedica e ascolto olistico',
    pillarsDescription:
      'Evitiamo di separare il sintomo meccanico dallo stato di tensione generale della persona. Ogni seduta si fonda su tre principi chiari.',
    pillars: [
      {
        number: '01',
        title: 'Valutazione globale, non solo sul punto dolente',
        body: 'Un dolore al ginocchio o alla cervicale nasce spesso da un appoggio plantare modificato, da una cicatrice rigida o da mesi di postura protettiva. Osserviamo l’intero movimento prima di trattare.',
      },
      {
        number: '02',
        title: 'Dosaggio che calma il sistema nervoso',
        body: 'Un tessuto teso si difende se viene forzato. Regoliamo pressione, ritmo e calore affinché il corpo abbassi le difese muscolari spontaneamente, rendendo i miglioramenti stabili nel tempo.',
      },
      {
        number: '03',
        title: 'Autonomia con pochi gesti sostenibili',
        body: 'Nessuna scheda infinita da venti esercizi impossibili da ricordare: al termine della seduta scegliamo insieme due o tre gesti mirati da integrare con naturalezza nella tua giornata.',
      },
    ],
    networkEyebrow: 'Rete Sanitaria & Studio',
    networkTitle: 'Collegamento con i medici del Ticino e ambienti curati nei dettagli',
    networkDescription:
      'La qualità della riabilitazione passa anche dal dialogo con chi ti segue e dalla qualità dello spazio in cui ti affidi.',
    networkCards: [
      {
        eyebrow: 'Collaborazione Medica',
        title: 'Dialogo diretto con medici di famiglia, ortopedici e cliniche',
        body: 'Quando seguiamo un percorso post-operatorio o complesso, inviamo aggiornamenti sintetici e chiari al tuo medico curante o chirurgo presso l’Ospedale Regionale di Locarno (EOC), Lugano o le cliniche private del Cantone.',
        points: [
          'Invio di rapporti evolutivi su richiesta per rinnovi prescrizione LAMal',
          'Rispetto rigoroso dei tempi biologici indicati dal protocollo chirurgico',
          'Documentazione chiara per assicurazioni complementari ASCA e RME / EMR',
        ],
      },
      {
        eyebrow: 'Comfort in Studio',
        title: 'Un rifugio al pianterreno progettato per il benessere sensoriale',
        body: 'Abbiamo scelto materiali naturali e luce morbida per allontanare la sensazione fredda degli ambienti ospedalieri, mantenendo però gli standard igienici ed ergonomici svizzeri più rigorosi.',
        points: [
          'Lettini larghi riscaldati in rovere naturale con rivestimenti in lino traspirante',
          'Stanze singole acusticamente isolate verso il giardino interno di Minusio',
          'Accesso piano per deambulatori, bastoni o carrozzine e toilette accessibile',
        ],
      },
    ],
  },
  teamSection: {
    eyebrow: 'La Nostra Équipe',
    title: 'Mani esperte, presenza discreta',
    description:
      'I nostri tre specialisti collaborano sotto lo stesso tetto a Minusio e parlano correntemente italiano, tedesco, francese e inglese.',
    focusLabel: 'Ambiti',
    specialtiesLabel: 'Specialità',
    languagesLabel: 'Lingue',
    educationLabel: 'Formazione',
    scheduleLabel: 'In studio',
    bookWithPrefix: 'Prenota con',
    collaborationEyebrow: 'Lavoro Condiviso',
    collaborationTitle: 'Come i nostri specialisti collaborano sul tuo caso',
    collaborationDescription:
      'Lavorare insieme in uno studio raccolto ci permette di confrontarci tra colleghi e, quando utile, combinare competenze ortopediche e olistiche senza farti ripetere la tua storia clinica altrove.',
    collaborations: [
      {
        title: 'Fisioterapia Manuale + Craniosacrale',
        pair: 'Marco Fontana & Chiara Cattaneo',
        summary:
          'Indicata per cervicalgie persistenti, serramento mandibolare e cefalee: la mobilizzazione articolare ripristina lo spazio meccanico mentre il lavoro craniosacrale riduce l’iper-vigilanza muscolare.',
      },
      {
        title: 'Post-Operatorio + Drenaggio Linfatico',
        pair: 'Dr. Elena Bernasconi & Chiara Cattaneo',
        summary:
          'Dopo interventi a ginocchio, anca o spalla, alternare la riabilitazione articolare al drenaggio dolce accelera il riassorbimento dell’edema e rende più sereni i movimenti attivi.',
      },
      {
        title: 'Postura Vertebrale + Respiro Diaframmatico',
        pair: 'Marco Fontana & Dr. Elena Bernasconi',
        summary:
          'Per adulti che convivono con rigidità toracica e affanno da stress: il lavoro sulla colonna si completa liberando la meccanica delle coste e del diaframma.',
      },
    ],
    members: [
      {
        id: 'elena-bernasconi',
        name: 'Dr. Elena Bernasconi',
        role: 'Fondatrice & Fisioterapista Responsabile',
        credentials: 'MSc Fisioterapia (SUPSI) · Specializzata in Riabilitazione Geriatrica e Neuro-Ortopedica',
        education: 'Master of Science in Fisioterapia SUPSI Manno · CAS in Riabilitazione Geriatrica ZHAW Winterthur · Formazione viscerale secondo Barral',
        schedule: 'Lunedì – Venerdì (mattino e pomeriggio)',
        languages: 'Italiano · Tedesco · Francese · Inglese',
        experienceYears: '16 anni di esperienza clinica in Ticino',
        imageUrl: PRACTICE_IMAGES.elenaPortrait,
        imageAlt: 'Ritratto della Dr. Elena Bernasconi, fisioterapista responsabile allo Studio Remorino di Minusio',
        quote: '«Quando una persona anziana ritrova la sicurezza di uscire di casa da sola per fare la spesa o camminare lungo il lago, tutta la sua giornata cambia respiro.»',
        bio: 'Prima di aprire lo Studio Remorino a Minusio nel 2018, Elena ha diretto reparti di riabilitazione ambulatoriale tra Lugano e Locarno. Segue con particolare dedizione adulti oltre i 60 anni e pazienti post-operatori, convinta che un ascolto senza fretta sia metà della cura.',
        bioExtended:
          'Coordina abitualmente i piani riabilitativi con ortopedici e geriatri ticinesi, integrando esercizi funzionali progressivi con la liberazione manuale del diaframma nei pazienti che mostrano rigidità respiratoria dopo lunghi ricoveri.',
        specialties: ['Mobilità Senior & Equilibrio', 'Recupero Post-Operatorio', 'Respiro & Riequilibrio Viscerale'],
        featured: true,
      },
      {
        id: 'marco-fontana',
        name: 'Marco Fontana',
        role: 'Fisioterapista Manuale Senior',
        credentials: 'BSc Fisioterapia · Terapista Manuale OMT & Praticante Miofasciale',
        education: 'BSc Fisioterapia (SUPSI) · Diploma internazionale Terapia Manuale Ortopedica OMT-svomp · Certificazione Rilascio Miofasciale ASCA',
        schedule: 'Lunedì, Martedì, Giovedì e Venerdì',
        languages: 'Italiano · Tedesco · Inglese',
        experienceYears: '12 anni di pratica clinica',
        imageUrl: PRACTICE_IMAGES.marcoPortrait,
        imageAlt: 'Ritratto di Marco Fontana, fisioterapista manuale senior',
        quote: '«Capire con chiarezza cosa sta succedendo nella propria spalla o schiena toglie già metà della tensione prima ancora di iniziare gli esercizi.»',
        bio: 'Marco unisce una valutazione ortopedica precisa a mobilizzazioni manuali calme e calibrate. I pazienti provenienti dal Luganese apprezzano le sue spiegazioni chiare e le brevi sequenze pratiche di tre esercizi per casa.',
        bioExtended:
          'Ha maturato esperienza tra studi ortopedici di Zurigo e il Ticino, affinando tecniche miofasciali prive di forzatura per dolori cronici alla colonna, fasciti plantari e limitazioni della cuffia dei rotatori.',
        specialties: ['Fisioterapia Manuale', 'Colonna & Postura', 'Rilascio Miofasciale'],
      },
      {
        id: 'chiara-cattaneo',
        name: 'Chiara Cattaneo',
        role: 'Terapista Olistica & Craniosacrale',
        credentials: 'Dipl. Terapista Craniosacrale (Cranio Suisse) · Riconosciuta ASCA & EMR',
        education: 'Diploma Federale Terapia Complementare metodo Craniosacrale (Cranio Suisse) · Diploma Drenaggio Linfatico Manuale secondo Vodder',
        schedule: 'Martedì, Mercoledì e Venerdì',
        languages: 'Italiano · Francese · Tedesco',
        experienceYears: '18 anni di pratica olistica',
        imageUrl: PRACTICE_IMAGES.chiaraPortrait,
        imageAlt: 'Ritratto di Chiara Cattaneo, terapista olistica e craniosacrale',
        quote: '«Il silenzio durante una seduta non è assenza di lavoro: è lo spazio in cui il sistema nervoso finalmente smette di difendersi.»',
        bio: 'Chiara porta un’attenzione silenziosa all’affaticamento del sistema nervoso, alle emicranie e alla stasi linfatica. Le sue sedute offrono un rifugio calmo quando una manipolazione vigorosa risulterebbe eccessiva.',
        bioExtended:
          'Collabora fianco a fianco con i fisioterapisti dello studio nei casi di recupero oncologico o post-chirurgico delicato, accompagnando inoltre adulti con disturbi del sonno e tensioni mandibolari croniche.',
        specialties: ['Terapia Craniosacrale', 'Drenaggio Linfatico Manuale', 'Recupero Neurovegetativo'],
      },
    ],
  },
  firstVisitSection: {
    eyebrow: 'La Tua Prima Visita',
    title: 'Un inizio sereno di 60 minuti, passo dopo passo',
    description:
      'Sapere cosa aspettarsi aiuta il corpo a rilassarsi già prima di arrivare. Ecco come si svolge il primo incontro a Minusio e come prepararti senza pensieri.',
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
          'Invece di passare subito al lettino, il terapista osserva come ti muovi, respiri e distribuisci il peso nei gesti quotidiani: alzarsi da una sedia, ruotare il collo o camminare nella sala. Questa lettura serena evita trattamenti generici e permette di individuare subito l’origine reale del disagio.',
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
          'Adattiamo altezza del lettino, calore dei teli e intensità del tocco in dialogo costante con te. Nulla viene forzato: ogni mobilizzazione articolare, rilascio fasciale o presa craniosacrale rispetta i tuoi tessuti e ti permette di percepire subito maggiore agio.',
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
          'Quando utile ci coordiniamo direttamente con il tuo medico a Minusio, Locarno o Lugano, modulando la frequenza delle sedute man mano che il benessere si consolida e lasciandoti piena autonomia tra un incontro e l’altro.',
        preparation: [
          'Ricevi un promemoria stampato o via email con i tuoi movimenti dolci da eseguire a casa.',
          'Puoi fissare la visita successiva con calma alla reception o confermarla scrivendo a info@sititicino.ch.',
        ],
      },
    ],
    checklistEyebrow: 'Preparazione Pratica',
    checklistTitle: 'Cosa portare e cosa lasciamo noi pronto per te',
    checklistDescription:
      'Abbiamo ridotto al minimo gli adempimenti burocratici per dedicare tutta l’ora al tuo benessere.',
    checklistGroups: [
      {
        title: 'Da portare con te',
        items: [
          'Prescrizione medica di fisioterapia (solo per sedute coperte da cassa malati LAMal / LAINF)',
          'Tessera della cassa malati e, se disponibili, referti di radiografie, risonanze o lettere di dimissione',
          'Abbigliamento morbido e comodo (non è necessario portare asciugamani o teli personali)',
        ],
      },
      {
        title: 'Già pronto in studio al tuo arrivo',
        items: [
          'Posteggio riservato davanti all’ingresso al pianterreno in Via Remorino 18',
          'Biancheria calda in lino naturale, acqua fresca o tisana tiepida in sala d’attesa',
          'Spazi ampi senza soglie per bastoni, deambulatori o accompagnatori',
        ],
      },
    ],
    timelineEyebrow: 'Dopo il Primo Incontro',
    timelineTitle: 'Come evolve il percorso nelle prime sei settimane',
    timelineMilestones: [
      {
        phase: 'Settimana 1',
        title: 'Sollievo iniziale & fiducia nel movimento',
        body: 'Calmiamo l’irritazione acuta e individuiamo i gesti quotidiani che alleviano il sintomo invece di riaccenderlo.',
      },
      {
        phase: 'Settimana 3',
        title: 'Consolidamento & mobilità attiva',
        body: 'Rivalutiamo ampiezza articolare ed equilibrio, introducendo gradualmente rinforzo dolce o respirazione profonda.',
      },
      {
        phase: 'Settimana 6',
        title: 'Autonomia & prevenzione delle ricadute',
        body: 'Distanziamento delle sedute e piano leggero di mantenimento, coordinando eventuale rapporto finale al tuo medico.',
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
    reassuranceEyebrow: 'Dopo l’Invio',
    reassuranceTitle: 'Come organizziamo il tuo primo incontro',
    reassuranceSteps: [
      {
        number: '01',
        title: 'Lettura personale entro 24h lavorative',
        body: 'Ogni messaggio a info@sititicino.ch viene letto direttamente dal team per abbinarti allo specialista più adatto.',
      },
      {
        number: '02',
        title: 'Proposta di 2–3 orari senza fretta',
        body: 'Ti proponiamo le fasce orarie compatibili con il tuo ritmo o gli orari dei mezzi pubblici FART da Locarno e Tenero.',
      },
      {
        number: '03',
        title: 'Promemoria chiaro su prescrizione e accesso',
        body: 'Ricevi tutte le indicazioni su parcheggio riservato, prescrizione LAMal o rimborso ASCA/RME prima ancora di partire da casa.',
      },
    ],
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
  faqSection: {
    eyebrow: 'Domande Frequenti',
    title: 'Chiarezza pratica prima di iniziare',
    description:
      'Le risposte alle domande che adulti e senior ci pongono più spesso prima della prima seduta a Minusio.',
    items: [
      {
        question: 'Qual è la differenza tra ricetta medica LAMal e assicurazione complementare?',
        answer:
          'Con una prescrizione medica di fisioterapia, le sedute di fisioterapia manuale, postura, riabilitazione post-operatoria e mobilità senior sono coperte dalla cassa malati di base (LAMal / KVG). La Terapia Craniosacrale, il Rilascio Miofasciale e il Riequilibrio Viscerale rientrano invece nelle assicurazioni complementari tramite il nostro riconoscimento ASCA e RME / EMR.',
      },
      {
        question: 'Lo studio è accessibile senza scale e dispone di parcheggio?',
        answer:
          'Sì. Lo studio si trova interamente al pianterreno in Via Remorino 18 a Minusio, con ingresso piano senza scalini né soglie alte, servizi spaziosi e posti auto riservati per i pazienti davanti all’entrata.',
      },
      {
        question: 'Cosa devo indossare o portare con me alla prima visita?',
        answer:
          'Consigliamo abiti comodi ed elastici (pantaloni morbidi o maglieria leggera). Per le sedute coperte da LAMal è utile portare la prescrizione del medico ed eventuali referti o radiografie recenti.',
      },
      {
        question: 'Posso spostare o disdire un appuntamento se ho un imprevisto?',
        answer:
          'Certo. Chiediamo gentilmente di avvisarci almeno 24 ore prima scrivendo a info@sititicino.ch, così possiamo riassegnare la fascia oraria a un altro paziente.',
      },
      {
        question: 'Accogliete anche pazienti provenienti da Lugano o dal Sottoceneri?',
        answer:
          'Sì, diversi nostri pazienti arrivano regolarmente da Lugano, Massagno e dal Vedeggio in circa 24 minuti tramite la galleria del Monte Ceneri e il raccordo di Tenero, approfittando del contesto tranquillo sul Lago Maggiore.',
      },
    ],
  },
  vectorMap: {
    eyebrow: 'Come Raggiungerci',
    title: 'Via Remorino 18 · Minusio',
    subtitle: 'Pianterreno tranquillo a due passi dal lungolago',
    routes: [
      {
        id: 'locarno',
        label: 'Da Locarno',
        duration: '6 min',
        description: 'Lungo Via Verbano verso Minusio, svolta leggera su Via Remorino con parcheggio davanti allo studio.',
      },
      {
        id: 'lugano',
        label: 'Da Lugano',
        duration: '24 min',
        description: 'Via A2 / Galleria del Monte Ceneri – uscita Tenero – 5 minuti costeggiando il lago verso Minusio.',
      },
      {
        id: 'bus',
        label: 'Bus FART 311',
        duration: '2 min a piedi',
        description: 'Fermata “Minusio, Remorino” dalla stazione FFS di Locarno ogni 15 minuti, percorso in piano.',
      },
    ],
    directionsCta: 'Apri su mappa esterna',
    lakeLabel: 'Lago Maggiore',
    studioMarkerLabel: 'Studio Remorino',
  },
  portfolioBadge: {
    pillLabel: 'Demo · sititicino.ch',
    popoverTitle: 'Progetto dimostrativo sititicino.ch',
    popoverBody:
      'Questa pagina è una demo del portfolio sititicino.ch dedicata a studi medici e terapeutici in Ticino. Desideri un sito su misura per la tua attività?',
    cta: 'Scrivici a info@sititicino.ch',
    closeLabel: 'Chiudi scheda informativa portfolio',
  },
};
