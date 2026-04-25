import React from 'react';

export default function FinalCTA() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden flex items-center justify-center text-center"
      style={{ background: 'linear-gradient(135deg, #1E1C19 0%, #2C2820 100%)' }}
    >
      {/* Decorative side lines */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[120px] h-[1px] bg-gold opacity-50 hidden md:block" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[120px] h-[1px] bg-gold opacity-50 hidden md:block" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 w-full">
        <h2 className="fade-up font-serif text-[48px] md:text-[64px] text-white font-light leading-[1.1] mb-6">
          Ready to Elevate Your Space?
        </h2>
        
        <p className="fade-up font-sans text-[17px] text-white/70 font-light leading-[1.8] max-w-2xl mx-auto mb-12">
          Book a free consultation and let us create something timeless together.
        </p>
        
        <div className="fade-up flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
          <button className="w-full sm:w-auto bg-gold text-white h-[56px] px-[32px] text-[12px] uppercase tracking-widest-plus font-medium transition-all duration-300 hover:bg-[#b8955c] gold-glow">
            Schedule Free Consultation
          </button>
          
          <a 
            href="https://wa.me/919876543210?text=Hi,%20I'd%20like%20to%20book%20a%20consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center h-[56px] px-[32px] border border-gold text-gold bg-transparent text-[12px] uppercase tracking-widest-plus font-medium transition-all duration-300 hover:bg-gold hover:text-white group"
          >
            {/* WhatsApp SVG Icon */}
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 mr-3 group-hover:text-white text-gold border-0 transition-colors">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
            </svg>
            WhatsApp Us Now
          </a>
        </div>
        
        <div className="fade-up flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 font-sans text-[12px] text-white/40">
          <span className="flex items-center"><span className="text-gold mr-2">✓</span> No commitment required</span>
          <span className="flex items-center"><span className="text-gold mr-2">✓</span> 100% free first consultation</span>
          <span className="flex items-center"><span className="text-gold mr-2">✓</span> Response within 2 hours</span>
        </div>
      </div>
    </section>
  );
}
