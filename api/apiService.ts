
import { patients } from '../mockData/patients';
import { doctors } from '../mockData/doctors';
import { appointments } from '../mockData/appointments';
import { reports } from '../mockData/reports';
import { Patient, Doctor, Appointment, Report, User, Payment } from '../types';

// Simulate latency
const randomDelay = () => 200 + Math.random() * 400;

// In-memory mutable stores for the session
let currentPatients = [...patients];
let currentDoctors = [...doctors];
let currentAppointments = [...appointments];
let currentReports = [...reports];

// Mock Payments
let currentPayments: Payment[] = [
  { id: 'pay1', patientId: '1', patientName: 'John Doe', amount: 150, date: '2025-11-15', service: 'Consultation', status: 'Paid', method: 'Card' },
  { id: 'pay2', patientId: '2', patientName: 'Alicia Grey', amount: 200, date: '2025-11-15', service: 'X-Ray', status: 'Paid', method: 'Insurance' },
  { id: 'pay3', patientId: '3', patientName: 'Robert Fox', amount: 500, date: '2025-11-14', service: 'Emergency Care', status: 'Pending', method: 'Insurance' },
  { id: 'pay4', patientId: '4', patientName: 'Maria Garcia', amount: 120, date: '2025-11-16', service: 'Checkup', status: 'Paid', method: 'Cash' },
  { id: 'pay5', patientId: '5', patientName: 'David Smith', amount: 150, date: '2025-11-16', service: 'Consultation', status: 'Failed', method: 'Card' },
  { id: 'pay6', patientId: '6', patientName: 'James Wilson', amount: 80, date: '2025-11-14', service: 'Follow-up', status: 'Paid', method: 'Cash' },
  { id: 'pay7', patientId: '7', patientName: 'Patricia Brown', amount: 300, date: '2025-11-17', service: 'MRI Scan', status: 'Pending', method: 'Insurance' },
  { id: 'pay8', patientId: '1', patientName: 'John Doe', amount: 50, date: '2025-10-12', service: 'Blood Test', status: 'Paid', method: 'Card' },
  // Generate more payments
  ...Array.from({ length: 15 }).map((_, i) => ({
    id: `pay${10 + i}`,
    patientId: `${i}`,
    patientName: `Patient ${i + 1}`,
    amount: Math.floor(Math.random() * 400) + 50,
    date: '2025-11-01',
    service: 'General Checkup',
    status: Math.random() > 0.2 ? 'Paid' : 'Pending',
    method: Math.random() > 0.5 ? 'Card' : 'Cash'
  } as Payment))
];

// Mock Admins for management
let currentAdmins: User[] = [
  { id: 'admin1', name: 'Admin User', email: 'admin@example.com', role: 'Admin', avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0D9488&color=fff', phone: '555-0199', bio: 'Head Administrator' },
  { id: 'admin2', name: 'System Manager', email: 'manager@example.com', role: 'Admin', avatar: 'https://ui-avatars.com/api/?name=System+Manager&background=0D9488&color=fff' }
];

// --- Patients ---
export const getPatients = (): Promise<Patient[]> => 
  new Promise(res => setTimeout(() => res([...currentPatients]), randomDelay()));

export const createPatient = (data: Omit<Patient, 'id'> & { password?: string }): Promise<Patient> =>
  new Promise(res => setTimeout(() => {
    const newPatient = { ...data, id: Math.random().toString(36).substr(2, 9) };
    delete (newPatient as any).password; // Don't store mock password in plain object in memory
    currentPatients.unshift(newPatient);
    res(newPatient);
  }, randomDelay()));

export const updatePatient = (id: string, data: Partial<Patient>): Promise<Patient> =>
  new Promise(res => setTimeout(() => {
    const index = currentPatients.findIndex(p => p.id === id);
    if (index !== -1) {
      currentPatients[index] = { ...currentPatients[index], ...data };
      res(currentPatients[index]);
    } else {
      throw new Error("Patient not found");
    }
  }, randomDelay()));

export const deletePatient = (id: string): Promise<void> =>
  new Promise(res => setTimeout(() => {
    currentPatients = currentPatients.filter(p => p.id !== id);
    res();
  }, randomDelay()));

// --- Doctors ---
export const getDoctors = (): Promise<Doctor[]> => 
  new Promise(res => setTimeout(() => res([...currentDoctors]), randomDelay()));

export const createDoctor = (data: Omit<Doctor, 'id' | 'rating' | 'patientsCount'> & { password?: string }): Promise<Doctor> =>
  new Promise(res => setTimeout(() => {
    const newDoctor: Doctor = { 
      ...data, 
      id: Math.random().toString(36).substr(2, 9),
      rating: 5.0,
      patientsCount: 0
    };
    delete (newDoctor as any).password;
    currentDoctors.unshift(newDoctor);
    res(newDoctor);
  }, randomDelay()));

export const updateDoctor = (id: string, data: Partial<Doctor>): Promise<Doctor> =>
  new Promise(res => setTimeout(() => {
    const index = currentDoctors.findIndex(d => d.id === id);
    if (index !== -1) {
      currentDoctors[index] = { ...currentDoctors[index], ...data };
      res(currentDoctors[index]);
    }
  }, randomDelay()));

export const updateDoctorProfile = (id: string, data: Partial<Doctor> & { password?: string }): Promise<Doctor> =>
    new Promise(res => setTimeout(() => {
      // In a real app, we'd find by User ID, here we just mock updating the first matching doctor or creating a mock response
      const index = currentDoctors.findIndex(d => d.name.includes(id) || true); 
      if (index !== -1) {
          const { password, ...docData } = data;
          currentDoctors[index] = { ...currentDoctors[index], ...docData };
          res(currentDoctors[index]);
      } else {
          // Fallback for mock session
          res({ ...currentDoctors[0], ...data });
      }
    }, randomDelay()));

export const deleteDoctor = (id: string): Promise<void> =>
  new Promise(res => setTimeout(() => {
    currentDoctors = currentDoctors.filter(d => d.id !== id);
    res();
  }, randomDelay()));

// --- Admins ---
export const getAdmins = (): Promise<User[]> =>
  new Promise(res => setTimeout(() => res([...currentAdmins]), randomDelay()));

export const createAdmin = (data: { name: string, email: string, password?: string }): Promise<User> =>
  new Promise(res => setTimeout(() => {
    const newAdmin: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: data.name,
      email: data.email,
      role: 'Admin',
      avatar: `https://ui-avatars.com/api/?name=${data.name}&background=0D9488&color=fff`
    };
    currentAdmins.push(newAdmin);
    res(newAdmin);
  }, randomDelay()));

export const updateAdminProfile = (id: string, data: Partial<User> & { password?: string }): Promise<User> =>
    new Promise(res => setTimeout(() => {
        const index = currentAdmins.findIndex(a => a.id === id);
        if (index !== -1) {
            const { password, ...userData } = data;
            currentAdmins[index] = { ...currentAdmins[index], ...userData };
            res(currentAdmins[index]);
        } else {
             res({ ...currentAdmins[0], ...data } as User);
        }
    }, randomDelay()));

export const deleteAdmin = (id: string): Promise<void> =>
  new Promise(res => setTimeout(() => {
    currentAdmins = currentAdmins.filter(a => a.id !== id);
    res();
  }, randomDelay()));


// --- Appointments ---
export const getAppointments = (): Promise<Appointment[]> => 
  new Promise(res => setTimeout(() => res([...currentAppointments]), randomDelay()));

export const createAppointment = (data: Omit<Appointment, 'id'>): Promise<Appointment> =>
  new Promise(res => setTimeout(() => {
    const newAppt = { ...data, id: Math.random().toString(36).substr(2, 9) };
    currentAppointments.push(newAppt);
    res(newAppt);
  }, randomDelay()));

export const updateAppointment = (id: string, data: Partial<Appointment>): Promise<Appointment> =>
  new Promise(res => setTimeout(() => {
    const index = currentAppointments.findIndex(a => a.id === id);
    if (index !== -1) {
      currentAppointments[index] = { ...currentAppointments[index], ...data };
      res(currentAppointments[index]);
    }
  }, randomDelay()));

export const cancelAppointment = (id: string): Promise<void> =>
  new Promise(res => setTimeout(() => {
    const index = currentAppointments.findIndex(a => a.id === id);
    if (index !== -1) {
      currentAppointments[index].status = 'Cancelled';
    }
    res();
  }, randomDelay()));

export const deleteAppointment = (id: string): Promise<void> =>
    new Promise(res => setTimeout(() => {
      currentAppointments = currentAppointments.filter(a => a.id !== id);
      res();
    }, randomDelay()));

// --- Reports ---
export const getReports = (): Promise<Report[]> => 
  new Promise(res => setTimeout(() => res([...currentReports]), randomDelay()));

export const uploadReport = (data: Omit<Report, 'id'>): Promise<Report> =>
  new Promise(res => setTimeout(() => {
    const newReport = { ...data, id: Math.random().toString(36).substr(2, 9) };
    currentReports.push(newReport);
    res(newReport);
  }, randomDelay()));

export const deleteReport = (id: string): Promise<void> =>
    new Promise(res => setTimeout(() => {
        currentReports = currentReports.filter(r => r.id !== id);
        res();
    }, randomDelay()));

// --- Payments ---
export const getPayments = (): Promise<Payment[]> =>
    new Promise(res => setTimeout(() => res([...currentPayments]), randomDelay()));
