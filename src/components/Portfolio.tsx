import React, { useState } from 'react';

const categories = ['All', 'Residential', 'Commercial', 'Modular Kitchen', 'Renovation'];

const projects = [
  { id: 1, title: 'Modern Living Room', location: 'Mumbai', category: 'Residential', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
  { id: 2, title: 'Luxury Master Bedroom', location: 'Pune', category: 'Residential', image: 'https://images.unsplash.com/photo-1583847268964-b28e503d5ee9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
  { id: 3, title: 'Modular Kitchen', location: 'Bangalore', category: 'Modular Kitchen', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
  { id: 4, title: 'Contemporary Office', location: 'Delhi', category: 'Commercial', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
  { id: 5, title: 'Villa Renovation', location: 'Hyderabad', category: 'Renovation', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
  { id: 6, title: 'Kids Room', location: 'Chennai', category: 'Residential', image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('All');

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <section id="projects" className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted mb-4">OUR WORK</p>
          <h2 className="font-serif text-[42px] md:text-[52px] text-charcoal leading-[1.1]">Spaces We Have Crafted</h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full text-[13px] transition-all duration-300 ${
                activeTab === cat 
                ? 'bg-gold text-white' 
                : 'bg-transparent text-muted hover:text-charcoal'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredProjects.map((project) => (
            <div key={project.id} className="fade-up group relative aspect-[4/5] rounded-[4px] overflow-hidden cursor-pointer will-change-all touch-scale">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent translate-y-[20%] opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 flex flex-col justify-end p-8">
                <span className="bg-gold text-white text-[10px] px-3 py-1 rounded-full w-fit uppercase tracking-wider mb-3">
                  {project.category}
                </span>
                <h3 className="font-serif text-white text-[28px] leading-tight mb-1">{project.title}</h3>
                <p className="text-white/70 text-[14px]">{project.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button className="px-8 py-4 border border-gold text-gold text-[13px] uppercase tracking-[0.15em] transition-all hover:bg-gold hover:text-white">
            View All Projects →
          </button>
        </div>
      </div>
    </section>
  );
}
