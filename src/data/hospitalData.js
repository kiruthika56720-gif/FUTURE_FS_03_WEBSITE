export const HOSPITAL_INFO = {
  name: 'Rasi Hospital',
  category: 'Multi-speciality Hospital',
  address: 'No. 565/573, T.H. Road, Chennai – 21, Tamil Nadu, India.',
  shortAddress: 'T.H. Road, Chennai – 21, Tamil Nadu',
  availability: 'Open 24 Hours',
  rating: {
    score: '3.5/5',
    reviews: 79,
  },
  phone: '04425955994',
  phoneDisplay: '044-25955994',
  email: 'rasi.hospital@gmail.com',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Services', href: '#services' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Appointment', href: '#appointment' },
  { label: 'Contact', href: '#contact' },
];

export const DOCTORS = [
  {
    id: 'dr-prasath',
    name: 'Dr. S. Prasath',
    qualification: 'M.D., D.V.',
    speciality: 'General Physician',
    timing: '11:00 AM – 2:00 PM and 10:30 PM',
    timingNote: 'Complete evening schedule to be confirmed.',
    confirmed: true,
    accent: 'primary',
    optionLabel: 'Dr. S. Prasath',
    consultationType: 'General Physician',
  },
  {
    id: 'dr-vinoth-kumar',
    name: 'Dr. R. Vinoth Kumar',
    qualification: 'M.B.B.S., D.C.H.',
    speciality: 'Child Specialist',
    timing: '7:00 PM – 9:00 PM',
    timingNote: null,
    confirmed: true,
    accent: 'teal',
    optionLabel: 'Dr. R. Vinoth Kumar',
    consultationType: 'Child Specialist',
  },
  {
    id: 'dr-rajkumar',
    name: 'Dr. R. Rajkumar',
    qualification: null,
    speciality: null,
    timing: null,
    timingNote: 'Speciality, qualifications, and consultation schedule to be confirmed.',
    confirmed: false,
    accent: 'secondary',
    optionLabel: null,
    consultationType: 'Other Doctor Consultation',
  },
];

export const SERVICES = [
  {
    id: 'general-physician',
    title: 'General Physician Consultation',
    description:
      'Comprehensive primary medical consultations for adults and individuals seeking timely evaluation and guidance.',
    icon: 'stethoscope',
    points: [
      'General medical consultations.',
      'Initial assessment of common health concerns.',
      'Medical guidance and health advice.',
      'Consultation for general illnesses.',
      'Follow-up consultations.',
    ],
  },
  {
    id: 'child-healthcare',
    title: 'Child Healthcare & Paediatric Consultation',
    description:
      'Dedicated medical attention for infants, children, and parents seeking attentive paediatric consultation.',
    icon: 'baby',
    points: [
      'Child health consultations.',
      'General paediatric medical assessment.',
      "Medical guidance for children's health concerns.",
      'Child health monitoring and follow-up consultations.',
      'Healthcare guidance for parents.',
    ],
  },
  {
    id: 'additional-consultation',
    title: 'Additional Medical Consultation',
    description:
      'Access to additional doctor consultations based on practitioner availability and scheduling.',
    icon: 'calendar',
    points: [
      'Other doctor consultation, subject to availability.',
      'Contact the hospital to confirm consultation details.',
    ],
  },
];

export const FACILITIES = [
  {
    id: 'parking',
    title: 'Wheelchair-Accessible Car Parking',
    category: 'Accessibility',
    icon: 'parking',
  },
  {
    id: 'entrance',
    title: 'Wheelchair-Accessible Entrance',
    category: 'Accessibility',
    icon: 'accessibility',
  },
  {
    id: 'consultation-areas',
    title: 'Dedicated Doctor Consultation Areas',
    category: 'Patient Care',
    icon: 'door',
  },
  {
    id: 'general-consultation',
    title: 'General Physician Consultation',
    category: 'Consultations',
    icon: 'stethoscope',
  },
  {
    id: 'child-consultation',
    title: 'Child Specialist Consultation',
    category: 'Consultations',
    icon: 'baby',
  },
  {
    id: 'credit-card',
    title: 'Credit Card Payments',
    category: 'Payment Options',
    icon: 'creditCard',
  },
  {
    id: 'debit-card',
    title: 'Debit Card Payments',
    category: 'Payment Options',
    icon: 'wallet',
  },
  {
    id: 'nfc-payments',
    title: 'NFC Mobile Payments',
    category: 'Payment Options',
    icon: 'smartphone',
  },
];

export const CONSULTATION_TYPES = [
  'General Physician',
  'Child Specialist',
  'Other Doctor Consultation',
];

export const DOCTOR_OPTIONS = [
  'Dr. S. Prasath',
  'Dr. R. Vinoth Kumar',
  'Other Doctor – Subject to Availability',
];
