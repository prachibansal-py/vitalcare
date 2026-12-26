import { Doctor } from '../types';

export const DOCTORS: Doctor[] = [
  {
    id: 'anjali-sharma',
    name: 'Dr. Anjali Sharma',
    specialty: 'General Physician',
    qualification: 'MBBS, MD (Internal Medicine)',
    experience: '11 Years Experience',
    availability: 'Mon–Sat · 9:00 AM – 4:00 PM',
    room: 'Clinic Wing A · Room 102',
    image: '/src/assets/images/doctor_anjali_sharma_1797353925111.jpg',
    bio: 'Primary care specialist focusing on acute fevers, seasonal infections, digestive disorders, and preventive campus health screenings.',
  },
  {
    id: 'rohan-verma',
    name: 'Dr. Rohan Verma',
    specialty: 'Mental Health',
    qualification: 'MBBS, MD (Psychiatry & Behavioural Care)',
    experience: '9 Years Experience',
    availability: 'Mon–Fri · 10:00 AM – 6:00 PM',
    room: 'Wellness Suite · Room 204',
    image: '/src/assets/images/doctor_rohan_verma_1797353925345.jpg',
    bio: 'Student counselling and stress management specialist helping learners navigate exam anxiety, sleep disruption, and emotional burnout.',
  },
  {
    id: 'neha-singh',
    name: 'Dr. Neha Singh',
    specialty: 'Skin',
    qualification: 'MBBS, DDVL (Dermatology)',
    experience: '8 Years Experience',
    availability: 'Tue, Thu, Sat · 10:00 AM – 3:00 PM',
    room: 'Clinic Wing B · Room 108',
    image: '/src/assets/images/doctor_neha_singh_1797353925047.jpg',
    bio: 'Clinical dermatologist treating acne, hostel water hair fall, seasonal skin allergies, fungal infections, and eczema.',
  },
  {
    id: 'amit-kumar',
    name: 'Dr. Amit Kumar',
    specialty: 'Orthopedic',
    qualification: 'MBBS, MS (Orthopedics)',
    experience: '13 Years Experience',
    availability: 'Mon, Wed, Fri · 11:00 AM – 5:00 PM',
    room: 'Rehab Block · Room 105',
    image: '/src/assets/images/doctor_amit_kumar_1797353923716.jpg',
    bio: 'Sports injury and musculoskeletal specialist managing sprains, neck stiffness, posture-related back pain, and joint recovery.',
  },
  {
    id: 'priya-gupta',
    name: 'Dr. Priya Gupta',
    specialty: 'Gynecologist',
    qualification: 'MBBS, MS (Obstetrics & Gynecology)',
    experience: '10 Years Experience',
    availability: 'Mon–Sat · 9:30 AM – 2:30 PM',
    room: 'Women Care Wing · Room 110',
    image: '/src/assets/images/doctor_priya_gupta_1797353926543.jpg',
    bio: 'Dedicated women health physician supporting menstrual wellness, PCOS management, anemia care, and confidential reproductive guidance.',
  },
];

export const CAMPUS_SERVICES = [
  {
    number: '01',
    title: 'General OPD & Fever Clinic',
    description:
      'Same-day campus physician consultations for viral fever, cold, stomach infections, and routine health checkups.',
    targetPage: 'appointment' as const,
    actionLabel: 'Book OPD Token',
  },
  {
    number: '02',
    title: 'Instant Symptom Triage',
    description:
      'Structured body-part symptom analysis with clear causes, self-care guidance, and clinical urgency levels.',
    targetPage: 'symptom-checker' as const,
    actionLabel: 'Check Symptoms',
  },
  {
    number: '03',
    title: 'Mental Wellness & Counselling',
    description:
      'Confidential stress assessments, guided 4-4-4 breathing exercises, and private sessions with Dr. Rohan Verma.',
    targetPage: 'mental-health' as const,
    actionLabel: 'Open Wellness Hub',
  },
  {
    number: '04',
    title: 'Digital Vitals & Health Records',
    description:
      'Keep blood pressure, blood sugar, allergies, weight, and ongoing prescriptions organized in one secure campus log.',
    targetPage: 'health-records' as const,
    actionLabel: 'Manage Records',
  },
  {
    number: '05',
    title: '24/7 Campus Emergency SOS',
    description:
      'One-tap SOS alert with direct access to Ambulance 108, College Clinic - 0121-XXXXXX, and Women Helpline 1091.',
    targetPage: 'emergency' as const,
    actionLabel: 'Emergency Center',
  },
  {
    number: '06',
    title: 'VitalCare AI Health Assistant',
    description:
      'Zero-delay WhatsApp-style medical guide responding in English, Hindi, or Hinglish for over 80 health conditions.',
    targetPage: 'enroll' as const,
    actionLabel: 'Enroll & Chat',
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Enroll with Your College ID',
    detail: 'Register once using your name, college ID, phone number, and primary concern to unlock personalized care.',
  },
  {
    step: '02',
    title: 'Check Symptoms or Ask VitalCare AI',
    detail: 'Use the interactive Symptom Checker or message VitalCare AI for immediate home remedies and warning signs.',
  },
  {
    step: '03',
    title: 'Book a Specialist Token',
    detail: 'Select one of five campus doctors and receive an instant queue token number without waiting in line.',
  },
  {
    step: '04',
    title: 'Track Vitals & Follow-Ups',
    detail: 'Log daily water intake, sleep, steps, BMI, blood pressure, and blood sugar inside your campus dashboard.',
  },
];

export const STUDENT_REVIEWS = [
  {
    name: 'Aarav Chaudhary',
    program: 'B.Tech Computer Science, 3rd Year',
    quote:
      'Before VitalCare, I used to miss morning lectures waiting in line at the clinic. Now I check my fever symptoms, get a token with Dr. Anjali Sharma in seconds, and walk in right on time.',
  },
  {
    name: 'Meera Nair',
    program: 'MBA Healthcare & Operations, 2nd Year',
    quote:
      'During end-semester exams my sleep schedule collapsed. The 4-4-4 breathing tool and a quick counselling session booked with Dr. Rohan Verma helped me get back on track within a week.',
  },
  {
    name: 'Ritika Deshmukh',
    program: 'B.Sc Biotechnology, 2nd Year',
    quote:
      'Having VitalCare AI answer in clear Hinglish and English at 2 AM when I had severe acidity gave me immediate comfort and told me exactly what to eat and avoid.',
  },
];

export interface SymptomOption {
  id: string;
  label: string;
  result: string;
  cause: string;
  advice: string;
  urgency: 'Routine Care' | 'See Campus Doctor Today' | 'Urgent / Emergency';
  recommendedDoctor: string;
}

export interface BodyPartCategory {
  id: string;
  name: string;
  symptoms: SymptomOption[];
}

export const SYMPTOM_CATEGORIES: BodyPartCategory[] = [
  {
    id: 'head',
    name: 'Head & Mind',
    symptoms: [
      {
        id: 'tension-headache',
        label: 'Throbbing or tight forehead headache',
        result: 'Tension Headache / Screen Fatigue',
        cause: 'Prolonged screen exposure, dehydration, skipped meals, or exam stress causing scalp muscle tightness.',
        advice: 'Drink 2 glasses of water, rest eyes away from screens for 30 minutes, and apply a cool compress on the forehead.',
        urgency: 'Routine Care',
        recommendedDoctor: 'Dr. Anjali Sharma',
      },
      {
        id: 'migraine-one-side',
        label: 'One-sided severe headache with light sensitivity',
        result: 'Acute Migraine Episode',
        cause: 'Neurovascular sensitivity triggered by bright lights, skipped meals, loud noise, or sleep irregularity.',
        advice: 'Rest in a dark quiet room, stay hydrated, and consult a physician if attacks recur weekly.',
        urgency: 'See Campus Doctor Today',
        recommendedDoctor: 'Dr. Anjali Sharma',
      },
      {
        id: 'insomnia-stress',
        label: 'Racing thoughts & inability to fall asleep',
        result: 'Stress-Induced Insomnia / Anxiety',
        cause: 'Elevated cortisol from academic pressure, late-night caffeine, or irregular circadian schedule.',
        advice: 'Practice 4-4-4 box breathing for 5 minutes, stop screens 45 minutes before bed, and talk to a campus counsellor.',
        urgency: 'Routine Care',
        recommendedDoctor: 'Dr. Rohan Verma',
      },
    ],
  },
  {
    id: 'ent',
    name: 'Eyes, Ears & Throat',
    symptoms: [
      {
        id: 'sore-throat',
        label: 'Scratchy, painful throat when swallowing',
        result: 'Acute Pharyngitis / Tonsillitis',
        cause: 'Viral upper respiratory infection, cold air exposure, or bacterial throat inflammation.',
        advice: 'Gargle with warm salt water 3 times daily, sip warm ginger-tulsi water, and avoid chilled drinks.',
        urgency: 'Routine Care',
        recommendedDoctor: 'Dr. Anjali Sharma',
      },
      {
        id: 'red-itchy-eyes',
        label: 'Redness, watering, and sticky eye discharge',
        result: 'Conjunctivitis / Allergic Eye Irritation',
        cause: 'Bacterial/viral eye infection or dust allergy irritating the conjunctival membrane.',
        advice: 'Do not rub eyes, wash hands frequently, avoid sharing towels, and visit the clinic for sterile eye drops.',
        urgency: 'See Campus Doctor Today',
        recommendedDoctor: 'Dr. Anjali Sharma',
      },
      {
        id: 'ear-ache',
        label: 'Sharp earache or muffled hearing',
        result: 'Otitis Media / Ear Canal Inflammation',
        cause: 'Fluid buildup behind the eardrum after a cold or trapped moisture in the ear canal.',
        advice: 'Keep the ear dry, do not insert cotton buds, apply a warm external cloth, and get an otoscopy check.',
        urgency: 'See Campus Doctor Today',
        recommendedDoctor: 'Dr. Anjali Sharma',
      },
    ],
  },
  {
    id: 'chest',
    name: 'Chest & Breathing',
    symptoms: [
      {
        id: 'dry-cough',
        label: 'Persistent cough & nasal congestion',
        result: 'Upper Respiratory Viral Infection / Bronchitis',
        cause: 'Seasonal rhinovirus or dust irritation inflaming the nasal passage and airways.',
        advice: 'Take steam inhalation twice daily, drink warm fluids with honey, and wear a mask around classmates.',
        urgency: 'Routine Care',
        recommendedDoctor: 'Dr. Anjali Sharma',
      },
      {
        id: 'wheezing-breath',
        label: 'Shortness of breath or wheezing sound',
        result: 'Bronchial Spasm / Possible Asthma Flare',
        cause: 'Airway narrowing triggered by dust, cold air, exercise, or allergens.',
        advice: 'Sit upright, loosen tight clothing, use prescribed inhaler if available, and seek immediate medical care.',
        urgency: 'Urgent / Emergency',
        recommendedDoctor: 'Dr. Anjali Sharma',
      },
      {
        id: 'crushing-chest-pain',
        label: 'Sudden heavy chest tightness spreading to arm/jaw',
        result: 'Acute Cardiac / Pulmonary Warning',
        cause: 'Potential reduced blood flow to heart muscle or acute cardiopulmonary emergency.',
        advice: 'Stop all physical activity immediately and trigger Emergency SOS or call Ambulance 108.',
        urgency: 'Urgent / Emergency',
        recommendedDoctor: 'Dr. Anjali Sharma',
      },
    ],
  },
  {
    id: 'stomach',
    name: 'Stomach & Digestion',
    symptoms: [
      {
        id: 'acidity-burning',
        label: 'Upper stomach burning & sour burps',
        result: 'Gastritis / Acid Reflux (Acidity)',
        cause: 'Excess stomach acid irritation from spicy hostel food, late-night meals, or long gaps between meals.',
        advice: 'Sip cold milk or coconut water, eat small bland meals, and avoid lying down for 2 hours after eating.',
        urgency: 'Routine Care',
        recommendedDoctor: 'Dr. Anjali Sharma',
      },
      {
        id: 'cramps-diarrhea',
        label: 'Watery stools, cramps & nausea',
        result: 'Acute Gastroenteritis / Food Poisoning',
        cause: 'Contaminated food or water introducing bacteria or viruses to the digestive tract.',
        advice: 'Start ORS sips immediately after every stool, eat plain khichdi/banana, and avoid dairy or oily foods.',
        urgency: 'See Campus Doctor Today',
        recommendedDoctor: 'Dr. Anjali Sharma',
      },
      {
        id: 'sharp-right-pain',
        label: 'Severe lower-right abdominal pain with fever',
        result: 'Possible Appendicitis / Acute Abdomen',
        cause: 'Inflammation of the appendix or internal organ requiring surgical evaluation.',
        advice: 'Do not eat or take painkillers before examination; visit the campus emergency room immediately.',
        urgency: 'Urgent / Emergency',
        recommendedDoctor: 'Dr. Anjali Sharma',
      },
    ],
  },
  {
    id: 'skin',
    name: 'Skin & Hair',
    symptoms: [
      {
        id: 'acne-breakout',
        label: 'Painful facial pimples or oily breakouts',
        result: 'Acne Vulgaris',
        cause: 'Blocked pores from excess sebum, stress hormones, and sweat/dust accumulation.',
        advice: 'Wash face twice daily with gentle salicylic cleanser, never pop pimples, and use non-comedogenic sunscreen.',
        urgency: 'Routine Care',
        recommendedDoctor: 'Dr. Neha Singh',
      },
      {
        id: 'itchy-rash',
        label: 'Red itchy patches or ring-shaped rash',
        result: 'Contact Dermatitis / Fungal Tinea Infection',
        cause: 'Allergic reaction to fabric/soap or superficial fungal growth in warm humid skin folds.',
        advice: 'Keep skin dry and breathable, wear loose cotton clothes, avoid steroid creams without prescription, and see dermatology.',
        urgency: 'See Campus Doctor Today',
        recommendedDoctor: 'Dr. Neha Singh',
      },
    ],
  },
  {
    id: 'ortho',
    name: 'Bones, Joints & Back',
    symptoms: [
      {
        id: 'ankle-sprain',
        label: 'Twisted ankle with swelling & pain on walking',
        result: 'Ligament Sprain / Soft Tissue Strain',
        cause: 'Sudden inversion twist during sports or stairs stretching the ankle ligaments.',
        advice: 'Follow R.I.C.E. (Rest, Ice 15 min, Compression wrap, Elevation) and get an orthopedic check to rule out hairline fracture.',
        urgency: 'See Campus Doctor Today',
        recommendedDoctor: 'Dr. Amit Kumar',
      },
      {
        id: 'neck-back-stiffness',
        label: 'Lower back or neck stiffness after study sessions',
        result: 'Postural Muscle Strain',
        cause: 'Hunched laptop posture or unsupportive hostel mattress straining paraspinal muscles.',
        advice: 'Take 5-minute stretch breaks every 45 minutes, apply warm compress, and adjust screen to eye level.',
        urgency: 'Routine Care',
        recommendedDoctor: 'Dr. Amit Kumar',
      },
    ],
  },
  {
    id: 'general',
    name: 'General & Fever',
    symptoms: [
      {
        id: 'high-fever-chills',
        label: 'High fever (>101°F) with body ache & chills',
        result: 'Acute Viral Fever / Dengue-Typhoid Screening Needed',
        cause: 'Systemic immune response to viral or vector-borne infection (e.g., influenza, dengue, or typhoid).',
        advice: 'Rest completely, drink 3L+ fluids/ORS, sponge forehead with lukewarm water, and visit clinic if fever crosses 48 hours.',
        urgency: 'See Campus Doctor Today',
        recommendedDoctor: 'Dr. Anjali Sharma',
      },
      {
        id: 'fatigue-dizziness',
        label: 'Constant tiredness, pale nails & dizziness',
        result: 'Possible Iron-Deficiency Anemia / Vitamin B12-D3 Low',
        cause: 'Inadequate nutritional intake, skipped hostel meals, or heavy menstrual blood loss.',
        advice: 'Request a CBC hemoglobin and vitamin test, add spinach, dates, jaggery, and citrus fruits to meals.',
        urgency: 'See Campus Doctor Today',
        recommendedDoctor: 'Dr. Anjali Sharma',
      },
    ],
  },
  {
    id: 'womens',
    name: "Women's & Urinary Health",
    symptoms: [
      {
        id: 'period-cramps-irregular',
        label: 'Severe menstrual cramps or delayed cycles',
        result: 'Dysmenorrhea / Hormonal Cycle Irregularity (PCOS Screen)',
        cause: 'Uterine prostaglandin contractions or hormonal imbalance from stress/PCOS.',
        advice: 'Use a warm heating pad on the lower abdomen, stay hydrated, and schedule a confidential gynecology review.',
        urgency: 'Routine Care',
        recommendedDoctor: 'Dr. Priya Gupta',
      },
      {
        id: 'uti-burning',
        label: 'Burning sensation & frequent urge to urinate',
        result: 'Urinary Tract Infection (UTI)',
        cause: 'Bacterial entry into the urinary tract often worsened by low water intake or holding urine.',
        advice: 'Drink plenty of water immediately, maintain hygiene, and see a doctor today for targeted antibiotic course.',
        urgency: 'See Campus Doctor Today',
        recommendedDoctor: 'Dr. Priya Gupta',
      },
    ],
  },
];

export const STRESS_QUIZ_QUESTIONS = [
  'Over the past 7 days, how often have you felt overwhelmed by coursework or deadlines?',
  'Have you had trouble falling asleep or waking up rested in the past week?',
  'How often do you feel restless, tense, or unable to switch off overthinking?',
  'Have headaches, stomach upset, or shoulder tightness bothered you during study hours?',
  'How difficult has it been to stay focused on lectures or daily routines?',
];

export const MOTIVATION_QUOTES = [
  {
    quote: 'Rest is not falling behind. A calm, well-rested mind solves in one hour what an exhausted mind struggles with all night.',
    author: 'VitalCare Campus Wellness Desk',
  },
  {
    quote: 'You do not have to solve the entire semester today. Take one breath, complete one small step, and drink a glass of water.',
    author: 'Dr. Rohan Verma, Campus Mental Health',
  },
  {
    quote: 'Asking for help is a sign of clinical wisdom, not weakness. Your campus doctors and counsellors are always in your corner.',
    author: 'VitalCare Care Team',
  },
  {
    quote: 'Consistency beats intensity: seven hours of sleep, balanced meals, and a 20-minute walk protect your grades better than panic.',
    author: 'VitalCare Preventive Medicine',
  },
];

export const DAILY_HEALTH_TIPS = [
  'Drink 500ml of water within 20 minutes of waking up to restore overnight hydration and sharpen morning lecture focus.',
  'Follow the 20-20-20 rule during screen study: every 20 minutes, look 20 feet away for 20 seconds to prevent eye strain headaches.',
  'Avoid lying flat immediately after hostel dinner; wait at least 90 minutes to prevent midnight acidity and reflux.',
  'Include one vitamin C fruit (amla, orange, or lemon water) with iron-rich meals to double natural iron absorption.',
  'Wash pillowcases once a week and avoid touching your face between classes to reduce acne flare-ups.',
];
