import React, { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { LazyVideo } from './LazyVideo';

gsap.registerPlugin(ScrollTrigger);

export const VideoSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !imgRef.current || !textRef.current) return;

    const textSplit = new SplitType(textRef.current, { types: 'chars' });

    gsap.set(textSplit.chars, { opacity: 0, y: 10 });

    gsap.to(textSplit.chars, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.05,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
        toggleActions: "play none none reverse"
      }
    });

    gsap.to(imgRef.current, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    return () => {
      textSplit.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full aspect-video md:aspect-auto md:h-screen overflow-hidden bg-brand-black">
      <div 
        ref={imgRef}
        className="absolute top-[-20%] left-0 w-full h-[140%] bg-brand-black flex items-center justify-center"
      >
        <LazyVideo 
          src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-50"
        />
      </div>
      
      <div className="absolute inset-0 flex items-center justify-center bg-brand-black/20">
        <button className="group flex flex-col items-center gap-6 text-brand-white transition-transform hover:scale-105">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-brand-white/30 bg-brand-black/20 backdrop-blur-sm transition-colors group-hover:bg-brand-white group-hover:text-brand-black">
            <Play size={24} className="ml-1" />
          </div>
          <span ref={textRef} className="font-mono text-[10px] uppercase tracking-widest">Play Showreel</span>
        </button>
      </div>
    </section>
  );
};
