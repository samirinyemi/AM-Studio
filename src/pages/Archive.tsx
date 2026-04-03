import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';
import { LazyVideo } from '../components/LazyVideo';

export const Archive: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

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

    return () => {
      titleText.revert();
    };
  }, []);

  return (
    <main className="min-h-screen bg-brand-black pt-40 pb-24 px-6 md:px-12 lg:px-24">
      <div ref={containerRef} className="max-w-7xl mx-auto">
        <div className="text-brand-white/50 mb-4">✧</div>
        <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-white font-light mb-16">
          The <em className="italic">Archive</em>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="group flex flex-col">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-brand-white/5 mb-6 flex items-center justify-center">
                <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col border-t border-brand-white/20 pt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-serif text-xl text-brand-white">Project {item}</span>
                  <span className="text-brand-white/50 text-xs">✧</span>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-brand-white/50 mb-1">
                  202{5 - item} • Editorial
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
