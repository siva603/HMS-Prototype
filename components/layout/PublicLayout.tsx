
import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { HeartPulse, Menu, X, Globe, Mail, Phone, MapPin, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';

const PublicLayout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useThemeStore();
  const { user, isAuthenticated } = useAuthStore();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Features', href: '/features' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const dashboardTarget = isAuthenticated && user ? `/dashboard/${user.role.toLowerCase()}` : '/login';

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B1220] text-slate-900 dark:text-white font-sans flex flex-col transition-colors duration-300">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || !isHome ? 'bg-white/90 dark:bg-[#0B1220]/90 backdrop-blur-md shadow-sm border-b border-slate-200 dark:border-slate-800 py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 z-50">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white shadow-lg">
              <HeartPulse size={24} />
            </div>
            <span className="text-xl font-bold font-heading tracking-tight">Smart<span className="text-primary-500">HMS</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.href} className="text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 font-medium transition-colors">
                {link.name}
              </Link>
            ))}
            {isAuthenticated && (
              <Link to={dashboardTarget} className="text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 font-medium transition-colors">
                Dashboard
              </Link>
            )}
          </div>

          <div className="hidden md:flex items-center gap-4">
             <button 
                onClick={toggleTheme}
                className="p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
             >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
             </button>
             
             {!isAuthenticated ? (
                <Link to="/login" className="px-6 py-2.5 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-full font-semibold hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform duration-200">
                  Login Portal
                </Link>
             ) : (
                <Link to={dashboardTarget} className="px-6 py-2.5 bg-primary-500 text-white rounded-full font-semibold hover:bg-primary-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform duration-200">
                  Go to App
                </Link>
             )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleTheme} className="z-50 p-2 text-slate-900 dark:text-white">
                {isDark ? <Sun size={24} /> : <Moon size={24} />}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="z-50 p-2 text-slate-900 dark:text-white">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            className="absolute top-0 left-0 w-full h-screen bg-white dark:bg-[#0B1220] flex flex-col items-center justify-center gap-8 z-40 md:hidden"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-bold text-slate-800 dark:text-white"
              >
                {link.name}
              </Link>
            ))}
            {isAuthenticated && (
              <Link 
                  to={dashboardTarget} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold text-slate-800 dark:text-white"
                >
                  Dashboard
              </Link>
            )}
            {!isAuthenticated ? (
              <Link 
                to="/login" 
                onClick={() => setIsMenuOpen(false)}
                className="mt-4 px-8 py-3 bg-primary-500 text-white rounded-full font-bold text-lg"
              >
                Login Portal
              </Link>
            ) : (
              <Link 
                to={dashboardTarget} 
                onClick={() => setIsMenuOpen(false)}
                className="mt-4 px-8 py-3 bg-primary-500 text-white rounded-full font-bold text-lg"
              >
                Go to App
              </Link>
            )}
          </motion.div>
        )}
      </nav>

      {/* Main Content */}
      <main className={`flex-1 ${!isHome ? 'pt-24 pb-12 container mx-auto px-6' : ''}`}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
         <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 text-white mb-6">
                <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center">
                  <HeartPulse size={20} />
                </div>
                <span className="text-xl font-bold font-heading">SmartHMS</span>
              </div>
              <p className="mb-6">
                The leading platform for modern healthcare management. Secure, scalable, and simple.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-colors cursor-pointer"><Globe size={18} /></div>
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-colors cursor-pointer"><Mail size={18} /></div>
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-colors cursor-pointer"><Phone size={18} /></div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Platform</h4>
              <ul className="space-y-4">
                <li><Link to="/features" className="hover:text-primary-400 transition-colors">Features</Link></li>
                <li><a href="#" className="hover:text-primary-400 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary-400 transition-colors">Integrations</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-4">
                <li><Link to="/about" className="hover:text-primary-400 transition-colors">About Us</Link></li>
                <li><a href="#" className="hover:text-primary-400 transition-colors">Careers</a></li>
                <li><Link to="/contact" className="hover:text-primary-400 transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="text-primary-500 shrink-0" />
                  <span>123 Innovation Dr,<br/> Tech City, TC 90210</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={20} className="text-primary-500 shrink-0" />
                  <span>support@smarthms.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={20} className="text-primary-500 shrink-0" />
                  <span>+1 (555) 123-4567</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; 2025 Smart HMS Inc. All rights reserved.</p>
            <div className="flex gap-8 text-sm">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
