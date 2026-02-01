import React from "react";
import { Trophy, Star, Target, Gift, Zap, Users } from "lucide-react";

const GamificationSection = () => {
  const features = [
    {
      icon: Trophy,
      title: "Level Up System",
      description:
        "Gain XP with every treasure found and unlock new hunter ranks",
      meshClass: "mesh-icon-orange",
      iconColor: "text-white",
    },
    {
      icon: Star,
      title: "Achievement Badges",
      description:
        "Collect rare badges for special accomplishments and streaks",
      meshClass: "mesh-icon-mixed",
      iconColor: "text-white",
    },
    {
      icon: Target,
      title: "Daily Challenges",
      description:
        "Complete daily missions for bonus rewards and streak multipliers",
      meshClass: "mesh-icon-blue",
      iconColor: "text-white",
    },
    {
      icon: Gift,
      title: "Treasure Rarity",
      description:
        "Find common, rare, and legendary treasures with amazing rewards",
      meshClass: "mesh-icon-orange",
      iconColor: "text-white",
    },
    {
      icon: Zap,
      title: "Power-Ups",
      description:
        "Use special abilities like treasure radar and double XP boosts",
      meshClass: "mesh-icon-mixed",
      iconColor: "text-white",
    },
    {
      icon: Users,
      title: "Leaderboards",
      description: "Compete with friends and climb the global hunter rankings",
      meshClass: "mesh-icon-blue",
      iconColor: "text-white",
    },
  ];

  return (
    <section className="w-full py-8 sm:py-12 bg-gray-50" id="gamification">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header with badge and line */}
        <div className="flex items-center gap-4 mb-8 sm:mb-12">
          <div className="pulse-chip">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
              04
            </span>
            <span>Gamification</span>
          </div>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-gray-900 mb-6">
            Level Up Your <span className="text-pulse-500">Shopping Game</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Experience the thrill of progression with our comprehensive
            gamification system. Every hunt brings you closer to becoming a
            legendary treasure hunter.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 animate-on-scroll opacity-0">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card bg-white border border-gray-200 hover:shadow-elegant"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${feature.meshClass} flex items-center justify-center mb-4 shadow-lg`}
              >
                <feature.icon
                  className={`w-7 h-7 ${feature.iconColor} drop-shadow-sm`}
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 animate-on-scroll opacity-0">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-pulse-500 mb-2">
              50+
            </div>
            <div className="text-gray-600">Achievement Badges</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-pulse-500 mb-2">
              10
            </div>
            <div className="text-gray-600">Hunter Levels</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-pulse-500 mb-2">
              100K+
            </div>
            <div className="text-gray-600">XP Points Available</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-pulse-500 mb-2">
              24/7
            </div>
            <div className="text-gray-600">Daily Challenges</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GamificationSection;
