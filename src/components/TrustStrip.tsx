import React, { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 100, suffix: '+', label: 'Projects Delivered' },
  { value: 8, suffix: '+', label: 'Years Experience' },
  { value: 200, suffix: '+', label: 'Happy Clients' },
  { value: 100, suffix: '%', label: 'On-Time Delivery' },
];

export default function TrustStrip() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (scrollRef.current) observer.observe(scrollRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={scrollRef} className="w-full bg-cream border-t border-taupe py-12 px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
        {stats.map((stat, i) => (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center">
              <span className="font-serif text-4xl text-black mb-1">
                {isVisible ? stat.value : 0}{stat.suffix}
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
