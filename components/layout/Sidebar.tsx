import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Calendar, Users, FileText, MessageSquare, Settings, LogOut, HeartPulse, Stethoscope, Shield, Home, Info, HelpCircle, Layers } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { motion } from 'framer-motion';

interface SidebarProps {
  isOpen: boolean;
  closeMobile: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, closeMobile }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Updated paths to ensure they are dashboard internal paths
  const links = [
    { icon: Home, label: 'Home', path: '/', roles: ['Admin', 'Doctor', 'Patient'] },
    { icon: LayoutDashboard, label: 'Dashboard', path: `/dashboard/${user?.role.toLowerCase() || 'patient'}`, roles: ['Admin', 'Doctor', 'Patient'] },
    { icon: Users, label: 'Patients', path: '/patients', roles: ['Admin', 'Doctor'] },
    { icon: Stethoscope, label: 'Doctors', path: '/doctors', roles: ['Admin', 'Patient'] },
    { icon: Calendar, label: 'Appointments', path: '/appointments', roles: ['Admin', 'Doctor', 'Patient'] },
    { icon: FileText, label: 'Reports', path: '/reports', roles: ['Admin', 'Doctor', 'Patient'] },
    { icon: MessageSquare, label: 'Messages', path: '/chat', roles: ['Admin', 'Doctor', 'Patient'] },
    { icon: Shield, label: 'Admins', path: '/admins', roles: ['Admin'] },
    // Dashboard Internal versions of info pages
    { icon: Layers, label: 'Features', path: '/dashboard/features', roles: ['Admin', 'Doctor', 'Patient'] },
    { icon: Info, label: 'About Us', path: '/dashboard/about', roles: ['Admin', 'Doctor', 'Patient'] },
    { icon: HelpCircle, label: 'Contact', path: '/dashboard/contact', roles: ['Admin', 'Doctor', 'Patient'] },
    
    { icon: Settings, label: 'Settings', path: '/settings', roles: ['Admin', 'Doctor', 'Patient'] },
  ];

  const filteredLinks = links.filter(link => user?.role && link.roles.includes(user.role));

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={closeMobile}
        />
      )}

      <motion.aside
        {...({
          initial: false,
          animate: { x: isOpen ? 0 : -320 }
        } as any)}
        className={`
          fixed top-0 left-0 z-50 h-screen w-80 
          bg-[#0F1724] border-r border-slate-800
          flex flex-col transition-transform duration-300 md:translate-x-0 shadow-2xl
        `}
      >
        <div className="p-8 flex items-center gap-3 border-b border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
            <HeartPulse size={24} />
          </div>
          <h1 className="font-heading font-bold text-2xl text-white tracking-tight">
            Smart<span className="text-cyan-500">HMS</span>
          </h1>
        </div>

        <nav className="flex-1 px-6 py-6 space-y-2 overflow-y-auto">
          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Menu</p>
          {filteredLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={closeMobile}
              className={({ isActive }) => `
                flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 font-medium text-sm
                ${isActive 
                  ? 'bg-gradient-to-r from-cyan-500/10 to-transparent text-cyan-400 border-l-4 border-cyan-500' 
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border-l-4 border-transparent'
                }
              `}
            >
              <link.icon size={20} />
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-800 bg-[#0F1724]">
          <div className="flex items-center gap-3 mb-6 px-2">
             <img 
                src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'User'}`} 
                alt="Profile" 
                className="w-10 h-10 rounded-full border border-slate-600"
             />
             <div className="overflow-hidden">
                <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                <p className="text-xs text-slate-500 truncate">{user?.email}</p>
             </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors font-medium text-sm"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;