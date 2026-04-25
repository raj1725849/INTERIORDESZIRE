import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const contentRef = useRef(null);
  
  return (
    <section id="home" className="relative h-[100svh] w-full flex overflow-hidden bg-ivory">
      {/* Left Content Area 45% */}
      <div className="w-full md:w-[45%] flex flex-col justify-center px-6 lg:pl-12 lg:pr-8 z-20 pt-20" ref={contentRef}>
        <div className="max-w-2xl">
          <p className="fade-up text-gold text-[11px] font-medium tracking-[0.3em] uppercase mb-6">
            Luxury Interior Design Studio
          </p>
          
          <h1 className="hero-title text-white md:text-black font-serif text-[52px] lg:text-[84px] leading-[0.95] tracking-tight mb-8">
            <span className="block will-change-all">Design Spaces That</span>
            <span className="block will-change-all">Reflect Your</span>
            <span className="block will-change-all">Lifestyle<span className="text-gold">.</span></span>
          </h1>
          
          <p className="fade-up text-white/90 md:text-muted text-[17px] font-light leading-relaxed max-w-[420px] mb-10">
            Luxury interiors crafted with elegance, precision, and functionality — for modern homes and premium spaces.
          </p>
          
          <div className="fade-up flex flex-col sm:flex-row items-start sm:items-center gap-6 will-change-all">
            <button className="bg-gold text-white px-8 py-4 text-[12px] font-medium tracking-widest-plus uppercase transition-all duration-300 hover:bg-[#b8955c] gold-glow touch-scale">
              Book Free Consultation
            </button>
            <button className="flex items-center text-white md:text-charcoal text-[12px] font-medium tracking-widest-plus uppercase hover:text-gold transition-colors group touch-opacity">
              View Projects 
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Right Visual Area 55% */}
      <div className="hidden md:block w-[55%] relative overflow-hidden bg-cream">
        <div className="absolute inset-0 bg-gradient-to-r from-ivory via-transparent to-transparent z-10" />
        
        {/* Artistic composition */}
        <div className="absolute inset-0 flex items-center justify-center">
            {/* Main large frame */}
            <div className="hero-bg w-[80%] h-[70%] bg-charcoal relative transform rotate-1 shadow-2xl overflow-hidden">
               <div className="absolute inset-0 bg-cover bg-center opacity-80" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80)' }} />
               <div className="absolute inset-0 opacity-40 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #C9A96E 0%, transparent 70%)' }}></div>
               <div className="absolute bottom-8 left-8 text-white z-20">
                  <p className="text-[10px] tracking-widest-plus uppercase opacity-60 mb-1">Project Showcase</p>
                  <h3 className="text-2xl font-serif text-white">The Horizon Residence</h3>
               </div>
               <div className="absolute inset-0 flex items-center justify-center text-white/10 text-8xl lg:text-9xl font-serif pointer-events-none">Elegance</div>
            </div>
            
            {/* Small overlapping swatch frame */}
            <div className="absolute top-[15%] right-10 w-48 h-64 bg-white shadow-xl z-20 border-[8px] border-white transform -rotate-3 overflow-hidden group">
               <div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80)' }}>
                  <div className="w-full h-full bg-black/10 flex items-center justify-center text-white text-xs text-center p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 backdrop-blur-sm tracking-widest-plus">[ LUXURY SWATCH ]</div>
               </div>
            </div>
        </div>

        {/* Founder signature */}
        <div className="absolute bottom-12 right-12 text-right z-30">
          <div className="h-px w-24 bg-gold ml-auto mb-4" />
          <p className="font-serif text-3xl mb-1 text-charcoal signature-font">Elena Rostova</p>
          <p className="text-[10px] tracking-[0.25em] uppercase text-muted">Founder & Principal Designer</p>
        </div>
      </div>
      
      {/* Mobile background (since right area is hidden) */}
      <div className="md:hidden absolute inset-0 z-0">
        <div className="absolute inset-0 bg-cover bg-[65%_center] bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)' }}
        />
        <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
      </div>
    </section>
  );
}
