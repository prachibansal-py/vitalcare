export type PageId =
  | 'home'
  | 'dashboard'
  | 'symptom-checker'
  | 'appointment'
  | 'mental-health'
  | 'health-records'
  | 'emergency'
  | 'contact'
  | 'enroll';

export interface PatientProfile {
  name: string;
  age: string;
  phone: string;
  collegeId: string;
  gender: 'Male' | 'Female' | 'Other';
  problem: string;
  enrolledAt: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  qualification: string;
  experience: string;
  availability: string;
  room: string;
  image: string;
  bio: string;
}

export interface Appointment {
  id: string;
  tokenNumber: string;
  patientName: string;
  collegeId: string;
  phone: string;
  date: string;
  doctorName: string;
  doctorSpecialty: string;
  problem: string;
  bookedAt: string;
}

export interface HealthRecord {
  id: string;
  recordedAt: string;
  bp: string;
  sugar: string;
  weight: string;
  allergy: string;
  medicine: string;
}

export interface MoodEntry {
  id: string;
  mood: 'Calm' | 'Okay' | 'Stressed' | 'Anxious' | 'Overwhelmed';
  note: string;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  conditionTitle?: string;
  detectedLanguage?: string;
}
