import React from 'react';
import { Hero } from '../components/Hero';
import { CraftedByNature } from '../components/CraftedByNature';
import { Gallery } from '../components/Gallery';
import { TheLivingArchive } from '../components/TheLivingArchive';
import { SoulOfTheGallery } from '../components/SoulOfTheGallery';
import { Visionaries } from '../components/Visionaries';
import { VideoSection } from '../components/VideoSection';

export const Home: React.FC = () => {
  return (
    <main>
      <Hero />
      <CraftedByNature />
      <Gallery />
      <TheLivingArchive />
      <SoulOfTheGallery />
      <Visionaries />
      <VideoSection />
    </main>
  );
};
