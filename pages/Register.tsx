import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeartPulse, Lock, Mail, User, Phone, ArrowLeft } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.password) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      role: 'Patient' as const,
      avatar: `https://ui-avatars.com/api/?name=${formData.name}&background=random`
    };
    
    const toastId = toast.loading('Creating account...');
    
    setTimeout(() => {
        toast.dismiss(toastId);
        login(newUser);
        toast.success("Registration successful! Welcome.");
        // Fix: Ensure redirect goes to the correct patient route
        navigate('/dashboard/patient', { replace: true });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-slate-100 dark:from-dark-bg dark:to-slate-900 flex items-center justify-center p-4 font-sans">
      <motion.div 
        {...({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } } as any)}
        className="w-full max-w-md bg-white dark:bg-[#1E293B] rounded-3xl shadow-2xl overflow-hidden border border-white/20 dark:border-slate-700 relative"
      >
        <Link to="/" className="absolute top-6 left-6 text-slate-400 hover:text-primary-500 transition-colors">
            <ArrowLeft size={24} />
        </Link>

        <div className="p-8 text-center bg-gradient-to-b from-primary-500/10 to-transparent">
          <div className="w-16 h-16 mx-auto bg-gradient-to-tr from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-500/30 mb-4">
              <HeartPulse size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white font-heading">Patient Registration</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Create your personal health account</p>
        </div>

        <div className="px-8 pb-8">
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 text-slate-400" size={18} />
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 ring-primary-500 outline-none transition-all text-slate-800 dark:text-white"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 ring-primary-500 outline-none transition-all text-slate-800 dark:text-white"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-slate-400" size={18} />
                <input 
                  type="password" 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 ring-primary-500 outline-none transition-all text-slate-800 dark:text-white"
                  placeholder="Create a password"
                  required
                />
              </div>
            </div>

             <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-slate-400" size={18} />
                <input 
                  type="password" 
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 ring-primary-500 outline-none transition-all text-slate-800 dark:text-white"
                  placeholder="Repeat password"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-xl font-semibold shadow-lg shadow-primary-500/30 hover:scale-[1.02] active:scale-95 transition-transform mt-4"
            >
              Create Account
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-slate-500">
            Already have an account? <Link to="/login" className="text-primary-500 font-medium hover:underline">Sign In</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;