
import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { Outlet } from 'react-router-dom';

const Layout: React.FC = () => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 overflow-hidden">
      <Sidebar 
        isOpen={isMobileSidebarOpen} 
        closeMobile={() => setIsMobileSidebarOpen(false)} 
      />
      
      {/* Main Content Area - Starts after the 320px (w-80) sidebar */}
      <div className="flex-1 flex flex-col md:ml-80 transition-all duration-300 h-screen">
        <Topbar onMenuClick={() => setIsMobileSidebarOpen(true)} />
        
        <main className="flex-1 overflow-y-auto p-6 md:p-10 bg-slate-50 dark:bg-[#0B1220] transition-colors duration-300">
          <div className="max-w-7xl mx-auto pb-20">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
