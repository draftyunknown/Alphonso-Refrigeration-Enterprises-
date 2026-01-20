
import React, { useState } from 'react';

interface Article {
  title: string;
  category: 'Maintenance' | 'Commercial' | 'Industrial' | 'Domestic' | 'Safety';
  date: string;
  image: string;
  excerpt: string;
  content: string;
}

const BLOG_POSTS: Article[] = [
  {
    title: "5 Signs Your Compressor is Failing",
    category: "Maintenance",
    date: "May 12, 2024",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=600",
    excerpt: "Detecting compressor issues early can save you thousands in repair costs. Look out for clicking sounds and uneven temperatures.",
    content: "The compressor is the heart of your refrigeration system. At Alphonso Refrigeration, we often see failures that could have been prevented. Key signs include: 1. Unusual loud noises or clicking. 2. The fridge is not cooling despite the fan running. 3. Short cycling (turning on and off frequently). 4. A significant spike in electricity bills. If you notice these, call us on 0722 231559 immediately."
  },
  {
    title: "Energy Saving Tips for Supermarkets",
    category: "Commercial",
    date: "April 28, 2024",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600",
    excerpt: "Large scale cooling accounts for 60% of supermarket energy bills. Learn how to optimize your display units.",
    content: "Supermarkets in Nairobi face high ambient temperatures. To save costs: Ensure night curtains are used on open display cases. Regularly clean condenser coils to prevent the motors from overworking. We provide monthly maintenance audits specifically for retail chains to ensure peak efficiency and food safety compliance."
  },
  {
    title: "Understanding Cold Room Insulation",
    category: "Industrial",
    date: "April 15, 2024",
    image: "https://images.unsplash.com/photo-1516550135131-fe3dcb0bedc7?auto=format&fit=crop&q=80&w=600",
    excerpt: "Why the R-value of your polyurethane panels matters for long-term storage of perishables.",
    content: "Building a cold room requires precise engineering. At Alphonso Refrigeration Enterprises, we use high-density PIR/PUR panels. Proper insulation prevents 'thermal bridging' which causes ice buildup and structural damage. Our industrial team specializes in Solai Road workshop pre-fabrications for quick on-site assembly."
  },
  {
    title: "The Importance of Gas Refilling (Recharging)",
    category: "Domestic",
    date: "March 20, 2024",
    image: "https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&q=80&w=600",
    excerpt: "Is your fridge running but not cold? You might have a refrigerant leak. Here is what to do.",
    content: "Many homeowners make the mistake of just 'adding more gas.' A refrigeration system is a sealed loop; if gas is low, there is a leak. Our technicians don't just refill; we find the leak, seal it, and vacuum the system before recharging to ensure your domestic fridge lasts for another decade."
  },
  {
    title: "Safe Food Handling in Cold Storage",
    category: "Safety",
    date: "March 05, 2024",
    image: "https://images.unsplash.com/photo-1547573854-74d2a71d0826?auto=format&fit=crop&q=80&w=600",
    excerpt: "Maintaining the 'Cold Chain' from delivery to customer. A guide for Nairobi restaurants.",
    content: "Health inspections are rigorous. Maintaining a consistent temperature below 4°C is vital. We install remote monitoring systems that alert your phone if a fridge door is left open or a motor fails, ensuring you never lose stock due to spoilage."
  },
  {
    title: "Air Conditioning vs Refrigeration",
    category: "Maintenance",
    date: "Feb 18, 2024",
    image: "https://images.unsplash.com/photo-1599708145755-9f939e1a965d?auto=format&fit=crop&q=80&w=600",
    excerpt: "Common misconceptions about cooling systems and why they need different maintenance routines.",
    content: "While both use the same principles, an AC works for human comfort while a fridge works for product preservation. Alphonso Enterprises handles both, ensuring your office stays cool and your pantry stays fresh. Regular filter cleaning is the #1 way to extend AC life in dusty areas."
  }
];

const BlogSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-arctic-600 font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">Cooling Knowledge Base</span>
            <h2 className="text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">Expert Technical <span className="text-arctic-600">Insights</span></h2>
          </div>
          <p className="text-slate-500 text-sm max-w-sm">Deep dives into refrigeration engineering and maintenance best practices for professionals.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, i) => (
            <div 
              key={i} 
              className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 group flex flex-col h-full"
            >
              <div className="h-60 overflow-hidden relative bg-slate-200">
                <img 
                  src={post.image} 
                  alt={`${post.title} - ${post.category}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-6 left-6">
                  <span className="text-[10px] font-black text-white uppercase tracking-widest bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <i className="fas fa-calendar-alt text-[10px] text-slate-300"></i>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{post.date}</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-arctic-600 transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-auto pt-6 border-t border-slate-50">
                  <button 
                    onClick={() => setSelectedArticle(post)}
                    className="group/btn inline-flex items-center gap-3 text-arctic-600 font-black text-xs uppercase tracking-widest hover:text-arctic-800 transition-colors"
                  >
                    Explore Document <i className="fas fa-chevron-right text-[10px] transform group-hover/btn:translate-x-1 transition-transform"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-10 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-white w-full max-w-4xl max-h-full rounded-[40px] overflow-y-auto shadow-3xl relative">
            <button 
              onClick={() => setSelectedArticle(null)}
              className="sticky top-6 float-right mr-6 z-20 w-12 h-12 bg-white shadow-xl rounded-full flex items-center justify-center text-slate-900 hover:text-red-600 transition-all hover:rotate-90"
              aria-label="Close modal"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
            
            <div className="h-80 md:h-[450px] relative">
               <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
            </div>
            
            <div className="px-8 md:px-20 pb-20 -mt-20 relative z-10">
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <span className="bg-arctic-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                  {selectedArticle.category}
                </span>
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">{selectedArticle.date}</span>
                <div className="h-4 w-px bg-slate-200"></div>
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Ref: #AR-{Math.floor(Math.random()*10000)}</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-black text-slate-950 mb-10 leading-[1.1] tracking-tight">
                {selectedArticle.title}
              </h2>
              
              <div className="prose prose-slate max-w-none text-slate-600 text-lg leading-relaxed space-y-6">
                {selectedArticle.content.split('\n').map((para, idx) => (
                  <p key={idx} className="mb-4">{para}</p>
                ))}
              </div>
              
              <div className="mt-16 p-10 bg-slate-950 rounded-[32px] text-white flex flex-col md:flex-row items-center justify-between gap-10 border border-white/5 shadow-2xl">
                <div className="max-w-md text-center md:text-left">
                  <h4 className="text-2xl font-bold mb-2">Technical Consultancy</h4>
                  <p className="text-slate-400 text-sm">Need deep-level diagnostics for your industrial facility? Our Solai Road engineers are ready to assist.</p>
                </div>
                <a 
                  href="tel:0722231559"
                  className="bg-arctic-600 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-arctic-900/50 hover:bg-arctic-500 transition-all transform hover:scale-105"
                >
                  <i className="fas fa-phone-alt mr-3"></i>
                  Call 0722 231559
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default BlogSection;
