// ─── Application-wide constants ──────────────────────────────

export const APP_NAME = 'EduJade';
export const APP_TAGLINE = 'Your Gateway to Smarter Learning';

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const ROLES = {
  ADMIN: 'admin',
  STUDENT: 'student',
};

export const ORDER_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded',
};

export const NOTE_TYPES = {
  FREE: 'free',
  PAID: 'paid',
};

export const COURSE_TYPES = {
  FREE: 'free',
  PAID: 'paid',
};

export const SUBJECTS = [
  // School Subjects
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'History',
  'Geography',
  'Computer Science',
  'Economics',
  'Accountancy',
  // Anna University Engineering Subjects
  'Engineering Mathematics',
  'Engineering Physics',
  'Engineering Chemistry',
  'Engineering Graphics',
  'Basic Civil Engineering',
  'Basic Electrical Engineering',
  'Basic Electronics Engineering',
  'C Programming',
  'Data Structures',
  'Object Oriented Programming',
  'Database Management Systems',
  'Operating Systems',
  'Computer Networks',
  'Theory of Computation',
  'Compiler Design',
  'Software Engineering',
  'Artificial Intelligence',
  'Machine Learning',
  'Digital Signal Processing',
  'VLSI Design',
  'Microprocessors',
  'Thermodynamics',
  'Fluid Mechanics',
  'Strength of Materials',
  'Engineering Mechanics',
  'Circuit Theory',
  'Signals and Systems',
  'Control Systems',
  'Power Systems',
  'Structural Analysis',
  'Environmental Engineering',
];

export const CLASSES = [
  // School Classes
  '6', '7', '8', '9', '10', '11', '12',
  // Anna University BE Semesters
  'BE Sem 1', 'BE Sem 2', 'BE Sem 3', 'BE Sem 4',
  'BE Sem 5', 'BE Sem 6', 'BE Sem 7', 'BE Sem 8',
  // Anna University ME Semesters
  'ME Sem 1', 'ME Sem 2', 'ME Sem 3', 'ME Sem 4',
];

// Mapping of Classes / Semesters to their specific Subjects
export const CLASS_SUBJECT_MAP = {
  '6': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History', 'Geography', 'Computer Science'],
  '7': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History', 'Geography', 'Computer Science'],
  '8': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History', 'Geography', 'Computer Science'],
  '9': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History', 'Geography', 'Computer Science'],
  '10': ['Physics', 'Mathematics', 'Chemistry', 'Biology', 'English', 'History', 'Geography', 'Computer Science'],
  '11': ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science', 'Economics', 'Accountancy', 'English'],
  '12': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Economics', 'Accountancy', 'English'],
  
  // BE Engineering Semesters
  'BE Sem 1': ['Engineering Mathematics', 'Engineering Physics', 'Engineering Chemistry', 'Engineering Graphics', 'Basic Electrical Engineering', 'C Programming'],
  'BE Sem 2': ['Engineering Mathematics II', 'Engineering Physics II', 'Basic Civil Engineering', 'Basic Electronics Engineering', 'C Programming', 'Data Structures'],
  'BE Sem 3': ['Data Structures', 'Object Oriented Programming', 'Digital Logic Circuits', 'Discrete Mathematics', 'Environmental Engineering'],
  'BE Sem 4': ['Operating Systems', 'Database Management Systems', 'Theory of Computation', 'Computer Architecture', 'Engineering Mechanics'],
  'BE Sem 5': ['Computer Networks', 'Compiler Design', 'Software Engineering', 'Microprocessors', 'Signals and Systems'],
  'BE Sem 6': ['Artificial Intelligence', 'Machine Learning', 'Digital Signal Processing', 'VLSI Design', 'Web Technology'],
  'BE Sem 7': ['Cloud Computing', 'Cyber Security', 'Deep Learning', 'Internet of Things', 'Thermodynamics'],
  'BE Sem 8': ['Project Work', 'Professional Ethics', 'Blockchain', 'Fluid Mechanics'],

  // ME Engineering Semesters
  'ME Sem 1': ['Advanced Data Structures', 'Advanced Computer Architecture', 'Research Methodology', 'Advanced Operating Systems'],
  'ME Sem 2': ['Deep Learning', 'Cloud Computing Architecture', 'Network Security', 'Big Data Analytics'],
  'ME Sem 3': ['Elective Subjects', 'Thesis Work Phase 1'],
  'ME Sem 4': ['Thesis Work Phase 2'],
};

export const getSubjectsForClass = (className) => {
  if (!className) return SUBJECTS;
  return CLASS_SUBJECT_MAP[className] || SUBJECTS;
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
};

export const RAZORPAY_CURRENCY = 'INR';

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Notes', path: '/notes' },
  { label: 'Tuition', path: '/tuition' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const STUDENT_NAV = [
  { label: 'Dashboard', path: '/student/dashboard', icon: '🏠' },
  { label: 'My Library', path: '/student/library', icon: '📚' },
  { label: 'My Courses', path: '/tuition/my-courses', icon: '🎥' },
  { label: 'Orders', path: '/student/orders', icon: '📦' },
  { label: 'Payments', path: '/student/payments', icon: '💳' },
  { label: 'Profile', path: '/student/profile', icon: '👤' },
];

export const ADMIN_NAV = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: '📊' },
  { label: 'Students', path: '/admin/students', icon: '👥' },
  { label: 'Notes', path: '/admin/notes', icon: '📝' },
  { label: 'Courses', path: '/admin/courses', icon: '🎓' },
  { label: 'Orders', path: '/admin/orders', icon: '📦' },
  { label: 'Payments', path: '/admin/payments', icon: '💰' },
  { label: 'Users', path: '/admin/users', icon: '👤' },
];
