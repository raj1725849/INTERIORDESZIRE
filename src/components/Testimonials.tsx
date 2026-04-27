import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Corbel Interior didn't just design our home; they understood exactly how we wanted to live. The attention to detail and material quality is simply unparalleled.",
    name: "Aarti Desai",
    project: "Villa Renovation, Mumbai",
  },
  {
    quote: "From the first 3D render to the final handover, the team was incredibly professional. They delivered a modular kitchen that is both a visual masterpiece and highly functional.",
    name: "Vikram Reddy",
    project: "Modular Kitchen, Bangalore",
  },
  {
    quote: "We wanted a modern, minimalist office that felt warm. The team nailed the brief. Their project management meant we didn't have to worry about a single contractor.",
    name: "Neha Sharma",
    project: "Contemporary Office, Pune",
  },
  {
    quote: "Every corner of our master bedroom now feels like a luxury resort. They brought in textures and lighting we wouldn't have ever thought of ourselves.",
    name: "Karan Singhania",
    project: "Luxury Master Bedroom, Delhi",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-[#0a0a0a] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-16 md:mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 text-center md:text-left items-center md:items-end">
          <div className="max-w-2xl">
            <p className="fade-up text-[10px] md:text-[11px] font-medium uppercase tracking-[0.4em] text-gold mb-6">CLIENT VOICES</p>
            <h2 className="fade-up font-serif text-[36px] md:text-[64px] text-white leading-[1.05]">
              Stories of <span className="italic text-gold">Refinement</span>.
            </h2>
          </div>
          <p className="fade-up text-white/40 text-[14px] md:text-[15px] max-w-xs font-light leading-relaxed">
            The most rewarding part of our craft is the legacy of comfort we leave behind.
          </p>
        </div>
      </div>

      <div className="relative w-full overflow-x-auto snap-x snap-mandatory hide-scrollbars cursor-grab active:cursor-grabbing pb-16 md:pb-20">
        <div className="flex gap-6 md:gap-8 w-max px-6 md:px-12">
          {testimonials.map((t, idx) => (
            <div 
              key={idx} 
              className="fade-up w-[85vw] md:w-[550px] snap-center shrink-0 bg-white/[0.02] border border-white/5 rounded-[4px] p-8 md:p-12 relative group md:hover:border-gold/30 transition-all duration-700"
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-700" />
              
              <span className="font-serif text-[100px] md:text-[160px] text-gold opacity-10 absolute -top-10 md:-top-16 left-4 md:left-6 leading-none select-none">
                "
              </span>
              
              <p className="font-serif text-[20px] md:text-[28px] text-white font-light italic leading-relaxed mb-10 md:mb-12 relative z-10">
                {t.quote}
              </p>
              
              <div className="mt-auto flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-[12px] md:text-[13px] text-gold uppercase tracking-[0.2em] mb-1 md:mb-2">{t.name}</h4>
                  <p className="font-sans text-[10px] md:text-[11px] text-white/30 uppercase tracking-widest">{t.project}</p>
                </div>
                <div className="flex text-gold/40">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} fill="currentColor" className="mr-1" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
