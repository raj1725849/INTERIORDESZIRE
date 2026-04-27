import React from 'react';

const features = [
  {
    num: '01',
    title: 'Bespoke Design Concepts',
    desc: 'Every project begins with understanding you — your lifestyle, taste, and vision.',
  },
  {
    num: '02',
    title: 'Functional Luxury',
    desc: 'Beauty that performs. Every material, every finish chosen for longevity and elegance.',
  },
  {
    num: '03',
    title: 'End-to-End Execution',
    desc: 'From concept to handover, we manage every contractor, timeline, and detail.',
  },
  {
    num: '04',
    title: 'Transparent Communication',
    desc: 'No surprises. Fixed timelines, clear budgets, and weekly project updates.',
  },
  {
    num: '05',
    title: 'Premium Finish Standards',
    desc: 'We do not cut corners. Ever. Your home deserves nothing less than perfect.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-ivory w-full">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:mb-24">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted mb-4">WHY CLIENTS CHOOSE US</p>
          <h2 className="font-serif text-[42px] md:text-[52px] text-charcoal leading-[1.1] max-w-2xl">
            Design Is Not Just What It Looks Like. It Is How It Works.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          {/* Editorial Image & Decorative Frame */}
          <div className="relative">
            <div className="fade-up w-full h-[650px] rounded-[4px] overflow-hidden relative z-10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Interior designer working"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 border border-gold/20 -translate-x-8 -translate-y-8 z-0 rounded-[4px]" />
          </div>

          {/* Features List */}
          <div className="flex flex-col">
            {features.map((feature, idx) => (
              <div key={idx} className="fade-up group relative py-10 transition-all duration-500">
                {/* Horizontal Divider */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gold/10 group-hover:bg-gold/40 transition-colors duration-500" />
                
                <div className="flex gap-8 items-start">
                  <span className="font-serif text-[14px] text-gold/60 tracking-[0.2em] mt-1 shrink-0 group-hover:text-gold transition-colors">
                    {feature.num}
                  </span>
                  <div>
                    <h3 className="font-serif text-[24px] text-charcoal mb-4 group-hover:text-gold transition-colors duration-500">
                      {feature.title}
                    </h3>
                    <p className="font-sans text-[15px] font-light text-muted leading-[1.9] max-w-lg transition-colors duration-500 group-hover:text-charcoal">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
