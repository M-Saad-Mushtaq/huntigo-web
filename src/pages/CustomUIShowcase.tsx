import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Import custom components
import HeroCards from "@/components/custom-ui/HeroCards";
import InteractiveButtons from "@/components/custom-ui/InteractiveButtons";
import AnimatedCards from "@/components/custom-ui/AnimatedCards";
import GradientBadges from "@/components/custom-ui/GradientBadges";
import StatsDisplay from "@/components/custom-ui/StatsDisplay";
import FeatureShowcase from "@/components/custom-ui/FeatureShowcase";
import PricingCards from "@/components/custom-ui/PricingCards";
import TestimonialCarousel from "@/components/custom-ui/TestimonialCarousel";
import InteractiveTimeline from "@/components/custom-ui/InteractiveTimeline";
import GlassmorphicPanels from "@/components/custom-ui/GlassmorphicPanels";

const CustomUIShowcase = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-mesh-adventure-treasure-glow py-16 px-4">
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6 drop-shadow-lg">
            Custom UI Components
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto drop-shadow-md">
            A comprehensive collection of custom-built components following
            Huntigo's design system. Featuring mesh gradients, glassmorphic
            effects, and interactive animations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-medium">
              Adventure Theme
            </span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-medium">
              Professional Theme
            </span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-medium">
              Black Theme
            </span>
          </div>
        </div>
      </section>

      {/* Component Sections */}
      <div className="space-y-16 py-16">
        <HeroCards />
        <InteractiveButtons />
        <AnimatedCards />
        <GradientBadges />
        <StatsDisplay />
        <FeatureShowcase />
        <PricingCards />
        <TestimonialCarousel />
        <InteractiveTimeline />
        <GlassmorphicPanels />
      </div>

      <Footer />
    </div>
  );
};

export default CustomUIShowcase;
