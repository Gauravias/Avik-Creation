import React from 'react';
import { Hero } from '../components/Hero';
import { AboutPublisherSection } from '../components/AboutPublisherSection';
import { ReflectiveGallerySection } from '../components/ReflectiveGallerySection';
import WhyAuthorsChooseUs from '../components/WhyAuthorsChooseUs';
import { Client } from '../components/Client';
import Faq from '../components/Faq';

interface HomeProps {
  videoSrc?: string;
  logoSrc?: string;
  onSelectPlan?: (planName: string) => void;
}

export const Home: React.FC<HomeProps> = ({
  videoSrc = '/video.mp4',
  logoSrc,
  onSelectPlan,
}) => {
  return (
    <div className="w-full bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      <Hero
        videoSrc={videoSrc}
        logoSrc={logoSrc}
        onSelectPlan={onSelectPlan}
      />

      <AboutPublisherSection
        imageSrc="/girl.png"
        companyName="Vagmine Books"
        onChoosePlan={() => onSelectPlan?.('Publishing Plans')}
        onOpenCalculator={() => {
          document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <ReflectiveGallerySection />
      <WhyAuthorsChooseUs />
      <Client
        companyName="Vagmine Books"
        onStartProject={onSelectPlan}
      />
      <Faq />
    </div>
  );
};

export default Home;