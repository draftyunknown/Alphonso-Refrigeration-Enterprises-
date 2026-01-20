
import React, { useState } from 'react';

const InteractiveTools: React.FC = () => {
  const [fridgeCount, setFridgeCount] = useState(1);
  const [isOldModel, setIsOldModel] = useState(true);
  const [roomVolume, setRoomVolume] = useState(50); // m3

  const calculateSavings = () => {
    const baseConsumption = isOldModel ? 1200 : 600; 
    const optimizedConsumption = 450;
    const rate = 25; 
    const annualSavings = (baseConsumption - optimizedConsumption) * fridgeCount * rate;
    return annualSavings.toLocaleString();
  };

  const calculateAirflow = () => {
    // Basic rule of thumb: 15-20 air changes per hour for cold storage
    return (roomVolume * 18).toLocaleString();
  };

  return (
    <section className="py-24 bg-slate-950 text-white overflow-hidden relative">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.15),transparent_70%)]"></div>
        <img 
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=60&w=1200" 
          alt="Engineering Background" 
          className="w-full h-full object-cover mix-blend-overlay"
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-arctic-400 font-black text-xs uppercase tracking-[0.4em] mb-4 inline-block">Diagnostic Center</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">System Performance <span className="text-arctic-400">Calculators</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Real-time diagnostics for energy efficiency and air exchange requirements.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Energy Calculator Card */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-[40px] shadow-2xl hover:border-arctic-500/30 transition-all group">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-arctic-600/20 text-arctic-400 flex items-center justify-center border border-arctic-400/20">
                <i className="fas fa-bolt"></i>
              </div>
              <h3 className="text-2xl font-bold">Energy ROI Engine</h3>
            </div>
            
            <div className="space-y-10">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-slate-300">Commercial Units</label>
                  <span className="bg-arctic-600 text-[10px] px-2 py-1 rounded font-black">{fridgeCount} Units</span>
                </div>
                <input 
                  type="range" min="1" max="50" 
                  value={fridgeCount} 
                  onChange={(e) => setFridgeCount(parseInt(e.target.value))}
                  className="w-full accent-arctic-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div 
                onClick={() => setIsOldModel(!isOldModel)}
                className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-arctic-500/50 cursor-pointer transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isOldModel ? 'border-arctic-500 bg-arctic-500' : 'border-slate-600'}`}>
                    {isOldModel && <i className="fas fa-check text-[10px] text-white"></i>}
                  </div>
                  <span className="text-sm font-medium">Legacy hardware (&gt;5 years old)</span>
                </div>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Efficiency Toggle</span>
              </div>

              <div className="pt-8 border-t border-white/5">
                <p className="text-arctic-400 text-[10px] font-black uppercase tracking-widest mb-4">Projected Annual Savings</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl md:text-5xl font-black text-white">KES {calculateSavings()}</span>
                  <span className="text-slate-500 text-sm">/ yr</span>
                </div>
              </div>
            </div>
          </div>

          {/* Airflow Calculator Card */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-[40px] shadow-2xl hover:border-emerald-500/30 transition-all group">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center border border-emerald-400/20">
                <i className="fas fa-wind"></i>
              </div>
              <h3 className="text-2xl font-bold">Airflow Optimizer</h3>
            </div>

            <div className="space-y-10">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-slate-300">Room Volume (m³)</label>
                  <span className="bg-emerald-600 text-[10px] px-2 py-1 rounded font-black">{roomVolume} m³</span>
                </div>
                <input 
                  type="range" min="10" max="500" step="10"
                  value={roomVolume} 
                  onChange={(e) => setRoomVolume(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="p-6 bg-emerald-500/5 rounded-3xl border border-emerald-500/10">
                <h4 className="text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-4">Requirement Analysis</h4>
                <div className="flex justify-between items-end">
                   <div>
                     <div className="text-3xl font-black text-white">{calculateAirflow()}</div>
                     <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">m³/h Recommended Flow</p>
                   </div>
                   <div className="text-right">
                     <div className="text-emerald-400 font-bold">18 ACH</div>
                     <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Cycle Rate</p>
                   </div>
                </div>
              </div>

              <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-emerald-900/20">
                Generate Full Technical Report
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
           <p className="text-slate-500 text-xs italic">* Estimates based on current Kenya Power domestic/commercial tariffs. For accurate industrial audits, contact our Solai Road engineering team.</p>
        </div>
      </div>
    </section>
  );
};

export default InteractiveTools;
