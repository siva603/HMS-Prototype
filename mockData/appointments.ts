import { Appointment } from '../types';

export const appointments: Appointment[] = [
  { id: 'a1', patientId: '1', patientName: 'John Doe', doctorId: 'd1', doctorName: 'Dr. Asha Patel', date: '2025-11-15', time: '09:00', status: 'Scheduled', type: 'Consultation' },
  { id: 'a2', patientId: '2', patientName: 'Alicia Grey', doctorId: 'd2', doctorName: 'Dr. Rajesh Kumar', date: '2025-11-15', time: '10:30', status: 'Scheduled', type: 'Checkup' },
  { id: 'a3', patientId: '3', patientName: 'Robert Fox', doctorId: 'd3', doctorName: 'Dr. Emily Chen', date: '2025-11-14', time: '11:00', status: 'Completed', type: 'Emergency' },
  { id: 'a4', patientId: '4', patientName: 'Maria Garcia', doctorId: 'd4', doctorName: 'Dr. Sarah Wilson', date: '2025-11-16', time: '09:30', status: 'Scheduled', type: 'Consultation' },
  { id: 'a5', patientId: '5', patientName: 'David Smith', doctorId: 'd1', doctorName: 'Dr. Asha Patel', date: '2025-11-16', time: '14:00', status: 'Scheduled', type: 'Checkup' },
  { id: 'a6', patientId: '6', patientName: 'James Wilson', doctorId: 'd2', doctorName: 'Dr. Rajesh Kumar', date: '2025-11-14', time: '15:30', status: 'Completed', type: 'Consultation' },
  { id: 'a7', patientId: '7', patientName: 'Patricia Brown', doctorId: 'd3', doctorName: 'Dr. Emily Chen', date: '2025-11-17', time: '08:30', status: 'Scheduled', type: 'Checkup' },
  { id: 'a8', patientId: '8', patientName: 'Michael Davis', doctorId: 'd4', doctorName: 'Dr. Sarah Wilson', date: '2025-11-13', time: '12:00', status: 'Cancelled', type: 'Consultation' },
  { id: 'a9', patientId: '9', patientName: 'Jennifer Miller', doctorId: 'd1', doctorName: 'Dr. Asha Patel', date: '2025-11-18', time: '10:00', status: 'Scheduled', type: 'Checkup' },
  { id: 'a10', patientId: '10', patientName: 'William Moore', doctorId: 'd2', doctorName: 'Dr. Rajesh Kumar', date: '2025-11-18', time: '11:30', status: 'Scheduled', type: 'Emergency' },
  // Generate more to reach 20+
  ...Array.from({ length: 12 }).map((_, i) => ({
    id: `a${11 + i}`,
    patientId: `${11 + i}`,
    patientName: `Mock Patient ${i + 1}`,
    doctorId: 'd3',
    doctorName: 'Dr. Emily Chen',
    date: '2025-11-20',
    time: '14:00',
    status: i % 3 === 0 ? 'Completed' : 'Scheduled',
    type: 'Consultation'
  } as Appointment))
];