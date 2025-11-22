import { Doctor } from '../types';

export const doctors: Doctor[] = [
  { id: 'd1', name: 'Dr. Asha Patel', specialization: 'Cardiologist', department: 'Cardiology', availability: ['Mon', 'Wed', 'Fri'], patientsCount: 120, rating: 4.8 },
  { id: 'd2', name: 'Dr. Rajesh Kumar', specialization: 'Neurologist', department: 'Neurology', availability: ['Tue', 'Thu'], patientsCount: 85, rating: 4.9 },
  { id: 'd3', name: 'Dr. Emily Chen', specialization: 'Pediatrician', department: 'Pediatrics', availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], patientsCount: 200, rating: 4.7 },
  { id: 'd4', name: 'Dr. Sarah Wilson', specialization: 'Orthopedic', department: 'Orthopedics', availability: ['Wed', 'Fri'], patientsCount: 95, rating: 4.6 },
  { id: 'd5', name: 'Dr. James Carter', specialization: 'Dermatologist', department: 'Dermatology', availability: ['Mon', 'Thu'], patientsCount: 78, rating: 4.8 },
  { id: 'd6', name: 'Dr. Olivia Brown', specialization: 'Gynecologist', department: 'Gynecology', availability: ['Tue', 'Fri'], patientsCount: 110, rating: 4.9 },
  { id: 'd7', name: 'Dr. William Lee', specialization: 'Oncologist', department: 'Oncology', availability: ['Mon', 'Wed'], patientsCount: 60, rating: 4.9 },
  { id: 'd8', name: 'Dr. Sophia Walker', specialization: 'Psychiatrist', department: 'Psychiatry', availability: ['Thu', 'Fri'], patientsCount: 90, rating: 4.7 },
  { id: 'd9', name: 'Dr. Michael Hall', specialization: 'General Surgeon', department: 'Surgery', availability: ['Mon', 'Tue', 'Wed'], patientsCount: 130, rating: 4.8 },
  { id: 'd10', name: 'Dr. Isabella Young', specialization: 'ENT Specialist', department: 'ENT', availability: ['Tue', 'Thu', 'Fri'], patientsCount: 88, rating: 4.6 },
  // Filling up to 20 with generated variations
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `d${11 + i}`,
    name: `Dr. Mock Person ${i + 1}`,
    specialization: 'General Practitioner',
    department: 'General',
    availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    patientsCount: 50 + i * 5,
    rating: 4.5
  }))
];