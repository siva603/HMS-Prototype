import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Save } from 'lucide-react';
import Card from '../components/ui/Card';
import DataTable from '../components/tables/DataTable';
import BackButton from '../components/ui/BackButton';
import { getPatients, createPatient, updatePatient, deletePatient } from '../api/apiService';
import { Patient } from '../types';
import { toast } from 'react-hot-toast';
import { useAuthStore } from '../stores/authStore';

const Patients: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const { user } = useAuthStore();

  const [formData, setFormData] = useState<Partial<Patient> & { password?: string }>({
    name: '',
    age: 0,
    gender: 'Male',
    contact: '',
    doctor: '',
    lastVisit: new Date().toISOString().split('T')[0],
    status: 'Active',
    diagnosis: '',
    password: ''
  });

  const refreshPatients = () => {
    getPatients().then(setPatients);
  };

  useEffect(() => {
    refreshPatients();
  }, []);

  const handleAdd = () => {
    setEditingId(null);
    setFormData({
        name: '',
        age: 0,
        gender: 'Male',
        contact: '',
        doctor: '',
        lastVisit: new Date().toISOString().split('T')[0],
        status: 'Active',
        diagnosis: '',
        password: ''
    });
    setIsModalOpen(true);
  };

  const handleEdit = (patient: Patient) => {
    setEditingId(patient.id);
    setFormData({ ...patient, password: '' });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if(window.confirm('Are you sure you want to delete this patient?')) {
        await deletePatient(id);
        toast.success('Patient deleted successfully');
        refreshPatients();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.contact) {
      toast.error('Name and Contact are required');
      return;
    }

    if (!editingId && !formData.password) {
        toast.error('Password is required for new patients');
        return;
    }

    try {
        if (editingId) {
            const { password, ...updateData } = formData;
            await updatePatient(editingId, updateData);
            toast.success('Patient updated successfully');
        } else {
            // @ts-ignore 
            await createPatient(formData);
            toast.success('Patient created successfully');
        }
        setIsModalOpen(false);
        refreshPatients();
    } catch (error) {
        toast.error('Operation failed');
    }
  };

  const isRestricted = user?.role === 'Patient';

  if (isRestricted) {
    return <div className="p-8 text-center">You do not have permission to manage patients.</div>;
  }

  return (
    <motion.div 
      {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
      className="space-y-6"
    >
      <BackButton />
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-heading font-bold text-slate-800 dark:text-white">Patient Management</h1>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/30"
        >
          <Plus size={18} />
          Add Patient
        </button>
      </div>

      <Card noPadding>
        <div className="p-6">
            <DataTable<Patient>
                columns={[
                    { key: 'name', label: 'Name', sortable: true },
                    { key: 'age', label: 'Age', sortable: true },
                    { key: 'gender', label: 'Gender' },
                    { key: 'contact', label: 'Contact' },
                    { key: 'doctor', label: 'Doctor' },
                    { key: 'status', label: 'Status', render: (item) => (
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold
                            ${item.status === 'Active' ? 'bg-green-100 text-green-600' : 
                            item.status === 'Critical' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}
                        `}>
                            {item.status}
                        </span>
                    )},
                ]}
                data={patients}
                searchKeys={['name', 'doctor', 'contact']}
                actions={(item) => (
                    <div className="flex gap-2">
                        <button 
                            onClick={(e) => { e.stopPropagation(); handleEdit(item); }}
                            className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                        >
                            <Edit2 size={16} />
                        </button>
                        <button 
                            onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                )}
            />
        </div>
      </Card>

      <AnimatePresence>
        {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div 
                    {...({
                      initial: { opacity: 0, scale: 0.95 },
                      animate: { opacity: 1, scale: 1 },
                      exit: { opacity: 0, scale: 0.95 }
                    } as any)}
                    className="w-full max-w-lg bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl p-6 border border-slate-200 dark:border-slate-700 overflow-y-auto max-h-[90vh]"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                            {editingId ? 'Edit Patient' : 'Add New Patient'}
                        </h3>
                        <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-slate-800 dark:hover:text-white">
                            <X size={24} />
                        </button>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-slate-300">Name</label>
                                <input 
                                    type="text"
                                    required 
                                    className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                    value={formData.name}
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-slate-300">Age</label>
                                <input 
                                    type="number"
                                    className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                    value={formData.age}
                                    onChange={e => setFormData({...formData, age: parseInt(e.target.value)})}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-slate-300">Gender</label>
                                <select 
                                    className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                    value={formData.gender}
                                    onChange={e => setFormData({...formData, gender: e.target.value as any})}
                                >
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-slate-300">Contact</label>
                                <input 
                                    type="text"
                                    className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                    value={formData.contact}
                                    onChange={e => setFormData({...formData, contact: e.target.value})}
                                />
                            </div>
                        </div>

                        {!editingId && (
                            <div>
                                <label className="block text-sm font-medium mb-1 text-primary-600">Password (Required)</label>
                                <input 
                                    type="password"
                                    required
                                    className="w-full p-2 rounded-lg border border-primary-200 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                    value={formData.password}
                                    onChange={e => setFormData({...formData, password: e.target.value})}
                                    placeholder="Set initial password"
                                />
                            </div>
                        )}

                        <div>
                             <label className="block text-sm font-medium mb-1 dark:text-slate-300">Assigned Doctor</label>
                             <input 
                                type="text"
                                className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                value={formData.doctor}
                                onChange={e => setFormData({...formData, doctor: e.target.value})}
                                placeholder="e.g. Dr. Smith"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-slate-300">Status</label>
                                <select 
                                    className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                    value={formData.status}
                                    onChange={e => setFormData({...formData, status: e.target.value as any})}
                                >
                                    <option>Active</option>
                                    <option>Recovered</option>
                                    <option>Critical</option>
                                    <option>Pending</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-slate-300">Diagnosis</label>
                                <input 
                                    type="text"
                                    className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                    value={formData.diagnosis}
                                    onChange={e => setFormData({...formData, diagnosis: e.target.value})}
                                />
                            </div>
                        </div>

                        <button 
                            type="submit"
                            className="w-full mt-4 py-2 bg-primary-500 text-white rounded-lg font-bold hover:bg-primary-600 transition-colors flex items-center justify-center gap-2"
                        >
                            <Save size={18} />
                            Save Patient
                        </button>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Patients;