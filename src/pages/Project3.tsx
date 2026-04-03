import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SplitType from 'split-type';
import { LazyVideo } from '../components/LazyVideo';

gsap.registerPlugin(ScrollTrigger);

export const Project3: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!heroRef.current || !titleRef.current) return;
    
    const titleText = new SplitType(titleRef.current, { types: 'words' });

    gsap.set(titleText.words, { opacity: 0, y: 30 });

    const tl = gsap.timeline();

    tl.fromTo(heroRef.current,
      { opacity: 0, scale: 1.05 },
      { opacity: 1, scale: 1, duration: 1.5, ease: 'power3.out' }
    )
    .to(titleText.words, {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    }, "-=1");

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
    <main className="min-h-screen bg-brand-black">
      {/* Full screen hero */}
      <div ref={heroRef} className="relative w-full h-screen overflow-hidden mb-24 bg-brand-white/5 flex items-center justify-center">
        <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:p-24">
          <div className="text-brand-white/50 mb-4">✧</div>
          <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-9xl font-serif text-brand-white font-light mb-4">
            Lumina <em className="italic">Arch.</em>
          </h1>
          <p className="font-mono text-xs uppercase tracking-widest text-brand-white/70">Editorial Design • 2024</p>
        </div>
      </div>

      {/* Section 1: The Concept */}
      <section ref={el => { if (el) sectionsRef.current[0] = el; }} className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-32">
        <div className="flex flex-col md:flex-row gap-16 justify-between items-start">
          <h2 className="font-mono text-xs uppercase tracking-widest text-brand-white/50 md:w-1/4">01 — The Concept</h2>
          <div className="md:w-3/4">
            <p className="font-serif text-3xl md:text-4xl lg:text-5xl text-brand-white leading-tight mb-8">
              Capturing the ephemeral nature of light and space within the rigid bounds of printed matter.
            </p>
            <p className="font-sans text-brand-white/70 text-lg leading-relaxed max-w-2xl">
              Lumina Studio approached us to design a monograph celebrating their first decade of practice. Their architecture is defined by how it manipulates natural light. We needed the book to do the same—using paper opacity, debossing, and structural grids to create a physical object that felt as architectural as their buildings.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Spreads */}
      <section ref={el => { if (el) sectionsRef.current[1] = el; }} className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 flex flex-col gap-8">
            <div className="aspect-[3/4] overflow-hidden bg-brand-white/5 w-3/4 flex items-center justify-center">
              <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
            </div>
            <p className="font-mono text-xs uppercase tracking-widest text-brand-white/50">Linen hardcover with blind deboss</p>
          </div>
          <div className="order-1 md:order-2 aspect-square overflow-hidden bg-brand-white/5 w-full mt-0 md:-mt-32 flex items-center justify-center">
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Section 3: Materiality */}
      <section ref={el => { if (el) sectionsRef.current[2] = el; }} className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-[4/3] overflow-hidden bg-brand-white/5 flex items-center justify-center">
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="font-mono text-xs uppercase tracking-widest text-brand-white/50 mb-8">02 — Materiality</h2>
            <h3 className="font-serif text-4xl text-brand-white mb-6">Tactile Architecture</h3>
            <p className="font-sans text-brand-white/70 text-lg leading-relaxed mb-6">
              We selected three distinct paper stocks to pace the book. Uncoated, highly textured paper for essays and philosophical texts; high-gloss coated paper for finished photography; and translucent vellum inserts to overlay architectural floor plans onto the finished spaces.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Exhibition */}
      <section ref={el => { if (el) sectionsRef.current[3] = el; }} className="w-full mb-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-8">
          <h2 className="font-mono text-xs uppercase tracking-widest text-brand-white/50">03 — The Launch Exhibition</h2>
        </div>
        <div className="w-full aspect-[21/9] overflow-hidden bg-brand-white/5 flex items-center justify-center">
          <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
        </div>
      </section>

      {/* Next Project */}
      <Link to="/project/1" className="group block w-full border-t border-brand-white/20 pt-16 pb-24 hover:bg-brand-white/5 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-brand-white/50 mb-4 block">Next Case Study</span>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-white group-hover:italic transition-all duration-500">
              Aura Skincare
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
