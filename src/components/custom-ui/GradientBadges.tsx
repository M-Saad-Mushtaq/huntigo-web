import React, { useState } from "react";
import {
  Crown,
  Star,
  Zap,
  Shield,
  Trophy,
  Gift,
  Heart,
  Flame,
  Sparkles,
  Award,
  Target,
  Diamond,
  Gem,
  Rocket,
  CheckCircle,
  AlertCircle,
  Info,
  X,
} from "lucide-react";

const GradientBadges = () => {
  const [selectedBadges, setSelectedBadges] = useState<Set<string>>(new Set());
  const [notifications, setNotifications] = useState(3);

  const toggleBadge = (badgeId: string) => {
    const newSelected = new Set(selectedBadges);
    if (newSelected.has(badgeId)) {
      newSelected.delete(badgeId);
    } else {
      newSelected.add(badgeId);
    }
    setSelectedBadges(newSelected);
  };

  const statusBadges = [
    {
      id: "active",
      label: "Active",
      gradient: "bg-mesh-adventure-electric",
      icon: CheckCircle,
    },
    {
      id: "pending",
      label: "Pending",
      gradient: "bg-mesh-adventure-sunset",
      icon: AlertCircle,
    },
    {
      id: "completed",
      label: "Completed",
      gradient: "bg-mesh-professional-arctic",
      icon: Trophy,
    },
    { id: "error", label: "Error", gradient: "bg-mesh-black-carbon", icon: X },
  ];

  const achievementBadges = [
    {
      id: "legend",
      label: "Legend",
      gradient: "bg-mesh-adventure-treasure-glow",
      icon: Crown,
      rarity: "Legendary",
    },
    {
      id: "master",
      label: "Master Hunter",
      gradient: "bg-mesh-professional-singularity",
      icon: Target,
      rarity: "Epic",
    },
    {
      id: "explorer",
      label: "Explorer",
      gradient: "bg-mesh-adventure-deep-blue",
      icon: Rocket,
      rarity: "Rare",
    },
    {
      id: "collector",
      label: "Collector",
      gradient: "bg-mesh-black-silk",
      icon: Gem,
      rarity: "Common",
    },
  ];

  const categoryBadges = [
    "Technology",
    "Gaming",
    "AR/VR",
    "Mobile",
    "Social",
    "Business",
    "Design",
    "Innovation",
    "Premium",
    "Beta",
    "New",
    "Popular",
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white shadow-sm text-gray-700 rounded-full text-sm font-medium mb-4">
            <Award className="w-4 h-4" />
            Gradient Badges
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Badge Collection
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Beautiful gradient badges for status indicators, achievements,
            categories, and interactive elements
          </p>
        </div>

        <div className="space-y-16">
          {/* Status Badges */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Status Badges
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {statusBadges.map((badge) => {
                const IconComponent = badge.icon;
                return (
                  <div
                    key={badge.id}
                    className={`${badge.gradient} px-4 py-2 rounded-full flex items-center gap-2 text-white font-medium hover:scale-105 transition-transform duration-300 cursor-pointer`}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span className="text-sm">{badge.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Achievement Badges */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Achievement Badges
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievementBadges.map((badge) => {
                const IconComponent = badge.icon;
                const isSelected = selectedBadges.has(badge.id);

                return (
                  <div
                    key={badge.id}
                    onClick={() => toggleBadge(badge.id)}
                    className={`group relative p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                      isSelected ? "scale-105 shadow-lg" : "hover:scale-105"
                    }`}
                  >
                    {/* Background */}
                    <div
                      className={`absolute inset-0 ${badge.gradient} rounded-2xl opacity-90 group-hover:opacity-100 transition-opacity duration-300`}
                    ></div>

                    {/* Content */}
                    <div className="relative z-10 text-center text-white">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-8 h-8" />
                      </div>
                      <h4 className="font-bold text-lg mb-2">{badge.label}</h4>
                      <div className="text-xs text-white/80 px-2 py-1 bg-white/20 rounded-full inline-block">
                        {badge.rarity}
                      </div>
                    </div>

                    {/* Selection Indicator */}
                    {isSelected && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-pulse-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                    )}

                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300 rounded-2xl"></div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Badge Sizes */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Badge Sizes
            </h3>
            <div className="flex flex-wrap items-center gap-4">
              {/* Extra Small */}
              <div className="bg-mesh-adventure-electric px-2 py-1 rounded-full flex items-center gap-1">
                <Star className="w-3 h-3 text-white" />
                <span className="text-xs text-white font-medium">XS</span>
              </div>

              {/* Small */}
              <div className="bg-mesh-adventure-sunset px-3 py-1 rounded-full flex items-center gap-1">
                <Flame className="w-3 h-3 text-white" />
                <span className="text-xs text-white font-medium">Small</span>
              </div>

              {/* Medium */}
              <div className="bg-mesh-professional-neural px-4 py-2 rounded-full flex items-center gap-2">
                <Shield className="w-4 h-4 text-white" />
                <span className="text-sm text-white font-medium">Medium</span>
              </div>

              {/* Large */}
              <div className="bg-mesh-black-obsidian px-6 py-3 rounded-full flex items-center gap-2">
                <Crown className="w-5 h-5 text-white" />
                <span className="text-base text-white font-medium">Large</span>
              </div>

              {/* Extra Large */}
              <div className="bg-mesh-adventure-treasure-glow px-8 py-4 rounded-full flex items-center gap-3">
                <Trophy className="w-6 h-6 text-white" />
                <span className="text-lg text-white font-bold">
                  Extra Large
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Badges */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Interactive Badges
            </h3>
            <div className="space-y-6">
              {/* Notification Badge */}
              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-medium">
                  Notifications:
                </span>
                <div className="relative">
                  <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors duration-300">
                    <Heart className="w-5 h-5 text-gray-600" />
                  </button>
                  {notifications > 0 && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-mesh-adventure-electric rounded-full flex items-center justify-center">
                      <span className="text-xs text-white font-bold">
                        {notifications}
                      </span>
                    </div>
                  )}
                </div>
                <button
                  onClick={() =>
                    setNotifications(Math.max(0, notifications - 1))
                  }
                  className="px-3 py-1 text-xs bg-gray-200 hover:bg-gray-300 rounded-full transition-colors duration-300"
                >
                  Clear One
                </button>
              </div>

              {/* Toggle Badges */}
              <div className="flex flex-wrap gap-3">
                {["Featured", "Premium", "Hot", "New"].map((label, index) => {
                  const isActive = selectedBadges.has(`toggle-${index}`);
                  const gradients = [
                    "bg-mesh-adventure-electric",
                    "bg-mesh-professional-singularity",
                    "bg-mesh-adventure-sunset",
                    "bg-mesh-black-silk",
                  ];

                  return (
                    <button
                      key={index}
                      onClick={() => toggleBadge(`toggle-${index}`)}
                      className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                        isActive
                          ? `${gradients[index]} text-white scale-105 shadow-lg`
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Progress Badges */}
              <div className="space-y-3">
                <span className="text-gray-700 font-medium">
                  Progress Badges:
                </span>
                {[
                  {
                    label: "Beginner",
                    progress: 25,
                    gradient: "bg-mesh-adventure-deep-blue",
                  },
                  {
                    label: "Intermediate",
                    progress: 60,
                    gradient: "bg-mesh-adventure-sunset",
                  },
                  {
                    label: "Advanced",
                    progress: 85,
                    gradient: "bg-mesh-professional-singularity",
                  },
                  {
                    label: "Expert",
                    progress: 100,
                    gradient: "bg-mesh-adventure-treasure-glow",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`${item.gradient} px-3 py-1 rounded-full`}>
                      <span className="text-white text-sm font-medium">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-xs">
                      <div
                        className="h-2 bg-pulse-500 rounded-full transition-all duration-500"
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 font-medium">
                      {item.progress}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Category Tags */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Category Tags
            </h3>
            <div className="flex flex-wrap gap-3">
              {categoryBadges.map((category, index) => {
                const gradients = [
                  "bg-mesh-adventure-electric",
                  "bg-mesh-adventure-deep-blue",
                  "bg-mesh-adventure-sunset",
                  "bg-mesh-professional-neural",
                  "bg-mesh-professional-arctic",
                  "bg-mesh-professional-singularity",
                  "bg-mesh-black-carbon",
                  "bg-mesh-black-silk",
                  "bg-mesh-adventure-treasure-glow",
                  "bg-mesh-professional-quantum",
                  "bg-mesh-black-obsidian",
                  "bg-mesh-adventure-balanced",
                ];

                return (
                  <div
                    key={category}
                    className={`group ${
                      gradients[index % gradients.length]
                    } px-4 py-2 rounded-full cursor-pointer hover:scale-105 transition-transform duration-300`}
                  >
                    <span className="text-white text-sm font-medium">
                      {category}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Custom Shapes */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Custom Shapes
            </h3>
            <div className="flex flex-wrap items-center gap-6">
              {/* Hexagon Badge */}
              <div className="relative w-16 h-16">
                <div className="w-full h-full bg-gradient-to-br from-pulse-500 to-pulse-600 transform rotate-45 rounded-lg flex items-center justify-center">
                  <Diamond className="w-6 h-6 text-white transform -rotate-45" />
                </div>
              </div>

              {/* Circular Badge with Border */}
              <div className="relative w-16 h-16">
                <div className="w-full h-full bg-mesh-adventure-electric rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Pill Badge */}
              <div className="mesh-professional-singularity px-6 py-3 rounded-full flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="text-white font-medium">Live</span>
              </div>

              {/* Ribbon Badge */}
              <div className="relative">
                <div className="mesh-adventure-treasure-glow px-6 py-2 rounded-r-full relative">
                  <span className="text-white font-bold text-sm">FEATURED</span>
                  <div className="absolute left-0 top-0 w-0 h-0 border-t-[20px] border-b-[20px] border-r-[10px] border-t-transparent border-b-transparent border-r-orange-600"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GradientBadges;
 