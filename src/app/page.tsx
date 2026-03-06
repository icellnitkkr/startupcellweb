"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Hero from "@/components/ui/Hero";
import FeatureCards from "@/components/ui/FeatureCards";
import CTA from "@/components/ui/CTA";
import Footer from "@/components/layout/Footer";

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
        ease: "power3.out",
        scrollTrigger: {
          trigger: featureRef.current,
          start: "top 80%",
          toggleActions: "play reverse play reverse",
        },
      });
    }

    if (ctaRef.current) {
      gsap.from(ctaRef.current, {
        opacity: 0,
        y: 80,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 80%",
          toggleActions: "play reverse play reverse",
        },
      });
    }

  }, []);

  return (
    <div className="flex flex-col items-center w-full">

      <Hero />

      <div
        ref={featureRef}
        className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-10 md:mt-20"
      >
        <FeatureCards />
      </div>

      <div
        ref={ctaRef}
        className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-20 mb-20"
      >
        <CTA />
      </div>

      <Footer />

    </div>
  );
}