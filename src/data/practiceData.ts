export type ServiceCategory = 'physiotherapy' | 'holistic';

export type BotanicalEmblemKey =
  | 'manual'
  | 'spine'
  | 'senior'
  | 'postop'
  | 'craniosacral'
  | 'lymphatic'
  | 'fascial'
  | 'breath';

export interface ServiceItem {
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

export interface TeamMember {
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

export interface FirstVisitStep {
  stepNumber: string;
  title: string;
  duration: string;
  summary: string;
  details: string;
  preparation: string[];
}

export const PRACTICE_IMAGES = {
  heroStudio: '/src/assets/images/hero_practice_minusio_1796124124496.jpg',
  manualSession: '/src/assets/images/treatment_manual_session_1796124124606.jpg',
  seniorMobility: '/src/assets/images/treatment_senior_mobility_1796124125119.jpg',
  elenaPortrait: '/src/assets/images/team_elena_bernasconi_1796124124687.jpg',
  marcoPortrait: '/src/assets/images/team_marco_fontana_1796124126111.jpg',
  chiaraPortrait: '/src/assets/images/team_chiara_cattaneo_1796124125780.jpg',
} as const;

export const SERVICES: ServiceItem[] = [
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
];

export const TEAM_MEMBERS: TeamMember[] = [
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
];

export const FIRST_VISIT_STEPS: FirstVisitStep[] = [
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
];
