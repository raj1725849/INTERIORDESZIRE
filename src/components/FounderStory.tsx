import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 lg:gap-32 items-center">
          {/* Founder Image & Experience Badge */}
          <div className="relative flex justify-center lg:justify-start">
            <div className="fade-up w-full max-w-[500px] aspect-[3/4] rounded-[4px] overflow-hidden relative z-10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Principal Designer"
                className="w-full h-full object-cover transition-transform duration-1000 md:hover:scale-105"
              />
            </div>
            {/* Decorative offset border */}
            <div className="absolute inset-0 border border-gold/30 translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6 z-0 rounded-[4px] max-w-[500px] mx-auto lg:mx-0" />
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-2 md:-bottom-10 md:-right-4 lg:-right-10 bg-gold text-white p-6 md:p-8 rounded-[4px] shadow-2xl z-20 fade-up">
              <p className="text-[32px] md:text-[42px] font-serif leading-none mb-1">12+</p>
              <p className="text-[9px] md:text-[10px] uppercase tracking-widest-plus leading-tight opacity-80">Years of Luxury<br/>Excellence</p>
            </div>
          </div>

          {/* Story Content */}
          <div className="relative text-center lg:text-left mt-10 lg:mt-0">
            <p className="fade-up text-[11px] font-medium uppercase tracking-[0.3em] text-gold mb-6">Our Philosophy</p>
            
            <h2 className="fade-up font-serif text-[36px] md:text-[64px] text-charcoal leading-[1.05] mb-8 md:mb-12">
              Crafting Legacies Through <span className="italic text-gold">Immersive</span> Design.
            </h2>

            <div className="space-y-8 md:space-y-12 highlight-container">
              <p className="highlight-text-line font-sans text-[16px] md:text-[22px] font-light text-muted leading-relaxed">
                We believe that interior design is not merely about decorating a room—it’s about architecting an emotional response. At INTERIODEZIRE, we treat every square inch as a canvas for storytelling.
              </p>
              
              <p className="highlight-text-line font-sans text-[16px] md:text-[22px] font-light text-muted leading-relaxed">
                Our design philosophy is anchored in "Quiet Luxury"—where premium craftsmanship meets functional intuition. We source the world’s finest materials to create spaces that breathe with elegance.
              </p>

              <p className="highlight-text-line font-sans text-[16px] md:text-[22px] font-light text-muted leading-relaxed">
                Whether it's a private residence or a flagship commercial space, our mission remains the same: to translate your lifestyle into a physical masterpiece that transcends trends and endures for generations.
              </p>
            </div>

            <div className="mt-12 md:mt-16 pt-8 md:pt-10 border-t border-gold/20 flex flex-col md:flex-row items-center justify-center lg:justify-start gap-6 fade-up">
              <div className="flex flex-col items-center lg:items-start">
                <span className="signature-font text-[36px] md:text-[42px] text-charcoal leading-none mb-2">
                  INTERIODEZIRE
                </span>
                <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-widest-plus text-muted">
                  Founder & Principal Designer
                </span>
              </div>
              <div className="hidden md:block h-12 w-[1px] bg-gold/30 mx-4" />
              <div className="flex flex-col items-center lg:items-start">
                <span className="font-serif text-[20px] md:text-[24px] text-gold leading-none mb-1">250+</span>
                <span className="font-sans text-[10px] uppercase tracking-widest text-muted">Curated Projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

