import React from 'react';
import { Instagram, Linkedin, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          
          {/* Column 1: Brand */}
          <div className="flex flex-col">
            <span className="font-serif text-[28px] font-light tracking-[0.05em] uppercase mb-6">
              Corbel Interior
            </span>
            <p className="font-sans text-[14px] font-light text-white/60 leading-[1.8] mb-8 max-w-xs">
              Designing spaces that reflect your lifestyle. Elegance, precision, and luxury in every detail.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="text-white/60 hover:text-gold transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-white/60 hover:text-gold transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-white/60 hover:text-gold transition-colors">
                <Youtube size={20} />
              </a>
              {/* Pinterest SVG */}
              <a href="#" className="text-white/60 hover:text-gold transition-colors">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.2-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345l-.288 1.148c-.046.182-.148.223-.335.136-1.254-.582-2.036-2.405-2.036-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.015 0-1.969-.527-2.296-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621A11.97 11.97 0 0 0 12.017 24c6.623 0 11.985-5.365 11.985-11.987C24.002 5.367 18.64 0 12.017 0z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col">
            <h4 className="font-sans text-[13px] uppercase tracking-[0.15em] font-medium mb-6 text-white text-shadow-sm">Quick Links</h4>
            <div className="flex flex-col space-y-4">
              {['Home', 'Projects', 'Process', 'About Us', 'Contact'].map((link) => (
                <a key={link} href={`#${link.toLowerCase().replace(' ', '')}`} className="font-sans text-[14px] text-white/60 hover:text-gold transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Services */}
          <div className="flex flex-col">
            <h4 className="font-sans text-[13px] uppercase tracking-[0.15em] font-medium mb-6 text-white">Services</h4>
            <div className="flex flex-col space-y-4">
              {['Full Home Interiors', 'Modular Kitchens', 'Renovation', 'Turnkey Projects', 'Office Interiors'].map((link) => (
                <a key={link} href="#services" className="font-sans text-[14px] text-white/60 hover:text-gold transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Contact */}
          <div className="flex flex-col">
            <h4 className="font-sans text-[13px] uppercase tracking-[0.15em] font-medium mb-6 text-white">Contact Us</h4>
            <div className="flex flex-col space-y-4 font-sans text-[14px] text-white/60">
              <a href="tel:+919876543210" className="flex items-center hover:text-gold transition-colors">
                <Phone size={16} className="mr-3 shrink-0" />
                +91 98765 43210
              </a>
              <a href="mailto:hello@corbelinterior.com" className="flex items-center hover:text-gold transition-colors">
                <Mail size={16} className="mr-3 shrink-0" />
                hello@corbelinterior.com
              </a>
              <p className="flex items-start">
                <MapPin size={16} className="mr-3 mt-1 shrink-0" />
                <span>
                  101, Prestige Towers,<br />
                  Bandra West, Mumbai - 400050
                </span>
              </p>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gold text-[12px] uppercase tracking-[0.1em] mt-2 inline-flex items-center hover:text-white transition-colors"
              >
                Get Directions →
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gold/10 flex flex-col md:flex-row items-center justify-between font-sans text-[12px] text-white/30">
          <p>© {new Date().getFullYear()} Corbel Interior. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
