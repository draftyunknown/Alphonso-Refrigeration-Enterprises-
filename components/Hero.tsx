
import React from 'react';

interface HeroProps {
  onExplore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <div className="relative min-h-[750px] flex items-center overflow-hidden bg-slate-950">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=1920" 
          alt="Modern Industrial Refrigeration" 
          className="w-full h-full object-cover opacity-30 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900/90 to-arctic-900/40"></div>
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-950 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="max-w-3xl text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-arctic-500/10 border border-arctic-400/20 text-arctic-300 text-xs font-bold mb-8 backdrop-blur-md uppercase tracking-[0.2em]">
              <span className="flex h-2 w-2 rounded-full bg-arctic-400 mr-3 animate-pulse"></span>
              Nairobi's Cold Chain Specialists
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 leading-[1.1] tracking-tight">
              Preserving <span className="bg-clip-text text-transparent bg-gradient-to-r from-arctic-300 to-white">Freshness</span> With Precision.
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl leading-relaxed mx-auto lg:mx-0">
              Alphonso Refrigeration Enterprises provides high-end industrial cooling and domestic repair solutions across Kenya's capital.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <button 
                onClick={onExplore}
                className="bg-arctic-600 hover:bg-arctic-500 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 shadow-2xl shadow-arctic-900/50 flex items-center justify-center gap-3"
              >
                Explore Solutions
                <i className="fas fa-chevron-right text-sm"></i>
              </button>
              <a 
                href="tel:0722231559"
                className="bg-white/5 hover:bg-white/10 backdrop-blur-xl text-white border border-white/10 px-10 py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 group"
              >
                <i className="fas fa-phone-alt text-arctic-400 group-hover:rotate-12 transition-transform"></i>
                Emergency Dispatch
              </a>
            </div>

            <div className="mt-16 flex flex-wrap justify-center lg:justify-start gap-10 opacity-60">
               <div className="flex items-center gap-3">
                 <div className="text-2xl font-bold text-white">12+</div>
                 <div className="text-[10px] text-slate-400 uppercase tracking-widest leading-tight">Years<br/>Expertise</div>
               </div>
               <div className="w-px h-8 bg-slate-800"></div>
               <div className="flex items-center gap-3">
                 <div className="text-2xl font-bold text-white">4.6</div>
                 <div className="text-[10px] text-slate-400 uppercase tracking-widest leading-tight">Google<br/>Rating</div>
               </div>
               <div className="w-px h-8 bg-slate-800"></div>
               <div className="flex items-center gap-3">
                 <div className="text-2xl font-bold text-white">24/7</div>
                 <div className="text-[10px] text-slate-400 uppercase tracking-widest leading-tight">Priority<br/>Support</div>
               </div>
            </div>
          </div>

          <div className="hidden lg:block relative w-1/3">
             <div className="animate-float relative z-10">
               <div className="bg-slate-900/80 backdrop-blur-2xl p-8 rounded-[40px] border border-white/10 shadow-3xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-arctic-500 flex items-center justify-center text-white">
                      <i className="fas fa-bolt"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-white">System Health</h4>
                      <p className="text-xs text-arctic-400">Optimized Performance</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                     <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full w-[94%] bg-arctic-500"></div>
                     </div>
                     <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase">
                        <span>Efficiency</span>
                        <span className="text-arctic-400">94%</span>
                     </div>
                  </div>
               </div>
             </div>
             {/* Glowing Orbs */}
             <div className="absolute -top-10 -right-10 w-64 h-64 bg-arctic-500/20 blur-[100px] rounded-full"></div>
             <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-600/10 blur-[80px] rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
