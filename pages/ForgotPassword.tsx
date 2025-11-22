import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeartPulse, Mail, ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }
    
    // Mock API call
    setSubmitted(true);
    toast.success("Reset link sent to your email!");
    setTimeout(() => {
       navigate('/login');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-slate-100 dark:from-dark-bg dark:to-slate-900 flex items-center justify-center p-4">
      <motion.div 
        {...({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } } as any)}
        className="w-full max-w-md bg-white dark:bg-dark-card rounded-3xl shadow-2xl overflow-hidden border border-white/20 relative"
      >
        <Link to="/login" className="absolute top-6 left-6 text-slate-400 hover:text-primary-500 transition-colors">
            <ArrowLeft size={24} />
        </Link>

        <div className="p-8 text-center bg-gradient-to-b from-primary-500/10 to-transparent">
          <div className="w-16 h-16 mx-auto bg-gradient-to-tr from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-500/30 mb-4">
            <HeartPulse size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white font-heading">Forgot Password?</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2">No worries, we'll send you reset instructions.</p>
        </div>

        <div className="px-8 pb-8">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Email Address</label>
                <div className="relative">
                    <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
                    <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 ring-primary-500 outline-none transition-all text-slate-800 dark:text-white"
                    placeholder="Enter your registered email"
                    required
                    />
                </div>
                </div>

                <button 
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-xl font-semibold shadow-lg shadow-primary-500/30 hover:scale-[1.02] active:scale-95 transition-transform"
                >
                Send Reset Link
                </button>
            </form>
          ) : (
            <motion.div {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)} className="text-center space-y-4">
                <div className="text-green-500 font-medium bg-green-50 dark:bg-green-900/20 p-4 rounded-xl">
                    Check your email! We've sent a password reset link to <b>{email}</b>.
                </div>
                <p className="text-sm text-slate-500">Redirecting to login in a few seconds...</p>
                <Link to="/login" className="block text-primary-500 hover:underline font-medium">Back to Login now</Link>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;