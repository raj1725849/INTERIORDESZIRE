import React from 'react';
import { Home, CookingPot, Wrench, Building2, Key, Layers } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Full Home Interiors',
    desc: 'Complete room-by-room design and execution',
  },
  {
    icon: CookingPot,
    title: 'Modular Kitchens',
    desc: 'Precision-engineered kitchens with premium finishes',
  },
  {
    icon: Wrench,
    title: 'Renovation & Remodelling',
    desc: 'Transform existing spaces without starting over',
  },
  {
    icon: Building2,
    title: 'Office Interiors',
    desc: 'Productive, branded workspaces for modern teams',
  },
  {
    icon: Key,
    title: 'Turnkey Projects',
    desc: 'We handle everything. You walk into your dream space.',
  },
  {
    icon: Layers,
    title: '3D Visualization',
    desc: 'See your space before a single nail is hammered',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="services-header text-center mb-20 flex flex-col items-center opacity-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted mb-4">WHAT WE OFFER</p>
          <h2 className="font-serif text-[42px] md:text-[52px] text-charcoal leading-[1.1]">Our Interior Design Services</h2>
        </div>

        <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <div 
                key={idx} 
                className="service-card group bg-white p-10 rounded-[6px] border border-taupe transition-all duration-300 hover:-translate-y-2 hover:border-gold hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex flex-col h-full items-start opacity-0 will-change-all touch-scale"
              >
                <Icon strokeWidth={1} className="w-9 h-9 text-gold mb-8 transition-transform group-hover:scale-110" />
                <h3 className="font-sans text-[16px] font-medium text-charcoal mb-4">{svc.title}</h3>
                <p className="font-sans text-[14px] font-light text-muted line-clamp-2 mb-8 grow leading-[1.7]">
                  {svc.desc}
                </p>
                <button className="text-gold text-[12px] uppercase tracking-[0.1em] font-medium transition-colors hover:text-charcoal mt-auto">
                  Learn More →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
