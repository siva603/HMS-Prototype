
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Calendar, DollarSign, LogOut, UserCog, Activity, TrendingUp, X, Save, Shield, Lock, Mail, Phone, ArrowRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { getPatients, getAppointments, getDoctors, getPayments, updateAdminProfile } from '../api/apiService';
import { Patient, Appointment, Doctor, Payment, User } from '../types';
import { useAuthStore } from '../stores/authStore';
import DataTable from '../components/tables/DataTable';
import { toast } from 'react-hot-toast';

// Styled Card for consistency
const DashboardCard = ({ children, className = '', onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) => (
  <div 
    onClick={onClick}
    className={`
        bg-white dark:bg-[#1E293B] 
        border border-slate-200 dark:border-slate-800 
        rounded-2xl p-6 
        shadow-sm hover:shadow-md dark:shadow-lg dark:hover:shadow-cyan-900/10
        relative overflow-hidden transition-all duration-300 
        ${onClick ? 'cursor-pointer hover:-translate-y-1 hover:border-cyan-200 dark:hover:border-cyan-800' : ''} 
        ${className}
    `}
  >
    {children}
  </div>
);

const AdminDashboard: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [showRevenueModal, setShowRevenueModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  
  const navigate = useNavigate();
  const { user, logout, login } = useAuthStore();

  const [profileData, setProfileData] = useState({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      bio: user?.bio || '',
      currentPassword: '',
      newPassword: ''
  });

  useEffect(() => {
    Promise.all([getPatients(), getAppointments(), getDoctors(), getPayments()]).then(([pData, aData, dData, payData]) => {
      setPatients(pData);
      setAppointments(aData);
      setDoctors(dData);
      setPayments(payData);
      setLoading(false);
    });
  }, []);

  const analyticsData = [
    { name: 'Jan', value: 20 }, { name: 'Feb', value: 35 }, { name: 'Mar', value: 28 },
    { name: 'Apr', value: 45 }, { name: 'May', value: 38 }, { name: 'Jun', value: 55 },
  ];

  const patientDistribution = [
    { name: 'Men', value: 45 }, { name: 'Women', value: 35 }, { name: 'Kids', value: 20 },
  ];

  const departmentData = [
    { name: 'Cardio', value: 40 }, { name: 'Neuro', value: 60 }, { name: 'Ortho', value: 35 }, 
    { name: 'Pedia', value: 80 }, { name: 'Derma', value: 30 }, { name: 'ENT', value: 55 }
  ];

  const PIE_COLORS = ['#06b6d4', '#3b82f6', '#8b5cf6'];

  const totalRevenue = payments.reduce((acc, curr) => curr.status === 'Paid' ? acc + curr.amount : acc, 0);

  const handleLogout = () => {
      logout();
      navigate('/login');
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
          const updatedUser = await updateAdminProfile(user?.id || 'admin1', {
              name: profileData.name,
              email: profileData.email,
              phone: profileData.phone,
              bio: profileData.bio,
              password: profileData.newPassword || undefined
          });
          login({ ...user, ...updatedUser } as User);
          toast.success("Profile updated successfully");
          setShowProfileModal(false);
      } catch (error) {
          toast.error("Failed to update profile");
      }
  };

  if (loading) return <div className="flex items-center justify-center h-screen bg-slate-50 dark:bg-[#0B1220] text-cyan-600">Loading Dashboard...</div>;

  if (user && user.role !== 'Admin' && user.role !== 'Doctor') {
     return <div className="p-8 text-slate-800 dark:text-white">Redirecting...</div>;
  }

  return (
    <motion.div 
      {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
      className="min-h-screen font-sans pb-20 text-slate-900 dark:text-slate-100"
    >
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
           <h1 className="text-3xl font-heading font-bold text-slate-900 dark:text-white tracking-tight">Admin Overview</h1>
           <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Welcome back, Administrator</p>
        </div>
        <div className="flex gap-3">
            <button 
                onClick={() => setShowProfileModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-all shadow-sm"
            >
                <UserCog size={18} className="text-slate-500 dark:text-slate-400" /> Profile
            </button>
            <button 
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-700 dark:text-slate-200 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 dark:hover:border-rose-500/20 transition-all shadow-sm"
            >
                <LogOut size={18} /> Logout
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <DashboardCard onClick={() => navigate('/patients')}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Total Patients</p>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{patients.length.toLocaleString()}</h3>
              <div className="flex items-center gap-1 mt-2 text-emerald-600 dark:text-emerald-400 text-xs font-medium bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-full w-fit border border-emerald-100 dark:border-emerald-500/10">
                <TrendingUp size={12} /> +12% this month
              </div>
            </div>
            <div className="p-3 bg-cyan-50 dark:bg-cyan-500/10 rounded-xl text-cyan-600 dark:text-cyan-400 ring-1 ring-cyan-100 dark:ring-cyan-500/20">
              <Users size={24} />
            </div>
          </div>
        </DashboardCard>

        <DashboardCard onClick={() => navigate('/doctors')}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Medical Staff</p>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{doctors.length}</h3>
              <div className="flex items-center gap-1 mt-2 text-slate-500 dark:text-slate-400 text-xs font-medium bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full w-fit border border-slate-200 dark:border-slate-700">
                <span>Active & Verified</span>
              </div>
            </div>
            <div className="p-3 bg-purple-50 dark:bg-purple-500/10 rounded-xl text-purple-600 dark:text-purple-400 ring-1 ring-purple-100 dark:ring-purple-500/20">
              <UserCog size={24} />
            </div>
          </div>
        </DashboardCard>

        <DashboardCard onClick={() => navigate('/appointments')}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Appointments</p>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{appointments.length}</h3>
              <div className="flex items-center gap-1 mt-2 text-blue-600 dark:text-blue-400 text-xs font-medium bg-blue-50 dark:bg-blue-500/10 px-2 py-1 rounded-full w-fit border border-blue-100 dark:border-blue-500/10">
                <Calendar size={12} /> Today's Schedule
              </div>
            </div>
            <div className="p-3 bg-blue-50 dark:bg-blue-500/10 rounded-xl text-blue-600 dark:text-blue-400 ring-1 ring-blue-100 dark:ring-blue-500/20">
              <Calendar size={24} />
            </div>
          </div>
        </DashboardCard>

        <DashboardCard onClick={() => setShowRevenueModal(true)}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Hospital Revenue</p>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white">${totalRevenue.toLocaleString()}</h3>
              <div className="flex items-center gap-1 mt-2 text-emerald-600 dark:text-emerald-400 text-xs font-medium bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-full w-fit border border-emerald-100 dark:border-emerald-500/10">
                 <TrendingUp size={12} /> +8.5% vs last month
              </div>
            </div>
            <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-100 dark:ring-emerald-500/20">
              <DollarSign size={24} />
            </div>
          </div>
        </DashboardCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        <div className="lg:col-span-5 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm dark:shadow-lg">
          <div className="flex justify-between items-center mb-6">
             <div>
               <h3 className="text-lg font-bold text-slate-900 dark:text-white">Patient Activity</h3>
               <p className="text-sm text-slate-500 dark:text-slate-400">Monthly admissions trend</p>
             </div>
             <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <Activity size={18} className="text-cyan-500" />
             </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{fontSize: 12}} axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="#64748b" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', color: '#fff', borderRadius: '12px' }}
                  itemStyle={{ color: '#22d3ee', fontWeight: 600 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#06b6d4" 
                  strokeWidth={3} 
                  dot={false}
                  activeDot={{ r: 6, fill: '#1E293B', stroke: '#06b6d4', strokeWidth: 3 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-3 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm dark:shadow-lg flex flex-col">
          <div>
             <h3 className="text-lg font-bold text-slate-900 dark:text-white">Demographics</h3>
             <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">By patient category</p>
          </div>
          <div className="flex-1 flex items-center justify-center relative">
             <div className="h-48 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                    data={patientDistribution}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                    >
                    {patientDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                    </Pie>
                </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                    <span className="text-3xl font-bold text-slate-900 dark:text-white">1.3k</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Total</p>
                </div>
                </div>
             </div>
          </div>
          <div className="flex justify-center gap-4 mt-2">
             {patientDistribution.map((entry, index) => (
                <div key={index} className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{backgroundColor: PIE_COLORS[index]}}></div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{entry.name}</span>
                </div>
             ))}
          </div>
        </div>

        <div className="lg:col-span-4 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm dark:shadow-lg">
          <div className="mb-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white">Department Load</h3>
             <p className="text-sm text-slate-500 dark:text-slate-400">Appointments by specialty</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData} barSize={24}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{fontSize: 11}} axisLine={false} tickLine={false} dy={10} />
                <Tooltip 
                   cursor={{fill: '#334155', opacity: 0.4}}
                   contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', color: '#fff', borderRadius: '12px' }}
                />
                <Bar dataKey="value" fill="#22d3ee" radius={[6, 6, 6, 6]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm dark:shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Patients</h3>
            <button onClick={() => navigate('/patients')} className="text-sm flex items-center gap-1 text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-medium transition-colors">
                View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-700/50">
                  <th className="pb-3 pl-2 font-medium">Name</th>
                  <th className="pb-3 font-medium">Assigned</th>
                  <th className="pb-3 pr-2 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-700/30">
                {patients.slice(0, 5).map((p) => (
                  <tr key={p.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer" onClick={() => navigate('/patients')}>
                    <td className="py-3 pl-2">
                        <div className="font-medium text-slate-900 dark:text-white">{p.name}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-500">{p.age} yrs, {p.gender}</div>
                    </td>
                    <td className="py-3 text-slate-500 dark:text-slate-400">{p.doctor}</td>
                    <td className="py-3 pr-2 text-right">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold tracking-tight border ${
                        p.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' : 
                        p.status === 'Recovered' ? 'bg-cyan-50 text-cyan-600 border-cyan-100 dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/20' : 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm dark:shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Today's Schedule</h3>
            <button onClick={() => navigate('/appointments')} className="text-sm flex items-center gap-1 text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-medium transition-colors">
                View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-700/50">
                  <th className="pb-3 pl-2 font-medium">Time</th>
                  <th className="pb-3 font-medium">Patient / Doctor</th>
                  <th className="pb-3 pr-2 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-700/30">
                {appointments.slice(0, 5).map((a) => (
                  <tr key={a.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer" onClick={() => navigate('/appointments')}>
                    <td className="py-3 pl-2 text-slate-500 dark:text-slate-400 font-mono text-xs">{a.time}</td>
                    <td className="py-3">
                        <div className="font-medium text-slate-900 dark:text-white">{a.patientName}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-500">w/ {a.doctorName}</div>
                    </td>
                    <td className="py-3 pr-2 text-right">
                       <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold tracking-tight border ${
                        a.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' : 
                        a.status === 'Scheduled' ? 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20' : 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20'
                      }`}>
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showRevenueModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div 
                    {...({
                      initial: { opacity: 0, scale: 0.95 },
                      animate: { opacity: 1, scale: 1 },
                      exit: { opacity: 0, scale: 0.95 }
                    } as any)}
                    className="w-full max-w-4xl bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-6 overflow-hidden flex flex-col max-h-[90vh]"
                >
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><DollarSign className="text-emerald-500" /> Revenue Breakdown</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">Detailed list of all patient payments</p>
                        </div>
                        <button onClick={() => setShowRevenueModal(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                            <X size={24} />
                        </button>
                    </div>

                    <div className="flex-1 overflow-auto">
                        <DataTable<Payment>
                            columns={[
                                { key: 'patientName', label: 'Patient Name', sortable: true },
                                { key: 'service', label: 'Service', sortable: true },
                                { key: 'date', label: 'Date', sortable: true },
                                { key: 'method', label: 'Method' },
                                { key: 'status', label: 'Status', render: (item) => (
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                                        item.status === 'Paid' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' : 
                                        item.status === 'Pending' ? 'bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' : 'bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400'
                                    }`}>
                                        {item.status}
                                    </span>
                                )},
                                { key: 'amount', label: 'Amount', sortable: true, render: (item) => (
                                    <span className="font-mono text-slate-700 dark:text-white font-medium">${item.amount.toFixed(2)}</span>
                                )}
                            ]}
                            data={payments}
                            searchKeys={['patientName', 'service']}
                        />
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showProfileModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div 
                    {...({
                      initial: { opacity: 0, scale: 0.95 },
                      animate: { opacity: 1, scale: 1 },
                      exit: { opacity: 0, scale: 0.95 }
                    } as any)}
                    className="w-full max-w-2xl bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-0 overflow-hidden"
                >
                    <div className="p-6 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0F1724]">
                        <div className="flex justify-between items-center">
                             <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><Shield className="text-cyan-500" /> Admin Profile</h3>
                             <button onClick={() => setShowProfileModal(false)} className="text-slate-500 hover:text-slate-900 dark:hover:text-white"><X size={24}/></button>
                        </div>
                    </div>
                    
                    <form onSubmit={handleProfileUpdate} className="p-8 bg-white dark:bg-[#1E293B]">
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-32 h-32 rounded-full bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-slate-700 overflow-hidden shadow-lg">
                                    <img src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}`} alt="Admin" className="w-full h-full object-cover" />
                                </div>
                                <button type="button" className="text-xs text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 font-medium">Change Photo</button>
                            </div>

                            <div className="flex-1 space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Full Name</label>
                                        <div className="relative">
                                            <UserCog className="absolute left-3 top-3 text-slate-400" size={16} />
                                            <input 
                                                type="text" 
                                                value={profileData.name}
                                                onChange={e => setProfileData({...profileData, name: e.target.value})}
                                                className="w-full pl-10 p-2.5 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Email</label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-3 text-slate-400" size={16} />
                                            <input 
                                                type="email" 
                                                value={profileData.email}
                                                onChange={e => setProfileData({...profileData, email: e.target.value})}
                                                className="w-full pl-10 p-2.5 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Phone</label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-3 text-slate-400" size={16} />
                                        <input 
                                            type="text" 
                                            value={profileData.phone}
                                            onChange={e => setProfileData({...profileData, phone: e.target.value})}
                                            className="w-full pl-10 p-2.5 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
                                            placeholder="+1 (555) 000-0000"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Bio / Role Description</label>
                                    <textarea 
                                        rows={3}
                                        value={profileData.bio}
                                        onChange={e => setProfileData({...profileData, bio: e.target.value})}
                                        className="w-full p-2.5 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:border-cyan-500 outline-none resize-none transition-colors"
                                        placeholder="Describe your administrative role..."
                                    />
                                </div>

                                <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Lock size={14}/> Change Password</h4>
                                    <div className="space-y-3">
                                        <input 
                                            type="password" 
                                            placeholder="New Password (leave blank to keep current)"
                                            value={profileData.newPassword}
                                            onChange={e => setProfileData({...profileData, newPassword: e.target.value})}
                                            className="w-full p-2.5 bg-slate-50 dark:bg-[#0F1724] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-slate-100 dark:border-slate-700">
                            <button 
                                type="button"
                                onClick={() => setShowProfileModal(false)}
                                className="px-5 py-2.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white font-medium"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit"
                                className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold shadow-lg shadow-cyan-500/20 flex items-center gap-2"
                            >
                                <Save size={18} /> Save Changes
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
};

export default AdminDashboard;
