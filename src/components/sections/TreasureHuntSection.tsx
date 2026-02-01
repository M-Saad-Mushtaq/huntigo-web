import React from "react";
import { Compass, Scan, Star, Gift } from "lucide-react";

const TreasureHuntSection = () => {
  const steps = [
    {
      step: "01",
      icon: Compass,
      title: "Explore",
      description:
        "Use our interactive map to discover treasure locations in malls and stores near you",
      meshClass: "mesh-icon-blue",
    },
    {
      step: "02", 
      icon: Scan,
      title: "Scan",
      description:
        "Point your camera at the location and use AR to reveal hidden treasures",
      meshClass: "mesh-icon-mixed",
    },
    {
      step: "03",
      icon: Star,
      title: "Collect",
      description:
        "Tap to collect the treasure and add it to your inventory with satisfying animations",
      meshClass: "mesh-icon-orange",
    },
    {
      step: "04",
      icon: Gift,
      title: "Redeem",
      description:
        "Exchange your treasures for amazing coupons and exclusive deals",
      meshClass: "mesh-icon-mixed",
    },
  ];

  return (
    <section className="w-full py-8 sm:py-12 bg-gray-50" id="how-it-works">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header with badge and line */}
        <div className="flex items-center gap-4 mb-8 sm:mb-12">
          <div className="pulse-chip">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
              03
            </span>
            <span>How It Works</span>
          </div>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-gray-900 mb-6">
            Simple Steps To{" "}
            <span className="text-pulse-500">Treasure Hunting</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Start your treasure hunting adventure in just four easy steps. No
            complicated setup - just download, explore, and start collecting
            amazing rewards.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 animate-on-scroll opacity-0">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connection line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-1/2 w-full h-[2px] bg-gray-200 z-0"></div>
              )}
              
              <div className="relative z-10 text-center">
                {/* Step number and icon */}
                <div className="relative mx-auto mb-6 w-24 h-24">
                  <div
                    className={`w-full h-full ${step.meshClass} rounded-2xl flex items-center justify-center shadow-lg`}
                  >
                    <step.icon className="w-10 h-10 text-white drop-shadow-sm" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full border-2 border-gray-200 flex items-center justify-center">
                    <span className="text-xs font-bold text-gray-600">
                      {step.step}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="button-primary text-lg px-8 py-4">
            Start Hunting Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default TreasureHuntSection;
