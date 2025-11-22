import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, X, Save, Shield } from 'lucide-react';
import Card from '../components/ui/Card';
import DataTable from '../components/tables/DataTable';
import BackButton from '../components/ui/BackButton';
import { getAdmins, createAdmin, deleteAdmin } from '../api/apiService';
import { User } from '../types';
import { toast } from 'react-hot-toast';
import { useAuthStore } from '../stores/authStore';

const Admins: React.FC = () => {
  const [admins, setAdmins] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user } = useAuthStore();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const refreshAdmins = () => {
    getAdmins().then(setAdmins);
  };

  useEffect(() => {
    refreshAdmins();
  }, []);

  const handleAdd = () => {
    setFormData({ name: '', email: '', password: '' });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (id === user?.id) {
        toast.error("You cannot delete yourself!");
        return;
    }
    if(window.confirm('Are you sure you want to remove this admin?')) {
        await deleteAdmin(id);
        toast.success('Admin removed successfully');
        refreshAdmins();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      toast.error('Name, Email and Password are required');
      return;
    }

    try {
        await createAdmin(formData);
        toast.success('New Admin created successfully');
        setIsModalOpen(false);
        refreshAdmins();
    } catch (error) {
        toast.error('Operation failed');
    }
  };

  if (user?.role !== 'Admin') {
    return <div className="p-8 text-center">Access Denied. Only Admins can view this page.</div>;
  }

  return (
    <motion.div 
      {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
      className="space-y-6"
    >
      <BackButton />
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-heading font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Shield className="text-primary-500" /> Admin Management
        </h1>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/30"
        >
          <Plus size={18} />
          Add Admin
        </button>
      </div>

      <Card noPadding>
        <div className="p-6">
            <DataTable<User>
                columns={[
                    { key: 'name', label: 'Name', sortable: true },
                    { key: 'email', label: 'Email', sortable: true },
                    { key: 'role', label: 'Role', render: () => <span className="px-2 py-1 bg-purple-100 text-purple-600 rounded text-xs font-bold">Admin</span> }
                ]}
                data={admins}
                searchKeys={['name', 'email']}
                actions={(item) => (
                    <button 
                        onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        title="Remove Admin"
                    >
                        <Trash2 size={16} />
                    </button>
                )}
            />
        </div>
      </Card>

      {/* Add Modal */}
      <AnimatePresence>
        {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div 
                    {...({
                      initial: { opacity: 0, scale: 0.95 },
                      animate: { opacity: 1, scale: 1 },
                      exit: { opacity: 0, scale: 0.95 }
                    } as any)}
                    className="w-full max-w-md bg-white dark:bg-dark-card rounded-2xl shadow-2xl p-6 border border-slate-200 dark:border-slate-700"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                            Add New Administrator
                        </h3>
                        <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-slate-800 dark:hover:text-white">
                            <X size={24} />
                        </button>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Full Name</label>
                            <input 
                                type="text"
                                required 
                                className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700"
                                value={formData.name}
                                onChange={e => setFormData({...formData, name: e.target.value})}
                            />
                        </div>
                         <div>
                            <label className="block text-sm font-medium mb-1">Email Address</label>
                            <input 
                                type="email"
                                required 
                                className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700"
                                value={formData.email}
                                onChange={e => setFormData({...formData, email: e.target.value})}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Password</label>
                            <input 
                                type="password"
                                required 
                                className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700"
                                value={formData.password}
                                onChange={e => setFormData({...formData, password: e.target.value})}
                            />
                        </div>

                        <div className="p-3 bg-amber-50 text-amber-800 text-sm rounded border border-amber-100 dark:bg-amber-900/20 dark:border-amber-800/30 dark:text-amber-400">
                            Note: This user will have full access to manage patients, doctors, and other admins.
                        </div>

                        <button 
                            type="submit"
                            className="w-full mt-4 py-2 bg-primary-500 text-white rounded-lg font-bold hover:bg-primary-600 transition-colors flex items-center justify-center gap-2"
                        >
                            <Save size={18} />
                            Create Admin Account
                        </button>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Admins;