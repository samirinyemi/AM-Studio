import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { LazyVideo } from './LazyVideo';

gsap.registerPlugin(ScrollTrigger);

const disciplines = [
  {
    id: "01",
    name: "Brand Identity",
    role: "Visual Systems",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600&h=600"
  },
  {
    id: "02",
    name: "Digital Design",
    role: "UI/UX & Web",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600&h=600"
  },
  {
    id: "03",
    name: "Editorial",
    role: "Print & Typography",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=600&h=600"
  },
  {
    id: "04",
    name: "Motion",
    role: "Animation & 3D",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=600"
  }
];

export const Visionaries: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const titleText = new SplitType(titleRef.current, { types: 'words' });

    gsap.set(titleText.words, { opacity: 0, y: 30 });

    gsap.to(titleText.words, {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        toggleActions: "play none none reverse"
      }
    });

    gsap.fromTo(cardsRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }
    );

    return () => {
      titleText.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-brand-black px-6 py-32 md:px-12 lg:px-24">
      <h2 ref={titleRef} className="font-serif text-5xl md:text-7xl font-light text-brand-white mb-24">
        Creative <em className="italic">Disciplines</em>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {disciplines.map((person, index) => (
          <div 
            key={person.id} 
            ref={el => { if (el) cardsRef.current[index] = el; }}
            className="flex flex-col"
            style={{ marginTop: index % 2 !== 0 ? '4rem' : '0' }}
          >
            <div className="flex flex-col mb-6">
              <span className="font-serif text-xl text-brand-white mb-4">Nº {person.id}</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-brand-white/50 mb-1">
                {person.role}
              </span>
              <h3 className="font-serif text-2xl text-brand-white">{person.name}</h3>
            </div>
            
            <div className="relative aspect-square w-full overflow-hidden bg-brand-white/5 flex items-center justify-center">
              <LazyVideo src="https://drive.google.com/uc?export=download&id=14iQPu1U8tlxLWCngh3MrhuM7Zmrgqw4c" autoPlay loop muted playsInline className="w-full h-full object-cover" />
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex justify-center mt-32">
        <div className="text-brand-white/50">✧</div>
      </div>
    </section>
  );
};
