
import React, { useState } from 'react';

const SERVICES_DATA = [
  {
    id: 'commercial',
    title: "Commercial Refrigeration",
    description: "Expert installation and repair for supermarkets, restaurants, and hotels.",
    icon: "fa-store",
    estTime: "4-8 Hours",
    estPrice: "From KES 15,000",
    color: "bg-arctic-500"
  },
  {
    id: 'domestic',
    title: "Domestic Repair",
    description: "Quality household refrigerator and freezer repairs with genuine parts.",
    icon: "fa-home",
    estTime: "1-3 Hours",
    estPrice: "From KES 3,500",
    color: "bg-indigo-500"
  },
  {
    id: 'maintenance',
    title: "Maintenance Contracts",
    description: "Preventative care to ensure your systems never fail and stay efficient.",
    icon: "fa-tools",
    estTime: "Scheduled",
    estPrice: "KES 5,000/mo",
    color: "bg-emerald-500"
  },
  {
    id: 'coldroom',
    title: "Cold Storage",
    description: "Design and installation of large-scale industrial cold rooms and units.",
    icon: "fa-warehouse",
    estTime: "Project-based",
    estPrice: "Custom Quote",
    color: "bg-slate-700"
  }
];

const Services: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="py-24 bg-white" id="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6 text-center md:text-left">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-extrabold text-slate-950 mb-4 tracking-tight">Our Specialty Services</h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              Tailored cooling solutions for every scale, from residential kitchens to industrial warehouses.
            </p>
          </div>
          <div className="bg-slate-50 p-1.5 rounded-2xl border border-slate-100 hidden md:flex">
             <button className="px-6 py-2 bg-white shadow-sm rounded-xl font-bold text-sm text-arctic-600">Overview</button>
             <button className="px-6 py-2 rounded-xl font-bold text-sm text-slate-400 hover:text-slate-600 transition-colors">Emergency</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {SERVICES_DATA.map((service) => (
            <button
              key={service.id}
              onClick={() => setSelectedId(service.id)}
              className={`group text-left p-1 rounded-[32px] transition-all duration-500 ${
                selectedId === service.id 
                ? 'bg-gradient-to-b from-arctic-400 to-arctic-600 shadow-2xl shadow-arctic-200 -translate-y-2' 
                : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              <div className="bg-white h-full rounded-[30px] p-8 transition-colors group-hover:bg-white/95">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-all ${
                  selectedId === service.id ? service.color + ' text-white scale-110' : 'bg-slate-100 text-slate-600 group-hover:scale-110'
                }`}>
                  <i className={`fas ${service.icon} text-2xl`}></i>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-4 tracking-tight">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  {service.description}
                </p>
                
                {selectedId === service.id ? (
                  <div className="pt-6 border-t border-slate-100 space-y-3 animate-fadeIn">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-bold uppercase tracking-widest">Duration</span>
                      <span className="font-bold text-slate-900">{service.estTime}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-bold uppercase tracking-widest">Starting</span>
                      <span className="font-bold text-emerald-600">{service.estPrice}</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-arctic-600 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    View Details <i className="fas fa-arrow-right"></i>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Upsell Section */}
        <div className="relative rounded-[40px] overflow-hidden">
          <div className="absolute inset-0 bg-slate-950">
             <img src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover opacity-20" alt="Engine" />
             <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent"></div>
          </div>
          <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl text-center md:text-left">
              <span className="bg-emerald-500 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest mb-6 inline-block">Pro-Partner Program</span>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight tracking-tight">Protect Your Business with a Maintenance Plan</h3>
              <p className="text-slate-400 text-lg">
                Commercial clients save up to 30% on emergency repairs. Includes priority scheduling and automated system health reporting.
              </p>
            </div>
            <button className="whitespace-nowrap bg-white text-slate-950 hover:bg-arctic-50 px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-xl shadow-black/20 transform hover:scale-105 active:scale-95">
              Get Subscription Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
