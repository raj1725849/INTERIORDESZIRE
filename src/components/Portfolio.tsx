import React, { useState } from 'react';

const categories = ['All', 'Residential', 'Commercial', 'Modular Kitchen', 'Renovation'];

const projects = [
  { id: 1, title: 'Modern Living Room', location: 'Arjun Ganj, Lucknow', category: 'Residential', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', size: 'large' },
  { id: 2, title: 'Luxury Master Bedroom', location: 'Arjun Ganj, Lucknow', category: 'Residential', image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', size: 'small' },
  { id: 3, title: 'Modular Kitchen', location: 'Lucknow', category: 'Modular Kitchen', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', size: 'small' },
  { id: 4, title: 'Contemporary Office', location: 'Arjun Ganj, Lucknow', category: 'Commercial', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', size: 'large' },
  { id: 5, title: 'Villa Renovation', location: 'Lucknow', category: 'Renovation', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', size: 'small' },
  { id: 6, title: 'Kids Room', location: 'Lucknow', category: 'Residential', image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', size: 'small' },
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('All');

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <section id="projects" className="py-20 md:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-8">
          <div className="max-w-2xl">
            <p className="fade-up text-[11px] font-medium uppercase tracking-[0.3em] text-gold mb-4 md:mb-6">Our Portfolio</p>
            <h2 className="fade-up font-serif text-[42px] md:text-[64px] text-charcoal leading-[1.05]">
              Curation of <span className="italic">Timeless</span> Environments.
            </h2>
          </div>
          
          {/* Filters - Scrollable on mobile */}
          <div className="fade-up flex items-center gap-3 overflow-x-auto pb-4 md:pb-0 hide-scrollbars -mx-6 px-6 md:mx-0 md:px-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 md:px-8 py-2 md:py-2.5 rounded-full text-[11px] md:text-[12px] font-medium tracking-wider transition-all duration-500 border whitespace-nowrap ${
                  activeTab === cat 
                  ? 'bg-gold border-gold text-white shadow-lg' 
                  : 'bg-transparent border-gold/20 text-muted hover:border-gold hover:text-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Gallery: Editorial Stack (Mobile) vs Masonry (Desktop) */}
        <div className="flex flex-col gap-12 md:grid md:grid-editorial md:gap-y-24">
          {filteredProjects.map((project, index) => {
            // Editorial Rhythm Pattern for Mobile
            // 0, 3, 6... are featured (larger/full)
            const isFeaturedMobile = index % 3 === 0;
            
            return (
              <div 
                key={project.id} 
                className={`fade-up group relative overflow-hidden rounded-[4px] cursor-pointer will-change-transform touch-scale shadow-lg transition-all duration-700
                  ${project.size === 'large' ? 'md:masonry-item-large' : 'md:masonry-item-small'}
                  ${index % 3 === 1 ? 'md:mt-24' : ''}
                  ${isFeaturedMobile ? 'w-full' : 'w-full'}
                `}
              >
                {/* Image Area */}
                <div className={`overflow-hidden ${isFeaturedMobile ? 'aspect-[16/10] md:aspect-auto' : 'aspect-[4/5] md:aspect-auto'} md:h-[600px]`}>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out md:group-hover:scale-110"
                  />
                </div>

                {/* Sophisticated Overlay - Always visible on mobile, hover on desktop */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-700 flex flex-col justify-end p-8 md:p-12">
                  <div className="md:translate-y-8 md:group-hover:translate-y-0 transition-transform duration-700 ease-out">
                    <span className="text-gold text-[10px] font-bold uppercase tracking-[0.3em] mb-2 md:mb-4 block">
                      {project.category} — {project.location}
                    </span>
                    <h3 className="font-serif text-white text-[28px] md:text-[42px] leading-tight mb-4 md:mb-6">
                      {project.title}
                    </h3>
                    <div className="flex items-center text-white/60 text-[10px] md:text-[11px] uppercase tracking-widest-plus group/btn">
                      <span>Explore Case Study</span>
                      <div className="w-8 md:w-12 h-px bg-gold ml-4 transition-all duration-500 md:group-hover/btn:w-20" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 md:mt-32 flex justify-center fade-up">
          <button className="group relative px-10 md:px-12 py-4 md:py-5 overflow-hidden active:scale-95 transition-transform">
            <div className="absolute inset-0 border border-gold transition-transform duration-500 md:group-hover:scale-105" />
            <span className="relative text-gold text-[11px] md:text-[12px] font-bold uppercase tracking-widest-plus transition-colors duration-500">
              Explore All Projects
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

