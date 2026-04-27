import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

const faqs = [
  {
    q: 'What is your typical project budget range?',
    a: 'Our projects range from ₹8 lakhs for 2BHK apartments to ₹50 lakhs+ for villa and luxury home interiors. We are transparent about costs from the first call.',
  },
  {
    q: 'How long does a full home interior project take?',
    a: 'A 2–3 BHK typically takes 45–75 working days from design approval to handover. Larger projects are planned with detailed timelines shared upfront.',
  },
  {
    q: 'Do you work outside Lucknow?',
    a: 'Yes. We have executed projects across Delhi, Mumbai, Bangalore, and now Arjun Ganj. For outstation projects, we manage site visits and coordinate with local vendors under our supervision.',
  },
  {
    q: 'Can you match a specific design style I have in mind?',
    a: 'Absolutely. Whether it is contemporary, Japandi, maximalist, or classic — we adapt to your vision while bringing our expertise in proportion, material, and finish.',
  },
  {
    q: 'How does the 3D visualization process work?',
    a: 'After the initial concept planning, we create photorealistic 3D renders of your space so you can see and approve the design before execution begins.',
  },
  {
    q: 'Do you handle project management on-site?',
    a: 'Yes. Our team is on-site daily during execution. We coordinate all contractors, manage timelines, and do daily quality checks — so you do not have to worry.',
  },
  {
    q: 'What if I want changes mid-project?',
    a: 'Minor revisions are accommodated within our scope. For significant changes, we discuss impact on timeline and cost transparently before proceeding.',
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted mb-4">COMMON QUESTIONS</p>
          <h2 className="font-serif text-[42px] md:text-[52px] text-charcoal leading-[1.1]">
            Everything You Need to Know<br className="hidden md:block"/> Before Getting Started
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, idx) => (
            <div key={idx} className="fade-up border-b border-taupe last:border-b-0">
              <button
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between py-6 text-left focus:outline-none group"
              >
                <span className="font-sans text-[15px] font-medium text-charcoal group-hover:text-gold transition-colors pr-8">
                  {faq.q}
                </span>
                <span className="text-gold shrink-0 transition-transform duration-300">
                  {openIdx === idx ? <X size={20} /> : <Plus size={20} />}
                </span>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIdx === idx ? 'max-h-[500px] pb-6 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="font-sans text-[14px] font-light text-muted leading-[1.8] pr-8">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
