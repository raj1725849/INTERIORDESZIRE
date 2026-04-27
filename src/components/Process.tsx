import React, { useEffect, useRef } from 'react';

const steps = [
  { num: '01', title: 'Discovery Call', desc: 'We understand your vision, budget, and timeline.' },
  { num: '02', title: 'Concept Planning', desc: 'Mood boards, space planning, and style direction.' },
  { num: '03', title: '3D Design Preview', desc: 'Photorealistic renders before any work begins.' },
  { num: '04', title: 'Material Selection', desc: 'Curated finishes, fabrics, and hardware options.' },
  { num: '05', title: 'Execution', desc: 'Our team manages every contractor on-site daily.' },
  { num: '06', title: 'Final Handover', desc: 'White-glove delivery with a quality walkthrough.' },
];

export default function Process() {
  return (
    <section id="process" className="py-32 bg-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="fade-up text-[11px] font-medium uppercase tracking-[0.4em] text-gold mb-6">THE JOURNEY</p>
            <h2 className="fade-up font-serif text-[48px] md:text-[64px] text-white leading-[1.05]">
              From Concept to <span className="italic text-gold">Masterpiece</span>.
            </h2>
          </div>
          <p className="fade-up text-white/50 text-[15px] max-w-xs font-light leading-relaxed">
            A meticulously structured approach to ensuring your vision is executed with surgical precision.
          </p>
        </div>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block relative mt-32 mb-12">
          {/* Timeline Line */}
          <div className="absolute top-[32px] left-0 w-full h-[1px] bg-white/10 z-0" />
          <div className="absolute top-[32px] left-0 h-[1px] bg-gold z-10 process-line w-full scale-x-0 origin-left" />

          <div className="grid grid-cols-6 gap-6 relative z-20">
            {steps.map((step, i) => (
              <div key={i} className="process-step opacity-0 flex flex-col items-start translate-y-8">
                <div className="w-[8px] h-[8px] rounded-full bg-gold mx-auto mb-10 translate-y-[-4px]" />
                <div className="relative mb-6">
                  <span className="font-serif text-[64px] text-gold font-light opacity-30 absolute -top-10 -left-4 select-none">
                    {step.num}
                  </span>
                  <h3 className="font-sans text-[14px] font-medium text-white relative z-10">
                    {step.title}
                  </h3>
                </div>
                <p className="font-sans text-[13px] font-light text-white/60 leading-[1.7]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Vertical Stack (accordion-like visually) */}
        <div className="lg:hidden flex flex-col space-y-12 relative">
          <div className="absolute top-0 bottom-0 left-[15px] w-[1px] bg-white/10 z-0" />
          
          {steps.map((step, i) => (
            <div key={i} className="fade-up relative z-10 pl-12 will-change-all">
              <div className="absolute left-[11px] top-[6px] w-[9px] h-[9px] rounded-full bg-gold" />
              <div className="relative mb-3">
                  <span className="font-serif text-[48px] text-gold font-light opacity-30 absolute -top-8 -left-2 select-none">
                    {step.num}
                  </span>
                  <h3 className="font-sans text-[16px] font-medium text-white relative z-10">
                    {step.title}
                  </h3>
                </div>
                <p className="font-sans text-[14px] font-light text-white/60 leading-[1.7]">
                  {step.desc}
                </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
