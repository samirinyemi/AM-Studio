import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { LazyVideo } from './LazyVideo';

gsap.registerPlugin(ScrollTrigger);

export const TheLivingArchive: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const title1Ref = useRef<HTMLHeadingElement>(null);
  const title2Ref = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  
  const img1WrapperRef = useRef<HTMLDivElement>(null);
  const img2WrapperRef = useRef<HTMLDivElement>(null);
  const img3WrapperRef = useRef<HTMLDivElement>(null);

  const img1Ref = useRef<HTMLDivElement>(null);
  const img2Ref = useRef<HTMLDivElement>(null);
  const img3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !title1Ref.current || !title2Ref.current || !subtitleRef.current) return;

    const title1Text = new SplitType(title1Ref.current, { types: 'chars' });
    const title2Text = new SplitType(title2Ref.current, { types: 'chars' });
    const subtitleText = new SplitType(subtitleRef.current, { types: 'words' });

    gsap.set([...title1Text.chars, ...title2Text.chars], { opacity: 0, y: 50 });
    gsap.set(subtitleText.words, { opacity: 0, y: 20 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    });

    // Increased parallax so they move out of the way of the text
    tl.to(img1WrapperRef.current, { yPercent: -60, xPercent: 10, rotate: 5, ease: "none" }, 0)
      .to(img2WrapperRef.current, { yPercent: 80, xPercent: -15, rotate: -5, ease: "none" }, 0)
      .to(img3WrapperRef.current, { yPercent: -80, xPercent: -10, rotate: 3, ease: "none" }, 0);

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 30;
      const yPos = (clientY / window.innerHeight - 0.5) * 30;

      gsap.to(img1Ref.current, { x: xPos * 1.2, y: yPos * 1.2, duration: 1, ease: "power2.out" });
      gsap.to(img2Ref.current, { x: xPos * -0.8, y: yPos * -0.8, duration: 1, ease: "power2.out" });
      gsap.to(img3Ref.current, { x: xPos * 0.4, y: yPos * 0.4, duration: 1, ease: "power2.out" });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Text animation
    gsap.to(subtitleText.words, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
        toggleActions: "play none none reverse"
      }
    });

    gsap.to([...title1Text.chars, ...title2Text.chars], {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.02,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 50%",
        toggleActions: "play none none reverse"
      }
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      title1Text.revert();
      title2Text.revert();
      subtitleText.revert();
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative flex min-h-[100vh] w-full items-center justify-center overflow-hidden bg-brand-black py-32"
    >
      {/* Floating Images (Behind text now) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-60 md:opacity-100">
        <div ref={img1WrapperRef} className="absolute -left-4 md:left-[15%] top-[20%] md:top-[30%] w-32 md:w-64">
          <div 
            ref={img1Ref}
            className="w-full aspect-square bg-brand-white/5 shadow-2xl flex items-center justify-center"
          >
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
        </div>
        <div ref={img2WrapperRef} className="absolute -right-4 md:right-[15%] top-[5%] md:top-[10%] w-28 md:w-56">
          <div 
            ref={img2Ref}
            className="w-full aspect-[3/2] bg-brand-white/5 shadow-2xl flex items-center justify-center"
          >
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
        </div>
        <div ref={img3WrapperRef} className="absolute -bottom-8 md:bottom-[-10%] right-0 md:right-auto md:left-[35%] w-40 md:w-72">
          <div 
            ref={img3Ref}
            className="w-full aspect-[3/4] bg-brand-white/5 shadow-2xl flex items-center justify-center"
          >
            <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Centered Text (In front of images) */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 text-brand-white mix-blend-difference">
        <div className="text-brand-white/50 mb-4">✧</div>
        <p ref={subtitleRef} className="font-serif text-sm md:text-base text-brand-white/70 mb-6">
          Project <em className="italic">index</em>
        </p>
        <div className="flex items-center gap-4 mb-2">
          <div className="w-16 md:w-32 h-[1px] bg-brand-white/30"></div>
          <h2 ref={title1Ref} className="font-serif text-5xl md:text-7xl lg:text-8xl font-light">
            The Digital
          </h2>
        </div>
        <h2 
          ref={title2Ref}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-light"
        >
          Archive <em className="italic">of</em> Studio<br />AM
        </h2>
      </div>
    </section>
  );
};
