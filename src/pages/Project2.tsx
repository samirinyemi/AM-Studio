import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SplitType from 'split-type';
import { LazyVideo } from '../components/LazyVideo';

gsap.registerPlugin(ScrollTrigger);

export const Project2: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current) return;
    
    const titleText = new SplitType(titleRef.current, { types: 'words' });

    gsap.set(containerRef.current.children, { opacity: 0, y: 50 });
    gsap.set(titleText.words, { opacity: 0, y: 30 });

    const tl = gsap.timeline();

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-8">
            <div className="text-brand-white/50 mb-4">✧</div>
            <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-white font-light mb-6">
              Nexus <em className="italic">FinTech</em>
            </h1>
            <p className="font-sans text-brand-white/70 text-xl max-w-2xl leading-relaxed">
              Designing a frictionless digital platform for the next generation of decentralized finance.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end gap-4 font-mono text-xs uppercase tracking-widest text-brand-white/50">
            <div className="border-t border-brand-white/20 pt-4">
              <span className="block mb-1">Client</span>
              <span className="text-brand-white">Nexus Global</span>
            </div>
            <div className="border-t border-brand-white/20 pt-4">
              <span className="block mb-1">Role</span>
              <span className="text-brand-white">Digital Platform, UX/UI</span>
            </div>
            <div className="border-t border-brand-white/20 pt-4">
              <span className="block mb-1">Year</span>
              <span className="text-brand-white">2023</span>
            </div>
          </div>
        </div>

        <div className="w-full aspect-[16/7] overflow-hidden bg-brand-white/5 flex items-center justify-center">
          <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Section 1: The Challenge */}
      <section ref={el => { if (el) sectionsRef.current[0] = el; }} className="max-w-4xl mx-auto px-6 md:px-12 lg:px-24 mb-32">
        <h2 className="font-mono text-xs uppercase tracking-widest text-brand-white/50 mb-8">01 — The Challenge</h2>
        <p className="font-serif text-3xl md:text-4xl lg:text-5xl text-brand-white leading-tight mb-8">
          Demystifying complex financial data for everyday users without alienating power traders.
        </p>
        <p className="font-sans text-brand-white/70 text-lg leading-relaxed">
          DeFi platforms are notoriously difficult to navigate. Nexus wanted to bridge the gap between institutional-grade trading tools and consumer-friendly banking apps. Our task was to architect a user interface that progressively disclosed complexity, allowing novices to invest easily while giving experts the deep analytics they require.
        </p>
      </section>

      {/* Section 2: Mobile Experience */}
      <section ref={el => { if (el) sectionsRef.current[1] = el; }} className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="aspect-[9/16] overflow-hidden bg-brand-white/5 flex items-center justify-center">
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
          <div className="aspect-[9/16] overflow-hidden bg-brand-white/5 md:mt-16 flex items-center justify-center">
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
          <div className="aspect-[9/16] overflow-hidden bg-brand-white/5 md:mt-32 flex items-center justify-center">
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Section 3: Design System */}
      <section ref={el => { if (el) sectionsRef.current[2] = el; }} className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 aspect-square overflow-hidden bg-brand-white/5 flex items-center justify-center">
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="font-mono text-xs uppercase tracking-widest text-brand-white/50 mb-8">02 — Design System</h2>
            <h3 className="font-serif text-4xl text-brand-white mb-6">A Foundation of Trust</h3>
            <p className="font-sans text-brand-white/70 text-lg leading-relaxed mb-6">
              We built a comprehensive component library from the ground up. Using a stark, high-contrast dark mode palette, we ensured that critical financial data—like market fluctuations and portfolio balances—stood out immediately.
            </p>
            <p className="font-sans text-brand-white/70 text-lg leading-relaxed">
              Micro-interactions were carefully choreographed to provide immediate tactile feedback, reassuring users during sensitive transactions.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Desktop Dashboard */}
      <section ref={el => { if (el) sectionsRef.current[3] = el; }} className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-32">
        <h2 className="font-mono text-xs uppercase tracking-widest text-brand-white/50 mb-8 text-center">03 — The Pro Dashboard</h2>
        <div className="w-full aspect-video overflow-hidden bg-brand-white/5 flex items-center justify-center">
          <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
        </div>
      </section>

      {/* Next Project */}
      <Link to="/project/3" className="group block w-full border-t border-brand-white/20 pt-16 pb-24 hover:bg-brand-white/5 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-brand-white/50 mb-4 block">Next Case Study</span>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-white group-hover:italic transition-all duration-500">
              Lumina Architecture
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
