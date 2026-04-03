import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { LazyVideo } from './LazyVideo';

gsap.registerPlugin(ScrollTrigger);

export const SoulOfTheGallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLParagraphElement>(null);
  const text2Ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !bgTextRef.current || !imgRef.current || !contentRef.current || !text1Ref.current || !text2Ref.current) return;

    // Split text
    const text1 = new SplitType(text1Ref.current, { types: 'lines' });
    const text2 = new SplitType(text2Ref.current, { types: 'lines' });

    // Background text horizontal parallax
    gsap.to(bgTextRef.current, {
      xPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    // Image vertical parallax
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

    // Content fade up
    gsap.set([...text1.lines, ...text2.lines], { opacity: 0, y: 30 });
    
    gsap.to(text1.lines, {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: text1Ref.current,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });

    gsap.to(text2.lines, {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: text2Ref.current,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });

    // Other content fade up
    gsap.fromTo(contentRef.current.children, 
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );

    return () => {
      text1.revert();
      text2.revert();
    };

  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-brand-black py-32 flex flex-col items-center text-center overflow-hidden">
      
      {/* Huge Background Text */}
      <div ref={bgTextRef} className="absolute top-24 left-0 w-[200%] text-[12vw] font-serif opacity-[0.03] whitespace-nowrap pointer-events-none select-none">
        THE ESSENCE OF DESIGN THE ESSENCE OF DESIGN
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6">
        <div className="text-brand-white/50 mb-8">✧</div>
        
        <p ref={text1Ref} className="max-w-3xl text-2xl md:text-4xl lg:text-5xl font-serif font-light leading-snug text-brand-white/90">
          From typography to layout, concept to execution—discover the full spectrum <em className="italic">of</em> visual communication.
        </p>

        <div className="my-16 flex items-center justify-center w-full max-w-md">
          <div className="h-[1px] w-full bg-brand-white/10"></div>
          <div className="mx-4 text-brand-white/50">✧</div>
          <div className="h-[1px] w-full bg-brand-white/10"></div>
        </div>

        <p ref={text2Ref} className="text-xl md:text-2xl font-serif text-brand-white/80 mb-16">
          A study <em className="italic">of</em> visual balance <em className="italic">encased</em> in <em className="italic">digital form</em>.
        </p>

        <div ref={contentRef} className="flex flex-col items-center mb-12">
          <span className="font-mono text-[10px] uppercase tracking-widest text-brand-white/50 mb-4">2025</span>
          <h3 className="font-serif text-5xl md:text-6xl text-brand-white">Brand Identity System</h3>
        </div>
      </div>

      {/* Panoramic Image */}
      <div className="w-full px-6 md:px-12 lg:px-24 mb-12">
        <div className="relative w-full aspect-[21/9] md:aspect-auto md:h-[60vh] overflow-hidden">
          <div 
            ref={imgRef}
            className="absolute top-[-20%] left-0 w-full h-[140%] bg-brand-white/5 flex items-center justify-center"
          >
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Footer Controls */}
      <div className="w-full px-6 md:px-12 lg:px-24 flex justify-between items-center">
        <div className="text-brand-white/50">✧</div>
        <button className="flex items-center gap-3 rounded-full border border-brand-white/20 px-6 py-3 font-mono text-[10px] uppercase tracking-widest text-brand-white transition-colors hover:bg-brand-white hover:text-brand-black">
          <ArrowUpRight size={14} /> View Case Study
        </button>
        <div className="text-brand-white/50">✧</div>
      </div>

    </section>
  );
};
