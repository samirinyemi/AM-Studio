import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { LazyVideo } from './LazyVideo';

gsap.registerPlugin(ScrollTrigger);

export const CraftedByNature: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current || !contentRef.current || !imgRef.current) return;

    // Split text for heading
    const titleText = new SplitType(titleRef.current, { types: 'lines,words' });

    // Initial states
    gsap.set(titleText.words, { opacity: 0, y: 30 });
    gsap.set(contentRef.current.children, { opacity: 0, y: 20 });

    // Scroll animation for text
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });

    tl.to(titleText.words, {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.05,
      ease: "power3.out"
    })
    .to(contentRef.current.children, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.5");

    // Parallax for image
    gsap.to(imgRef.current, {
      yPercent: -15,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    return () => {
      titleText.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-brand-black px-6 py-24 md:px-12 lg:px-24 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
      
      {/* Left: Heading */}
      <div>
        <h2 ref={titleRef} className="text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1] text-brand-white">
          Driven by <em className="italic font-light text-brand-white/90">Concept</em>,<br />
          Crafted with <span className="inline-block w-16 h-[1px] bg-brand-white/30 align-middle mx-4"></span> <em className="italic font-light text-brand-white/90">Precision</em>
        </h2>
      </div>

      {/* Right: Content */}
      <div className="flex flex-col gap-12">
        <div ref={contentRef} className="flex flex-col gap-6 text-sm md:text-base text-brand-white/70 leading-relaxed max-w-lg font-sans">
          <div className="text-brand-white/50 mb-2">✧</div>
          <p>
            Every project at <em className="italic">Studio AM</em> is more than just aesthetics—it is a strategic solution.
          </p>
          <p>
            A visual narrative.
          </p>
          <p>
            Studio AM is an independent design practice specializing in brand identity, digital platforms, and editorial design. We partner with forward-thinking clients to transform complex ideas into clear, compelling visual systems that <span className="text-brand-white/40">resonate with audiences and stand the test of time.</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8">
          <button className="flex items-center gap-3 rounded-full border border-brand-white/20 px-6 py-3 font-mono text-[10px] uppercase tracking-widest text-brand-white transition-colors hover:bg-brand-white hover:text-brand-black">
            <ArrowUpRight size={14} /> View Projects
          </button>
          
          <div className="overflow-hidden w-full sm:w-64 aspect-[4/3]">
            <div 
              ref={imgRef}
              className="w-full h-[120%] bg-brand-white/5 flex items-center justify-center"
            >
              <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};
