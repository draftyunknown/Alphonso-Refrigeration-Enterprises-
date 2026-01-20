
import React, { useState } from 'react';

const BookingCalendar: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ date: '', time: '', type: 'Repair' });

  const days = [
    { name: 'Mon', full: 'Monday' },
    { name: 'Tue', full: 'Tuesday' },
    { name: 'Wed', full: 'Wednesday' },
    { name: 'Thu', full: 'Thursday' },
    { name: 'Fri', full: 'Friday' },
    { name: 'Sat', full: 'Saturday' }
  ];
  const times = ['09:00 AM', '11:00 AM', '01:00 PM', '03:00 PM'];

  return (
    <div className="max-w-xl mx-auto bg-white rounded-[40px] shadow-3xl overflow-hidden border border-slate-100 flex flex-col">
      <div className="bg-slate-950 p-8 text-white relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <i className="fas fa-calendar-alt text-6xl"></i>
        </div>
        <div className="relative z-10">
          <h3 className="text-2xl font-extrabold mb-1">Instant Scheduling</h3>
          <p className="text-arctic-400 text-xs font-black uppercase tracking-widest">Solai Road Quick Dispatch</p>
        </div>
        
        <div className="flex gap-2 mt-8">
           {[1, 2, 3].map(s => (
             <div key={s} className={`h-1 flex-grow rounded-full transition-all duration-500 ${step >= s ? 'bg-arctic-500' : 'bg-slate-800'}`}></div>
           ))}
        </div>
      </div>
      
      <div className="p-10 flex-grow">
        {step === 1 && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-4 text-center">Select Available Day</label>
              <div className="grid grid-cols-3 gap-4">
                {days.map(day => (
                  <button 
                    key={day.name}
                    onClick={() => setFormData({...formData, date: day.full})}
                    className={`p-4 rounded-2xl border-2 transition-all group ${
                      formData.date === day.full 
                      ? 'bg-arctic-600 border-arctic-600 text-white shadow-xl shadow-arctic-200' 
                      : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-arctic-300'
                    }`}
                  >
                    <span className="block text-lg font-bold">{day.name}</span>
                    <span className={`text-[9px] font-black uppercase tracking-tighter ${formData.date === day.full ? 'text-arctic-100' : 'text-slate-400'}`}>Available</span>
                  </button>
                ))}
              </div>
            </div>
            
            <button 
              disabled={!formData.date}
              onClick={() => setStep(2)}
              className="w-full bg-slate-950 hover:bg-slate-900 disabled:opacity-50 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-slate-200"
            >
              Configure Time Slot <i className="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-4 text-center">Pick a Time Slot</label>
              <div className="grid grid-cols-2 gap-4">
                {times.map(time => (
                  <button 
                    key={time}
                    onClick={() => setFormData({...formData, time: time})}
                    className={`p-5 rounded-2xl border-2 transition-all flex items-center justify-between group ${
                      formData.time === time 
                      ? 'bg-arctic-600 border-arctic-600 text-white shadow-xl' 
                      : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-arctic-300'
                    }`}
                  >
                    <span className="font-bold">{time}</span>
                    <i className={`fas fa-clock text-xs ${formData.time === time ? 'text-arctic-200' : 'text-slate-300'}`}></i>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setStep(1)} className="px-6 bg-slate-100 text-slate-600 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-colors">Back</button>
              <button 
                disabled={!formData.time}
                onClick={() => setStep(3)}
                className="flex-grow bg-arctic-600 hover:bg-arctic-700 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-arctic-200"
              >
                Confirm Dispatch
              </button>
            </div>
            <p className="text-[10px] text-slate-400 text-center flex items-center justify-center gap-2">
              <i className="fas fa-comment-dots text-arctic-500"></i>
              SMS Notification will be sent instantly upon confirmation.
            </p>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-12 animate-bounceIn">
            <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 relative">
               <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-20"></div>
               <i className="fas fa-check text-4xl relative z-10"></i>
            </div>
            <h4 className="text-3xl font-black text-slate-950 mb-4 tracking-tight">Booking Secured</h4>
            <div className="bg-slate-50 p-6 rounded-3xl mb-8 border border-slate-100">
               <p className="text-sm text-slate-500 mb-2 font-bold uppercase tracking-widest">Appointment Details</p>
               <p className="text-slate-900 font-extrabold text-lg">{formData.date} @ {formData.time}</p>
               <p className="text-xs text-slate-400 mt-2">Technician will call you via 0722 231559</p>
            </div>
            <button 
              onClick={() => { setStep(1); setFormData({date:'', time:'', type:'Repair'}); }} 
              className="text-arctic-600 font-black text-xs uppercase tracking-widest hover:text-arctic-800 transition-colors"
            >
              New Service Request <i className="fas fa-redo-alt ml-2"></i>
            </button>
          </div>
        )}
      </div>
      
      <div className="bg-slate-50 p-6 border-t border-slate-100 flex items-center justify-center gap-6">
         <div className="flex items-center gap-2">
            <i className="fas fa-shield-alt text-emerald-500 text-xs"></i>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">NCA Verified</span>
         </div>
         <div className="w-px h-4 bg-slate-200"></div>
         <div className="flex items-center gap-2">
            <i className="fas fa-bolt text-arctic-500 text-xs"></i>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">24h Response</span>
         </div>
      </div>
    </div>
  );
};

export default BookingCalendar;
