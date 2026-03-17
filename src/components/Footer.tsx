import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!footerRef.current || !logoRef.current || !linksRef.current) return;

    const logoText = new SplitType(logoRef.current, { types: 'chars' });

    gsap.set(logoText.chars, { opacity: 0, y: 30 });
    gsap.set(linksRef.current.children, { opacity: 0, y: 30 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: footerRef.current,
        start: "top 90%",
        toggleActions: "play none none reverse"
      }
    });

    tl.to(logoText.chars, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.05,
      ease: "power3.out"
    })
    .to(linksRef.current.children, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out"
    }, "-=0.4");

    return () => {
      logoText.revert();
    };
  }, []);

  return (
    <footer ref={footerRef} className="w-full bg-brand-black px-6 py-24 md:px-12 lg:px-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-32 border-b border-brand-white/10 pb-24">
        
        {/* Left: Logo */}
        <div className="flex flex-col justify-between">
          <div ref={logoRef} className="flex items-center gap-4 font-serif text-7xl md:text-9xl tracking-widest text-brand-white">
            <span className="text-brand-white/50 text-2xl md:text-4xl">✧</span>
            AM
            <span className="text-brand-white/50 text-2xl md:text-4xl">✧</span>
          </div>
          
          <div className="hidden md:flex items-center gap-4 font-serif text-2xl text-brand-white mt-auto">
            Studio AM <span className="inline-block w-12 h-[1px] bg-brand-white/30"></span> <em className="italic font-light">Visual</em> Design
          </div>
        </div>
        
        {/* Right: Links & Info */}
        <div ref={linksRef} className="flex flex-col justify-between">
          <div className="flex flex-col gap-2 font-serif text-4xl md:text-6xl font-light text-brand-white/50">
            <Link to="/" className="hover:text-brand-white transition-colors">Home</Link>
            <Link to="/services" className="hover:text-brand-white transition-colors">Services</Link>
            <Link to="/archive" className="hover:text-brand-white transition-colors">Archive</Link>
            <Link to="/about" className="hover:text-brand-white transition-colors">About</Link>
            <Link to="/contact" className="hover:text-brand-white transition-colors">Contact</Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-16 font-mono text-[10px] uppercase tracking-widest text-brand-white/70">
            <div className="flex flex-col gap-3">
              <a href="#" className="flex items-center gap-2 hover:text-brand-gold transition-colors"><span className="text-brand-white/30">✧</span> Facebook</a>
              <a href="#" className="flex items-center gap-2 hover:text-brand-gold transition-colors"><span className="text-brand-white/30">✧</span> Instagram</a>
              <a href="#" className="flex items-center gap-2 hover:text-brand-gold transition-colors"><span className="text-brand-white/30">✧</span> Pinterest</a>
            </div>
            <div className="flex flex-col gap-3">
              <a href="mailto:hello@studioam.com" className="flex items-center gap-2 hover:text-brand-gold transition-colors"><span className="text-brand-white/30">✧</span> hello@studioam.com</a>
              <a href="mailto:careers@studioam.com" className="flex items-center gap-2 hover:text-brand-gold transition-colors"><span className="text-brand-white/30">✧</span> careers@studioam.com</a>
              <span className="flex items-center gap-2"><span className="text-brand-white/30">✧</span> 51°30'26.5"N 0°07'39.3"W</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-8 flex flex-col items-center justify-between text-center font-mono text-[10px] uppercase tracking-widest text-brand-white/30 md:flex-row md:text-left">
        <div className="md:hidden flex items-center gap-4 font-serif text-xl text-brand-white mb-8">
          Studio AM <span className="inline-block w-8 h-[1px] bg-brand-white/30"></span> <em className="italic font-light">Visual</em> Design
        </div>
        <p>&copy; 2025 Studio AM — All rights reserved</p>
        <p className="mt-4 md:mt-0">Site by: <span className="text-brand-white/70">adsn studio</span></p>
      </div>
    </footer>
  );
};
