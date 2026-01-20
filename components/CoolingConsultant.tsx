
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are the AI Assistant for 'Alphonso Refrigeration Enterprises' located on Solai Road, Nairobi.
Our details:
- Services: Installation, maintenance, and repair of commercial and domestic systems.
- Clients: Restaurants, supermarkets, cold storage.
- Phone: 0722 231559.
- Rating: 4.6/5 stars.
- Hours: 8am to 4pm.
Your goal is to help users diagnose common fridge problems, suggest maintenance tips, and encourage them to book a professional service with us. 
Keep your tone professional, helpful, and localized to Kenya/Nairobi where appropriate.
If a problem sounds serious (leaks, gas smell, total failure), strongly advise calling Alphonso at 0722 231559 immediately.`;

const CoolingConsultant: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Hello! I am your Alphonso AI Specialist. How can I assist you with your cooling systems today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages.map(m => ({ parts: [{ text: m.text }] })), { parts: [{ text: userMessage }] }],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      const botResponse = response.text || "I apologize, but I'm having trouble connecting right now. Please call us directly at 0722 231559 for urgent assistance.";
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "Service temporarily unavailable. Please contact our Solai Road office at 0722 231559." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-20 min-h-[800px]">
      <div className="bg-slate-900 rounded-[48px] p-1 shadow-3xl border border-white/5 overflow-hidden">
        <div className="bg-white rounded-[44px] flex flex-col md:flex-row h-[750px] overflow-hidden">
          
          {/* Sidebar / Context */}
          <div className="w-full md:w-80 bg-slate-50 border-r border-slate-100 p-8 flex flex-col">
            <div className="flex items-center gap-4 mb-10">
              <div className="bg-arctic-600 text-white p-3 rounded-2xl shadow-xl shadow-arctic-200">
                <i className="fas fa-brain"></i>
              </div>
              <h2 className="font-extrabold text-xl text-slate-900">Expert AI</h2>
            </div>
            
            <div className="space-y-6">
               <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-arctic-600 mb-2">Capabilities</h4>
                 <ul className="text-sm text-slate-600 space-y-2">
                   <li className="flex gap-2">
                     <i className="fas fa-check-circle text-emerald-500 mt-1"></i>
                     <span>Fault Diagnosis</span>
                   </li>
                   <li className="flex gap-2">
                     <i className="fas fa-check-circle text-emerald-500 mt-1"></i>
                     <span>Efficiency Tips</span>
                   </li>
                   <li className="flex gap-2">
                     <i className="fas fa-check-circle text-emerald-500 mt-1"></i>
                     <span>Quote Estimates</span>
                   </li>
                 </ul>
               </div>

               <div className="bg-arctic-950 p-6 rounded-3xl text-white">
                 <p className="text-xs text-arctic-400 font-bold mb-3">URGENT SUPPORT</p>
                 <a href="tel:0722231559" className="text-lg font-bold hover:text-arctic-300 transition-colors">
                   0722 231559
                 </a>
                 <p className="text-[10px] opacity-60 mt-1">Dispatch Center • Solai Rd</p>
               </div>
            </div>
            
            <div className="mt-auto pt-8 flex items-center gap-3">
               <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
               <span className="text-xs font-bold text-slate-400">System Online</span>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="flex-grow flex flex-col h-full">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                   <i className="fas fa-headset"></i>
                 </div>
                 <div>
                   <h3 className="font-bold text-slate-900">Alphonso Smart-Assistant</h3>
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Active Consultation Session</p>
                 </div>
               </div>
            </div>

            <div className="flex-grow overflow-y-auto p-8 space-y-8 bg-slate-50/30">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-5 rounded-[24px] shadow-sm text-sm md:text-base leading-relaxed ${
                      msg.role === 'user' 
                      ? 'bg-arctic-600 text-white rounded-tr-none' 
                      : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'
                    }`}>
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    </div>
                    <span className="text-[9px] font-bold text-slate-400 mt-2 uppercase tracking-widest">
                      {msg.role === 'user' ? 'You' : 'Alphonso AI'}
                    </span>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 flex gap-2">
                    <div className="w-1.5 h-1.5 bg-arctic-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-arctic-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-arctic-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-8 bg-white border-t border-slate-100">
              <div className="relative group">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask a technical question or describe a fault..."
                  className="w-full px-8 py-5 bg-slate-100 rounded-3xl focus:outline-none focus:ring-2 focus:ring-arctic-500 text-slate-900 transition-all pr-20"
                />
                <button 
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                  className="absolute right-3 top-2 bottom-2 bg-arctic-600 hover:bg-arctic-700 disabled:opacity-50 text-white px-6 rounded-2xl transition-all shadow-lg"
                >
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CoolingConsultant;
