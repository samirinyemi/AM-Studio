import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';
import { LazyVideo } from '../components/LazyVideo';

export const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const text1Ref = useRef<HTMLParagraphElement>(null);
  const text2Ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !text1Ref.current || !text2Ref.current) return;

    const titleText = new SplitType(titleRef.current, { types: 'words' });
    const text1 = new SplitType(text1Ref.current, { types: 'lines' });
    const text2 = new SplitType(text2Ref.current, { types: 'lines' });

    const tl = gsap.timeline();

    gsap.set(containerRef.current.children, { opacity: 0, y: 50 });
    gsap.set(titleText.words, { opacity: 0, y: 30 });
    gsap.set([...text1.lines, ...text2.lines], { opacity: 0, y: 20 });

    tl.to(containerRef.current.children, 
      { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out' }
    )
    .to(titleText.words, {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    }, "-=0.8")
    .to(text1.lines, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out'
    }, "-=0.6")
    .to(text2.lines, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out'
    }, "-=0.6");

    return () => {
      titleText.revert();
      text1.revert();
      text2.revert();
    };
  }, []);

  return (
    <main className="min-h-screen bg-brand-black pt-40 pb-24 px-6 md:px-12 lg:px-24">
      <div ref={containerRef} className="max-w-5xl mx-auto">
        <div className="text-brand-white/50 mb-4">✧</div>
        <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-white font-light mb-16">
          About <em className="italic">Studio AM</em>
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div className="overflow-hidden aspect-[3/4] w-full bg-brand-white/5 flex items-center justify-center">
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col gap-8 text-brand-white/80 font-serif text-xl md:text-2xl leading-relaxed">
            <p ref={text1Ref}>
              Studio AM is an independent design practice based in London and Paris, specializing in brand identity, digital platforms, and editorial design.
            </p>
            <p ref={text2Ref}>
              We partner with forward-thinking clients to transform complex ideas into clear, compelling visual systems that resonate with audiences and stand the test of time.
            </p>
            <div className="h-[1px] w-full bg-brand-white/20 my-8"></div>
            <div className="font-mono text-xs uppercase tracking-widest text-brand-white/50 flex flex-col gap-4">
              <p>Founded in 2020</p>
              <p>Clients worldwide</p>
              <p>Award-winning design</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
