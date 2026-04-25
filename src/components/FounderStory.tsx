import React from 'react';

export default function FounderStory() {
  return (
    <section id="about" className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Founder Image */}
          <div className="fade-up w-full max-w-[500px] mx-auto lg:mr-auto aspect-[3/4] rounded-[4px] overflow-hidden relative">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Principal Designer"
              className="w-full h-full object-cover"
            />
            {/* Decorative offset border */}
            <div className="absolute inset-0 border border-gold/30 translate-x-4 translate-y-4 -z-10 rounded-[4px]" />
          </div>

          {/* Story Content */}
          <div className="fade-up">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted mb-4">OUR STORY</p>
            <h2 className="font-serif text-[42px] md:text-[52px] text-charcoal leading-[1.1] mb-10">
              Built on a Belief That Every Space Should Tell a Story
            </h2>

            <div className="space-y-6">
              <p className="font-sans text-[15px] font-light text-muted leading-[1.9]">
                Founded with a singular obsession — to design interiors that feel deeply personal and effortlessly refined. Not spaces that look designed, but spaces that feel lived in and loved.
              </p>
              <p className="font-sans text-[15px] font-light text-muted leading-[1.9]">
                Over 8 years and 100+ projects, we have worked with homeowners, business owners, and developers who share one common belief: that their space deserves the very best.
              </p>
              <p className="font-sans text-[15px] font-light text-muted leading-[1.9]">
                Every project is a collaboration. We listen first. Design second. And we never stop until the result is something we are both proud of.
              </p>
            </div>

            <div className="mt-12 pt-8 border-t border-gold/20 flex flex-col">
              <span className="signature-font text-[38px] text-charcoal leading-none mb-2">
                Elena Rostova
              </span>
              <span className="font-sans text-[12px] uppercase tracking-widest-plus text-muted">
                Founder & Principal Designer
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
