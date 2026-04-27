import React from 'react';
import { Instagram, Linkedin, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-32 pb-12 overflow-hidden border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 mb-32">
          
          {/* Column 1: Brand */}
          <div className="flex flex-col">
            <span className="font-serif text-[32px] font-light tracking-[0.1em] uppercase mb-10 text-white">
              INTERIO<span className="text-gold">DEZIRE</span>
            </span>
            <p className="font-sans text-[15px] font-light text-white/40 leading-relaxed mb-10 max-w-xs">
              Architecting emotional responses through luxury design and precision craftsmanship since 2012.
            </p>
            <div className="flex space-x-6">
              {[Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="text-white/30 hover:text-gold transition-all duration-500 transform hover:scale-110">
                  <Icon size={20} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Studio */}
          <div className="flex flex-col">
            <h4 className="font-sans text-[11px] uppercase tracking-[0.4em] font-bold mb-10 text-gold/60">Studio</h4>
            <div className="flex flex-col space-y-6">
              {['Home', 'Projects', 'Process', 'About Us', 'Contact'].map((link) => (
                <a key={link} href={`#${link.toLowerCase().replace(' ', '')}`} className="font-serif text-[18px] text-white/60 hover:text-white transition-all duration-500 hover:translate-x-2">
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Curations */}
          <div className="flex flex-col">
            <h4 className="font-sans text-[11px] uppercase tracking-[0.4em] font-bold mb-10 text-gold/60">Curations</h4>
            <div className="flex flex-col space-y-6">
              {['Residential', 'Commercial', 'Kitchens', 'Renovation', 'Hospitality'].map((link) => (
                <a key={link} href="#services" className="font-serif text-[18px] text-white/60 hover:text-white transition-all duration-500 hover:translate-x-2">
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Experience */}
          <div className="flex flex-col">
            <h4 className="font-sans text-[11px] uppercase tracking-[0.4em] font-bold mb-10 text-gold/60">Connect</h4>
            <div className="flex flex-col space-y-8 font-sans text-[14px] text-white/40">
              <a href="tel:+919876543210" className="group flex items-center hover:text-white transition-colors">
                <Phone size={16} className="mr-4 text-gold/50 group-hover:text-gold transition-colors" />
                +91 98765 43210
              </a>
              <a href="mailto:hello@interiodezire.com" className="group flex items-center hover:text-white transition-colors">
                <Mail size={16} className="mr-4 text-gold/50 group-hover:text-gold transition-colors" />
                hello@interiodezire.com
              </a>
              <div className="flex items-start">
                <MapPin size={16} className="mr-4 mt-1 text-gold/50" />
                <span className="leading-relaxed">
                  Arjun Ganj,<br />
                  Lucknow, Uttar Pradesh
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between font-sans text-[11px] text-white/20 uppercase tracking-[0.2em]">
          <p>© {new Date().getFullYear()} INTERIODEZIRE. Crafted for excellence.</p>
          <div className="flex space-x-10 mt-8 md:mt-0">
            <a href="#" className="hover:text-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms</a>
            <a href="#" className="hover:text-gold transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
