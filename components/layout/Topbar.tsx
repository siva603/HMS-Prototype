
import React, { useState, useRef, useEffect } from 'react';
import { Bell, Menu, X, CheckCircle, AlertTriangle, Info, Moon, Sun } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useThemeStore } from '../../stores/themeStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

interface TopbarProps {
  onMenuClick: () => void;
}

const Topbar: React.FC<TopbarProps> = ({ onMenuClick }) => {
  const { user } = useAuthStore();
  const { isDark, toggleTheme } = useThemeStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  // Mock Notifications
  const [notifications, setNotifications] = useState([
    { id: 1, title: "New Lab Results", desc: "Blood test results for John Doe are ready.", type: 'info', time: '5m ago', read: false },
    { id: 2, title: "Emergency Alert", desc: "Patient Room 302 reporting high BP.", type: 'alert', time: '15m ago', read: false },
    { id: 3, title: "System Update", desc: "Maintenance scheduled for tonight.", type: 'system', time: '2h ago', read: true },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Close notifications when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <header className="h-16 sticky top-0 z-30 backdrop-blur-md bg-white/80 dark:bg-[#0B1220]/90 border-b border-slate-200 dark:border-slate-800 px-4 md:px-8 flex items-center justify-between transition-colors duration-300">
      <div className="flex items-center gap-6">
        <button onClick={onMenuClick} className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
          <Menu size={24} />
        </button>

        {/* Dashboard Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/50 dark:bg-slate-800/50 p-1 rounded-xl border border-slate-200 dark:border-slate-700/50">
           <Link to="/" className="px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white rounded-lg transition-all">Home</Link>
           <Link to={`/dashboard/${user?.role?.toLowerCase() || ''}`} className="px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white rounded-lg transition-all">Dashboard</Link>
           <Link to="/dashboard/features" className="px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white rounded-lg transition-all">Features</Link>
           <Link to="/dashboard/about" className="px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white rounded-lg transition-all">About</Link>
           <Link to="/dashboard/contact" className="px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white rounded-lg transition-all">Contact</Link>
        </nav>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notification Bell */}
        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative p-2 rounded-full transition-colors ${showNotifications ? 'bg-slate-100 dark:bg-slate-800 text-primary-500' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-[#0B1220]"></span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-3 w-80 sm:w-96 bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden z-50"
              >
                <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/30">
                  <h3 className="font-bold text-slate-800 dark:text-white">Notifications</h3>
                  {unreadCount > 0 && (
                    <button onClick={markAllAsRead} className="text-xs text-primary-500 hover:text-primary-600 font-medium">
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-[400px] overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-slate-500 dark:text-slate-400">
                      <Bell size={32} className="mx-auto mb-2 opacity-20" />
                      <p className="text-sm">No notifications yet</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-700">
                      {notifications.map(n => (
                        <div 
                          key={n.id} 
                          onClick={() => markAsRead(n.id)}
                          className={`p-4 flex gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors ${!n.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
                        >
                          <div className={`mt-1 p-2 rounded-full h-fit shrink-0 ${
                            n.type === 'alert' ? 'bg-red-100 dark:bg-red-500/20 text-red-500' : 
                            n.type === 'info' ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-500' :
                            'bg-slate-100 dark:bg-slate-800 text-slate-500'
                          }`}>
                            {n.type === 'alert' ? <AlertTriangle size={16} /> : n.type === 'info' ? <Info size={16} /> : <CheckCircle size={16} />}
                          </div>
                          <div className="flex-1">
                             <div className="flex justify-between items-start mb-1">
                               <h4 className={`text-sm font-semibold ${!n.read ? 'text-slate-800 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                                 {n.title}
                               </h4>
                               <span className="text-[10px] text-slate-400 whitespace-nowrap ml-2">{n.time}</span>
                             </div>
                             <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{n.desc}</p>
                          </div>
                          {!n.read && <div className="w-2 h-2 mt-2 rounded-full bg-primary-500 shrink-0" />}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-slate-800 dark:text-white">{user?.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{user?.role}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-500 to-secondary-400 flex items-center justify-center text-white font-bold shadow-md ring-2 ring-white dark:ring-slate-700">
            {user?.name?.charAt(0)}
          </div>
          {/* Global Logout Button for Mobile/Quick Access */}
          <div className="md:hidden">
             <button 
                onClick={() => { useAuthStore.getState().logout(); window.location.href = '#/login'; }}
                className="p-2 text-red-500"
             >
                <X size={20} />
             </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
