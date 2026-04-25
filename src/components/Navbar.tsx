import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-ivory/95 backdrop-blur-[20px] shadow-sm py-4' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-[1440px] w-full mx-auto px-6 lg:px-12 flex items-center justify-between text-charcoal">
          <div className="font-serif text-2xl tracking-wider uppercase text-black">
            Corbel Interior
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            {['Home', 'Projects', 'Services', 'Process', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[11px] font-medium uppercase tracking-widest-plus hover:text-gold transition-colors text-charcoal"
              >
                {item}
              </a>
            ))}
          </div>

          <button className="hidden md:block px-6 py-2 border border-gold text-charcoal text-[11px] font-medium tracking-widest-plus uppercase transition-all duration-300 hover:bg-gold hover:text-white touch-scale">
            Book Consultation
          </button>

          <button
            className="md:hidden text-charcoal touch-scale"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-ivory flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-6 right-6 text-black touch-scale"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={24} />
            </button>
            <div className="flex flex-col items-center space-y-8">
              {['Home', 'Projects', 'Services', 'Process', 'About', 'Contact'].map((item, idx) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                  className="text-2xl font-serif text-black tracking-widest-plus uppercase hover:text-gold transition-colors"
                >
                  {item}
                </motion.a>
              ))}
              <motion.button 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 px-8 py-4 bg-gold text-black uppercase tracking-widest-plus text-[11px] font-medium touch-scale"
              >
                Book Consultation
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
