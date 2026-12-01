import { PRACTICE_IMAGES } from '../../data/practiceData';
import { TranslationBundle } from '../types';

export const fr: TranslationBundle = {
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
    trustStrip: [
      { value: '50–60 min', label: 'Séances individuelles réelles sans double rendez-vous' },
      { value: 'LAMal · ASCA', label: 'Reconnu assurance de base et complémentaires RME / EMR' },
      { value: '0 marche', label: 'Entrée de plain-pied avec places réservées devant la porte' },
      { value: 'IT · DE · FR · ENG', label: 'Accueil et comptes rendus médicaux en quatre langues' },
    ],
    eyebrow: 'Découvrir le Cabinet',
    title: 'Chaque aspect du soin sur une page dédiée',
    description:
      'Parcourez chaque rubrique pour approfondir nos thérapies, notre philosophie clinique suisse, nos praticiens et le déroulement complet de votre première venue.',
    topics: [
      {
        route: 'services',
        number: '01',
        title: 'Thérapies & Rééducation',
        summary:
          'Huit accompagnements individuels de 50 à 60 minutes : physiothérapie manuelle, suites opératoires, mobilité senior, craniosacral et drainage lymphatique.',
        highlight: 'Avec guide par symptôme et détail transparent des remboursements.',
        cta: 'Voir toutes les thérapies',
      },
      {
        route: 'approach',
        number: '02',
        title: 'Approche Clinique & Assurances',
        summary:
          'Continuité avec un seul praticien référent, reconnaissance LAMal et ASCA / RME, et coordination directe avec les médecins et cliniques du Tessin.',
        highlight: 'Pourquoi 50 minutes d’écoute durable limitent les récidives.',
        cta: 'Découvrir la méthode',
      },
      {
        route: 'team',
        number: '03',
        title: 'Notre Équipe',
        summary:
          'Dr. Elena Bernasconi, Marco Fontana et Chiara Cattaneo réunissent expérience hospitalière, thérapie manuelle OMT et soins holistiques sous un même toit.',
        highlight: 'Diplômes SUPSI, Cranio Suisse et agréments ASCA/EMR en 4 langues.',
        cta: 'Rencontrer l’équipe',
      },
      {
        route: 'first-visit',
        number: '04',
        title: 'Votre Première Visite & FAQ',
        summary:
          'De l’accueil à la lumière naturelle aux trois gestes simples pour la maison : les 60 premières minutes en détail, les documents utiles et les réponses pratiques.',
        highlight: 'Inclut la liste de préparation et l’évolution sur 6 semaines.',
        cta: 'Préparer votre venue',
      },
    ],
    situationsEyebrow: 'Situations du Quotidien',
    situationsTitle: 'Comment nous accompagnons adultes et seniors au jour le jour',
    situationsDescription:
      'Qu’il s’agisse de marcher de nouveau sereinement après une opération ou d’apaiser une nuque bloquée depuis des mois, chaque suivi s’appuie sur des objectifs réalistes.',
    situations: [
      {
        eyebrow: 'Suites Opératoires & Orthopédie',
        title: 'Retrouver appui et confiance après prothèse ou fracture',
        description:
          'Dans les semaines suivant une prothèse de hanche, de genou ou une chirurgie de l’épaule, nous évitons toute mise en tension brutale : drainage de l’œdème, soin cicatriciel et reprise progressive du poids en lien avec votre chirurgien.',
        recommendedServiceId: 'post-operative-rehab',
        ctaLabel: 'Voir Rééducation Post-Opératoire',
      },
      {
        eyebrow: 'Âge Mûr & Équilibre',
        title: 'Assurance dans les escaliers, sur les pavés et au bord du lac',
        description:
          'Lorsqu’apparaît une hésitation en tournant ou dans les marches, nous travaillons la réactivité des chevilles, la force des hanches et la cadence du pas près d’un espalier en chêne, dans un espace sans seuils.',
        recommendedServiceId: 'senior-mobility',
        ctaLabel: 'Voir Mobilité Senior',
      },
      {
        eyebrow: 'Nuque, Dos & Mâchoire',
        title: 'Relâcher des tensions profondes qui pèsent sur le sommeil',
        description:
          'Nous associons mobilisation articulaire fine et relâchement myofascial lent, en agissant aussi sur la cage thoracique et le diaphragme afin que le soulagement perdure bien au-delà de la séance.',
        recommendedServiceId: 'manual-physiotherapy',
        ctaLabel: 'Voir Physiothérapie Manuelle',
      },
      {
        eyebrow: 'Système Nerveux & Lymphe',
        title: 'Apaiser migraines, fatigue nerveuse et jambes lourdes',
        description:
          'Lorsque la pression ferme semble excessive, la thérapie craniosacrale et le drainage lymphatique manuel agissent par un toucher calme et rythmique favorisant la détente autonome.',
        recommendedServiceId: 'craniosacral-therapy',
        ctaLabel: 'Voir Thérapie Craniosacrale',
      },
    ],
    storiesEyebrow: 'Témoignages au Tessin',
    storiesTitle: 'Parcours de reprise entre Minusio, Locarno et Lugano',
    storiesDescription:
      'Des progrès mesurés semaine après semaine pour retrouver les gestes précieux de l’autonomie.',
    stories: [
      {
        name: 'Silvano Cavalli, 71 ans',
        context: 'Ascona · Prothèse totale du genou droit',
        therapy: 'Rééducation Post-Opératoire & Mobilité Senior',
        quote:
          '« À ma sortie de clinique, je peinais à monter les quatre marches de la maison et je craignais de ne plus promener mon petit-fils. Ici, jamais de précipitation ni de douleur imposée. »',
        outcome: 'Après 7 semaines avec la Dr. Bernasconi : flexion revenue à 115° et marche fluide sans canne sur la promenade du lac.',
      },
      {
        name: 'Beatrice Galli, 54 ans',
        context: 'Lugano · Travail de bureau & cervicalgies chroniques',
        therapy: 'Physiothérapie Manuelle & Thérapie Craniosacrale',
        quote:
          '« Je venais de Lugano deux fois par semaine avec des céphalées quasi quotidiennes. Associer la mobilisation cervicale de Marco à deux séances craniosacrales avec Chiara a dénoué des années de tension. »',
        outcome: 'Nette diminution des maux de tête dès 5 semaines, entretenue par trois exercices simples de 6 minutes.',
      },
      {
        name: 'Heidi & Walter Meier, 76 et 79 ans',
        context: 'Minusio · Prévention des chutes & lombalgies',
        therapy: 'Mobilité Senior & Colonne & Posture',
        quote:
          '« Pouvoir échanger en allemand comme en italien et se garer juste devant l’entrée sans escaliers enlève tout stress avant même le soin. On se sent écouté avec respect. »',
        outcome: 'Aisance retrouvée dans les escaliers du domicile et reprise de balades douces en Val Verzasca.',
      },
    ],
    closingEyebrow: 'Contact Direct',
    closingTitle: 'Une question avant de planifier votre venue ?',
    closingDescription:
      'Écrivez-nous via la page rendez-vous ou directement à info@sititicino.ch : nous vérifions ensemble si une ordonnance LAMal ou votre assurance complémentaire ASCA/RME convient.',
    closingPrimaryCta: 'Ouvrir la page rendez-vous',
    closingEmailCta: 'Écrire à info@sititicino.ch',
  },
  servicesSection: {
    eyebrow: 'Thérapies & Rééducation',
    title: 'Des soins attentifs accordés au rythme de votre corps',
    description:
      'Chaque séance dure 50 à 60 minutes complètes en tête-à-tête. Sélectionnez une thérapie pour consulter ses objectifs, les bénéfices attendus et le rythme conseillé.',
    tabAll: 'Toutes les thérapies',
    tabPhysio: 'Physiothérapie',
    tabHolistic: 'Soins holistiques',
    categoryPhysio: 'Physiothérapie',
    categoryHolistic: 'Soin holistique',
    oftenChosenFor: 'Particulièrement adapté pour',
    expectedOutcomeLabel: 'Bénéfice attendu',
    sessionRhythmLabel: 'Rythme conseillé',
    leadLabel: 'Référent·e',
    requestTherapyCta: 'Demander cette thérapie',
    symptomEyebrow: 'Orientation Rapide',
    symptomTitle: 'Vous hésitez sur la thérapie la plus adaptée ?',
    symptomDescription:
      'Sélectionnez la situation la plus proche de votre besoin actuel pour afficher aussitôt le soin recommandé.',
    symptomMatchPrefix: 'Parcours recommandé',
    symptomGuides: [
      {
        symptom: 'Nuque raide, épaule bloquée ou douleurs lombaires',
        explanation:
          'Mobilisation articulaire précise et décontraction musculaire sans manipulation brusque.',
        serviceId: 'manual-physiotherapy',
      },
      {
        symptom: 'Peur de chuter, instabilité ou fatigue après hospitalisation',
        explanation:
          'Travail progressif de l’équilibre, de la force des jambes et de la marche.',
        serviceId: 'senior-mobility',
      },
      {
        symptom: 'Convalescence après prothèse de hanche, genou ou épaule',
        explanation:
          'Protocole post-opératoire progressif coordonné avec votre chirurgien.',
        serviceId: 'post-operative-rehab',
      },
      {
        symptom: 'Migraines de tension, mâchoire serrée, sommeil perturbé',
        explanation:
          'Écoute craniosacrale silencieuse pour apaiser le système nerveux autonome.',
        serviceId: 'craniosacral-therapy',
      },
      {
        symptom: 'Jambes lourdes, chevilles enflées ou œdème post-opératoire',
        explanation:
          'Drainage lymphatique doux et rythmé pour désengorger les tissus.',
        serviceId: 'lymphatic-drainage',
      },
      {
        symptom: 'Respiration courte, oppression thoracique ou stress postural',
        explanation:
          'Libération manuelle du diaphragme, des côtes et du fascia abdominal.',
        serviceId: 'breath-autonomic',
      },
    ],
    insuranceEyebrow: 'Caisses Maladie & Clarté',
    insuranceTitle: 'Prise en charge de vos séances en Suisse',
    insuranceDescription:
      'Nous vous aidons dès le premier échange à choisir la couverture adaptée, sans mauvaise surprise.',
    insurancePaths: [
      {
        label: 'Assurance de Base',
        title: 'LAMal / KVG & LAA (Accidents)',
        details:
          'Sur ordonnance médicale de physiothérapie (séries de 9 séances renouvelables), toutes les caisses suisses remboursent la physiothérapie manuelle, la rééducation post-opératoire, le suivi du dos et la mobilité senior selon le tarif tessinois.',
        notes: [
          'Facturation directe (tiers payant) avec la plupart des assureurs.',
          'Valable également pour les accidents SUVA / LAA et l’assurance militaire.',
        ],
      },
      {
        label: 'Assurances Complémentaires',
        title: 'Agrément ASCA & RME / EMR',
        details:
          'Thérapie craniosacrale, relâchement myofascial, équilibre viscéral et drainage lymphatique holistique ne nécessitent pas d’ordonnance et sont remboursés par la majorité des assurances complémentaires suisses.',
        notes: [
          'Justificatifs établis selon la norme tarifaire suisse 590.',
          'Vérification préalable simple auprès de votre caisse complémentaire.',
        ],
      },
    ],
    insuranceActionNote:
      'Un doute sur votre ordonnance ou votre couverture complémentaire ? Écrivez-nous à info@sititicino.ch.',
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
          'Palpation précise des régions cervicale, scapulaire et lombaire associée à de douces tractions adaptées à votre sensibilité, sans manœuvres brusques.',
        expectedOutcome:
          'Meilleure rotation cervicale, recul de la douleur localisée et gestes quotidiens plus fluides dès les 3 à 4 premières séances.',
        sessionRhythm: '1 à 2 fois par semaine au début, puis espacement progressif',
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
          'Mouvements segmentaires lents, analyse ergonomique du quotidien et trois exercices sûrs à pratiquer chez vous.',
        expectedOutcome:
          'Diminution des blocages lombaires récurrents et posture naturellement plus ouverte au fil de la journée.',
        sessionRhythm: '1 séance hebdomadaire avec 5 minutes de routine à domicile',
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
        expectedOutcome:
          'Équilibre plus stable, confiance renforcée sur sols irréguliers et endurance accrue lors des sorties.',
        sessionRhythm: '1 à 2 séances par semaine avec bilan toutes les 3 semaines',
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
        expectedOutcome:
          'Retour progressif des amplitudes et reprise sereine des escaliers, de la conduite et des promenades.',
        sessionRhythm: '2 séances par semaine durant les 4 à 6 premières semaines',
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
        expectedOutcome:
          'Relâchement profond de la mâchoire et de la nuque, espacement des migraines et sommeil plus réparateur.',
        sessionRhythm: '1 séance tous les 10 à 14 jours pour ancrer la détente',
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
        expectedOutcome:
          'Légèreté immédiate dans les jambes, réduction visible de l’œdème et tissus cicatriciels plus souples.',
        sessionRhythm: 'Cure de 2 séances hebdomadaires ou entretien mensuel',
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
        expectedOutcome:
          'Disparition de la sensation de cuirasse dorsale et souplesse retrouvée dans les gestes quotidiens.',
        sessionRhythm: 'Toutes les 1 à 2 semaines, souvent associée à la physiothérapie',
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
          'Travail coordonné d’ouverture costale, mobilisation viscérale douce et guidance d’apaisement vagal pour les adultes très sollicités.',
        expectedOutcome:
          'Souffle plus ample et calme, diminution de l’oppression sternale et redressement spontané du buste.',
        sessionRhythm: '3 à 5 séances espacées de 10 jours avec pratique respiratoire le soir',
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
      'Le corps récupère rarement dans la hâte de consultations de vingt minutes. À Minusio, nous réservons un temps privé, calme et continu à chaque adulte et senior.',
    band1Eyebrow: 'Continuité Personnelle',
    band1Title: 'Un thérapeute dédié du premier bilan jusqu’à votre rétablissement',
    band1Body:
      'Vous êtes suivi·e par le même praticien qui sait comment votre épaule a réagi mardi dernier, quelle posture facilite votre sommeil et quand passer du soin manuel au renforcement doux.',
    band1BodySecond:
      'Aucune cabine cloisonnée par un simple rideau ni double rendez-vous : lorsque la porte se referme, ces cinquante ou soixante minutes vous sont entièrement consacrées.',
    band1Bullet1:
      'Reconnu par l’assurance maladie de base suisse (LAMal) sur ordonnance médicale',
    band1Bullet2:
      'Agréé ASCA & RME / EMR pour la thérapie craniosacrale, myofasciale et les soins holistiques',
    band1ImageAlt:
      'Physiothérapeute pratiquant une mobilisation manuelle douce de l’épaule et du cou au Studio Remorino',
    band2Eyebrow: 'Adultes & Seniors au Tessin',
    band2Title: 'Facilement accessible depuis Locarno, Ascona et Lugano',
    band2Body:
      'Que vous veniez à pied de la promenade de Minusio ou en voiture depuis Lugano par le Monte Ceneri, notre cabinet de plain-pied supprime toute contrainte : entrée sans marches, parking devant la porte et salles chaleureuses.',
    band2BodySecond:
      'Beaucoup de patient·e·s apprécient les 24 minutes de trajet depuis Lugano pour s’offrir un suivi serein loin de l’agitation des grands centres.',
    band2ImageAlt:
      'Physiothérapeute guidant calmement une patiente senior dans un exercice de posture et d’équilibre près d’un espalier en chêne',
    stat1Label: 'Des patients seniors constatent une marche plus assurée en 6 semaines',
    stat2Label: 'Plans de rétablissement personnalisés suivis à Minusio depuis 2018',
    stat3Label: 'Séance individuelle réelle sans double rendez-vous',
    pillarsEyebrow: 'Trois Piliers Cliniques',
    pillarsTitle: 'Allier rigueur orthopédique et écoute globale',
    pillarsDescription:
      'Nous ne séparons pas un symptôme local de l’état général de tension du corps. Trois repères guident chacune de nos séances.',
    pillars: [
      {
        number: '01',
        title: 'Bilan global plutôt que traitement isolé',
        body: 'Une douleur de genou ou de nuque provient souvent d’un appui modifié, d’une cicatrice adhérente ou d’une posture de défense ancienne. Nous observons d’abord l’ensemble du mouvement.',
      },
      {
        number: '02',
        title: 'Dosage qui rassure le système nerveux',
        body: 'Un muscle tendu se contracte davantage s’il est forcé. La chaleur, le calme et la justesse du toucher invitent les tissus à relâcher durablement.',
      },
      {
        number: '03',
        title: 'Autonomie par quelques gestes durables',
        body: 'Pas de fiches interminables impossibles à tenir : nous choisissons ensemble deux ou trois mouvements simples à intégrer naturellement chez vous.',
      },
    ],
    networkEyebrow: 'Réseau Médical & Cadre',
    networkTitle: 'Lien avec les médecins du Tessin et confort du cabinet',
    networkDescription:
      'La qualité du rétablissement repose aussi sur la communication médicale et la sérénité des lieux.',
    networkCards: [
      {
        eyebrow: 'Coordination Médicale',
        title: 'Échanges directs avec médecins traitants, chirurgiens & hôpitaux',
        body: 'Pour les suites opératoires ou situations complexes, nous transmettons des rapports synthétiques à votre médecin ou chirurgien à l’EOC de Locarno, Lugano ou dans les cliniques privées du canton.',
        points: [
          'Rapports d’évolution rapides pour le renouvellement d’ordonnance LAMal',
          'Respect scrupuleux des consignes post-chirurgicales de mise en charge',
          'Facturation conforme aux assureurs complémentaires ASCA et RME / EMR',
        ],
      },
      {
        eyebrow: 'Confort du Lieu',
        title: 'Un espace de plain-pied pensé pour le calme sensoriel',
        body: 'Chêne clair, lumière naturelle et isolation phonique éloignent l’atmosphère froide des hôpitaux tout en respectant les normes d’hygiène et d’ergonomie suisses.',
        points: [
          'Tables larges chauffées en chêne naturel garnies de lin respirant',
          'Salles individuelles calmes donnant sur la verdure intérieure de Minusio',
          'Accès plat pour déambulateur, canne ou fauteuil roulant et sanitaires adaptés',
        ],
      },
    ],
  },
  teamSection: {
    eyebrow: 'Votre Équipe',
    title: 'Des mains expérimentées, une présence calme',
    description:
      'Nos trois spécialistes collaborent étroitement sous le même toit à Minusio et s’expriment en italien, allemand, français et anglais.',
    focusLabel: 'Domaines',
    specialtiesLabel: 'Spécialités',
    languagesLabel: 'Langues',
    educationLabel: 'Formation',
    scheduleLabel: 'Présence',
    bookWithPrefix: 'Consulter avec',
    collaborationEyebrow: 'Travail Conjoint',
    collaborationTitle: 'Comment nos spécialistes associent leurs approches',
    collaborationDescription:
      'Exercer dans un même lieu calme permet d’échanger directement entre collègues et, lorsque cela aide, de combiner physiothérapie clinique et soins holistiques.',
    collaborations: [
      {
        title: 'Physiothérapie Manuelle + Craniosacral',
        pair: 'Marco Fontana & Chiara Cattaneo',
        summary:
          'Recommandée pour les cervicalgies tenaces, le bruxisme et les céphalées : la mobilisation libère la mécanique articulaire pendant que le soin craniosacral calme l’hyper-tonus nerveux.',
      },
      {
        title: 'Rééducation Post-Op + Drainage Lymphatique',
        pair: 'Dr. Elena Bernasconi & Chiara Cattaneo',
        summary:
          'Après une chirurgie du genou, de la hanche ou de l’épaule, l’alternance entre travail actif et drainage doux accélère la résorption de l’œdème.',
      },
      {
        title: 'Colonne Vertébrale + Respiration Diaphragmatique',
        pair: 'Marco Fontana & Dr. Elena Bernasconi',
        summary:
          'Pour les adultes souffrant de raideur dorsale et d’essoufflement lié au stress : la stabilité du dos est complétée par la mobilité des côtes et du diaphragme.',
      },
    ],
    members: [
      {
        id: 'elena-bernasconi',
        name: 'Dr. Elena Bernasconi',
        role: 'Fondatrice & Physiothérapeute Responsable',
        credentials: 'MSc Physiothérapie (SUPSI) · Spécialisée en Rééducation Gériatrique & Neuro-Orthopédique',
        education: 'Master of Science en Physiothérapie SUPSI Manno · CAS Rééducation Gériatrique ZHAW Winterthour · Approche viscérale Barral',
        schedule: 'Lundi – Vendredi (matin et après-midi)',
        languages: 'Italien · Allemand · Français · Anglais',
        experienceYears: '16 ans d’expérience clinique au Tessin',
        imageUrl: PRACTICE_IMAGES.elenaPortrait,
        imageAlt: 'Portrait de la Dr. Elena Bernasconi, physiothérapeute responsable au Studio Remorino',
        quote: '« Lorsqu’une personne âgée retrouve la confiance de sortir seule faire ses courses ou marcher au bord du lac, c’est tout son quotidien qui s’éclaire. »',
        bio: 'Avant de fonder le Studio Remorino à Minusio en 2018, Elena a dirigé des unités de rééducation ambulatoire entre Lugano et Locarno. Elle accompagne tout particulièrement les personnes de plus de 60 ans et les suites opératoires, convaincue qu’une écoute posée éclaire la moitié du soin.',
        bioExtended:
          'Elle coordonne régulièrement les plans de rééducation avec les médecins et chirurgiens tessinois, associant travail fonctionnel de la marche et libération douce du diaphragme après hospitalisation.',
        specialties: ['Mobilité Senior & Équilibre', 'Rééducation Post-Opératoire', 'Respiration & Équilibre Viscéral'],
        featured: true,
      },
      {
        id: 'marco-fontana',
        name: 'Marco Fontana',
        role: 'Physiothérapeute Manuel Senior',
        credentials: 'BSc Physiothérapie · Thérapie Manuelle OMT & Praticien Myofascial',
        education: 'BSc Physiothérapie (SUPSI) · Diplôme international Thérapie Manuelle Orthopédique OMT-svomp · Certification Myofasciale ASCA',
        schedule: 'Lundi, Mardi, Jeudi & Vendredi',
        languages: 'Italien · Allemand · Anglais',
        experienceYears: '12 ans de pratique clinique',
        imageUrl: PRACTICE_IMAGES.marcoPortrait,
        imageAlt: 'Portrait de Marco Fontana, physiothérapeute manuel senior',
        quote: '« Comprendre clairement ce qui se passe dans son épaule ou son dos enlève déjà la moitié de l’appréhension avant même de commencer. »',
        bio: 'Marco associe un bilan orthopédique rigoureux à des mobilisations manuelles douces et mesurées. Les patients venant de Lugano apprécient ses explications limpides et ses routines simples de trois exercices à domicile.',
        bioExtended:
          'Fort d’un parcours entre cabinets orthopédiques à Zurich et au Tessin, il privilégie des techniques myofasciales et articulaires sans violence pour la colonne, les fasciites plantaires et la coiffe des rotateurs.',
        specialties: ['Physiothérapie Manuelle', 'Colonne & Posture', 'Relâchement Myofascial'],
      },
      {
        id: 'chiara-cattaneo',
        name: 'Chiara Cattaneo',
        role: 'Thérapeute Holistique & Craniosacrale',
        credentials: 'Dipl. Thérapeute Craniosacrale (Cranio Suisse) · Agréée ASCA & RME',
        education: 'Certificat de branche Thérapie Complémentaire méthode Craniosacrale (Cranio Suisse) · Diplôme Drainage Lymphatique Manuel Vodder',
        schedule: 'Mardi, Mercredi & Vendredi',
        languages: 'Italien · Français · Allemand',
        experienceYears: '18 ans de pratique holistique',
        imageUrl: PRACTICE_IMAGES.chiaraPortrait,
        imageAlt: 'Portrait de Chiara Cattaneo, thérapeute holistique et craniosacrale',
        quote: '« Le silence d’une séance n’est pas un vide : c’est l’espace où le système nerveux accepte enfin de déposer sa garde. »',
        bio: 'Chiara porte une attention silencieuse à l’épuisement nerveux, aux migraines et aux congestions lymphatiques. Ses séances offrent un refuge paisible lorsque les pressions appuyées semblent trop intenses.',
        bioExtended:
          'Elle collabore étroitement avec l’équipe de physiothérapie pour les suites chirurgicales délicates ainsi que pour les adultes souffrant d’acouphènes, de bruxisme ou de troubles du sommeil.',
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
          'Plutôt que de passer aussitôt sur la table, votre thérapeute observe comment vous bougez, respirez et répartissez votre poids dans les gestes simples du quotidien. Cette lecture posée évite les protocoles impersonnels.',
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
          'Hauteur de table, chaleur des linges et intensité du toucher sont ajustées en continu selon votre ressenti. Rien n’est forcé ; chaque mobilisation ou écoute craniosacrale respecte la sensibilité de vos tissus.',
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
          'Si nécessaire, nous correspondons directement avec votre médecin à Minusio, Locarno ou Lugano et adaptons la fréquence des rendez-vous à votre évolution pour préserver votre autonomie.',
        preparation: [
          'Recevez une fiche imprimée ou par courriel résumant vos mouvements doux à pratiquer chez vous.',
          'Planifiez votre prochaine visite calmement sur place ou par écrit à info@sititicino.ch.',
        ],
      },
    ],
    checklistEyebrow: 'Préparation Pratique',
    checklistTitle: 'Ce que vous apportez et ce qui vous attend déjà sur place',
    checklistDescription:
      'Nous simplifions l’accueil administratif afin que toute l’heure soit consacrée à votre mieux-être.',
    checklistGroups: [
      {
        title: 'À apporter avec vous',
        items: [
          'Ordonnance médicale de physiothérapie (uniquement pour la prise en charge LAMal / LAA)',
          'Carte d’assurance maladie et, si disponibles, comptes rendus d’imagerie ou lettres hospitalières',
          'Tenue souple et confortable (serviettes et linges sont fournis par le cabinet)',
        ],
      },
      {
        title: 'Déjà prêt au cabinet à votre arrivée',
        items: [
          'Place de parc réservée devant l’entrée de plain-pied au 18 Via Remorino',
          'Linge en lin naturel chauffé, eau fraîche ou tisane tiède en salle d’attente',
          'Circulation large sans seuils pour déambulateur, canne ou personne accompagnante',
        ],
      },
    ],
    timelineEyebrow: 'Après la Première Séance',
    timelineTitle: 'L’évolution habituelle au fil des six premières semaines',
    timelineMilestones: [
      {
        phase: 'Semaine 1',
        title: 'Apaisement initial & repères sûrs',
        body: 'Nous calmons l’irritation aiguë et identifions les gestes quotidiens qui soulagent plutôt que de solliciter excessivement.',
      },
      {
        phase: 'Semaine 3',
        title: 'Consolidation & mobilité active',
        body: 'Nouvelle mesure des amplitudes et de l’équilibre, puis ajout progressif de renforcement doux ou de travail respiratoire.',
      },
      {
        phase: 'Semaine 6',
        title: 'Autonomie & prévention des rechutes',
        body: 'Espacement des visites, routine légère d’entretien à la maison et rapport final transmis à votre médecin si souhaité.',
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
    reassuranceEyebrow: 'Après Votre Envoi',
    reassuranceTitle: 'Comment nous planifions votre accueil',
    reassuranceSteps: [
      {
        number: '01',
        title: 'Lecture directe sous 24h ouvrables',
        body: 'Chaque message adressé à info@sititicino.ch est lu par l’équipe afin de vous orienter d’emblée vers le bon praticien.',
      },
      {
        number: '02',
        title: 'Proposition de 2–3 créneaux posés',
        body: 'Nous tenons compte de vos préférences horaires comme des correspondances bus FART ou train CFF depuis Locarno et Tenero.',
      },
      {
        number: '03',
        title: 'Consignes claires avant de partir',
        body: 'Vous recevez les informations précises sur le parking réservé et la prise en charge LAMal ou ASCA/RME.',
      },
    ],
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
  faqSection: {
    eyebrow: 'Questions Fréquentes',
    title: 'Repères pratiques avant votre venue',
    description:
      'Les réponses aux questions les plus courantes posées par nos patient·e·s adultes et seniors avant leur première séance à Minusio.',
    items: [
      {
        question: 'Quelle est la différence entre ordonnance LAMal et assurance complémentaire ?',
        answer:
          'Avec une ordonnance médicale de physiothérapie, la physiothérapie manuelle, les soins du dos, la rééducation post-opératoire et la mobilité senior sont couverts par l’assurance de base (LAMal). La thérapie craniosacrale, le relâchement myofascial et l’équilibre viscéral relèvent des assurances complémentaires grâce à notre agrément ASCA et RME / EMR.',
      },
      {
        question: 'Le cabinet est-il accessible sans marches et dispose-t-il d’un parking ?',
        answer:
          'Oui. Tout le cabinet se situe au rez-de-chaussée au 18 Via Remorino à Minusio, avec un accès de plain-pied sans seuils ni escaliers et des places réservées juste devant l’entrée.',
      },
      {
        question: 'Quelle tenue prévoir et quels documents apporter ?',
        answer:
          'Prévoyez des vêtements souples et confortables. Pour les séances prises en charge par la LAMal, merci d’apporter votre ordonnance médicale ainsi que vos éventuels comptes rendus d’imagerie.',
      },
      {
        question: 'Puis-je déplacer un rendez-vous en cas d’imprévu ?',
        answer:
          'Bien sûr. Nous vous remercions simplement de nous prévenir au moins 24 heures à l’avance par e-mail à info@sititicino.ch afin de libérer le créneau.',
      },
      {
        question: 'Accueillez-vous aussi des patient·e·s venant de la région de Lugano ?',
        answer:
          'Oui, de nombreux patients rejoignent notre cabinet depuis Lugano en environ 24 minutes par le Monte Ceneri et la sortie Tenero, dans un cadre calme au bord du lac Majeur.',
      },
    ],
  },
  vectorMap: {
    eyebrow: 'Accès & Plan',
    title: 'Via Remorino 18 · Minusio',
    subtitle: 'Rez-de-chaussée calme à deux pas de la promenade du lac',
    routes: [
      {
        id: 'locarno',
        label: 'Depuis Locarno',
        duration: '6 min',
        description: 'Par la Via Verbano vers Minusio, puis à gauche sur la Via Remorino avec stationnement devant l’entrée.',
      },
      {
        id: 'lugano',
        label: 'Depuis Lugano',
        duration: '24 min',
        description: 'Via A2 / Monte Ceneri – sortie Tenero – puis 5 minutes le long du lac jusqu’à Minusio.',
      },
      {
        id: 'bus',
        label: 'Bus FART 311',
        duration: '2 min à pied',
        description: 'Arrêt « Minusio, Remorino » depuis la gare CFF de Locarno toutes les 15 minutes, trajet plat.',
      },
    ],
    directionsCta: 'Ouvrir dans une carte externe',
    lakeLabel: 'Lac Majeur',
    studioMarkerLabel: 'Studio Remorino',
  },
  portfolioBadge: {
    pillLabel: 'Démo · sititicino.ch',
    popoverTitle: 'Projet démo sititicino.ch',
    popoverBody:
      'Ce site est une réalisation de démonstration du portfolio sititicino.ch conçue pour les cabinets médicaux et thérapeutiques au Tessin.',
    cta: 'Écrire à info@sititicino.ch',
    closeLabel: 'Fermer la fenêtre d’information portfolio',
  },
};
