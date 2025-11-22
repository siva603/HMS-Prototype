
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Save, Star, Stethoscope, Shield } from 'lucide-react';
import Card from '../components/ui/Card';
import DataTable from '../components/tables/DataTable';
import BackButton from '../components/ui/BackButton';
import { getDoctors, createDoctor, updateDoctor, deleteDoctor } from '../api/apiService';
import { Doctor } from '../types';
import { toast } from 'react-hot-toast';
import { useAuthStore } from '../stores/authStore';

const Doctors: React.FC = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const { user } = useAuthStore();

  const [formData, setFormData] = useState<Partial<Doctor> & { password?: string }>({
    name: '',
    specialization: '',
    department: '',
    availability: [],
    password: ''
  });

  const refreshDoctors = () => {
    getDoctors().then(setDoctors);
  };

  useEffect(() => {
    refreshDoctors();
  }, []);

  const handleAdd = () => {
    setEditingId(null);
    setFormData({
        name: '',
        specialization: '',
        department: '',
        availability: [],
        password: ''
    });
    setIsModalOpen(true);
  };

  const handleEdit = (doctor: Doctor) => {
    setEditingId(doctor.id);
    setFormData({ ...doctor, password: '' });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if(window.confirm('Are you sure you want to delete this doctor?')) {
        await deleteDoctor(id);
        toast.success('Doctor deleted successfully');
        refreshDoctors();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.specialization) {
      toast.error('Name and Specialization are required');
      return;
    }
    
    if (!editingId && !formData.password) {
        toast.error('Password is required for new doctors');
        return;
    }

    try {
        if (editingId) {
            const { password, ...updateData } = formData;
            await updateDoctor(editingId, updateData);
            toast.success('Doctor updated successfully');
        } else {
            // @ts-ignore 
            await createDoctor(formData);
            toast.success('Doctor created successfully');
        }
        setIsModalOpen(false);
        refreshDoctors();
    } catch (error) {
        toast.error('Operation failed');
    }
  };

  const handleAvailabilityChange = (day: string) => {
      const current = formData.availability || [];
      if (current.includes(day)) {
          setFormData({ ...formData, availability: current.filter(d => d !== day) });
      } else {
          setFormData({ ...formData, availability: [...current, day] });
      }
  };

  const isRestricted = user?.role !== 'Admin';

  if (isRestricted) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-slate-500">
        <Shield size={48} className="mb-4 opacity-20" />
        <p>Access Denied. You do not have permission to manage doctors.</p>
      </div>
    );
  }

  return (
    <motion.div 
      {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
      className="space-y-6"
    >
      <BackButton />
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-500/10 rounded-lg text-primary-500">
                <Stethoscope size={24} />
            </div>
            <h1 className="text-2xl font-heading font-bold text-slate-800 dark:text-white">Doctor Management</h1>
        </div>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/30"
        >
          <Plus size={18} />
          Add Doctor
        </button>
      </div>

      <Card noPadding>
        <div className="p-6">
            <DataTable<Doctor>
                columns={[
                    { key: 'name', label: 'Name', sortable: true, render: (item) => (
                        <div className="font-medium text-slate-800 dark:text-white">{item.name}</div>
                    )},
                    { key: 'specialization', label: 'Specialization', sortable: true },
                    { key: 'department', label: 'Department', sortable: true },
                    { key: 'rating', label: 'Rating', render: (item) => (
                        <div className="flex items-center gap-1 text-amber-500 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-md w-fit">
                            <Star size={14} fill="currentColor" />
                            <span className="text-xs font-bold">{item.rating}</span>
                        </div>
                    )},
                    { key: 'availability', label: 'Available', render: (item) => (
                        <div className="flex flex-wrap gap-1">
                            {item.availability.slice(0, 3).map(day => (
                                <span key={day} className="text-[10px] px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">{day}</span>
                            ))}
                            {item.availability.length > 3 && <span className="text-[10px] text-slate-400">+{item.availability.length - 3}</span>}
                        </div>
                    )}
                ]}
                data={doctors}
                searchKeys={['name', 'specialization', 'department']}
                actions={(item) => (
                    <div className="flex gap-2">
                        <button 
                            onClick={(e) => { e.stopPropagation(); handleEdit(item); }}
                            className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                            title="Edit Doctor"
                        >
                            <Edit2 size={16} />
                        </button>
                        <button 
                            onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title="Delete Doctor"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                )}
            />
        </div>
      </Card>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div 
                    {...({
                      initial: { opacity: 0, scale: 0.95 },
                      animate: { opacity: 1, scale: 1 },
                      exit: { opacity: 0, scale: 0.95 }
                    } as any)}
                    className="w-full max-w-lg bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl p-6 border border-slate-200 dark:border-slate-700 overflow-hidden"
                >
                    <div className="flex justify-between items-center mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                            {editingId ? <Edit2 size={20} className="text-primary-500" /> : <Plus size={20} className="text-primary-500" />}
                            {editingId ? 'Edit Doctor Profile' : 'Register New Doctor'}
                        </h3>
                        <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors">
                            <X size={24} />
                        </button>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Full Name</label>
                            <input 
                                type="text"
                                required 
                                className="w-full p-3 rounded-xl border bg-slate-50 dark:bg-slate-800/50 dark:border-slate-700 focus:ring-2 ring-primary-500 outline-none transition-all dark:text-white"
                                placeholder="Dr. John Doe"
                                value={formData.name}
                                onChange={e => setFormData({...formData, name: e.target.value})}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Specialization</label>
                                <input 
                                    type="text"
                                    className="w-full p-3 rounded-xl border bg-slate-50 dark:bg-slate-800/50 dark:border-slate-700 focus:ring-2 ring-primary-500 outline-none transition-all dark:text-white"
                                    placeholder="e.g. Cardiology"
                                    value={formData.specialization}
                                    onChange={e => setFormData({...formData, specialization: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Department</label>
                                <input 
                                    type="text"
                                    className="w-full p-3 rounded-xl border bg-slate-50 dark:bg-slate-800/50 dark:border-slate-700 focus:ring-2 ring-primary-500 outline-none transition-all dark:text-white"
                                    placeholder="e.g. Surgery"
                                    value={formData.department}
                                    onChange={e => setFormData({...formData, department: e.target.value})}
                                />
                            </div>
                        </div>

                        {!editingId && (
                            <div className="bg-primary-50 dark:bg-primary-900/10 p-4 rounded-xl border border-primary-100 dark:border-primary-900/20">
                                <label className="block text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-1.5">Account Password</label>
                                <input 
                                    type="password"
                                    required
                                    className="w-full p-3 rounded-xl border border-primary-200 dark:border-primary-800 bg-white dark:bg-slate-900 focus:ring-2 ring-primary-500 outline-none transition-all dark:text-white"
                                    placeholder="Set secure password"
                                    value={formData.password}
                                    onChange={e => setFormData({...formData, password: e.target.value})}
                                />
                                <p className="text-[10px] text-primary-500/70 mt-1">Required for the doctor to log in to their dashboard.</p>
                            </div>
                        )}

                        <div>
                             <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Weekly Availability</label>
                             <div className="flex flex-wrap gap-2">
                                 {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                                     <button
                                        key={day}
                                        type="button"
                                        onClick={() => handleAvailabilityChange(day)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                                            formData.availability?.includes(day)
                                            ? 'bg-primary-500 text-white border-primary-500 shadow-md shadow-primary-500/20'
                                            : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-primary-300'
                                        }`}
                                     >
                                         {day}
                                     </button>
                                 ))}
                             </div>
                        </div>

                        <button 
                            type="submit"
                            className="w-full mt-2 py-3.5 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-xl font-bold shadow-lg shadow-primary-500/30 hover:shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
                        >
                            <Save size={20} />
                            {editingId ? 'Save Changes' : 'Create Doctor Profile'}
                        </button>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Doctors;