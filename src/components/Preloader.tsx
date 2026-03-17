import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';

export const Preloader: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!logoRef.current || !preloaderRef.current || !progressBarRef.current) return;

    const logoText = new SplitType(logoRef.current, { types: 'chars' });
    gsap.set(logoText.chars, { y: 50, opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(preloaderRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: 'power3.inOut',
          onComplete: () => {
            if (preloaderRef.current) {
              preloaderRef.current.style.display = 'none';
            }
          }
        });
      }
    });

    // Animate logo characters
    tl.to(logoText.chars, {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    }, 0);

    // Animate progress value
    const progressObj = { value: 0 };
    tl.to(progressObj, {
      value: 100,
      duration: 2.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        setProgress(Math.round(progressObj.value));
      }
    }, 0);

    // Animate progress bar width
    tl.to(progressBarRef.current, {
      width: '100%',
      duration: 2.5,
      ease: 'power2.inOut'
    }, 0);

    // Logo scale up before exit
    tl.to(logoRef.current, {
      scale: 1.1,
      y: -20,
      opacity: 0,
      duration: 1,
      ease: 'power3.inOut'
    }, "-=0.5");

    return () => {
      logoText.revert();
    };
  }, []);

  return (
    <div 
      ref={preloaderRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-black text-brand-white"
    >
      <div className="overflow-hidden mb-8">
        <div ref={logoRef} className="font-serif text-6xl tracking-widest text-brand-gold">
          STUDIO AM
        </div>
      </div>
      <div className="mb-4 font-mono text-sm tracking-widest text-brand-white/70">
        {progress}%
      </div>
      <div className="h-[1px] w-64 bg-brand-white/20 overflow-hidden">
        <div 
          ref={progressBarRef}
          className="h-full w-0 bg-brand-gold"
        />
      </div>
    </div>
  );
};
