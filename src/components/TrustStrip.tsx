import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const stats = [
  { value: 100, suffix: '+', label: 'Projects Delivered' },
  { value: 8, suffix: '+', label: 'Years Experience' },
  { value: 200, suffix: '+', label: 'Happy Clients' },
  { value: 100, suffix: '%', label: 'On-Time Delivery' },
];

export default function TrustStrip() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const statElements = gsap.utils.toArray('.stat-value');
      
      statElements.forEach((el: any) => {
        const target = parseInt(el.getAttribute('data-target') || '0');
        
        gsap.to(el, {
          innerText: target,
          duration: 2,
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none"
          },
          ease: "power2.out"
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-cream border-t border-taupe py-12 px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
        {stats.map((stat, i) => (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center">
              <span className="font-serif text-4xl text-black mb-1">
                <span className="stat-value" data-target={stat.value}>0</span>
                {stat.suffix}
              </span>
              <span className="text-[10px] tracking-widest-plus uppercase text-muted">
                {stat.label}
              </span>
            </div>
            {i < stats.length - 1 && (
              <div className="hidden md:block h-12 w-px bg-gold/30" />
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
