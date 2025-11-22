import { Report } from '../types';

export const reports: Report[] = [
  { id: 'r1', patientId: '1', patientName: 'John Doe', type: 'Blood Test', date: '2025-10-12', result: 'Normal', doctorName: 'Dr. Asha Patel' },
  { id: 'r2', patientId: '2', patientName: 'Alicia Grey', type: 'X-Ray', date: '2025-11-01', result: 'Fracture Detected', doctorName: 'Dr. Rajesh Kumar' },
  { id: 'r3', patientId: '3', patientName: 'Robert Fox', type: 'MRI Scan', date: '2025-09-15', result: 'Clear', doctorName: 'Dr. Emily Chen' },
  { id: 'r4', patientId: '4', patientName: 'Maria Garcia', type: 'Urine Test', date: '2025-10-20', result: 'Infection', doctorName: 'Dr. Sarah Wilson' },
  { id: 'r5', patientId: '5', patientName: 'David Smith', type: 'Blood Pressure', date: '2025-11-05', result: 'High', doctorName: 'Dr. Asha Patel' },
  // More reports
  ...Array.from({ length: 15 }).map((_, i) => ({
    id: `r${6 + i}`,
    patientId: `${6 + i}`,
    patientName: `Patient ${6 + i}`,
    type: i % 2 === 0 ? 'Blood Test' : 'CT Scan',
    date: '2025-11-01',
    result: 'Normal',
    doctorName: 'Dr. Emily Chen'
  }))
];