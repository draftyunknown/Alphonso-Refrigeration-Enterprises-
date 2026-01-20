
import React from 'react';

interface NavbarProps {
  activeTab: 'home' | 'services' | 'ai' | 'portal';
  setActiveTab: (tab: 'home' | 'services' | 'ai' | 'portal') => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 glass shadow-sm z-[100] border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('home')}>
            <div className="bg-arctic-600 p-2.5 rounded-2xl shadow-lg shadow-arctic-200 group-hover:rotate-12 transition-transform">
              <i className="fas fa-snowflake text-white text-xl"></i>
            </div>
            <div className="flex flex-col">
              <span className="font-black text-slate-900 text-xl tracking-tight hidden sm:block">ALPHONSO</span>
              <span className="text-[10px] font-black text-arctic-600 tracking-[0.3em] hidden sm:block">REFRIGERATION</span>
            </div>
          </div>
          
          <div className="flex items-center bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200">
            <button 
              onClick={() => setActiveTab('home')}
              className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'home' ? 'text-white bg-arctic-600 shadow-lg shadow-arctic-200' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Home
            </button>
            <button 
              onClick={() => setActiveTab('services')}
              className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'services' ? 'text-white bg-arctic-600 shadow-lg shadow-arctic-200' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Solutions
            </button>
            <button 
              onClick={() => setActiveTab('ai')}
              className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all ${activeTab === 'ai' ? 'text-white bg-arctic-600 shadow-lg shadow-arctic-200' : 'text-slate-500 hover:text-slate-900'}`}
            >
              <i className="fas fa-robot text-sm"></i>
              <span className="hidden xs:inline">Expert</span>
            </button>
            <button 
              onClick={() => setActiveTab('portal')}
              className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all ${activeTab === 'portal' ? 'text-white bg-arctic-600 shadow-lg shadow-arctic-200' : 'text-slate-500 hover:text-slate-900'}`}
            >
              <i className="fas fa-user-circle text-sm"></i>
              <span className="hidden xs:inline">Portal</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
