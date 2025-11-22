import React from 'react';

export type Role = 'Admin' | 'Doctor' | 'Patient';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  phone?: string;
  bio?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contact: string;
  doctor: string;
  lastVisit: string;
  status: 'Active' | 'Recovered' | 'Critical' | 'Pending';
  diagnosis?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  department: string;
  availability: string[]; // e.g., ["Mon", "Wed"]
  patientsCount: number;
  rating: number;
  imgUrl?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  type: 'Consultation' | 'Checkup' | 'Emergency';
}

export interface Report {
  id: string;
  patientId: string;
  patientName: string;
  type: string;
  date: string;
  result: string;
  doctorName: string;
  fileUrl?: string;
}

export interface Payment {
  id: string;
  patientId: string;
  patientName: string;
  amount: number;
  date: string;
  service: string;
  status: 'Paid' | 'Pending' | 'Failed';
  method: 'Card' | 'Cash' | 'Insurance';
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderRole: Role;
  text: string;
  timestamp: number;
}

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
}