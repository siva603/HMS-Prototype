import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, Bell, Shield, Save, Smartphone, Mail, Palette, Moon, Sun, Check } from 'lucide-react';
import Card from '../components/ui/Card';
import { useAuthStore } from '../stores/authStore';
import { useThemeStore, ThemeColor } from '../stores/themeStore';
import { toast } from 'react-hot-toast';

const Settings: React.FC = () => {
  const { user } = useAuthStore();
  const { isDark, toggleTheme, themeColor, setThemeColor } = useThemeStore();
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'notifications' | 'appearance'>('profile');
  
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '555-0123',
    bio: 'Administrator at SmartHMS.'
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: false,
    appointmentReminders: true,
    promotional: false
  });

  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  const colors: { id: ThemeColor; name: string; bg: string }[] = [
    { id: 'teal', name: 'Teal (Default)', bg: 'bg-teal-500' },
    { id: 'blue', name: 'Ocean Blue', bg: 'bg-blue-500' },
    { id: 'violet', name: 'Royal Violet', bg: 'bg-violet-500' },
    { id: 'rose', name: 'Soft Rose', bg: 'bg-rose-500' },
    { id: 'amber', name: 'Warm Amber', bg: 'bg-amber-500' },
  ];

  return (
    <motion.div 
      {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-heading font-bold text-slate-800 dark:text-white">Settings</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Settings Sidebar */}
        <div className="lg:col-span-3">
          <Card className="h-full" noPadding>
             <div className="p-2">
                <button 
                    onClick={() => setActiveTab('profile')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        activeTab === 'profile' 
                        ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                >
                    <User size={18} /> Profile
                </button>
                <button 
                    onClick={() => setActiveTab('security')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        activeTab === 'security' 
                        ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                >
                    <Lock size={18} /> Security
                </button>
                <button 
                    onClick={() => setActiveTab('notifications')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        activeTab === 'notifications' 
                        ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                >
                    <Bell size={18} /> Notifications
                </button>
                 <button 
                    onClick={() => setActiveTab('appearance')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        activeTab === 'appearance' 
                        ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                >
                    <Palette size={18} /> Appearance
                </button>
             </div>
          </Card>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-9">
           <Card>
              {activeTab === 'profile' && (
                  <div className="space-y-6">
                      <h3 className="text-lg font-bold dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2">Profile Information</h3>
                      <div className="flex items-center gap-6">
                          <div className="w-20 h-20 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                              <img src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}`} alt="Avatar" className="w-full h-full object-cover" />
                          </div>
                          <button className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-sm font-medium dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700">
                              Change Avatar
                          </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                              <label className="block text-sm font-medium mb-1 dark:text-slate-300">Full Name</label>
                              <input 
                                  type="text" 
                                  value={profileData.name}
                                  onChange={e => setProfileData({...profileData, name: e.target.value})}
                                  className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                              />
                          </div>
                          <div>
                              <label className="block text-sm font-medium mb-1 dark:text-slate-300">Email Address</label>
                              <input 
                                  type="email" 
                                  value={profileData.email}
                                  onChange={e => setProfileData({...profileData, email: e.target.value})}
                                  className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                              />
                          </div>
                      </div>

                      <div className="flex justify-end">
                          <button 
                              onClick={handleSave}
                              className="flex items-center gap-2 px-6 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors"
                          >
                              <Save size={18} /> Save Changes
                          </button>
                      </div>
                  </div>
              )}

               {activeTab === 'appearance' && (
                  <div className="space-y-8">
                      <h3 className="text-lg font-bold dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2">Customize Appearance</h3>
                      
                      <div className="space-y-4">
                          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">Theme Preference</h4>
                          <div className="grid grid-cols-2 gap-4 max-w-md">
                             <button 
                                onClick={() => !isDark && toggleTheme()}
                                className={`p-4 rounded-xl border-2 flex flex-col items-center gap-3 transition-all ${isDark ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10' : 'border-slate-200 dark:border-slate-700'}`}
                             >
                                <div className="p-2 bg-slate-800 rounded-full text-white"><Moon size={24}/></div>
                                <span className="font-medium text-slate-900 dark:text-white">Dark Mode</span>
                             </button>
                             <button 
                                onClick={() => isDark && toggleTheme()}
                                className={`p-4 rounded-xl border-2 flex flex-col items-center gap-3 transition-all ${!isDark ? 'border-primary-500 bg-primary-50' : 'border-slate-200 dark:border-slate-700'}`}
                             >
                                <div className="p-2 bg-yellow-100 text-yellow-600 rounded-full"><Sun size={24}/></div>
                                <span className="font-medium text-slate-900 dark:text-white">Light Mode</span>
                             </button>
                          </div>
                      </div>

                      <div className="space-y-4">
                          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">Brand Color</h4>
                          <div className="flex flex-wrap gap-4">
                              {colors.map((c) => (
                                  <button
                                    key={c.id}
                                    onClick={() => setThemeColor(c.id)}
                                    className={`
                                        group relative w-16 h-16 rounded-full flex items-center justify-center transition-transform hover:scale-110
                                        ${c.bg}
                                        ${themeColor === c.id ? 'ring-4 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 ring-slate-400' : ''}
                                    `}
                                    title={c.name}
                                  >
                                      {themeColor === c.id && <Check className="text-white" size={24} />}
                                  </button>
                              ))}
                          </div>
                          <p className="text-sm text-slate-500">Select a primary color for buttons, links, and highlights.</p>
                      </div>
                  </div>
              )}
              
              {activeTab === 'notifications' && (
                  <div className="space-y-6">
                      <h3 className="text-lg font-bold dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2">Notification Preferences</h3>
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                           <p className="text-slate-500">Notification settings are unavailable in demo mode.</p>
                      </div>
                  </div>
              )}

               {activeTab === 'security' && (
                  <div className="space-y-6">
                      <h3 className="text-lg font-bold dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2">Security Settings</h3>
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                           <p className="text-slate-500">Security settings are unavailable in demo mode.</p>
                      </div>
                  </div>
              )}
           </Card>
        </div>
      </div>
    </motion.div>
  );
};

export default Settings;