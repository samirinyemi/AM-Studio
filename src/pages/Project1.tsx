import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SplitType from 'split-type';
import { LazyVideo } from '../components/LazyVideo';

gsap.registerPlugin(ScrollTrigger);

export const Project1: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current) return;
    
    const titleText = new SplitType(titleRef.current, { types: 'words' });

    gsap.set(containerRef.current.children, { opacity: 0, y: 50 });
    gsap.set(titleText.words, { opacity: 0, y: 30 });

    const tl = gsap.timeline();

    // Initial hero animation
    tl.to(containerRef.current.children, 
      { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out' }
    )
    .to(titleText.words, {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    }, "-=0.8");

    // Scroll animations for sections
    sectionsRef.current.forEach((section) => {
      if (!section) return;
      gsap.fromTo(section,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    return () => {
      titleText.revert();
    };
  }, []);

  return (
    <main className="min-h-screen bg-brand-black pt-40">
      <div ref={containerRef} className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-24">
        <div className="text-brand-white/50 mb-4">✧</div>
        <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-white font-light mb-6">
          Aura <em className="italic">Skincare</em>
        </h1>
        <div className="flex flex-col md:flex-row gap-8 justify-between border-b border-brand-white/20 pb-12 mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-brand-white/50">Brand Identity • 2024</p>
          <p className="font-sans text-brand-white/70 max-w-md">
            Aura Skincare approached us to redefine their visual identity, aiming for a balance between clinical efficacy and organic purity.
          </p>
        </div>
        
        <div className="w-full aspect-video overflow-hidden bg-brand-white/5 flex items-center justify-center">
          <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Section 1: The Brief */}
      <section ref={el => { if (el) sectionsRef.current[0] = el; }} className="max-w-4xl mx-auto px-6 md:px-12 lg:px-24 mb-32">
        <h2 className="font-mono text-xs uppercase tracking-widest text-brand-white/50 mb-8">01 — The Brief</h2>
        <p className="font-serif text-3xl md:text-4xl lg:text-5xl text-brand-white leading-tight mb-8">
          How do you communicate scientific efficacy without losing the warmth of natural ingredients?
        </p>
        <p className="font-sans text-brand-white/70 text-lg leading-relaxed">
          The skincare market is saturated with either hyper-clinical brands that feel cold, or organic brands that lack scientific credibility. Aura needed to sit perfectly in the middle. Our challenge was to create a visual language that felt rigorous and trustworthy, yet deeply connected to nature and human touch.
        </p>
      </section>

      {/* Section 2: Visual Identity */}
      <section ref={el => { if (el) sectionsRef.current[1] = el; }} className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="aspect-[4/5] overflow-hidden bg-brand-white/5 flex items-center justify-center">
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
          <div className="aspect-[4/5] overflow-hidden bg-brand-white/5 md:mt-24 flex items-center justify-center">
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Section 3: The Approach */}
      <section ref={el => { if (el) sectionsRef.current[2] = el; }} className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-mono text-xs uppercase tracking-widest text-brand-white/50 mb-8">02 — The Approach</h2>
            <h3 className="font-serif text-4xl text-brand-white mb-6">Minimalism with Soul</h3>
            <p className="font-sans text-brand-white/70 text-lg leading-relaxed mb-6">
              We developed a typographic system rooted in classic Swiss design principles, ensuring clarity and precision. To counterbalance this, we introduced a color palette inspired by raw earth materials—clay, sandstone, and deep moss.
            </p>
            <p className="font-sans text-brand-white/70 text-lg leading-relaxed">
              The logo itself features subtle organic curves within a rigid geometric structure, embodying the brand's dual nature.
            </p>
          </div>
          <div className="lg:col-span-7 aspect-square overflow-hidden bg-brand-white/5 flex items-center justify-center">
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Section 4: Full Bleed Image */}
      <section ref={el => { if (el) sectionsRef.current[3] = el; }} className="w-full aspect-[21/9] overflow-hidden bg-brand-white/5 mb-32 flex items-center justify-center">
        <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
      </section>

      {/* Section 5: Packaging */}
      <section ref={el => { if (el) sectionsRef.current[4] = el; }} className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-32">
        <h2 className="font-mono text-xs uppercase tracking-widest text-brand-white/50 mb-12 text-center">03 — Packaging & Materials</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="aspect-square overflow-hidden bg-brand-white/5 flex items-center justify-center">
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
          <div className="aspect-square overflow-hidden bg-brand-white/5 flex items-center justify-center">
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
          <div className="aspect-square overflow-hidden bg-brand-white/5 flex items-center justify-center">
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Next Project */}
      <Link to="/project/2" className="group block w-full border-t border-brand-white/20 pt-16 pb-24 hover:bg-brand-white/5 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-brand-white/50 mb-4 block">Next Case Study</span>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-white group-hover:italic transition-all duration-500">
              Nexus FinTech
            </h2>
          </div>
          <div className="w-16 h-16 rounded-full border border-brand-white/20 flex items-center justify-center group-hover:bg-brand-white group-hover:text-brand-black transition-all duration-500 shrink-0">
            <ArrowRight size={24} />
          </div>
        </div>
      </Link>
    </main>
  );
};
