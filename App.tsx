
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import ContactInfo from './components/ContactInfo';
import CoolingConsultant from './components/CoolingConsultant';
import BookingCalendar from './components/BookingCalendar';
import BlogSection from './components/BlogSection';
import ClientPortal from './components/ClientPortal';
import Footer from './components/Footer';
import TrustSection from './components/TrustSection';
import InteractiveTools from './components/InteractiveTools';

type Tab = 'home' | 'services' | 'ai' | 'portal';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activeTab={activeTab} setActiveTab={(t) => setActiveTab(t as Tab)} />
      
      <main className="flex-grow pt-16">
        {activeTab === 'home' && (
          <>
            <Hero onExplore={() => setActiveTab('services')} />
            
            <TrustSection />

            <section className="py-20 bg-slate-100 overflow-hidden">
               <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Fast & Easy Scheduling</h2>
                    <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                      Don't let your business halt because of cooling issues. Use our instant booking tool to secure a technician on Solai Road or on-site at your premises.
                    </p>
                    <div className="flex gap-6 mb-8">
                       <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">4.6</div>
                          <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">Rating</div>
                       </div>
                       <div className="w-px h-10 bg-slate-300"></div>
                       <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">12</div>
                          <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">Reviews</div>
                       </div>
                    </div>
                  </div>
                  <BookingCalendar />
               </div>
            </section>

            <InteractiveTools />

            <BlogSection />

            <ContactInfo />
            
            {/* AR/3D Teaser Section */}
            <section className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4">
                <div className="bg-slate-900 rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center overflow-hidden relative">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[100px] rounded-full"></div>
                   <div className="md:w-1/2 relative z-10">
                      <div className="relative group">
                         <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800" alt="3D Product View" className="rounded-3xl shadow-2xl transition-transform duration-500 group-hover:scale-105 opacity-80" />
                         <div className="absolute inset-0 flex items-center justify-center">
                            <button className="bg-white/90 backdrop-blur text-blue-600 px-8 py-4 rounded-full font-bold shadow-2xl flex items-center gap-3 transform hover:scale-110 transition-all">
                               <i className="fas fa-cube"></i>
                               Enter 3D Preview
                            </button>
                         </div>
                      </div>
                   </div>
                   <div className="md:w-1/2 relative z-10 text-white">
                      <h3 className="text-3xl font-bold mb-6">AR & 3D Visualization</h3>
                      <p className="text-slate-400 mb-8 text-lg">Measure and visualize cold room installations or refrigerator placements in your specific space before committing to a purchase.</p>
                      <ul className="space-y-4">
                         <li className="flex items-center gap-3">
                            <i className="fas fa-check-circle text-blue-400"></i>
                            <span className="font-medium">Real-time Dimensioning</span>
                         </li>
                         <li className="flex items-center gap-3">
                            <i className="fas fa-check-circle text-blue-400"></i>
                            <span className="font-medium">Virtual Equipment Placement</span>
                         </li>
                         <li className="flex items-center gap-3">
                            <i className="fas fa-check-circle text-blue-400"></i>
                            <span className="font-medium">Compatible with most Smart Phones</span>
                         </li>
                      </ul>
                   </div>
                </div>
              </div>
            </section>
          </>
        )}
        
        {activeTab === 'services' && <Services />}
        {activeTab === 'ai' && <CoolingConsultant />}
        {activeTab === 'portal' && <ClientPortal />}
      </main>

      <Footer />
    </div>
  );
};

export default App;
