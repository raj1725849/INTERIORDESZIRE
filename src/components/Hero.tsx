import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const contentRef = useRef(null);
  
  return (
    <section id="home" className="relative h-[100svh] w-full flex items-center overflow-hidden bg-black">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          preload="auto"
          className="w-full h-full object-cover opacity-80"
        >
          <source src="/Smooth_Image_Transition_Video_Prompt.webm" type="video/webm" />
          Your browser does not support the video tag.
        </video>
        {/* Cinematic Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent z-10" />
        <div className="absolute inset-0 bg-black/20 z-10" />
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-6 lg:px-12 z-20 relative" ref={contentRef}>
        <div className="max-w-4xl">
          <p className="fade-up text-gold text-[11px] md:text-[13px] font-medium tracking-[0.4em] uppercase mb-6">
            Luxury Interior Design Studio
          </p>
          
          <h1 className="hero-title text-white font-serif text-[48px] md:text-[84px] lg:text-[100px] leading-[1.1] md:leading-[0.95] tracking-tight mb-8">
            <span className="block will-change-all">Design Spaces That</span>
            <span className="block will-change-all">Reflect Your</span>
            <span className="block will-change-all">Lifestyle<span className="text-gold">.</span></span>
          </h1>
          
          <p className="fade-up text-white/80 text-[16px] md:text-[18px] font-light leading-relaxed max-w-[520px] mb-10">
            Luxury interiors crafted with elegance, precision, and functionality — for modern homes and premium spaces.
          </p>
          
          <div className="fade-up flex flex-col sm:flex-row items-start sm:items-center gap-6 will-change-all">
            <button className="bg-gold text-white px-10 py-5 text-[12px] font-medium tracking-widest-plus uppercase transition-all duration-500 hover:bg-[#b8955c] gold-glow touch-scale">
              Book Free Consultation
            </button>
            <button className="flex items-center text-white text-[12px] font-medium tracking-widest-plus uppercase hover:text-gold transition-colors group touch-opacity">
              View Projects 
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Scroll Indicator - Optional for premium feel */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-4 opacity-50">
        <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent" />
        <p className="text-[10px] tracking-[0.3em] uppercase text-white vertical-text">Scroll</p>
      </div>
      
      {/* Founder signature - Re-integrated elegantly */}
      <div className="absolute bottom-12 right-12 text-right z-30 hidden lg:block">
        <div className="h-px w-24 bg-gold ml-auto mb-4 opacity-50" />
        <p className="font-serif text-3xl mb-1 text-white signature-font">INTERIODEZIRE</p>
        <p className="text-[10px] tracking-[0.25em] uppercase text-white/60">Founder & Principal Designer</p>
      </div>
    </section>
  );
}

