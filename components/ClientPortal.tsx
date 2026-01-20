
import React from 'react';

const ClientPortal: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto py-20 px-4">
      <div className="bg-white rounded-[48px] shadow-3xl border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-950 p-10 md:p-14 text-white flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-arctic-500/10 blur-[120px] rounded-full"></div>
          <div className="relative z-10 text-center md:text-left">
            <span className="text-arctic-400 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Unified Control Plane</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight">Client Portal</h2>
            <p className="text-slate-400 mt-2">Managing 2 active maintenance nodes</p>
          </div>
          <div className="relative z-10 flex items-center gap-6 bg-white/5 p-4 rounded-3xl border border-white/10 backdrop-blur-md">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-arctic-600 to-arctic-400 flex items-center justify-center text-white shadow-xl">
              <i className="fas fa-user-shield text-xl"></i>
            </div>
            <div className="pr-4">
              <p className="text-[10px] text-arctic-400 font-black uppercase tracking-widest">Account Node</p>
              <p className="font-extrabold text-lg">Guest Operator</p>
            </div>
          </div>
        </div>
        
        <div className="p-10 md:p-14 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-10">
            <div>
               <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-50">
                  <h3 className="font-black text-xl text-slate-950 tracking-tight">Deployment Logs</h3>
                  <button className="text-arctic-600 text-[10px] font-black uppercase tracking-widest hover:text-arctic-800">Export CSV</button>
               </div>
               <div className="space-y-4">
                 {[
                   { date: 'Oct 12, 2024', type: 'Industrial Compressor Leak', status: 'Resolved', id: 'TKT-9021', tech: 'Maina K.' },
                   { date: 'Jan 05, 2025', type: 'Quarterly Maintenance Sync', status: 'Pending', id: 'TKT-9442', tech: 'Kamau J.' }
                 ].map((item, i) => (
                   <div key={i} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-slate-50 rounded-[32px] border border-slate-100 group hover:bg-white hover:shadow-xl transition-all duration-300">
                     <div className="flex items-center gap-5 mb-4 sm:mb-0">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.status === 'Resolved' ? 'bg-emerald-100 text-emerald-600' : 'bg-arctic-100 text-arctic-600'}`}>
                           <i className={`fas ${item.status === 'Resolved' ? 'fa-check' : 'fa-clock'}`}></i>
                        </div>
                        <div>
                          <p className="font-extrabold text-slate-900 group-hover:text-arctic-600 transition-colors">{item.type}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.date} • {item.id} • Assigned: {item.tech}</p>
                        </div>
                     </div>
                     <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${item.status === 'Resolved' ? 'bg-emerald-500 text-white' : 'bg-arctic-500 text-white'}`}>
                       {item.status}
                     </span>
                   </div>
                 ))}
               </div>
            </div>

            <div className="bg-slate-950 rounded-[40px] p-8 md:p-12 text-white relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-8 opacity-10 transform group-hover:scale-110 transition-transform">
                  <i className="fas fa-microchip text-8xl"></i>
               </div>
               <div className="relative z-10">
                  <h4 className="text-2xl font-bold mb-4">Smart System Insights</h4>
                  <p className="text-slate-400 mb-8 max-w-md leading-relaxed">System diagnostics show 98% efficiency across all registered cooling nodes. Next recommended maintenance in 42 days.</p>
                  <button className="bg-arctic-600 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-arctic-500 transition-all shadow-xl shadow-arctic-900/50">
                    View Telemetry Data
                  </button>
               </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-10">
            <div className="bg-slate-50 p-8 rounded-[40px] border border-slate-100">
               <h3 className="font-black text-sm text-slate-400 uppercase tracking-[0.2em] mb-8">Hardware Warranties</h3>
               <div className="space-y-6">
                 {[
                   { part: 'Compressor V2', model: 'Samsung RT34', expiry: 'Dec 2025' },
                   { part: 'PIR Panel Set', model: 'Alphonso-Ind-9', expiry: 'Jun 2026' }
                 ].map((w, i) => (
                   <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                     <p className="text-[9px] text-arctic-600 font-black uppercase tracking-widest mb-2">{w.part}</p>
                     <p className="font-extrabold text-slate-900">{w.model}</p>
                     <p className="text-xs text-slate-400 mt-1">Expiry: {w.expiry}</p>
                   </div>
                 ))}
               </div>
            </div>

            <div className="space-y-4">
               <button className="w-full py-5 bg-slate-950 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-900 transition-all flex items-center justify-center gap-3 shadow-xl">
                 <i className="fas fa-file-invoice"></i>
                 Global Invoice Export
               </button>
               <button className="w-full py-5 bg-white border-2 border-slate-100 text-slate-900 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all">
                 Contact Account Engineer
               </button>
            </div>
          </div>
        </div>
        
        <div className="bg-slate-50 p-8 border-t border-slate-100 text-center">
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">Alphonso Enterprises • Secure Node • Solai Rd Access Only</p>
        </div>
      </div>
    </div>
  );
};

export default ClientPortal;
