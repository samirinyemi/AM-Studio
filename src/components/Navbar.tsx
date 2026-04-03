import React, { useState, useEffect, useRef } from 'react';
import { Menu, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';
import SplitType from 'split-type';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuLinksRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      gsap.to('.menu-overlay', {
        clipPath: 'circle(150% at 100% 0%)',
        duration: 1,
        ease: 'power4.inOut'
      });

      menuLinksRef.current.forEach((link, index) => {
        if (!link) return;
        const splitText = new SplitType(link, { types: 'chars' });
        gsap.fromTo(splitText.chars, 
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, duration: 0.6, delay: 0.4 + (index * 0.1), ease: 'power2.out' }
        );
      });
    } else {
      gsap.to('.menu-overlay', {
        clipPath: 'circle(0% at 100% 0%)',
        duration: 0.8,
        ease: 'power4.inOut'
      });
    }
  }, [isOpen]);

  return (
    <>
      <nav 
        className={`fixed top-0 z-50 flex w-full items-center justify-between px-6 py-6 transition-colors duration-500 md:px-12 ${
          scrolled ? 'bg-brand-black/90 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        {/* Left Links */}
        <div className="hidden md:flex items-center gap-4 font-mono text-[10px] uppercase tracking-widest text-brand-white">
          <Link to="/" className="flex items-center gap-2 rounded-full border border-brand-white/20 px-4 py-2 transition-colors hover:bg-brand-white hover:text-brand-black">
            Home <ArrowUpRight size={12} />
          </Link>
          <Link to="/archive" className="flex items-center gap-2 rounded-full border border-brand-white/20 px-4 py-2 transition-colors hover:bg-brand-white hover:text-brand-black">
            Archive <ArrowUpRight size={12} />
          </Link>
        </div>

        {/* Center Logo */}
        <Link to="/" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-3 font-serif text-3xl tracking-widest text-brand-white">
          <span className="text-brand-white/50 text-sm">✧</span>
          AM
          <span className="text-brand-white/50 text-sm">✧</span>
        </Link>
        
        {/* Right Links */}
        <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-widest text-brand-white">
          <Link to="/contact" className="hidden md:block rounded-full border border-brand-white/20 px-4 py-2 transition-colors hover:bg-brand-white hover:text-brand-black">
            Contact
          </Link>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="group relative z-[60] flex h-10 w-10 flex-col items-center justify-center gap-1.5 focus:outline-none rounded-full border border-brand-white/20 transition-colors hover:bg-brand-white hover:text-brand-black"
          >
            <Menu size={14} className={isOpen ? 'text-brand-black' : ''} />
          </button>
        </div>
      </nav>

      {/* Fullscreen Menu Overlay */}
      <div 
        className="menu-overlay fixed inset-0 z-40 flex flex-col items-center justify-center bg-brand-black text-brand-white"
        style={{ clipPath: 'circle(0% at 100% 0%)' }}
      >
        <div className="flex flex-col items-center gap-8 text-center">
          {[
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'Archive', path: '/archive' },
            { name: 'About', path: '/about' },
            { name: 'Contact', path: '/contact' }
          ].map((item, index) => (
            <Link 
              key={item.name} 
              to={item.path} 
              ref={el => { if (el) menuLinksRef.current[index] = el; }}
              className="menu-link font-serif text-5xl font-light tracking-widest text-brand-white/80 transition-colors hover:text-brand-gold md:text-7xl"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
        
        <div className="absolute bottom-12 flex w-full justify-between px-12 font-mono text-xs uppercase tracking-widest text-brand-white/50">
          <span>London / Paris</span>
          <span>hello@studioam.com</span>
        </div>
      </div>
    </>
  );
};
