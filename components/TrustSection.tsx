
import React from 'react';

const TrustSection: React.FC = () => {
  const certifications = [
    { name: 'NCA Certified', icon: 'fa-shield-halved' },
    { name: 'Licensed HVAC', icon: 'fa-file-contract' },
    { name: 'Safety First', icon: 'fa-hard-hat' },
    { name: 'Authorized Dealer', icon: 'fa-check-double' }
  ];

  const projects = [
    { 
      title: 'Supermarket Restoration', 
      desc: 'Complete overhaul of 12 open display units.',
      // High quality retail refrigeration images
      before: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600',
      after: 'https://images.unsplash.com/photo-1604719312563-8912e9227c6c?auto=format&fit=crop&q=80&w=600'
    },
    { 
      title: 'Industrial Cold Room', 
      desc: 'New PIR panel installation in Limuru.',
      // Industrial cold storage images
      before: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600',
      after: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=600'
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Certifications */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          {certifications.map((cert, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-blue-400 hover:shadow-md transition-all">
              <i className={`fas ${cert.icon} text-3xl text-blue-600 mb-4`}></i>
              <span className="font-bold text-slate-800">{cert.name}</span>
            </div>
          ))}
        </div>

        {/* Project Gallery */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
              Quality You Can <span className="text-blue-600 underline decoration-blue-200 decoration-4 underline-offset-8">See</span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Compare our work results from initial fault to professional restoration.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {projects.map((proj, idx) => (
              <div key={idx} className="group">
                <div className="flex flex-col sm:flex-row gap-4 h-auto sm:h-72 mb-6">
                  {/* Before Side */}
                  <div className="flex-1 relative rounded-3xl overflow-hidden shadow-lg bg-slate-200">
                    <img 
                      src={proj.before} 
                      alt={`${proj.title} before`}
                      className="w-full h-full object-cover grayscale brightness-75 transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-full tracking-widest uppercase border border-white/20">
                      Before
                    </div>
                  </div>
                  
                  {/* After Side */}
                  <div className="flex-1 relative rounded-3xl overflow-hidden shadow-2xl ring-4 ring-blue-500/20 bg-blue-50">
                    <img 
                      src={proj.after} 
                      alt={`${proj.title} after`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full tracking-widest uppercase shadow-lg">
                      After
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group-hover:shadow-md transition-shadow">
                  <h3 className="font-bold text-xl text-slate-900 mb-2 flex items-center gap-2">
                    <i className="fas fa-certificate text-blue-500 text-sm"></i>
                    {proj.title}
                  </h3>
                  <p className="text-slate-600">{proj.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Logos */}
        <div className="mt-24 border-t border-slate-200 pt-16">
          <p className="text-center text-sm font-bold text-slate-400 uppercase tracking-[0.3em] mb-12">
            Trusted by Nairobi's Leading Brands
          </p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 px-4">
             {/* Realistic Nairobi/Retail relevant brand icons */}
             <div className="flex flex-col items-center gap-2 opacity-40 hover:opacity-100 transition-opacity cursor-default">
               <i className="fas fa-shopping-cart text-3xl"></i>
               <span className="text-[10px] font-bold">RETAIL</span>
             </div>
             <div className="flex flex-col items-center gap-2 opacity-40 hover:opacity-100 transition-opacity cursor-default">
               <i className="fas fa-utensils text-3xl"></i>
               <span className="text-[10px] font-bold">DINING</span>
             </div>
             <div className="flex flex-col items-center gap-2 opacity-40 hover:opacity-100 transition-opacity cursor-default">
               <i className="fas fa-hotel text-3xl"></i>
               <span className="text-[10px] font-bold">HOTELS</span>
             </div>
             <div className="flex flex-col items-center gap-2 opacity-40 hover:opacity-100 transition-opacity cursor-default">
               <i className="fas fa-industry text-3xl"></i>
               <span className="text-[10px] font-bold">LOGISTICS</span>
             </div>
             <div className="flex flex-col items-center gap-2 opacity-40 hover:opacity-100 transition-opacity cursor-default">
               <i className="fas fa-clinic-medical text-3xl"></i>
               <span className="text-[10px] font-bold">MEDICAL</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
