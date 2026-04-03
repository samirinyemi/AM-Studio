import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import SplitType from 'split-type';
import { LazyVideo } from '../components/LazyVideo';

export const Contact: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current) return;

    const titleText = new SplitType(titleRef.current, { types: 'words' });

    const tl = gsap.timeline();

    gsap.set(containerRef.current.children, { opacity: 0, y: 50 });
    gsap.set(titleText.words, { opacity: 0, y: 30 });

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

    return () => {
      titleText.revert();
    };
  }, []);

  return (
    <main className="min-h-screen bg-brand-black pt-40 pb-24 px-6 md:px-12 lg:px-24">
      <div ref={containerRef} className="max-w-4xl mx-auto">
        <div className="text-brand-white/50 mb-4">✧</div>
        <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-white font-light mb-16">
          Get in <em className="italic">Touch</em>
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-brand-white/50">New Business</h3>
              <a href="mailto:hello@studioam.com" className="font-serif text-3xl md:text-4xl text-brand-white hover:text-brand-gold transition-colors">hello@studioam.com</a>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-brand-white/50">Careers</h3>
              <a href="mailto:careers@studioam.com" className="font-serif text-3xl md:text-4xl text-brand-white hover:text-brand-gold transition-colors">careers@studioam.com</a>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-brand-white/50">Social</h3>
              <div className="flex flex-col gap-2 font-serif text-2xl text-brand-white">
                <a href="#" className="flex items-center gap-2 hover:text-brand-gold transition-colors">Instagram <ArrowUpRight size={16} /></a>
                <a href="#" className="flex items-center gap-2 hover:text-brand-gold transition-colors">Twitter <ArrowUpRight size={16} /></a>
                <a href="#" className="flex items-center gap-2 hover:text-brand-gold transition-colors">LinkedIn <ArrowUpRight size={16} /></a>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-8">
            <div className="aspect-square w-full overflow-hidden bg-brand-white/5 flex items-center justify-center">
              <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
            </div>
            <div className="font-mono text-xs uppercase tracking-widest text-brand-white/50">
              <p>London / Paris</p>
              <p className="mt-2">51°30'26.5"N 0°07'39.3"W</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
