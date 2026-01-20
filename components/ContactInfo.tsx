
import React from 'react';

const ContactInfo: React.FC = () => {
  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Alphonso Refrigeration</h2>
              <p className="text-slate-600">Premium refrigeration solutions and on-site repair services in Nairobi.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {/* Service & Offerings */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-blue-600">Service Options</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-slate-700">
                    <i className="fas fa-check-circle text-green-500"></i>
                    <span>On-site services</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <i className="fas fa-globe text-blue-500"></i>
                    <span>Online availability</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <i className="fas fa-tools text-slate-500"></i>
                    <span>Full Repair services</span>
                  </div>
                </div>
              </div>

              {/* Payments */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-blue-600">Payments</h4>
                <div className="flex items-center gap-2 text-slate-700">
                  <i className="fas fa-mobile-alt text-purple-600"></i>
                  <span>NFC mobile payments accepted</span>
                </div>
              </div>

              {/* Contact & Hours */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-blue-600">Location & Hours</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-slate-700">
                    <i className="fas fa-map-marker-alt mt-1 text-red-500"></i>
                    <div>
                      <p className="font-medium">Solai Road, Nairobi</p>
                      <p className="text-xs text-slate-500">MRXG+MM Nairobi</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700">
                    <i className="fas fa-phone-alt text-blue-500"></i>
                    <p className="font-medium">0722 231559</p>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700">
                    <i className="fab fa-whatsapp text-green-500 font-bold"></i>
                    <a href="https://wa.me/254722231559" target="_blank" rel="noopener noreferrer" className="hover:text-green-600 transition-colors">
                      WhatsApp: 0722 231559
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700">
                    <i className="fas fa-clock text-slate-400"></i>
                    <p>Open 8am · Closes 4pm</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="flex items-center gap-2 text-blue-700 font-bold mb-1">
                <i className="fas fa-star text-yellow-500"></i>
                <span>4.6 Rating</span>
              </div>
              <p className="text-sm text-blue-600">Based on 12 verified Google reviews</p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7906371556947!2d36.8335919!3d-1.294121!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f11181f6920f7%3A0x6d90a196d498184c!2sSolai%20Rd%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1710000000000!5m2!1sen!2ske" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Alphonso Refrigeration Location"
              ></iframe>
            </div>
            <div className="flex justify-between items-center px-2">
              <p className="text-sm text-slate-500 italic">Visit us at our Solai Road workshop for specialist consultations.</p>
              <a 
                href="https://maps.app.goo.gl/KQtzzFokVWsU9y5f7" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 text-sm font-bold hover:underline flex items-center gap-1"
              >
                Open in Google Maps <i className="fas fa-external-link-alt text-xs"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
