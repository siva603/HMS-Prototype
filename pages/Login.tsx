import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeartPulse, Lock, Mail, ArrowLeft } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { Role } from '../types';
import { toast } from 'react-hot-toast';

const Login: React.FC = () => {
  const [role, setRole] = useState<Role>('Doctor');
  const [email, setEmail] = useState('dr.alex@example.com');
  const [password, setPassword] = useState('password');
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      // Mock Login Logic
      const mockUser = {
        id: '1',
        name: role === 'Admin' ? 'Admin User' : role === 'Doctor' ? 'Dr. Alex' : 'Jane Doe',
        email,
        role,
        avatar: 'https://i.pravatar.cc/150?img=12'
      };
      
      login(mockUser);
      toast.success(`Welcome back, ${mockUser.name}!`);
      navigate(`/dashboard/${role.toLowerCase()}`);
    } else {
      toast.error("Please enter credentials");
    }
  };

  const tabs: Role[] = ['Admin', 'Doctor', 'Patient'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-slate-100 dark:from-dark-bg dark:to-slate-900 flex items-center justify-center p-4">
      <motion.div 
        {...({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } } as any)}
        className="w-full max-w-md bg-white dark:bg-dark-card rounded-3xl shadow-2xl overflow-hidden border border-white/20 relative"
      >
        <Link to="/" className="absolute top-6 left-6 text-slate-400 hover:text-primary-500 transition-colors">
            <ArrowLeft size={24} />
        </Link>

        <div className="p-8 text-center bg-gradient-to-b from-primary-500/10 to-transparent">
          <div className="w-16 h-16 mx-auto bg-gradient-to-tr from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-500/30 mb-4">
            <HeartPulse size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white font-heading">Welcome Back</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Sign in to manage your hospital workflow</p>
        </div>

        <div className="px-8 pb-8">
          {/* Role Tabs */}
          <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6">
            {tabs.map((r) => (
              <button
                key={r}
                onClick={() => {
                    setRole(r);
                    if (r === 'Admin') setEmail('admin@example.com');
                    if (r === 'Doctor') setEmail('dr.alex@example.com');
                    if (r === 'Patient') setEmail('patient.jane@example.com');
                }}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                  role === r 
                    ? 'bg-white dark:bg-slate-700 text-primary-600 shadow-sm' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 ring-primary-500 outline-none transition-all text-slate-800 dark:text-white"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-slate-400" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 ring-primary-500 outline-none transition-all text-slate-800 dark:text-white"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm text-primary-500 hover:underline">Forgot Password?</Link>
            </div>

            <button 
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-xl font-semibold shadow-lg shadow-primary-500/30 hover:scale-[1.02] active:scale-95 transition-transform"
            >
              Sign In as {role}
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-slate-500">
            Don't have an account? <Link to="/register" className="text-primary-500 font-medium hover:underline">Register</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;