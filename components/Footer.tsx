
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10 relative overflow-hidden">
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <i className="fas fa-snowflake text-white text-xl"></i>
              </div>
              <span className="font-bold text-xl uppercase tracking-widest">Alphonso</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-sm">
              Providing Nairobi with professional cooling and refrigeration solutions since 2012. Our expertise ensures your perishables stay fresh and your systems stay efficient.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6 text-white border-b border-blue-600/30 pb-2 inline-block">Services</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Supermarket Solutions</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Restaurant Equipment</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Domestic Maintenance</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Cold Room Construction</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-white border-b border-blue-600/30 pb-2 inline-block">Support</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Book a Technician</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">AI Cooling Guide</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Spare Parts Catalog</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Emergency Call-out</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-white border-b border-blue-600/30 pb-2 inline-block">Contact</h4>
            <div className="space-y-4 text-slate-400 text-sm">
              <p className="flex items-start gap-3">
                <i className="fas fa-map-marker-alt text-blue-500 mt-1"></i>
                Solai Road, Nairobi, Kenya
              </p>
              <p className="flex items-center gap-3">
                <i className="fas fa-phone-alt text-blue-500"></i>
                0722 231559
              </p>
              <div className="flex gap-4 pt-4">
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-blue-600 transition-all hover:-translate-y-1">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a 
                  href="https://wa.me/254722231559" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-green-600 transition-all hover:-translate-y-1"
                >
                  <i className="fab fa-whatsapp"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-blue-600 transition-all hover:-translate-y-1">
                  <i className="fas fa-envelope"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs uppercase tracking-widest font-medium">
          <p>© {new Date().getFullYear()} Alphonso Refrigeration Enterprises.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-slate-300">Privacy</a>
            <a href="#" className="hover:text-slate-300">Terms</a>
            <a href="#" className="hover:text-slate-300">GDPR</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
