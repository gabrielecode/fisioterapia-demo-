import { PRACTICE_IMAGES } from '../../data/practiceData';
import { TranslationBundle } from '../types';

export const en: TranslationBundle = {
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
    trustStrip: [
      { value: '50–60 min', label: 'True one-on-one appointments with zero double booking' },
      { value: 'LAMal · ASCA', label: 'Recognized for Swiss basic & complementary coverage' },
      { value: '0 steps', label: 'Level ground-floor entry with reserved patient parking' },
      { value: 'IT · DE · FR · ENG', label: 'Warm clinical care & medical reports in four languages' },
    ],
    eyebrow: 'Explore the Practice',
    title: 'Every part of care on its own dedicated page',
    description:
      'Browse each subject at your own pace: explore all eight therapies, read our Swiss clinical standards, meet our three practitioners, or prepare for your first hour with us.',
    topics: [
      {
        route: 'services',
        number: '01',
        title: 'Therapies & Rehabilitation',
        summary:
          'Eight dedicated 50–60 minute treatments spanning manual physiotherapy, post-surgical rehab, senior balance, craniosacral therapy, and lymphatic care.',
        highlight: 'Includes an interactive symptom matcher and transparent insurance guide.',
        cta: 'Explore all therapies',
      },
      {
        route: 'approach',
        number: '02',
        title: 'Clinical Rhythm & Insurance',
        summary:
          'Continuity with one dedicated specialist, Swiss LAMal / KVG and ASCA / RME recognition, and direct coordination with Ticino doctors and clinics.',
        highlight: 'Learn why unhurried 50-minute sessions prevent recurring flare-ups.',
        cta: 'Read our approach',
      },
      {
        route: 'team',
        number: '03',
        title: 'Your Care Team',
        summary:
          'Dr. Elena Bernasconi, Marco Fontana, and Chiara Cattaneo combine hospital experience, OMT manual therapy, and gentle holistic care under one roof.',
        highlight: 'SUPSI, Cranio Suisse, and ASCA/EMR certified across 4 languages.',
        cta: 'Meet our specialists',
      },
      {
        route: 'first-visit',
        number: '04',
        title: 'Your First Visit & FAQ',
        summary:
          'From seated intake in natural daylight to three gentle home movements: how your initial 60 minutes unfold, what to bring, and practical answers.',
        highlight: 'Includes pre-visit checklist and 6-week recovery milestones.',
        cta: 'Prepare your first visit',
      },
    ],
    situationsEyebrow: 'Real Life Needs',
    situationsTitle: 'How we support adults and seniors in daily Ticino life',
    situationsDescription:
      'Whether rebuilding confidence on stairs after joint surgery or easing years of neck tension, every care plan starts with meaningful everyday goals.',
    situations: [
      {
        eyebrow: 'Post-Surgery & Orthopedics',
        title: 'Regaining steady footing after joint replacement or fracture',
        description:
          'In the weeks following a hip, knee, or rotator cuff procedure, we never force painful range: we reduce swelling, soften scar tissue, and rebuild progressive load in close dialogue with your Ticino surgeon.',
        recommendedServiceId: 'post-operative-rehab',
        ctaLabel: 'View Post-Operative Recovery',
      },
      {
        eyebrow: 'Healthy Aging & Balance',
        title: 'Confidence on stairs, stone paths, and lakeside walks',
        description:
          'When turning quickly or stepping down feels slightly uncertain, we train ankle responsiveness, hip stability, and gait rhythm beside sturdy oak wall bars in a bright, step-free room.',
        recommendedServiceId: 'senior-mobility',
        ctaLabel: 'View Senior Mobility',
      },
      {
        eyebrow: 'Neck, Back & Jaw',
        title: 'Releasing stubborn tension that disrupts sleep and focus',
        description:
          'We pair precise joint mobilization with slow myofascial release—addressing ribcage, diaphragm, and daily posture habits so comfort lasts well beyond your appointment.',
        recommendedServiceId: 'manual-physiotherapy',
        ctaLabel: 'View Manual Physiotherapy',
      },
      {
        eyebrow: 'Nervous System & Lymph',
        title: 'Settling migraines, deep fatigue, and limb heaviness',
        description:
          'When firm manipulation feels overwhelming, craniosacral therapy and manual lymphatic care work through quiet, rhythmic contact that restores autonomic calm and tissue lightness.',
        recommendedServiceId: 'craniosacral-therapy',
        ctaLabel: 'View Craniosacral Therapy',
      },
    ],
    storiesEyebrow: 'Patient Experiences',
    storiesTitle: 'Measured progress across Minusio, Locarno, and Lugano',
    storiesDescription:
      'Calm week-by-week gains that bring back the independence of ordinary routines.',
    stories: [
      {
        name: 'Silvano Cavalli, 71',
        context: 'Ascona · Total right knee replacement',
        therapy: 'Post-Operative Recovery & Senior Mobility',
        quote:
          '“Leaving the clinic, four porch steps felt daunting and I worried about walking with my grandson again. Here nobody ever rushed me or pushed through sharp pain.”',
        outcome: 'After 7 weeks with Dr. Bernasconi: knee flexion restored to 115° and confident cane-free walks along Lake Maggiore.',
      },
      {
        name: 'Beatrice Galli, 54',
        context: 'Lugano · Administrative work & chronic neck strain',
        therapy: 'Manual Physiotherapy & Craniosacral Therapy',
        quote:
          '“I commuted from Lugano twice a week with near-daily tension headaches. Pairing Marco’s cervical mobilization with two craniosacral sessions by Chiara finally unwound years of tightness.”',
        outcome: 'Marked drop in headache days within 5 weeks, sustained effortlessly with three 6-minute daily movements.',
      },
      {
        name: 'Heidi & Walter Meier, 76 & 79',
        context: 'Minusio · Fall prevention & lumbar stiffness',
        therapy: 'Senior Mobility & Spine & Posture Care',
        quote:
          '“Speaking German and Italian effortlessly in the same quiet studio—with parking right at the ground-floor door—removed every barrier from day one.”',
        outcome: 'Steadier footing on home stairs and a joyful return to gentle afternoon walks in Val Verzasca.',
      },
    ],
    closingEyebrow: 'Direct Contact',
    closingTitle: 'Questions before booking your first visit?',
    closingDescription:
      'Send an inquiry through our appointment page or write directly to info@sititicino.ch—we gladly advise on LAMal prescriptions or ASCA/RME coverage ahead of time.',
    closingPrimaryCta: 'Open appointment page',
    closingEmailCta: 'Email info@sititicino.ch',
  },
  servicesSection: {
    eyebrow: 'Therapies & Rehabilitation',
    title: 'Thoughtful care matched to how your body heals',
    description:
      'Every session lasts a full 50 to 60 minutes one-on-one. Select any discipline below to read expected benefits, recommended pacing, and insurance coverage.',
    tabAll: 'All Therapies',
    tabPhysio: 'Physiotherapy',
    tabHolistic: 'Holistic Care',
    categoryPhysio: 'Physiotherapy',
    categoryHolistic: 'Holistic Care',
    oftenChosenFor: 'Often chosen for',
    expectedOutcomeLabel: 'Expected benefit',
    sessionRhythmLabel: 'Typical pacing',
    leadLabel: 'Lead',
    requestTherapyCta: 'Request this therapy',
    symptomEyebrow: 'Quick Guidance',
    symptomTitle: 'Not sure which treatment fits best?',
    symptomDescription:
      'Choose the symptom closest to what you experience today to view the most appropriate care pathway.',
    symptomMatchPrefix: 'Recommended focus',
    symptomGuides: [
      {
        symptom: 'Stiff neck, frozen shoulder, or persistent back tightness',
        explanation:
          'Targeted joint mobilization and muscular release without forceful cracking.',
        serviceId: 'manual-physiotherapy',
      },
      {
        symptom: 'Unsteady walking, balance worries, or post-hospital weakness',
        explanation:
          'Supportive balance, leg strength, and stair confidence training.',
        serviceId: 'senior-mobility',
      },
      {
        symptom: 'Recovery after knee, hip, shoulder, or spine surgery',
        explanation:
          'Structured post-op milestones aligned with your surgeon’s protocol.',
        serviceId: 'post-operative-rehab',
      },
      {
        symptom: 'Tension migraines, jaw clenching, poor sleep, or burnout',
        explanation:
          'Quiet craniosacral listening to settle an overworked nervous system.',
        serviceId: 'craniosacral-therapy',
      },
      {
        symptom: 'Heavy legs, ankle swelling, or post-surgical fluid buildup',
        explanation:
          'Feather-light rhythmic lymphatic drainage to ease tissue congestion.',
        serviceId: 'lymphatic-drainage',
      },
      {
        symptom: 'Shallow breathing, chest tightness, or guarded posture',
        explanation:
          'Gentle diaphragm, ribcage, and abdominal fascia mobilization.',
        serviceId: 'breath-autonomic',
      },
    ],
    insuranceEyebrow: 'Swiss Health Insurance',
    insuranceTitle: 'Clear coverage options before your first session',
    insuranceDescription:
      'We clarify reimbursement rules upfront so there are never billing surprises.',
    insurancePaths: [
      {
        label: 'Basic Insurance',
        title: 'LAMal / KVG & LAA (Accident)',
        details:
          'With a physician’s physiotherapy prescription (9 sessions, renewable), all Swiss basic insurers reimburse Manual Physiotherapy, Spine Care, Post-Op Rehab, and Senior Mobility under cantonal Ticino tariffs.',
        notes: [
          'Direct billing (tiers payant) available with most Swiss insurers.',
          'Also valid for SUVA / UVG accident and military insurance claims.',
        ],
      },
      {
        label: 'Complementary Insurance',
        title: 'ASCA & RME / EMR Recognition',
        details:
          'Craniosacral Therapy, Myofascial Release, Breath & Visceral Ease, and holistic Lymphatic Care require no doctor’s referral and are reimbursed by most Swiss complementary policies.',
        notes: [
          'Standardized Swiss Tariff 590 receipts issued after every session.',
          'Easy pre-verification with your supplementary insurer.',
        ],
      },
    ],
    insuranceActionNote:
      'Unsure about your prescription or supplementary plan? Write to info@sititicino.ch before booking.',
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
          'Careful palpation of neck, shoulder, and lumbar segments paired with gentle traction and pacing suited to your sensitivity, with zero rushed thrusts.',
        expectedOutcome:
          'Freer neck turning, calmer local ache, and noticeably easier reaching or lifting within 3–4 sessions.',
        sessionRhythm: '1–2 times weekly initially, then spaced out as comfort holds',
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
        expectedOutcome:
          'Fewer recurrent lower-back flare-ups and upright ease throughout work or household tasks.',
        sessionRhythm: 'Weekly 1-on-1 visits supported by a 5-minute daily home routine',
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
          'Gait rhythm refinement, ankle and hip responsiveness, visual-balance coordination, and safe sit-to-stand mechanics practiced beside supportive oak wall bars.',
        expectedOutcome:
          'Steadier balance, lower fall hesitation on uneven surfaces, and improved walking stamina.',
        sessionRhythm: '1–2 sessions weekly with progress check-ins every 3 weeks',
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
        expectedOutcome:
          'Predictable return of joint range and safe resumption of stairs, driving, and outdoor walks.',
        sessionRhythm: '2 sessions weekly during the first 4–6 post-surgical weeks',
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
        expectedOutcome:
          'Deep softening of jaw and sub-occipital tension, fewer migraine days, and steadier sleep.',
        sessionRhythm: 'Every 10–14 days to allow deep nervous-system integration',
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
        expectedOutcome:
          'Immediate sense of lightness in limbs, reduced localized swelling, and softer surgical scars.',
        sessionRhythm: 'Intensive 2x/week phases or monthly seasonal maintenance',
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
        expectedOutcome:
          'Release of chronic upper-back bracing and smoother elasticity across tendons and fascia.',
        sessionRhythm: 'Every 1–2 weeks, frequently paired with active physiotherapy',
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
          'Coordinated rib expansion work, subtle visceral mobility, and quiet vagal-calming guidance for adults balancing demanding work or caregiving.',
        expectedOutcome:
          'Deeper, unforced breathing, eased chest-wall tightness, and natural upright poise.',
        sessionRhythm: '3–5 sessions spaced 10 days apart with evening breath cues',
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
      'Healing rarely responds to rushed 20-minute appointments. We reserve unhurried private time, quiet rooms, and clinical continuity for every adult and senior in Minusio.',
    band1Eyebrow: 'Personal Continuity',
    band1Title: 'One dedicated therapist from first intake to steady recovery',
    band1Body:
      'You work consistently with the same practitioner who knows how your shoulder reacted last Tuesday, which sleeping position eases your neck, and when to shift from manual release to gentle strength.',
    band1BodySecond:
      'We never juggle simultaneous patients behind curtains or rotate therapists between appointments—every 50- or 60-minute hour belongs solely to your recovery.',
    band1Bullet1:
      'Recognized by basic Swiss health insurance (LAMal / KVG) with a physician’s prescription',
    band1Bullet2:
      'ASCA & RME / EMR certified for Craniosacral Therapy, Myofascial Release, and Holistic Care',
    band1ImageAlt:
      'Physiotherapist performing calm manual shoulder and neck mobilization at Studio Remorino',
    band2Eyebrow: 'Adults & Seniors Across Ticino',
    band2Title: 'Designed for easy arrival from Locarno, Ascona & Lugano',
    band2Body:
      'Whether you walk in from Minusio’s lakeside promenade or drive over Monte Ceneri from Lugano, our ground-floor practice removes friction before treatment even begins: step-free entry, reserved parking, and warm rooms.',
    band2BodySecond:
      'Many clients intentionally choose the 24-minute drive from Lugano to step away from crowded clinics and enjoy attentive care beside Lake Maggiore.',
    band2ImageAlt:
      'Physiotherapist guiding an older adult in gentle balance and posture alignment beside oak wall bars',
    stat1Label: 'Senior clients reporting steadier daily balance within 6 weeks',
    stat2Label: 'Individualized recovery plans guided in Minusio since 2018',
    stat3Label: 'Dedicated one-on-one session length without double booking',
    pillarsEyebrow: 'Three Method Pillars',
    pillarsTitle: 'Combining orthopedic precision with calm nervous-system care',
    pillarsDescription:
      'We avoid treating a stiff joint in isolation from how your whole body compensates. Three principles guide every visit.',
    pillars: [
      {
        number: '01',
        title: 'Whole-body assessment beyond the sore spot',
        body: 'Knee or neck pain often traces back to an altered walking pattern, an older scar, or months of protective bracing. We evaluate full movement before treating.',
      },
      {
        number: '02',
        title: 'Pacing that invites guarded muscles to let go',
        body: 'Forcing stiff tissue triggers reflex tension. Warmth, quiet pacing, and calibrated pressure allow your nervous system to soften resistance naturally.',
      },
      {
        number: '03',
        title: 'Autonomy through two or three sustainable habits',
        body: 'No overwhelming 20-exercise sheets: together we pick two or three realistic daily movements that fit naturally into your morning or evening.',
      },
    ],
    networkEyebrow: 'Medical Network & Space',
    networkTitle: 'Coordination across Ticino & sensory comfort in studio',
    networkDescription:
      'Consistent healing depends on clear medical communication as well as a space where your shoulders drop the moment you walk in.',
    networkCards: [
      {
        eyebrow: 'Physician Dialogue',
        title: 'Direct liaison with family doctors, orthopedists & hospitals',
        body: 'For post-surgical or complex care, we send concise progress updates to your physician or surgeon at EOC Locarno, Lugano, or private Ticino clinics.',
        points: [
          'Timely progress notes supporting LAMal prescription renewals',
          'Strict adherence to surgical weight-bearing and range guidelines',
          'Standardized Tariff 590 documentation for ASCA / EMR claims',
        ],
      },
      {
        eyebrow: 'Studio Environment',
        title: 'A ground-floor sanctuary crafted with natural textures',
        body: 'Warm oak, acoustic quiet, and natural daylight soften the clinical feel while upholding Swiss hygiene and ergonomic standards.',
        points: [
          'Wide heated natural-oak plinths dressed in breathable linen',
          'Sound-insulated private rooms facing Minusio’s quiet garden',
          'Step-free doorways suitable for walkers, canes, and wheelchairs',
        ],
      },
    ],
  },
  teamSection: {
    eyebrow: 'Your Care Team',
    title: 'Experienced hands, quiet presence',
    description:
      'Our three specialists collaborate closely under one roof in Minusio and communicate in Italian, German, French, and English.',
    focusLabel: 'Focus',
    specialtiesLabel: 'Specialties',
    languagesLabel: 'Languages',
    educationLabel: 'Education',
    scheduleLabel: 'In studio',
    bookWithPrefix: 'Book with',
    collaborationEyebrow: 'Shared Care Under One Roof',
    collaborationTitle: 'How our specialists collaborate on combined plans',
    collaborationDescription:
      'Working side by side in a small studio lets us consult informally and combine orthopedic physiotherapy with gentle holistic care whenever helpful.',
    collaborations: [
      {
        title: 'Manual Physiotherapy + Craniosacral Care',
        pair: 'Marco Fontana & Chiara Cattaneo',
        summary:
          'Effective for lingering neck pain, TMJ clenching, and tension headaches: joint mobilization restores mechanical space while craniosacral holds quiet muscular hyper-vigilance.',
      },
      {
        title: 'Post-Op Rehab + Manual Lymphatic Care',
        pair: 'Dr. Elena Bernasconi & Chiara Cattaneo',
        summary:
          'Following knee, hip, or shoulder procedures, alternating active mobility with gentle lymphatic decongestion clears swelling faster and eases active exercise.',
      },
      {
        title: 'Spine Posture + Diaphragmatic Breath',
        pair: 'Marco Fontana & Dr. Elena Bernasconi',
        summary:
          'For adults facing thoracic stiffness and stress-held breathing: spinal alignment pairs with gentle ribcage and diaphragm release.',
      },
    ],
    members: [
      {
        id: 'elena-bernasconi',
        name: 'Dr. Elena Bernasconi',
        role: 'Founder & Lead Physiotherapist',
        credentials: 'MSc Physiotherapy (SUPSI) · Specialized in Geriatric & Neuro-Orthopedic Rehab',
        education: 'Master of Science in Physiotherapy SUPSI Manno · CAS Geriatric Rehabilitation ZHAW Winterthur · Barral Visceral Manipulation',
        schedule: 'Monday – Friday (mornings & afternoons)',
        languages: 'Italian · German · French · English',
        experienceYears: '16 years in Ticino clinical practice',
        imageUrl: PRACTICE_IMAGES.elenaPortrait,
        imageAlt: 'Portrait of Dr. Elena Bernasconi, Lead Physiotherapist at Studio Remorino in Minusio',
        quote: '“When an older adult feels safe walking alone to the shops or along the lake again, their entire week opens up.”',
        bio: 'Before opening Studio Remorino in Minusio in 2018, Elena led outpatient rehabilitation units across Lugano and Locarno. She works especially closely with adults over 60 and post-surgical patients, believing that unhurried listening reveals half of every recovery path.',
        bioExtended:
          'She liaises regularly with Ticino orthopedic surgeons and geriatricians, integrating progressive gait and balance coaching with gentle diaphragm release after extended hospital stays.',
        specialties: ['Senior Mobility & Balance', 'Post-Operative Recovery', 'Breath & Visceral Ease'],
        featured: true,
      },
      {
        id: 'marco-fontana',
        name: 'Marco Fontana',
        role: 'Senior Manual Physiotherapist',
        credentials: 'BSc Physiotherapy · OMT Manual Therapy & Myofascial Practitioner',
        education: 'BSc Physiotherapy (SUPSI) · International Diploma Orthopaedic Manual Therapy OMT-svomp · ASCA Myofascial Release Certification',
        schedule: 'Monday, Tuesday, Thursday & Friday',
        languages: 'Italian · German · English',
        experienceYears: '12 years clinical practice',
        imageUrl: PRACTICE_IMAGES.marcoPortrait,
        imageAlt: 'Portrait of Marco Fontana, Senior Manual Physiotherapist',
        quote: '“Understanding clearly what is happening inside your shoulder or back removes half the tension before we even begin moving.”',
        bio: 'Marco combines precise orthopedic assessment with calm, measured hands-on mobilization. Patients commuting from Lugano appreciate his clear explanations and practical three-movement home routines.',
        bioExtended:
          'Having practiced across orthopedic clinics in Zurich and Ticino, he specializes in non-forceful fascial and articular methods for spinal care, plantar fasciitis, and rotator-cuff recovery.',
        specialties: ['Manual Physiotherapy', 'Spine & Posture Care', 'Myofascial Release'],
      },
      {
        id: 'chiara-cattaneo',
        name: 'Chiara Cattaneo',
        role: 'Holistic Bodyworker & Craniosacral Therapist',
        credentials: 'Dipl. Craniosacral Therapist (Cranio Suisse) · ASCA & EMR Registered',
        education: 'Swiss Federal Branch Certificate Complementary Therapy Craniosacral Method (Cranio Suisse) · Dr. Vodder Manual Lymphatic Drainage',
        schedule: 'Tuesday, Wednesday & Friday',
        languages: 'Italian · French · German',
        experienceYears: '18 years holistic practice',
        imageUrl: PRACTICE_IMAGES.chiaraPortrait,
        imageAlt: 'Portrait of Chiara Cattaneo, Craniosacral and Holistic Therapist',
        quote: '“Quietness during a session is never passive—it is the space where the nervous system finally sets down its guard.”',
        bio: 'Chiara brings quiet attentiveness to nervous-system exhaustion, migraines, and lymphatic congestion. Her sessions offer a calm refuge when firm physical manipulation feels overwhelming.',
        bioExtended:
          'She collaborates closely with our physiotherapists during delicate post-surgical healing and supports adults navigating tinnitus, jaw clenching, and chronic sleep disruption.',
        specialties: ['Craniosacral Therapy', 'Manual Lymphatic Care', 'Autonomic Recovery'],
      },
    ],
  },
  firstVisitSection: {
    eyebrow: 'Your First Visit',
    title: 'A calm 60-minute beginning, step by step',
    description:
      'Knowing what awaits helps the body settle before you arrive. Here is how your initial appointment unfolds in Minusio and how to prepare effortlessly.',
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
          'Rather than rushing straight to the treatment table, your therapist examines how you move, breathe, and distribute weight during ordinary tasks—standing up, turning your neck, or walking across the room. This prevents generic routines and pinpoints true root causes.',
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
          'We adjust plinth height, linen warmth, and pressure continuously with your feedback. Nothing is forced; every mobilization, fascial release, or craniosacral hold respects your tissue sensitivity.',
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
          'Book your next visit calmly on site or confirm via info@sititicino.ch.',
        ],
      },
    ],
    checklistEyebrow: 'Practical Checklist',
    checklistTitle: 'What to bring—and what is ready when you arrive',
    checklistDescription:
      'We keep paperwork effortless so your full appointment stays focused on your care.',
    checklistGroups: [
      {
        title: 'Please bring along',
        items: [
          'Doctor’s physiotherapy prescription (only required for LAMal / LAA insurance claims)',
          'Health insurance card plus any recent X-ray, MRI, or hospital discharge summaries',
          'Loose, comfortable everyday clothing (we provide all fresh linens and towels)',
        ],
      },
      {
        title: 'Prepared for you at the studio',
        items: [
          'Reserved patient parking directly outside our ground-floor entrance at Via Remorino 18',
          'Warm natural linen, heated cushions, and water or herbal tea in our quiet lounge',
          'Wide, threshold-free rooms suited for canes, walkers, wheelchairs, or accompanying family',
        ],
      },
    ],
    timelineEyebrow: 'Beyond Day One',
    timelineTitle: 'How progress unfolds over your first six weeks',
    timelineMilestones: [
      {
        phase: 'Week 1',
        title: 'Initial relief & comfortable daily mechanics',
        body: 'We calm acute tissue irritation and identify which everyday movements ease discomfort instead of triggering it.',
      },
      {
        phase: 'Week 3',
        title: 'Consolidation & active confidence',
        body: 'We re-measure joint range and balance, gradually weaving in gentle strengthening or breath pacing.',
      },
      {
        phase: 'Week 6',
        title: 'Independence & relapse prevention',
        body: 'Visits space out into a light maintenance rhythm with a concise physician summary upon request.',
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
    reassuranceEyebrow: 'After Sending',
    reassuranceTitle: 'How we arrange your first visit',
    reassuranceSteps: [
      {
        number: '01',
        title: 'Personal review within 1 working day',
        body: 'Every message sent to info@sititicino.ch is read by our clinical team to match you with the right practitioner.',
      },
      {
        number: '02',
        title: 'Choice of 2–3 unhurried slots',
        body: 'We suggest times aligned with your schedule as well as FART bus or SBB train connections from Locarno and Tenero.',
      },
      {
        number: '03',
        title: 'Clear arrival & insurance guidance',
        body: 'You receive exact details on reserved parking and LAMal or ASCA/RME reimbursement before leaving home.',
      },
    ],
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
  faqSection: {
    eyebrow: 'Common Questions',
    title: 'Practical clarity before you begin',
    description:
      'Answers to the questions adults and seniors ask most often ahead of their first appointment in Minusio.',
    items: [
      {
        question: 'How does basic LAMal insurance differ from ASCA / RME coverage?',
        answer:
          'With a physician’s prescription, manual physiotherapy, spinal care, post-operative rehabilitation, and senior mobility sessions are covered by Swiss basic health insurance (LAMal / KVG). Craniosacral therapy, myofascial release, and visceral breath work are covered by most complementary policies through our ASCA and RME / EMR recognition.',
      },
      {
        question: 'Is the practice wheelchair-accessible and is parking available?',
        answer:
          'Yes. The entire studio sits on the ground floor at Via Remorino 18 in Minusio, with step-free entry, wide doorways, and reserved patient parking directly outside the door.',
      },
      {
        question: 'What should I wear and bring to my first session?',
        answer:
          'Wear comfortable, loose-fitting clothing such as linen trousers or knitwear. For prescribed physiotherapy, please bring your doctor’s referral along with any recent radiology or surgical notes.',
      },
      {
        question: 'Can I reschedule an appointment if my plans change?',
        answer:
          'Of course. We kindly ask for 24 hours’ notice by writing to info@sititicino.ch so another patient may use the time.',
      },
      {
        question: 'Do you welcome patients travelling from Lugano?',
        answer:
          'Yes—many of our clients travel from Lugano and the Sottoceneri in roughly 24 minutes via Monte Ceneri and the Tenero exit, enjoying a calm setting beside Lake Maggiore.',
      },
    ],
  },
  vectorMap: {
    eyebrow: 'Location & Directions',
    title: 'Via Remorino 18 · Minusio',
    subtitle: 'Quiet ground-floor studio near the Lake Maggiore promenade',
    routes: [
      {
        id: 'locarno',
        label: 'From Locarno',
        duration: '6 min',
        description: 'Follow Via Verbano east toward Minusio and turn onto Via Remorino with step-free entrance parking.',
      },
      {
        id: 'lugano',
        label: 'From Lugano',
        duration: '24 min',
        description: 'Via A2 / Monte Ceneri – exit Tenero – then 5 minutes along the lakeshore into Minusio.',
      },
      {
        id: 'bus',
        label: 'FART Bus 311',
        duration: '2 min walk',
        description: 'Stop “Minusio, Remorino” every 15 minutes from Locarno SBB station on level ground.',
      },
    ],
    directionsCta: 'Open on external map',
    lakeLabel: 'Lake Maggiore',
    studioMarkerLabel: 'Studio Remorino',
  },
  portfolioBadge: {
    pillLabel: 'Demo · sititicino.ch',
    popoverTitle: 'sititicino.ch Portfolio Demo',
    popoverBody:
      'This website is a demonstration showcase from the sititicino.ch portfolio for healthcare and wellness practices in Ticino.',
    cta: 'Contact info@sititicino.ch',
    closeLabel: 'Close portfolio notice',
  },
};
