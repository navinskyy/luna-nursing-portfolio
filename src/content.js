// All portfolio content lives here. Source of truth: LUNA CV.pdf.
// Edit this file to update text; section components read from it.

export const profile = {
  name: 'Reaell Dwayne A. Luna',
  nameLines: ['Reaell Dwayne', 'A. Luna'],
  initials: 'R.D.A. Luna',
  role: 'Nursing Student',
  roleSecondary: 'Aspiring Healthcare Professional',
  headline: ['Learning to care.', 'Growing to make a difference.'],
  intro:
    'I’m a BS Nursing student at Chinese General Hospital Colleges in Manila. My clinical rotations span eight care settings, from the neuro ICU to the delivery room. Through them I’m building the fundamentals of patient-centered nursing care.',
  status: 'Student nurse · BSN, 2023 – present',
  location: 'Quezon City, Metro Manila',
  phone: '+63 936 609 2833',
  phoneHref: 'tel:+639366092833',
  email: 'dwaynereaell@gmail.com',
};

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'clinical', label: 'Clinical' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'research', label: 'Research' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  lede:
    'I’m learning nursing the way it’s practiced: one assessment, one care plan, and one patient at a time.',
  paragraphs: [
    'I’m currently completing my BS in Nursing at Chinese General Hospital Colleges in Manila. My clinical rotations have taken me through the medical-surgical ward and the neurological ICU, telemetry, the obstetric and pediatric wards, the delivery and operating rooms, a mental health care setting, and long-term geriatric care.',
    'Each setting asked something different of me: careful assessment, close monitoring, clear documentation, sterile technique, and therapeutic communication. Across all of them, the constant has been compassionate, patient-centered care.',
    'I’ve been named a Dean’s Lister in each of my academic years so far, and I’ve taken part in research on HIV awareness among Grade 11 students in Quezon City. I’m committed to continuing to learn, in the classroom and at the bedside.',
  ],
  facts: [
    { label: 'Program', value: 'BS in Nursing' },
    { label: 'School', value: 'Chinese General Hospital Colleges, Manila' },
    { label: 'Enrolled', value: '2023 – Present' },
    { label: 'Standing', value: 'Dean’s Lister' },
    { label: 'Clinical areas', value: 'Eight rotations' },
    { label: 'Based in', value: 'Quezon City' },
  ],
};

// Clinical areas exactly as listed in the CV. Order follows the CV, not a dated chronology.
export const clinical = [
  {
    area: 'Medical-Surgical Ward',
    tag: 'Adult acute & chronic care',
    icon: 'clipboard',
    summary:
      'Patient assessment, vital signs monitoring, medication administration, nursing care plans, documentation, and management of patients with various acute and chronic conditions.',
    focus: ['Patient assessment', 'Vital signs', 'Medication administration', 'Care plans', 'Documentation'],
  },
  {
    area: 'Neurological Intensive Care Unit',
    tag: 'Critical care',
    icon: 'pupil',
    summary:
      'Neurological assessment, close patient monitoring, critical care nursing, determined neurological status changes, and management of patients requiring intensive care.',
    focus: ['Neurological assessment', 'Close monitoring', 'Critical care nursing', 'Neuro status changes'],
  },
  {
    area: 'Telemetry',
    tag: 'Cardiac monitoring',
    icon: 'ecg',
    summary:
      'Cardiac monitoring, vital signs assessment, rhythm observation, and nursing care for patients requiring continuous cardiac monitoring.',
    focus: ['Cardiac monitoring', 'Vital signs assessment', 'Rhythm observation'],
  },
  {
    area: 'Obstetrics and Pediatric Ward',
    tag: 'Maternal & child health',
    icon: 'family',
    summary:
      'Maternal, postpartum, pediatric, and family-centered nursing care; patient assessment and health teaching.',
    focus: ['Maternal & postpartum care', 'Pediatric care', 'Family-centered care', 'Health teaching'],
  },
  {
    area: 'Delivery Room',
    tag: 'Labor & delivery',
    icon: 'newborn',
    summary:
      'Exposure to labor and delivery, maternal and newborn care, aseptic technique, and delivery-room preparation.',
    focus: ['Labor & delivery exposure', 'Newborn care', 'Aseptic technique', 'DR preparation'],
  },
  {
    area: 'Operating Room',
    tag: 'Perioperative',
    icon: 'lamp',
    summary:
      'Perioperative nursing exposure, surgical asepsis, sterile technique, OR preparation, and scrub nurse and circulating nurse responsibilities.',
    focus: ['Perioperative exposure', 'Surgical asepsis', 'Sterile technique', 'Scrub & circulating roles'],
  },
  {
    area: 'Jose Fabella Center',
    tag: 'Mental health',
    icon: 'dialogue',
    summary:
      'Mental status examination, therapeutic communication, psychiatric nursing care, behavioral observation, and therapeutic activities.',
    focus: ['Mental status examination', 'Therapeutic communication', 'Behavioral observation'],
  },
  {
    area: 'Hospicio De San Jose',
    tag: 'Geriatric & long-term care',
    icon: 'home',
    summary:
      'Long-term geriatric care, activities of daily living, patient comfort, health promotion, and compassionate patient-centered care.',
    focus: ['Geriatric care', 'Activities of daily living', 'Patient comfort', 'Health promotion'],
  },
];

export const education = [
  {
    school: 'Chinese General Hospital Colleges',
    campus: 'Manila',
    city: 'Manila City',
    program: 'BS in Nursing',
    years: '2023 – Present',
    honorsLabel: 'Dean’s Lister',
    honors: ['First Semester, A.Y. 2023–2024', 'A.Y. 2024–2025', 'A.Y. 2025–2026'],
  },
  {
    school: 'Manila Central University',
    campus: 'Caloocan',
    city: 'Caloocan City',
    program: 'Science, Technology, Engineering, and Mathematics (STEM) Strand',
    years: '2021 – 2023',
    honorsLabel: 'With Honors',
    honors: ['A.Y. 2021–2022', 'A.Y. 2022–2023'],
  },
];

// Skill text mirrors the CV. `exposure: true` keeps the CV's own qualifier visible.
export const skills = [
  {
    group: 'Assessment & Monitoring',
    icon: 'stethoscope',
    items: [
      { name: 'Nursing assessment & vital signs monitoring' },
      { name: 'ECG monitoring', exposure: true },
      { name: 'Oxygen / respiratory care' },
    ],
  },
  {
    group: 'Treatment & Procedures',
    icon: 'syringe',
    items: [
      { name: 'Medication administration' },
      { name: 'IV therapy', exposure: true },
      { name: 'Basic wound care' },
      { name: 'Infection prevention & sterile technique' },
    ],
  },
  {
    group: 'Communication & Planning',
    icon: 'dialogue',
    items: [
      { name: 'Nursing care planning & documentation' },
      { name: 'Therapeutic communication & mental status examination (MSE)' },
      { name: 'Patient education' },
    ],
  },
  {
    group: 'Specialty Areas',
    icon: 'family',
    items: [{ name: 'Perioperative & maternal-child nursing' }],
  },
];

export const research = {
  focus: 'HIV awareness among Grade 11 students in Quezon City',
  description:
    'Research experience involving HIV awareness among Grade 11 students in Quezon City, including assessment of knowledge regarding transmission, prevention, and risk factors.',
  keywords: ['Transmission', 'Prevention', 'Risk factors'],
  academic: ['Academic case studies', 'Nursing care plans', 'Health education', 'Clinical presentations'],
};

export const contact = {
  heading: 'Thank you for reading.',
  message:
    'I welcome conversations about clinical learning, nursing, and compassionate patient care. Email is the best way to reach me.',
};
