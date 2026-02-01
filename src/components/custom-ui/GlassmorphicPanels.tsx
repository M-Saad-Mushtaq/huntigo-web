import React, { useState } from "react";
import {
  Eye,
  Star,
  Shield,
  Zap,
  Heart,
  Gift,
  Trophy,
  Crown,
  Sparkles,
  Target,
  Users,
  Settings,
  BarChart3,
  Layers,
} from "lucide-react";

const GlassmorphicPanels = () => {
  const [activePanel, setActivePanel] = useState(0);

  const glassPanels = [
    {
      id: 1,
      title: "Transparent Design",
      description:
        "Beautiful glassmorphic effects with backdrop blur and transparency.",
      icon: Eye,
      gradient: "bg-mesh-adventure-treasure-glow",
      stats: {
        clarity: "98%",
        performance: "Fast",
        compatibility: "All Browsers",
      },
    },
    {
      id: 2,
      title: "Premium Experience",
      description:
        "Luxurious UI elements that elevate your product's visual appeal.",
      icon: Crown,
      gradient: "bg-mesh-professional-singularity",
      stats: { quality: "Premium", design: "Modern", impact: "High" },
    },
    {
      id: 3,
      title: "Interactive Elements",
      description:
        "Engaging components with smooth animations and hover effects.",
      icon: Zap,
      gradient: "bg-mesh-black-silk",
      stats: {
        animations: "Smooth",
        interactions: "Intuitive",
        feedback: "Instant",
      },
    },
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white shadow-sm text-gray-700 rounded-full text-sm font-medium mb-4">
            <Layers className="w-4 h-4" />
            Glassmorphic Panels
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Glass Design System
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Modern glassmorphic design elements with transparency, blur effects,
            and elegant aesthetics
          </p>
        </div>

        {/* Main Glass Showcase */}
        <div className="relative bg-mesh-adventure-treasure-glow rounded-3xl p-8 min-h-[600px] mb-16">
          {/* Background Elements */}
          <div className="absolute top-8 right-8 w-32 h-32 border border-white/30 rounded-full animate-pulse"></div>
          <div className="absolute bottom-8 left-8 w-24 h-24 border border-white/20 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-white/10 rounded-full"></div>

          <div className="relative z-10">
            <h3 className="text-3xl font-bold text-white text-center mb-12">
              Glass Panel Showcase
            </h3>

            <div className="grid md:grid-cols-3 gap-8">
              {glassPanels.map((panel, index) => {
                const IconComponent = panel.icon;
                const isActive = activePanel === index;

                return (
                  <div
                    key={panel.id}
                    className={`group relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
                      isActive
                        ? "bg-white/20 scale-105 shadow-2xl"
                        : "hover:bg-white/15 hover:scale-102"
                    }`}
                    onClick={() => setActivePanel(index)}
                  >
                    {/* Icon */}
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>

                    {/* Content */}
                    <h4 className="text-xl font-bold text-white mb-3">
                      {panel.title}
                    </h4>
                    <p className="text-white/80 text-sm mb-6 leading-relaxed">
                      {panel.description}
                    </p>

                    {/* Stats */}
                    <div className="space-y-2">
                      {Object.entries(panel.stats).map(([key, value]) => (
                        <div
                          key={key}
                          className="flex items-center justify-between"
                        >
                          <span className="text-white/60 text-xs capitalize">
                            {key}:
                          </span>
                          <span className="text-white text-xs font-medium">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Active Indicator */}
                    {isActive && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                        <Star className="w-3 h-3 text-pulse-500 fill-current" />
                      </div>
                    )}

                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-white/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Glass Card Variations */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              title: "Analytics",
              icon: BarChart3,
              value: "98.5%",
              label: "Accuracy",
              gradient: "bg-mesh-adventure-electric",
            },
            {
              title: "Users",
              icon: Users,
              value: "50K+",
              label: "Active",
              gradient: "bg-mesh-adventure-sunset",
            },
            {
              title: "Performance",
              icon: Target,
              value: "99.9%",
              label: "Uptime",
              gradient: "bg-mesh-professional-arctic",
            },
            {
              title: "Satisfaction",
              icon: Heart,
              value: "4.9/5",
              label: "Rating",
              gradient: "bg-mesh-black-carbon",
            },
          ].map((card, index) => {
            const IconComponent = card.icon;

            return (
              <div key={index} className="group relative">
                {/* Background Gradient */}
                <div
                  className={`absolute inset-0 ${card.gradient} rounded-2xl opacity-80`}
                ></div>

                {/* Glass Overlay */}
                <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>

                  <h4 className="text-lg font-bold text-white mb-2">
                    {card.title}
                  </h4>
                  <div className="text-3xl font-bold text-white mb-1">
                    {card.value}
                  </div>
                  <div className="text-white/80 text-sm">{card.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Glass Dashboard */}
        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Interactive Glass Dashboard
          </h3>

          <div className="relative mesh-professional-singularity rounded-2xl p-8 min-h-[400px]">
            {/* Floating Glass Panels */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Settings Panel */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <Settings className="w-5 h-5 text-white" />
                  <h4 className="font-bold text-white">Settings</h4>
                </div>
                <div className="space-y-3">
                  {["Notifications", "Privacy", "Security"].map(
                    (setting, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between"
                      >
                        <span className="text-white/80 text-sm">{setting}</span>
                        <div className="w-10 h-5 bg-white/20 rounded-full flex items-center">
                          <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Stats Panel */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <Trophy className="w-5 h-5 text-white" />
                  <h4 className="font-bold text-white">Achievements</h4>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Treasure Hunter", progress: 85 },
                    { label: "Explorer", progress: 92 },
                    { label: "Social Star", progress: 67 },
                  ].map((achievement, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-white/80 text-sm">
                          {achievement.label}
                        </span>
                        <span className="text-white text-xs">
                          {achievement.progress}%
                        </span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div
                          className="bg-white rounded-full h-2 transition-all duration-500"
                          style={{ width: `${achievement.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity Panel */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-5 h-5 text-white" />
                  <h4 className="font-bold text-white">Recent Activity</h4>
                </div>
                <div className="space-y-3">
                  {[
                    { action: "Found treasure", time: "2m ago" },
                    { action: "Completed hunt", time: "1h ago" },
                    { action: "New achievement", time: "3h ago" },
                  ].map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <span className="text-white/80 text-sm">
                        {activity.action}
                      </span>
                      <span className="text-white/60 text-xs">
                        {activity.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Action Button */}
            <div className="absolute bottom-6 right-6">
              <button className="w-14 h-14 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center hover:bg-white/30 hover:scale-110 transition-all duration-300">
                <Gift className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-white/20 backdrop-blur-md border border-white/30 text-gray-800 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <Eye className="w-6 h-6" />
            <span>Explore Glass Components</span>
            <Sparkles className="w-6 h-6" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlassmorphicPanels;
 