/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import FounderStory from './components/FounderStory';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Initial GSAP setup
    const ctx = gsap.context(() => {
      // Setup hero title animation (simulate SplitText since it's premium)
      const titleLines = gsap.utils.toArray('.hero-title .block');
      gsap.from(titleLines, {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.15,
        delay: 0.2
      });

      // Default fade-up for all sections
      gsap.utils.toArray('.fade-up').forEach((elem: any) => {
        gsap.from(elem, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: elem,
            start: "top 85%",
          }
        });
      });

      const processLine = document.querySelector('.process-line');
      if (processLine) {
        gsap.to(processLine, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#process",
            start: "top 50%",
            end: "bottom 80%",
            scrub: true
          }
        });
      }

      // Process Steps Stagger Fade
      const processSteps = gsap.utils.toArray('.process-step');
      if (processSteps.length > 0) {
        gsap.to(processSteps, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#process",
            start: "top 60%"
          }
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-ivory font-sans text-charcoal">
      <Navbar />
      <Hero />
      <TrustStrip />
      <Portfolio />
      <WhyChooseUs />
      <Services />
      <Process />
      <Testimonials />
      <FounderStory />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
