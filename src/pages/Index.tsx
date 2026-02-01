import React, { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/layout/Hero";
import HumanoidSection from "@/components/sections/ARAdventureSection";
import ARExperienceSection from "@/components/sections/ARExperienceSection";
import GamificationSection from "@/components/sections/GamificationSection";
import ForMerchantsSection from "@/components/sections/ForMerchantsSection";
import TreasureHuntSection from "@/components/sections/TreasureHuntSection";
import SocialCompetitionSection from "@/components/sections/SocialCompetitionSection";
import LocationPartnersSection from "@/components/sections/LocationPartnersSection";
import SpecsSection from "@/components/sections/SpecsSection";
import Features from "@/components/sections/FeaturesSection";
import Testimonials from "@/components/utils/Testimonials";
import Newsletter from "@/components/utils/Newsletter";
import MadeByHumans from "@/components/utils/MadeByHumans";
import Footer from "@/components/layout/Footer";

const Index = () => {
  // Initialize intersection observer to detect when elements enter viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    
    const elements = document.querySelectorAll(".animate-on-scroll");
    elements.forEach((el) => observer.observe(el));
    
    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  useEffect(() => {
    // This helps ensure smooth scrolling for the anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        
        const targetId = anchor.getAttribute("href")?.substring(1);
        if (!targetId) return;
        
        const targetElement = document.getElementById(targetId);
        if (!targetElement) return;
        
        // Increased offset to account for mobile nav
        const offset = window.innerWidth < 768 ? 100 : 80;
        
        window.scrollTo({
          top: targetElement.offsetTop - offset,
          behavior: "smooth",
        });
      });
    });
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="space-y-4 sm:space-y-8">
        <Hero />
        <HumanoidSection />
        <Features />
        <TreasureHuntSection />
        <GamificationSection />
        <ARExperienceSection />
        <ForMerchantsSection />
        <LocationPartnersSection />
        <SocialCompetitionSection />
        {/* <SpecsSection /> */}
        <Testimonials />
        <Newsletter />
        {/* <MadeByHumans /> */}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
