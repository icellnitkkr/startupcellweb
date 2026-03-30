'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ThreeDModel from "@/components/ui/3DModel";
import Hero from '@/components/ui/Hero';
import FeatureCards from '@/components/ui/FeatureCards';
import CTA from '@/components/ui/CTA';
import Footer from '@/components/layout/Footer';
import OurSponsors from '@/components/ui/OurSponsors';

export default function Home() {
  const featureRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (featureRef.current) {
      gsap.from(featureRef.current, {
        opacity: 0,
        y: 80,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: featureRef.current,
          start: 'top 80%',
          toggleActions: 'play reverse play reverse',
        },
      });
    }

    if (ctaRef.current) {
      gsap.from(ctaRef.current, {
        opacity: 0,
        y: 80,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 80%',
          toggleActions: 'play reverse play reverse',
        },
      });
    }
  }, []);

return (
  <div className="flex flex-col items-center w-full">

    {/* HERO + MODEL */}
    <div className="w-full px-4 md:px-8 mt-10 flex flex-col lg:flex-row gap-10 items-stretch">

      <div className="w-full lg:w-[55%] flex">
        <Hero />
      </div>

      <div className="w-full lg:w-[45%] flex">
        <ThreeDModel />
      </div>

    </div>

    {/* ✅ ADD HERE */}
    <div className="w-full mt-6">
      <OurSponsors />
    </div>

    {/* FEATURES */}
    <div ref={featureRef} className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-10 md:mt-20">
      <FeatureCards />
    </div>

    {/* CTA */}
    <div ref={ctaRef} className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-20 mb-20">
      <CTA />
    </div>

    <Footer />
  </div>
);
}
