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
import About from './components/FounderStory';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add({
      // Desktop
      isDesktop: "(min-width: 1024px)",
      // Mobile & Tablet
      isMobile: "(max-width: 1023px)"
    }, (context) => {
      const { isDesktop } = context.conditions as any;

      // Hero title animation
      const titleLines = gsap.utils.toArray('.hero-title .block');
      gsap.from(titleLines, {
        y: isDesktop ? 40 : 20,
        opacity: 0,
        duration: isDesktop ? 1.2 : 0.8,
        ease: "power3.out",
        stagger: 0.15,
        delay: 0.2,
        clearProps: "all"
      });

      // Default fade-up for elements
      gsap.utils.toArray('.fade-up').forEach((elem: any) => {
        gsap.from(elem, {
          y: isDesktop ? 40 : 20,
          opacity: 0,
          duration: isDesktop ? 0.9 : 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: elem,
            start: isDesktop ? "top 85%" : "top 92%",
            toggleActions: "play none none none"
          }
        });
      });

      // --- "What We Offer" Premium Spread-Up Card Animation ---
      const servicesHeader = document.querySelector('.services-header');
      const servicesGrid = document.querySelector('.services-grid');
      const serviceCards = gsap.utils.toArray('.service-card');

      if (servicesHeader) {
        gsap.fromTo(servicesHeader, 
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: servicesHeader,
              start: isDesktop ? "top 85%" : "top 90%",
            }
          }
        );
      }

      if (servicesGrid && serviceCards.length) {
        if (isDesktop) {
          // Desktop: Elegant Spread Outward
          serviceCards.forEach((card: any, i: number) => {
            const col = i % 3;
            // Left column starts slightly right, Right column starts slightly left
            let startX = 0;
            if (col === 0) startX = 40; 
            if (col === 2) startX = -40;

            gsap.fromTo(card, 
              { 
                y: 80, 
                x: startX, 
                opacity: 0, 
                scale: 0.96 
              },
              {
                y: 0,
                x: 0,
                opacity: 1,
                scale: 1,
                duration: 1.4,
                delay: i * 0.1, // Stagger effect
                ease: "power3.out",
                scrollTrigger: {
                  trigger: servicesGrid,
                  start: "top 75%",
                }
              }
            );
          });
        } else {
          // Mobile: Clean Vertical Sequence
          gsap.fromTo(serviceCards, 
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.15,
              ease: "power2.out",
              scrollTrigger: {
                trigger: servicesGrid,
                start: "top 85%",
              }
            }
          );
        }
      }

      // Process Line animation (Desktop Only)
      if (isDesktop) {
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
      }

      // Process Steps Stagger Fade
      const processSteps = gsap.utils.toArray('.process-step');
      if (processSteps.length > 0) {
        gsap.to(processSteps, {
          opacity: 1,
          y: 0,
          duration: isDesktop ? 0.8 : 0.5,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#process",
            start: isDesktop ? "top 60%" : "top 80%"
          }
        });
      }

      // --- Scroll-Triggered Text Highlighting (About Section) ---
      const highlightLines = gsap.utils.toArray('.highlight-text-line');
      highlightLines.forEach((line: any) => {
        gsap.to(line, {
          scrollTrigger: {
            trigger: line,
            start: isDesktop ? "top 80%" : "top 85%",
            end: isDesktop ? "top 40%" : "top 50%",
            toggleClass: "active",
            scrub: true,
          }
        });
      });

      // --- Section Heading Reveal ---
      const headings = gsap.utils.toArray('h2.fade-up');
      headings.forEach((heading: any) => {
        gsap.fromTo(heading, 
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 90%",
            }
          }
        );
      });

      return () => {
        // Cleanup logic if needed
      };
    });

    return () => mm.revert();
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
      <About />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}

