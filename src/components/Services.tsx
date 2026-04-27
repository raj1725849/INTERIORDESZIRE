import React from 'react';
import { Home, CookingPot, Wrench, Building2, Key, Layers } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Full Home Interiors',
    desc: 'Complete room-by-room design and execution',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  },
  {
    icon: CookingPot,
    title: 'Modular Kitchens',
    desc: 'Precision-engineered kitchens with premium finishes',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  },
  {
    icon: Wrench,
    title: 'Renovation & Remodelling',
    desc: 'Transform existing spaces without starting over',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  },
  {
    icon: Building2,
    title: 'Office Interiors',
    desc: 'Productive, branded workspaces for modern teams',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  },
  {
    icon: Key,
    title: 'Turnkey Projects',
    desc: 'We handle everything. You walk into your dream space.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  },
  {
    icon: Layers,
    title: '3D Visualization',
    desc: 'See your space before a single nail is hammered',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  },
];

export default function Services() {
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);

  return (
    <section id="services" className="py-20 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="services-header text-center mb-16 md:mb-20 flex flex-col items-center opacity-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted mb-4">WHAT WE OFFER</p>
          <h2 className="font-serif text-[36px] md:text-[52px] text-charcoal leading-[1.1]">Our Interior Design Services</h2>
        </div>

        <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            const isActive = activeIdx === idx;
            
            return (
              <div 
                key={idx} 
                onClick={() => setActiveIdx(isActive ? null : idx)}
                className={`service-card card-premium glow-border group relative p-0 flex flex-col h-[480px] md:h-[550px] items-start opacity-0 overflow-hidden will-change-all touch-scale bg-white shadow-xl transition-all duration-700
                  ${isActive ? 'mobile-active' : ''}
                `}
              >
                {/* Background Image Container */}
                <div className="absolute inset-0 z-0 transition-all duration-700 ease-in-out">
                  <img 
                    src={svc.image} 
                    alt="" 
                    className={`w-full object-cover transition-all duration-700 ease-in-out scale-105 md:group-hover:scale-100
                      h-48 group-hover:h-full ${isActive ? 'h-full scale-100' : 'h-48'}
                    `}
                  />
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-700 z-10
                    opacity-0 group-hover:opacity-100 ${isActive ? 'opacity-100' : 'opacity-0'}
                  `} />
                  <div className={`absolute inset-0 bg-white/5 transition-colors duration-700 z-5
                    group-hover:bg-transparent ${isActive ? 'bg-transparent' : 'bg-white/5'}
                  `} />
                </div>

                {/* Content Area */}
                <div className={`relative z-20 p-8 md:p-10 flex flex-col h-full items-start justify-end w-full transition-all duration-700 ease-in-out transform
                  mt-40 group-hover:mt-0 ${isActive ? 'mt-0' : 'mt-40 md:mt-48'}
                `}>
                  {/* Icon Box */}
                  <div className={`w-14 h-14 md:w-16 md:h-16 bg-ivory flex items-center justify-center rounded-[4px] mb-6 md:mb-8 transition-all duration-500 shadow-sm
                    group-hover:bg-gold group-hover:scale-110 ${isActive ? 'bg-gold scale-110' : ''}
                  `}>
                    <Icon strokeWidth={1} className={`w-7 h-7 md:w-8 md:h-8 text-gold transition-colors duration-500
                      group-hover:text-white ${isActive ? 'text-white' : ''}
                    `} />
                  </div>
                  
                  <div className={`space-y-3 md:space-y-4 transition-transform duration-700
                    translate-y-0 group-hover:-translate-y-4 ${isActive ? '-translate-y-4' : 'translate-y-0'}
                  `}>
                    <h3 className={`font-serif text-[26px] md:text-[32px] text-charcoal transition-colors duration-500 leading-tight
                      group-hover:text-white ${isActive ? 'text-white' : ''}
                    `}>
                      {svc.title}
                    </h3>
                    
                    <p className={`font-sans text-[14px] md:text-[16px] font-light text-muted leading-relaxed transition-colors duration-500 max-w-[280px]
                      group-hover:text-white/90 ${isActive ? 'text-white/90' : ''}
                    `}>
                      {svc.desc}
                    </p>
                    
                    <div className="pt-2 md:pt-4">
                      <button className={`text-[11px] md:text-[12px] font-bold uppercase tracking-[0.3em] text-gold border-b border-gold/30 pb-2 transition-all duration-500 
                        group-hover:text-gold group-hover:border-gold md:hover:tracking-[0.4em] ${isActive ? 'text-gold border-gold' : ''}
                      `}>
                        Explore Service
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
