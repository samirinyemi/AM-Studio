import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';
import ReactPlayer from 'react-player';
import { LazyVideo } from './LazyVideo';

export const Hero: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const img1Ref = useRef<HTMLDivElement>(null);
  const img2Ref = useRef<HTMLVideoElement>(null);
  const img3Ref = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!titleRef.current || !descRef.current || !marqueeRef.current) return;

    // Split text
    const heroText = new SplitType(titleRef.current, { types: 'chars' });
    const descText = new SplitType(descRef.current, { types: 'lines' });

    // Initial state
    gsap.set(heroText.chars, { filter: 'blur(10px)', opacity: 0, scale: 1.2 });
    gsap.set(descText.lines, { y: 20, opacity: 0 });
    gsap.set([img1Ref.current, img2Ref.current, img3Ref.current], { scale: 1.2, opacity: 0 });

    // Animation timeline
    const tl = gsap.timeline({ delay: 2.8 }); // Wait for preloader

    tl.to([img1Ref.current, img2Ref.current, img3Ref.current], {
      scale: 1,
      opacity: 1,
      duration: 2,
      stagger: 0.15,
      ease: "expo.out",
    })
    .to(descText.lines, {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
    }, "-=1.5")
    .to(heroText.chars, {
      filter: 'blur(0px)',
      opacity: 1,
      scale: 1,
      stagger: 0.02,
      duration: 1.5,
      ease: "power3.out",
    }, "-=1.2");

    // Marquee animation
    gsap.to(marqueeRef.current, {
      xPercent: -50,
      ease: "none",
      duration: 20,
      repeat: -1,
    });

    // Parallax effect
    gsap.to(img2Ref.current, {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.to(img1Ref.current, {
      yPercent: -10,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.to(img3Ref.current, {
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    return () => {
      heroText.revert();
      descText.revert();
    };
  }, []);

  return (
    <section className="hero-section relative min-h-screen w-full bg-brand-black pt-32 pb-12 px-6 md:px-12 flex flex-col justify-between overflow-hidden">
      
      {/* Top Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        
        {/* Left Image & Text */}
        <div className="flex flex-col gap-6 mt-12 md:mt-16 lg:mt-24">
          <div className="overflow-hidden">
            <div ref={img1Ref} className="w-full md:max-w-[280px] aspect-[4/3] [&_video]:object-cover">
              <ReactPlayer 
                src="https://stream.mux.com/POYiDaXr9WWYzpqOM01bNPTzFpmaS6WwdK2VRgK401Fhw.m3u8"
                playing
                loop
                muted
                playsInline
                width="100%"
                height="100%"
              />
            </div>
          </div>
          <p ref={descRef} className="text-[10px] md:text-xs max-w-[240px] text-brand-white/60 leading-relaxed font-sans">
            Crafting visual identities and digital experiences that elevate brands and engage audiences across all mediums.
          </p>
        </div>

        {/* Center Large Image */}
        <div className="flex justify-center md:justify-end lg:justify-center md:row-span-2 lg:row-span-1">
          <div className="overflow-hidden w-full md:max-w-md">
            <LazyVideo 
              ref={img2Ref}
              src="https://cdn.cosmos.so/e787134e-a1e5-4cf8-86d4-f177b4b361d4.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full aspect-[4/5] md:aspect-auto md:h-[55vh] lg:h-[65vh] object-cover"
            />
          </div>
        </div>

        {/* Right Small Image */}
        <div className="flex flex-col items-start lg:items-end justify-between lg:justify-start gap-4 mt-8 md:mt-0 lg:mt-12 md:col-span-1 lg:col-span-1">
          <div className="overflow-hidden order-1 w-full md:w-auto">
            <LazyVideo 
              ref={img3Ref}
              src="https://cdn.cosmos.so/5ac14ff6-8b4d-4cbf-bab9-908059a05d76.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full md:w-48 aspect-[4/5] object-cover"
            />
          </div>
        </div>

      </div>

      {/* Bottom Typography */}
      <div className="relative z-20 mt-12 md:mt-8 lg:mt-0 w-full overflow-hidden">
        <div ref={marqueeRef} className="flex whitespace-nowrap w-max">
          <h1 
            ref={titleRef}
            className="hero-title text-[14vw] md:text-[13vw] lg:text-[12vw] leading-none font-serif text-brand-white pr-8"
          >
            <em className="italic font-light">Visual Experiences</em>
          </h1>
          <h1 
            className="hero-title text-[14vw] md:text-[13vw] lg:text-[12vw] leading-none font-serif text-brand-white pr-8"
          >
            <em className="italic font-light">Visual Experiences</em>
          </h1>
        </div>
      </div>

    </section>
  );
};
