import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';
import { ArrowUpRight } from 'lucide-react';
import { LazyVideo } from '../components/LazyVideo';

const servicesList = [
  {
    title: "Brand Identity",
    desc: "Visual systems, logo design, typography, and brand guidelines that define your unique presence.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800&h=1000"
  },
  {
    title: "Digital Platform",
    desc: "UI/UX design, web development, and interactive experiences crafted for the modern web.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=1000"
  },
  {
    title: "Editorial Design",
    desc: "Print materials, publications, packaging, and physical collateral with meticulous attention to detail.",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800&h=1000"
  },
  {
    title: "Art Direction",
    desc: "Photography, illustration, and motion graphics that elevate the narrative of your brand.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800&h=1000"
  }
];

export const Services: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const headerRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headerRef.current || !listRef.current) return;

    // Split text for dramatic 3D entrance
    const titleText = new SplitType(headerRef.current, { types: 'words,chars' });

    gsap.fromTo(titleText.chars,
      { opacity: 0, y: 100, rotateX: -90 },
      { opacity: 1, y: 0, rotateX: 0, duration: 1.2, stagger: 0.02, ease: 'expo.out' }
    );

    gsap.fromTo(listRef.current.children,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.3 }
    );

    return () => {
      titleText.revert();
    };
  }, []);

  return (
    <main className="min-h-screen bg-brand-black pt-40 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-screen-2xl mx-auto">
        <div className="text-brand-white/50 mb-4">✧</div>
        <h1 
          ref={headerRef} 
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-white font-light mb-24"
          style={{ perspective: '1000px' }}
        >
          Our <em className="italic">Expertise</em>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Left: Interactive List */}
          <div ref={listRef} className="lg:col-span-7 flex flex-col">
            {servicesList.map((service, index) => (
              <div 
                key={index} 
                className="group relative border-t border-brand-white/20 py-10 md:py-14 cursor-pointer transition-colors hover:bg-brand-white/5"
                onMouseEnter={() => setActiveIndex(index)}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-4 md:px-8">
                  
                  <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12">
                    <span className="font-mono text-xs uppercase tracking-widest text-brand-white/50 group-hover:text-brand-white transition-colors duration-500">
                      Nº 0{index + 1}
                    </span>
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-white transition-all duration-500 ease-out group-hover:translate-x-4 group-hover:italic">
                      {service.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-6 md:w-5/12 justify-between md:justify-end">
                    <p className="font-sans text-brand-white/50 text-sm leading-relaxed transition-colors duration-500 group-hover:text-brand-white/80">
                      {service.desc}
                    </p>
                    <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-brand-white/20 opacity-0 -translate-x-4 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-x-0 group-hover:bg-brand-white group-hover:text-brand-black shrink-0">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>

                </div>
              </div>
            ))}
            <div className="border-t border-brand-white/20"></div>
          </div>

          {/* Right: Sticky Image Reveal (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-5 relative">
            <div className="sticky top-40 w-full aspect-[4/5] overflow-hidden bg-brand-white/5 flex items-center justify-center">
              <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
            </div>
          </div>

        </div>
      </div>
    </main>
  );
};
