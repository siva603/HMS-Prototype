import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout';
import PublicLayout from './components/layout/PublicLayout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import AdminDashboard from './pages/AdminDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import Appointments from './pages/Appointments';
import Reports from './pages/Reports';
import Chat from './pages/Chat';
import Patients from './pages/Patients';
import Doctors from './pages/Doctors';
import Admins from './pages/Admins';
import Settings from './pages/Settings';
import Features from './pages/Features';
import About from './pages/About';
import Contact from './pages/Contact';
import { useAuthStore } from './stores/authStore';
import ThemeController from './components/ThemeController';

const ProtectedRoute = ({ children, roles }: React.PropsWithChildren<{ roles?: string[] }>) => {
  const { isAuthenticated, user } = useAuthStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (roles && user && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" />;
  }

  return <>{children}</>;
};

const RoleRedirect = () => {
  const { user } = useAuthStore();
  if (!user) return <Navigate to="/login" />;
  return <Navigate to={`/dashboard/${user.role.toLowerCase()}`} />;
};

const App: React.FC = () => {
  return (
    <Router>
      <ThemeController />
      <Toaster position="top-right" toastOptions={{
        className: 'dark:bg-slate-800 dark:text-white',
        style: { borderRadius: '12px' }
      }} />
      
      <Routes>
        {/* Public Routes using Public Layout */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/features" element={<Features />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Standalone Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Protected Dashboard Routes using Sidebar Layout */}
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="dashboard" element={<RoleRedirect />} />
          
          {/* Role Specific Dashboards */}
          <Route path="dashboard/admin" element={<AdminDashboard />} />
          <Route path="dashboard/doctor" element={<DoctorDashboard />} />
          <Route path="dashboard/patient" element={<PatientDashboard />} />
          
          <Route path="appointments" element={<Appointments />} />
          <Route path="reports" element={<Reports />} />
          <Route path="chat" element={<Chat />} />
          
          <Route path="patients" element={<ProtectedRoute roles={['Admin', 'Doctor']}><Patients /></ProtectedRoute>} />
          <Route path="doctors" element={<ProtectedRoute roles={['Admin']}><Doctors /></ProtectedRoute>} />
          <Route path="admins" element={<ProtectedRoute roles={['Admin']}><Admins /></ProtectedRoute>} />
          
          {/* Dashboard versions of info pages */}
          <Route path="dashboard/features" element={<Features />} />
          <Route path="dashboard/about" element={<About />} />
          <Route path="dashboard/contact" element={<Contact />} />
          
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;