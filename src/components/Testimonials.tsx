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
    <section className="py-24 bg-dark-bg overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold mb-4">CLIENT STORIES</p>
        <h2 className="font-serif text-[42px] md:text-[52px] text-white leading-[1.1] max-w-2xl">
          Words From The Homes We Have Transformed
        </h2>
      </div>

      <div className="relative w-full overflow-x-auto snap-x snap-mandatory hide-scrollbars cursor-grab active:cursor-grabbing pb-12">
        <div className="flex gap-6 w-max px-6 md:px-12">
          {testimonials.map((t, idx) => (
            <div 
              key={idx} 
              className="w-[85vw] md:w-[500px] snap-center shrink-0 bg-white/[0.04] border border-gold/20 rounded-[8px] p-10 relative group hover:border-gold/40 transition-colors"
            >
              <span className="font-serif text-[120px] text-gold opacity-15 absolute -top-8 left-6 leading-none select-none">
                "
              </span>
              <p className="font-serif text-[22px] text-white font-light line-clamp-4 italic leading-[1.7] mb-8 relative z-10">
                {t.quote}
              </p>
              
              <div className="mt-auto">
                <div className="flex text-gold mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" className="mr-1" />
                  ))}
                </div>
                <h4 className="font-sans text-[13px] text-gold uppercase tracking-[0.15em] mb-1">{t.name}</h4>
                <p className="font-sans text-[12px] text-white/40">{t.project}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
