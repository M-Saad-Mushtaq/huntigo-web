import React, { useState } from "react";
import { Sparkles, Zap, Crown, Rocket, Target, Trophy } from "lucide-react";

const HeroCards = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const heroCards = [
    {
      id: 1,
      title: "Adventure Mode",
      subtitle: "Orange & Blue Gradients",
      description:
        "Perfect for gaming, AR experiences, and high-energy applications",
      icon: Rocket,
      gradient: "bg-mesh-adventure-treasure-glow",
      bgGradient: "bg-mesh-adventure-treasure-glow",
      stats: "19 Gradients",
      feature: "2px Blur Effect",
    },
    {
      id: 2,
      title: "Professional Suite",
      subtitle: "Grey & Purple Gradients",
      description:
        "Ideal for corporate dashboards, AI interfaces, and B2B products",
      icon: Crown,
      gradient: "bg-mesh-professional-singularity",
      bgGradient: "bg-mesh-professional-singularity",
      stats: "8 Gradients",
      feature: "1.5px Refined Blur",
    },
    {
      id: 3,
      title: "Black Collection",
      subtitle: "Sophisticated Blacks",
      description: "Premium finishes for luxury brands and elegant interfaces",
      icon: Sparkles,
      gradient: "bg-mesh-black-obsidian",
      bgGradient: "bg-mesh-black-obsidian",
      stats: "10 Gradients",
      feature: "0.5px Sharp Finish",
    },
  ];

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-pulse-100 text-pulse-600 rounded-full text-sm font-medium mb-4">
            <Target className="w-4 h-4" />
            Hero Cards Collection
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Interactive Gradient Cards
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcase your content with stunning gradient cards that respond to
            user interaction
          </p>
        </div>

        {/* Hero Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {heroCards.map((card) => {
            const IconComponent = card.icon;
            const isHovered = hoveredCard === card.id;

            return (
              <div
                key={card.id}
                className="group relative"
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Main Card */}
                <div
                  className={`relative h-80 rounded-2xl overflow-hidden ${
                    card.gradient
                  } transition-all duration-500 transform ${
                    isHovered ? "scale-105 shadow-2xl" : "shadow-lg"
                  }`}
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-4 right-4 w-20 h-20 border border-white/30 rounded-full"></div>
                    <div className="absolute bottom-8 left-4 w-12 h-12 border border-white/30 rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-white/20 rounded-full"></div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 p-8 h-full flex flex-col justify-between">
                    {/* Header */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-right">
                          <div className="text-white/80 text-sm">
                            {card.stats}
                          </div>
                          <div className="text-white/60 text-xs">
                            {card.feature}
                          </div>
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2">
                        {card.title}
                      </h3>
                      <p className="text-white/90 text-sm font-medium mb-3">
                        {card.subtitle}
                      </p>
                      <p className="text-white/80 text-sm leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <button className="px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105">
                        Explore
                      </button>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <div
                            key={star}
                            className="w-2 h-2 bg-white/40 rounded-full"
                          ></div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div
                    className={`absolute inset-0 bg-white/10 backdrop-blur-sm transition-opacity duration-300 ${
                      isHovered ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Trophy className="w-8 h-8 text-white mx-auto mb-2" />
                        <p className="text-white font-medium">
                          Premium Quality
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div
                  className={`absolute -top-2 -right-2 w-6 h-6 bg-pulse-500 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isHovered ? "scale-125 shadow-lg" : ""
                  }`}
                >
                  <Zap className="w-3 h-3 text-white" />
                </div>

                <div
                  className={`absolute -bottom-2 -left-2 w-8 h-8 bg-white shadow-lg rounded-full flex items-center justify-center transition-all duration-500 ${
                    isHovered ? "scale-125" : ""
                  }`}
                >
                  <span className="text-pulse-500 font-bold text-sm">
                    {card.id}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 px-6 py-3 bg-gradient-to-r from-pulse-500 to-pulse-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <span>View All Components</span>
            <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
              <Sparkles className="w-3 h-3" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCards;
 