
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Calendar, Clock, User, FileText, MessageSquare, 
    Upload, Search, Activity, LogOut, UserCog, 
    X, Save, Trash2, Plus, ChevronRight, Eye, Siren
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { 
    getAppointments, getPatients, getReports, 
    updatePatient, uploadReport, deleteReport, 
    updateDoctorProfile, createPatient, createAppointment
} from '../api/apiService';
import { Appointment, Patient, Report } from '../types';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';
import DataTable from '../components/tables/DataTable';

const DoctorDashboard: React.FC = () => {
  const { user, logout, login } = useAuthStore();
  const navigate = useNavigate();
  
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeModal, setActiveModal] = useState<'none' | 'profile' | 'patients' | 'clinical' | 'appointments' | 'reports' | 'emergency'>('none');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  
  const [profileData, setProfileData] = useState({
      name: user?.name || '',
      specialization: 'Cardiology',
      password: ''
  });

  const [clinicalForm, setClinicalForm] = useState({
      diagnosis: '',
      status: 'Active' as any,
      newReportType: '',
      newReportResult: ''
  });

  const [emergencyForm, setEmergencyForm] = useState({
      name: '',
      age: '',
      gender: 'Male',
      complaint: ''
  });

  const fetchData = async () => {
    const [appts, pats, reps] = await Promise.all([
        getAppointments(), 
        getPatients(), 
        getReports()
    ]);
    setAppointments(appts);
    setPatients(pats);
    setReports(reps);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = () => {
      logout();
      navigate('/login');
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
          await updateDoctorProfile(user?.id || '', profileData);
          login({ ...user!, name: profileData.name });
          toast.success("Profile updated successfully");
          setActiveModal('none');
      } catch (err) {
          toast.error("Failed to update profile");
      }
  };

  const openClinicalModal = (patient: Patient) => {
      setSelectedPatient(patient);
      setClinicalForm({
          diagnosis: patient.diagnosis || '',
          status: patient.status,
          newReportType: '',
          newReportResult: ''
      });
      setActiveModal('clinical');
  };

  const handleUpdateClinical = async () => {
      if (!selectedPatient) return;
      try {
          const updated = await updatePatient(selectedPatient.id, {
              diagnosis: clinicalForm.diagnosis,
              status: clinicalForm.status
          });
          setPatients(prev => prev.map(p => p.id === updated.id ? updated : p));
          setSelectedPatient(updated); 
          toast.success("Patient clinical details updated");
      } catch (err) {
          toast.error("Update failed");
      }
  };

  const handleAddReport = async () => {
      if (!selectedPatient || !clinicalForm.newReportType || !clinicalForm.newReportResult) {
          toast.error("Please enter test type and result");
          return;
      }
      try {
          const newRep = await uploadReport({
              patientId: selectedPatient.id,
              patientName: selectedPatient.name,
              doctorName: user?.name || 'Dr. Assigned',
              date: new Date().toISOString().split('T')[0],
              type: clinicalForm.newReportType,
              result: clinicalForm.newReportResult
          });
          setReports(prev => [...prev, newRep]);
          setClinicalForm(prev => ({ ...prev, newReportType: '', newReportResult: '' }));
          toast.success("Report uploaded");
      } catch (err) {
          toast.error("Upload failed");
      }
  };

  const handleDeleteReport = async (id: string) => {
      if (window.confirm("Are you sure you want to remove this report?")) {
          await deleteReport(id);
          setReports(prev => prev.filter(r => r.id !== id));
          toast.success("Report removed");
      }
  };

  const handleEmergencySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!emergencyForm.name || !emergencyForm.complaint) {
        toast.error("Name and Complaint required");
        return;
    }

    const toastId = toast.loading("Creating emergency record...");

    try {
        // @ts-ignore
        const newPatient = await createPatient({
            name: emergencyForm.name,
            age: parseInt(emergencyForm.age) || 0,
            gender: emergencyForm.gender as any,
            contact: 'Emergency',
            doctor: user?.name || 'Emergency Doc',
            lastVisit: new Date().toISOString().split('T')[0],
            status: 'Critical',
            diagnosis: emergencyForm.complaint,
            password: 'temp'
        });

        await createAppointment({
            patientId: newPatient.id,
            patientName: newPatient.name,
            doctorId: user?.id || 'd1',
            doctorName: user?.name || 'Doctor',
            date: new Date().toISOString().split('T')[0],
            time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
            status: 'Scheduled',
            type: 'Emergency'
        });

        await fetchData();
        toast.dismiss(toastId);
        toast.success("Emergency Session Started!");
        setActiveModal('none');
        setEmergencyForm({ name: '', age: '', gender: 'Male', complaint: '' });
        openClinicalModal(newPatient);

    } catch (err) {
        toast.dismiss(toastId);
        toast.error("Failed to create emergency session");
    }
  };

  const myPatients = patients; 
  const myAppointments = appointments; 
  const todayAppointments = appointments.filter(a => a.date === new Date().toISOString().split('T')[0] || true).slice(0, 5); 

  if (loading) return <div className="p-10 text-slate-500 dark:text-white">Loading Dashboard...</div>;

  return (
    <motion.div 
      {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
      className="min-h-screen text-slate-900 dark:text-slate-200 font-sans pb-20 transition-colors duration-300"
    >
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
            <h1 className="text-3xl font-heading font-bold text-slate-900 dark:text-white tracking-tight">Doctor Dashboard</h1>
            <div className="flex items-center gap-2 mt-1">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">System Status: Online & Ready</p>
            </div>
        </div>
        <div className="flex gap-3">
            <button 
                onClick={() => setActiveModal('profile')}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-all shadow-sm"
            >
                <UserCog size={18} className="text-slate-500 dark:text-slate-400" /> My Profile
            </button>
            <button 
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-700 dark:text-slate-200 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 dark:hover:border-rose-500/20 transition-all shadow-sm"
            >
                <LogOut size={18} /> Logout
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         <div 
            onClick={() => setActiveModal('patients')}
            className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-cyan-400 dark:hover:border-cyan-700 cursor-pointer transition-all hover:-translate-y-1 shadow-sm hover:shadow-md dark:shadow-lg"
         >
            <div className="absolute right-0 top-0 p-6 opacity-5 dark:opacity-10 group-hover:scale-110 transition-transform text-slate-900 dark:text-white">
               <User size={64} />
            </div>
            <div className="relative z-10">
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">My Patients</p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{myPatients.length}</h3>
                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10 w-fit px-2 py-1 rounded-lg border border-cyan-100 dark:border-cyan-500/10">
                <Eye size={12} /> Manage Records
                </div>
            </div>
         </div>
         
         <div 
            onClick={() => setActiveModal('appointments')}
            className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-purple-400 dark:hover:border-purple-700 cursor-pointer transition-all hover:-translate-y-1 shadow-sm hover:shadow-md dark:shadow-lg"
         >
            <div className="absolute right-0 top-0 p-6 opacity-5 dark:opacity-10 group-hover:scale-110 transition-transform text-slate-900 dark:text-white">
               <Calendar size={64} />
            </div>
            <div className="relative z-10">
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Appointments</p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{myAppointments.length}</h3>
                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10 w-fit px-2 py-1 rounded-lg border border-purple-100 dark:border-purple-500/10">
                <Clock size={12} /> View Schedule
                </div>
            </div>
         </div>

         <div 
            onClick={() => setActiveModal('reports')}
            className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-blue-400 dark:hover:border-blue-700 cursor-pointer transition-all hover:-translate-y-1 shadow-sm hover:shadow-md dark:shadow-lg"
         >
            <div className="absolute right-0 top-0 p-6 opacity-5 dark:opacity-10 group-hover:scale-110 transition-transform text-slate-900 dark:text-white">
               <FileText size={64} />
            </div>
            <div className="relative z-10">
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Recent Reports</p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{reports.length}</h3>
                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 w-fit px-2 py-1 rounded-lg border border-blue-100 dark:border-blue-500/10">
                <Activity size={12} /> Check Labs
                </div>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md dark:shadow-lg">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2"><Calendar size={20} className="text-cyan-500"/> Today's Appointments</h3>
              <button onClick={() => setActiveModal('appointments')} className="text-sm text-cyan-600 dark:text-cyan-400 hover:underline font-medium">View All</button>
            </div>
            <div className="p-6 space-y-3">
              {todayAppointments.map((appt) => (
                <div key={appt.id} className="flex flex-col sm:flex-row items-center justify-between p-4 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-800 rounded-xl hover:border-cyan-400 dark:hover:border-cyan-500/30 transition-colors group">
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="px-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-lg text-cyan-600 dark:text-cyan-400 font-bold font-mono text-sm shadow-sm">
                       {appt.time}
                    </div>
                    <div className="flex items-center gap-3">
                       <img 
                         src={`https://ui-avatars.com/api/?name=${appt.patientName}&background=random`} 
                         alt={appt.patientName} 
                         className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 object-cover"
                       />
                       <div>
                          <h4 className="text-slate-900 dark:text-white font-semibold text-sm">{appt.patientName}</h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{appt.type}</p>
                       </div>
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-0 flex gap-2 w-full sm:w-auto">
                      <button 
                        onClick={() => {
                            const patient = patients.find(p => p.name === appt.patientName);
                            if (patient) openClinicalModal(patient);
                            else toast.error("Patient record not found");
                        }}
                        className="flex-1 sm:flex-none px-4 py-2 bg-white dark:bg-[#1E293B] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-sm font-medium rounded-lg hover:bg-cyan-600 hover:text-white hover:border-cyan-600 dark:hover:border-cyan-600 transition-all shadow-sm"
                      >
                         Consult
                      </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
              <div className="bg-gradient-to-br from-cyan-600 to-blue-600 rounded-2xl p-6 text-white shadow-lg shadow-cyan-500/20">
                  <div className="flex items-start justify-between">
                     <div>
                        <h3 className="font-bold text-lg mb-1">Emergency Consult?</h3>
                        <p className="text-cyan-100 text-sm mb-4 leading-relaxed">Start a quick session or create an emergency record immediately.</p>
                     </div>
                     <div className="p-2 bg-white/20 rounded-lg">
                        <Siren size={24} className="animate-pulse" />
                     </div>
                  </div>
                  <button 
                    onClick={() => setActiveModal('emergency')}
                    className="w-full py-3 bg-white text-cyan-700 font-bold rounded-xl hover:bg-cyan-50 transition-colors shadow-lg flex items-center justify-center gap-2"
                  >
                      Start New Session
                  </button>
              </div>

              <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm dark:shadow-lg">
                  <h3 className="font-bold text-slate-900 dark:text-white mb-4 text-lg">Pending Actions</h3>
                  <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-500/20 rounded-xl">
                          <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                          <p className="text-sm font-medium text-amber-700 dark:text-amber-200">3 Lab Reports to Review</p>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 rounded-xl">
                          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                          <p className="text-sm font-medium text-blue-700 dark:text-blue-200">2 Prescription Renewals</p>
                      </div>
                  </div>
              </div>
          </div>
      </div>

      <AnimatePresence>
        {activeModal === 'profile' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div 
                    {...({ initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.95 } } as any)}
                    className="w-full max-w-lg bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-6"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Edit Doctor Profile</h3>
                        <button onClick={() => setActiveModal('none')}><X className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"/></button>
                    </div>
                    <form onSubmit={handleUpdateProfile} className="space-y-4">
                        <div>
                            <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">Full Name</label>
                            <input 
                                type="text" 
                                value={profileData.name}
                                onChange={e => setProfileData({...profileData, name: e.target.value})}
                                className="w-full p-3 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">Specialization</label>
                            <input 
                                type="text" 
                                value={profileData.specialization}
                                onChange={e => setProfileData({...profileData, specialization: e.target.value})}
                                className="w-full p-3 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">New Password</label>
                            <input 
                                type="password" 
                                placeholder="Leave blank to keep current"
                                value={profileData.password}
                                onChange={e => setProfileData({...profileData, password: e.target.value})}
                                className="w-full p-3 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <button type="submit" className="w-full py-3 bg-cyan-600 text-white font-bold rounded-xl hover:bg-cyan-500 transition-colors mt-4 shadow-lg shadow-cyan-500/20">
                            Save Changes
                        </button>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeModal === 'emergency' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                 <motion.div 
                    {...({ initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.95 } } as any)}
                    className="w-full max-w-lg bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border-2 border-red-500 dark:border-red-500/50 p-6"
                >
                    <div className="flex items-center gap-3 mb-6 text-red-600 dark:text-red-500">
                        <div className="p-2 bg-red-100 dark:bg-red-500/20 rounded-full">
                            <Siren size={24} />
                        </div>
                        <h3 className="text-xl font-bold">Emergency Intake</h3>
                    </div>
                    
                    <form onSubmit={handleEmergencySubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Patient Name</label>
                                <input 
                                    type="text"
                                    required 
                                    className="w-full p-2 rounded-lg border border-slate-200 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white text-slate-900 outline-none focus:border-red-500"
                                    value={emergencyForm.name}
                                    onChange={e => setEmergencyForm({...emergencyForm, name: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Age</label>
                                <input 
                                    type="number"
                                    required
                                    className="w-full p-2 rounded-lg border border-slate-200 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white text-slate-900 outline-none focus:border-red-500"
                                    value={emergencyForm.age}
                                    onChange={e => setEmergencyForm({...emergencyForm, age: e.target.value})}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Gender</label>
                            <select 
                                className="w-full p-2 rounded-lg border border-slate-200 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white text-slate-900 outline-none focus:border-red-500"
                                value={emergencyForm.gender}
                                onChange={e => setEmergencyForm({...emergencyForm, gender: e.target.value})}
                            >
                                <option>Male</option>
                                <option>Female</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Chief Complaint / Symptoms</label>
                            <textarea 
                                required
                                rows={3}
                                className="w-full p-2 rounded-lg border border-slate-200 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white text-slate-900 outline-none focus:border-red-500"
                                value={emergencyForm.complaint}
                                onChange={e => setEmergencyForm({...emergencyForm, complaint: e.target.value})}
                                placeholder="e.g. Severe chest pain, difficulty breathing..."
                            />
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button type="button" onClick={() => setActiveModal('none')} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                Cancel
                            </button>
                            <button type="submit" className="flex-1 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 shadow-lg shadow-red-500/30 transition-colors">
                                Create Critical Record
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeModal === 'patients' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                 <motion.div 
                    {...({ initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.95 } } as any)}
                    className="w-full max-w-4xl bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-6 h-[80vh] flex flex-col"
                >
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">My Patients</h3>
                        <button onClick={() => setActiveModal('none')}><X className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"/></button>
                    </div>
                    <div className="flex-1 overflow-auto">
                        <DataTable<Patient>
                            columns={[
                                { key: 'name', label: 'Name', sortable: true },
                                { key: 'age', label: 'Age' },
                                { key: 'diagnosis', label: 'Diagnosis' },
                                { key: 'status', label: 'Status', render: (p) => (
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${p.status === 'Active' ? 'bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400' : 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400'}`}>{p.status}</span>
                                )}
                            ]}
                            data={patients}
                            searchKeys={['name', 'diagnosis']}
                            actions={(p) => (
                                <button onClick={() => openClinicalModal(p)} className="px-3 py-1 bg-cyan-100 text-cyan-600 dark:bg-cyan-600/20 dark:text-cyan-400 rounded hover:bg-cyan-600 hover:text-white text-xs font-bold transition-colors">
                                    Manage
                                </button>
                            )}
                        />
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeModal === 'clinical' && selectedPatient && (
             <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                 <motion.div 
                    {...({ initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.95 } } as any)}
                    className="w-full max-w-4xl bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-0 overflow-hidden flex flex-col max-h-[90vh]"
                >
                    <div className="p-6 bg-slate-50 dark:bg-[#0F1724] border-b border-slate-200 dark:border-slate-700 flex justify-between items-start">
                        <div className="flex items-center gap-4">
                             <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border-2 border-cyan-500 shadow-md">
                                <img src={`https://ui-avatars.com/api/?name=${selectedPatient.name}`} alt="Pat" className="w-full h-full object-cover"/>
                             </div>
                             <div>
                                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedPatient.name}</h3>
                                 <p className="text-slate-500 dark:text-slate-400 text-sm">{selectedPatient.gender}, {selectedPatient.age} Years • ID: #{selectedPatient.id}</p>
                             </div>
                        </div>
                        <button onClick={() => setActiveModal('none')}><X className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white" size={28}/></button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <h4 className="text-lg font-bold text-cyan-600 dark:text-cyan-400 border-b border-slate-200 dark:border-slate-700 pb-2">Clinical Status</h4>
                                <div>
                                    <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">Current Diagnosis</label>
                                    <textarea 
                                        rows={3}
                                        value={clinicalForm.diagnosis}
                                        onChange={e => setClinicalForm({...clinicalForm, diagnosis: e.target.value})}
                                        className="w-full p-3 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-cyan-500 outline-none shadow-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">Patient Status</label>
                                    <select 
                                        value={clinicalForm.status}
                                        onChange={e => setClinicalForm({...clinicalForm, status: e.target.value as any})}
                                        className="w-full p-3 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-cyan-500 outline-none shadow-sm"
                                    >
                                        <option value="Active">Active (Under Treatment)</option>
                                        <option value="Recovered">Recovered</option>
                                        <option value="Critical">Critical</option>
                                        <option value="Pending">Pending Evaluation</option>
                                    </select>
                                </div>
                                <button onClick={handleUpdateClinical} className="w-full px-6 py-3 bg-cyan-600 text-white rounded-xl font-bold hover:bg-cyan-500 shadow-lg shadow-cyan-500/20 transition-colors">
                                    Update Clinical Record
                                </button>
                            </div>

                            <div className="space-y-6">
                                <h4 className="text-lg font-bold text-purple-600 dark:text-purple-400 border-b border-slate-200 dark:border-slate-700 pb-2">Lab Reports</h4>
                                
                                <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                                    {reports.filter(r => r.patientId === selectedPatient.id).map(rep => (
                                        <div key={rep.id} className="flex justify-between items-center p-3 bg-slate-50 dark:bg-[#0F1724] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                            <div>
                                                <p className="text-slate-900 dark:text-white font-medium text-sm">{rep.type}</p>
                                                <p className="text-xs text-slate-500">{rep.date} • Result: <span className="text-slate-800 dark:text-white font-semibold">{rep.result}</span></p>
                                            </div>
                                            <button onClick={() => handleDeleteReport(rep.id)} className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-500/10 rounded-lg transition-colors">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    ))}
                                    {reports.filter(r => r.patientId === selectedPatient.id).length === 0 && (
                                        <p className="text-slate-500 text-sm italic">No reports uploaded yet.</p>
                                    )}
                                </div>

                                <div className="p-4 bg-slate-50 dark:bg-[#0F1724] rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
                                    <h5 className="text-sm font-bold text-slate-700 dark:text-slate-300">Add New Report</h5>
                                    <input 
                                        type="text" 
                                        placeholder="Test Type (e.g. Blood Test)"
                                        value={clinicalForm.newReportType}
                                        onChange={e => setClinicalForm({...clinicalForm, newReportType: e.target.value})}
                                        className="w-full p-2 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white text-sm outline-none focus:border-purple-500"
                                    />
                                    <input 
                                        type="text" 
                                        placeholder="Result (e.g. Normal)"
                                        value={clinicalForm.newReportResult}
                                        onChange={e => setClinicalForm({...clinicalForm, newReportResult: e.target.value})}
                                        className="w-full p-2 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white text-sm outline-none focus:border-purple-500"
                                    />
                                    <button onClick={handleAddReport} className="w-full py-2 bg-purple-100 dark:bg-purple-600/20 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-600/50 rounded-lg font-bold hover:bg-purple-600 hover:text-white transition-all flex items-center justify-center gap-2 text-sm">
                                        <Upload size={16} /> Upload Report
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
             </div>
        )}
      </AnimatePresence>

       <AnimatePresence>
        {(activeModal === 'appointments' || activeModal === 'reports') && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                 <motion.div 
                    {...({ initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.95 } } as any)}
                    className="w-full max-w-4xl bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-6 h-[80vh] flex flex-col"
                >
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{activeModal === 'appointments' ? 'Appointment Manager' : 'All Lab Reports'}</h3>
                        <button onClick={() => setActiveModal('none')}><X className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"/></button>
                    </div>
                    <div className="flex-1 overflow-auto">
                        {activeModal === 'appointments' ? (
                            <DataTable<Appointment>
                                columns={[
                                    { key: 'date', label: 'Date' },
                                    { key: 'time', label: 'Time' },
                                    { key: 'patientName', label: 'Patient' },
                                    { key: 'type', label: 'Type' },
                                    { key: 'status', label: 'Status' }
                                ]}
                                data={appointments}
                                searchKeys={['patientName']}
                            />
                        ) : (
                            <DataTable<Report>
                                columns={[
                                    { key: 'patientName', label: 'Patient' },
                                    { key: 'type', label: 'Test' },
                                    { key: 'date', label: 'Date' },
                                    { key: 'result', label: 'Result' }
                                ]}
                                data={reports}
                                searchKeys={['patientName', 'type']}
                            />
                        )}
                    </div>
                </motion.div>
            </div>
        )}
       </AnimatePresence>

    </motion.div>
  );
};

export default DoctorDashboard;
