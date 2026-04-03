import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SplitType from 'split-type';
import { LazyVideo } from './LazyVideo';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: "01",
    title: "Aura Skincare",
    artist: "Brand Identity",
    year: "2024",
    image: "https://images.unsplash.com/photo-1615397323714-c1044465b161?auto=format&fit=crop&q=80&w=800&h=1000"
  },
  {
    id: "02",
    title: "Nexus FinTech",
    artist: "Digital Platform",
    year: "2023",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=1000"
  },
  {
    id: "03",
    title: "Lumina Architecture",
    artist: "Editorial Design",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800&h=1000"
  }
];

export const Gallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const titleText = new SplitType(titleRef.current, { types: 'words' });

    gsap.set(titleText.words, { opacity: 0, y: 30 });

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
    .fromTo(
      cardsRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1.2,
        ease: "power3.out",
      },
      "-=0.5"
    );

    cardsRef.current.forEach((card) => {
      if (!card) return;
      const innerDiv = card.querySelector('.bg-brand-white\\/5');
      if (innerDiv) {
        gsap.to(innerDiv, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      }
    });

    return () => {
      titleText.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-brand-black px-6 py-24 md:px-12 lg:px-24">
      
      {/* Header */}
      <div className="mb-16 flex flex-col items-center text-center">
        <p className="font-serif text-sm md:text-base text-brand-white/70 mb-4">
          Selected <em className="italic">Case Studies</em>
        </p>
        <h2 ref={titleRef} className="font-serif text-4xl md:text-6xl lg:text-7xl font-light text-brand-white leading-tight">
          A <em className="italic">curated</em> selection<br />
          <em className="italic">of</em> recent <em className="italic">projects</em>
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {projects.map((art, index) => (
          <Link to={`/project/${parseInt(art.id)}`} key={art.id} ref={el => { if (el) cardsRef.current[index] = el; }} className="group flex flex-col block transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-brand-white/5 rounded-xl p-4 -m-4">
            <div className="relative aspect-square w-full overflow-hidden bg-brand-white/5 mb-6 flex items-center justify-center rounded-lg">
              <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            
            <div className="flex flex-col border-t border-brand-white/20 pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-serif text-xl text-brand-white">Nº {art.id}</span>
                <span className="text-brand-white/50 text-xs">✧</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-brand-white/50 mb-1">
                {art.year} • {art.artist}
              </p>
              <h3 className="font-serif text-2xl text-brand-white">{art.title}</h3>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer Controls */}
      <div className="mt-16 flex items-center justify-between border-t border-brand-white/10 pt-8">
        <div className="flex gap-4">
          <button className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-white/20 text-brand-white transition-colors hover:bg-brand-white hover:text-brand-black">
            <ArrowLeft size={16} />
          </button>
          <button className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-white/20 text-brand-white transition-colors hover:bg-brand-white hover:text-brand-black">
            <ArrowRight size={16} />
          </button>
        </div>
        <button className="flex items-center gap-3 rounded-full border border-brand-white/20 px-6 py-3 font-mono text-[10px] uppercase tracking-widest text-brand-white transition-colors hover:bg-brand-white hover:text-brand-black">
          <ArrowUpRight size={14} /> View All Work
        </button>
      </div>

    </section>
  );
};
