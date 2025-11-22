
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, FileText, MessageSquare, Activity, User, LogOut, UserCog, X, Save, Clock, CheckCircle, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getAppointments, getReports, updatePatient, updateAppointment } from '../api/apiService';
import { Appointment, Report, Patient } from '../types';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

const PatientDashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const { user, login, logout } = useAuthStore();
  const navigate = useNavigate();

  const [activeModal, setActiveModal] = useState<'none' | 'profile' | 'reschedule' | 'notifications'>('none');
  
  const [rescheduleData, setRescheduleData] = useState({
      appointmentId: '',
      date: '',
      time: ''
  });

  const [profileData, setProfileData] = useState({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      password: ''
  });

  const fetchData = async () => {
    if (!user) return;
    const [appts, reps] = await Promise.all([getAppointments(), getReports()]);
    setAppointments(appts.filter(a => a.patientName === user.name || a.patientId === user.id));
    setReports(reps.filter(r => r.patientName === user.name || r.patientId === user.id));
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const handleLogout = () => {
      logout();
      navigate('/login');
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
          const updatedUser = { ...user!, name: profileData.name, email: profileData.email, phone: profileData.phone };
          login(updatedUser);
          
          if (user?.id) {
            try {
                await updatePatient(user.id, { 
                    name: profileData.name, 
                    contact: profileData.phone 
                });
            } catch (e) {}
          }

          toast.success("Profile updated successfully");
          setActiveModal('none');
      } catch (err) {
          toast.error("Failed to update profile");
      }
  };

  const openReschedule = (appt: Appointment) => {
      setRescheduleData({
          appointmentId: appt.id,
          date: appt.date,
          time: appt.time
      });
      setActiveModal('reschedule');
  };

  const handleRescheduleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!rescheduleData.date || !rescheduleData.time) {
          toast.error("Please select date and time");
          return;
      }

      try {
          await updateAppointment(rescheduleData.appointmentId, {
              date: rescheduleData.date,
              time: rescheduleData.time,
              status: 'Scheduled'
          });
          toast.success("Appointment rescheduled successfully");
          fetchData();
          setActiveModal('none');
      } catch (err) {
          toast.error("Failed to reschedule");
      }
  };

  const upcomingAppointment = appointments
    .filter(a => a.status === 'Scheduled')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

  return (
    <motion.div 
      {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
      className="min-h-screen space-y-8 pb-20 font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300"
    >
      <div className="flex flex-col sm:flex-row justify-between items-end gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold text-slate-900 dark:text-white tracking-tight">Patient Portal</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Manage your health journey</p>
          </div>
          <div className="flex gap-3">
            <button 
                onClick={() => setActiveModal('profile')}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-all shadow-sm hover:shadow-md"
            >
                <UserCog size={18} className="text-slate-500 dark:text-slate-400" /> My Profile
            </button>
            <button 
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-700 dark:text-slate-200 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 dark:hover:border-rose-500/20 transition-all shadow-sm hover:shadow-md"
            >
                <LogOut size={18} /> Logout
            </button>
          </div>
      </div>

      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl p-8 text-white shadow-lg shadow-cyan-500/20 relative overflow-hidden">
        <div className="relative z-10">
            <h1 className="text-3xl font-heading font-bold mb-2">Hello, {user?.name}</h1>
            <p className="text-cyan-50 text-lg font-medium opacity-90">Welcome back to your health dashboard.</p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/medical-icons.png')]"></div>
        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div onClick={() => navigate('/appointments')} className="cursor-pointer group bg-white dark:bg-[#1E293B] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md dark:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-700">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl ring-1 ring-blue-100 dark:ring-blue-500/20">
                    <Calendar size={24} />
                </div>
                <span className="text-3xl font-bold text-slate-900 dark:text-white">{appointments.length}</span>
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">Appointments</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">View schedule</p>
        </div>

        <div onClick={() => navigate('/reports')} className="cursor-pointer group bg-white dark:bg-[#1E293B] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md dark:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 dark:hover:border-purple-700">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-xl ring-1 ring-purple-100 dark:ring-purple-500/20">
                    <FileText size={24} />
                </div>
                <span className="text-3xl font-bold text-slate-900 dark:text-white">{reports.length}</span>
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">Reports</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Lab results</p>
        </div>

        <div onClick={() => navigate('/chat')} className="cursor-pointer group bg-white dark:bg-[#1E293B] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md dark:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 dark:hover:border-emerald-700">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-xl ring-1 ring-emerald-100 dark:ring-emerald-500/20">
                    <MessageSquare size={24} />
                </div>
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">Chat</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Consult doctor</p>
        </div>

        <div className="cursor-pointer group bg-white dark:bg-[#1E293B] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md dark:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-amber-200 dark:hover:border-amber-700 relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 opacity-5 transform rotate-12 text-slate-900 dark:text-white">
                <Bell size={100} />
            </div>
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-xl ring-1 ring-amber-100 dark:ring-amber-500/20">
                    <Bell size={24} />
                </div>
                <span className="text-3xl font-bold text-slate-900 dark:text-white">3</span>
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">Notifications</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Recent alerts</p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-sm hover:shadow-md dark:shadow-lg border border-slate-200 dark:border-slate-800 p-8">
         <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="text-cyan-500" /> Upcoming Schedule
         </h3>
         {upcomingAppointment ? (
             <div className="flex flex-col md:flex-row items-center gap-8 p-8 bg-slate-50 dark:bg-[#0F1724] rounded-2xl border border-slate-200 dark:border-slate-800">
                 <div className="text-center min-w-[120px] p-6 bg-white dark:bg-[#1E293B] rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                     <div className="text-red-500 font-bold text-4xl">{new Date(upcomingAppointment.date).getDate()}</div>
                     <div className="text-slate-500 dark:text-slate-400 text-sm uppercase font-bold tracking-wider mt-1">{new Date(upcomingAppointment.date).toLocaleString('default', { month: 'short' })}</div>
                 </div>
                 <div className="flex-1 w-full text-center md:text-left">
                     <div className="inline-block px-3 py-1 mb-3 text-xs font-bold tracking-wide uppercase bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 rounded-full">
                        {upcomingAppointment.type}
                     </div>
                     <h4 className="font-bold text-2xl text-slate-900 dark:text-white mb-2">{upcomingAppointment.doctorName}</h4>
                     <p className="text-slate-500 dark:text-slate-400 font-medium">General Checkup & Consultation</p>
                     <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-6 text-sm font-medium text-slate-600 dark:text-slate-300">
                         <span className="flex items-center gap-2 bg-white dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm"><Calendar size={16} className="text-cyan-500"/> {upcomingAppointment.date}</span>
                         <span className="flex items-center gap-2 bg-white dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm"><Clock size={16} className="text-cyan-500"/> {upcomingAppointment.time}</span>
                     </div>
                 </div>
                 <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <button 
                        onClick={() => openReschedule(upcomingAppointment)}
                        className="flex-1 md:flex-none px-6 py-3 bg-white dark:bg-[#1E293B] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 transition-all shadow-sm"
                    >
                        Reschedule
                    </button>
                    <button className="flex-1 md:flex-none px-8 py-3 bg-cyan-500 text-white rounded-xl font-bold hover:bg-cyan-600 transition-all shadow-lg shadow-cyan-500/20 transform hover:-translate-y-0.5">
                        Join Call
                    </button>
                 </div>
             </div>
         ) : (
             <div className="text-center py-16 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#0F1724] rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
                 <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar size={32} className="opacity-40" />
                 </div>
                 <p className="text-lg font-medium text-slate-700 dark:text-slate-300">No upcoming appointments</p>
                 <p className="text-sm mb-8 opacity-70">Schedule a visit with a doctor today.</p>
                 <button onClick={() => navigate('/appointments')} className="px-8 py-3 bg-cyan-500 text-white rounded-xl font-bold hover:bg-cyan-600 transition-all shadow-lg shadow-cyan-500/20 hover:-translate-y-0.5">Book Appointment</button>
             </div>
         )}
      </div>

      <AnimatePresence>
        {activeModal === 'profile' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div 
                    {...({ initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.95 } } as any)}
                    className="w-full max-w-md bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-6"
                >
                    <div className="flex justify-between items-center mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Edit Profile</h3>
                        <button onClick={() => setActiveModal('none')}><X className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"/></button>
                    </div>
                    <form onSubmit={handleProfileUpdate} className="space-y-4">
                        <div>
                            <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">Full Name</label>
                            <input 
                                type="text" 
                                value={profileData.name}
                                onChange={e => setProfileData({...profileData, name: e.target.value})}
                                className="w-full p-3 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">Email</label>
                            <input 
                                type="email" 
                                value={profileData.email}
                                onChange={e => setProfileData({...profileData, email: e.target.value})}
                                className="w-full p-3 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">Phone</label>
                            <input 
                                type="tel" 
                                value={profileData.phone}
                                onChange={e => setProfileData({...profileData, phone: e.target.value})}
                                className="w-full p-3 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">New Password</label>
                            <input 
                                type="password" 
                                placeholder="Leave blank to keep current"
                                value={profileData.password}
                                onChange={e => setProfileData({...profileData, password: e.target.value})}
                                className="w-full p-3 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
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
        {activeModal === 'reschedule' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div 
                    {...({ initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.95 } } as any)}
                    className="w-full max-w-sm bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-6"
                >
                    <div className="flex justify-between items-center mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Reschedule Visit</h3>
                        <button onClick={() => setActiveModal('none')}><X className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"/></button>
                    </div>
                    <form onSubmit={handleRescheduleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">New Date</label>
                            <input 
                                type="date" 
                                value={rescheduleData.date}
                                onChange={e => setRescheduleData({...rescheduleData, date: e.target.value})}
                                min={new Date().toISOString().split('T')[0]}
                                className="w-full p-3 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">New Time</label>
                            <select 
                                value={rescheduleData.time}
                                onChange={e => setRescheduleData({...rescheduleData, time: e.target.value})}
                                className="w-full p-3 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
                            >
                                <option value="">Select Time</option>
                                <option value="09:00">09:00 AM</option>
                                <option value="10:00">10:00 AM</option>
                                <option value="11:30">11:30 AM</option>
                                <option value="14:00">02:00 PM</option>
                                <option value="16:30">04:30 PM</option>
                            </select>
                        </div>
                        <button type="submit" className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 transition-colors mt-4 shadow-lg shadow-blue-500/20">
                            Confirm Reschedule
                        </button>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
};

export default PatientDashboard;
