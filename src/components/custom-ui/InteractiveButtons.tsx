import React, { useState } from "react";
import {
  Play,
  Download,
  Heart,
  Share,
  Star,
  ArrowRight,
  Zap,
  Shield,
  Gift,
  Sparkles,
  Palette,
} from "lucide-react";

const InteractiveButtons = () => {
  const [likedButtons, setLikedButtons] = useState<Set<string>>(new Set());
  const [clickedButtons, setClickedButtons] = useState<Set<string>>(new Set());

  const toggleLike = (buttonId: string) => {
    const newLiked = new Set(likedButtons);
    if (newLiked.has(buttonId)) {
      newLiked.delete(buttonId);
    } else {
      newLiked.add(buttonId);
    }
    setLikedButtons(newLiked);
  };

  const handleClick = (buttonId: string) => {
    const newClicked = new Set(clickedButtons);
    newClicked.add(buttonId);
    setClickedButtons(newClicked);

    // Remove the clicked state after animation
    setTimeout(() => {
      const resetClicked = new Set(clickedButtons);
      resetClicked.delete(buttonId);
      setClickedButtons(resetClicked);
    }, 300);
  };

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white shadow-sm text-gray-700 rounded-full text-sm font-medium mb-4">
            <Palette className="w-4 h-4" />
            Interactive Buttons
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Button Variations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive collection of interactive buttons with hover
            effects, animations, and gradient backgrounds
          </p>
        </div>

        <div className="space-y-12">
          {/* Primary Action Buttons */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Primary Action Buttons
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Gradient Button */}
              <button
                onClick={() => handleClick("gradient")}
                className={`group relative px-6 py-3 bg-gradient-to-r from-pulse-500 to-pulse-600 text-white rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 ${
                  clickedButtons.has("gradient") ? "scale-95" : ""
                }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  Start Hunt
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pulse-600 to-pulse-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>

              {/* Mesh Gradient Button */}
              <button
                onClick={() => handleClick("mesh")}
                className={`bg-mesh-adventure-electric relative px-6 py-3 text-white rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 ${
                  clickedButtons.has("mesh") ? "scale-95" : ""
                }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download
                </span>
              </button>

              {/* Glassmorphic Button */}
              <button
                onClick={() => handleClick("glass")}
                className={`relative px-6 py-3 bg-white/20 backdrop-blur-sm border border-white/30 text-gray-800 rounded-xl font-medium transition-all duration-300 hover:bg-white/30 hover:scale-105 ${
                  clickedButtons.has("glass") ? "scale-95" : ""
                }`}
              >
                <span className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Secure
                </span>
              </button>

              {/* Animated Like Button */}
              <button
                onClick={() => {
                  toggleLike("heart");
                  handleClick("heart");
                }}
                className={`relative px-6 py-3 border-2 rounded-xl font-medium transition-all duration-300 hover:scale-105 ${
                  likedButtons.has("heart")
                    ? "border-red-500 bg-red-50 text-red-600"
                    : "border-gray-300 bg-white text-gray-700 hover:border-red-300"
                } ${clickedButtons.has("heart") ? "scale-95" : ""}`}
              >
                <span className="flex items-center gap-2">
                  <Heart
                    className={`w-4 h-4 transition-all duration-300 ${
                      likedButtons.has("heart") ? "fill-current scale-125" : ""
                    }`}
                  />
                  {likedButtons.has("heart") ? "Liked" : "Like"}
                </span>
              </button>
            </div>
          </div>

          {/* Floating Action Buttons */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Floating Action Buttons
            </h3>
            <div className="flex flex-wrap gap-4">
              {/* Large FAB */}
              <button className="group relative w-16 h-16 bg-mesh-adventure-treasure-glow rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
                <Zap className="w-6 h-6 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 group-hover:scale-125 transition-transform duration-300" />
                <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>

              {/* Medium FAB */}
              <button className="group relative w-12 h-12 bg-mesh-professional-arctic rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
                <Gift className="w-5 h-5 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 group-hover:rotate-12 transition-transform duration-300" />
              </button>

              {/* Small FAB */}
              <button className="group relative w-10 h-10 bg-mesh-black-glossy rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
                <Star className="w-4 h-4 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 group-hover:rotate-180 transition-transform duration-500" />
              </button>

              {/* Extended FAB */}
              <button className="group relative px-6 py-3 bg-mesh-adventure-sunset rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <span className="flex items-center gap-2 text-white font-medium">
                  <Share className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                  Share
                </span>
              </button>
            </div>
          </div>

          {/* Button States & Animations */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Button States & Animations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Loading Button */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-700">Loading States</h4>
                <div className="space-y-2">
                  <button className="w-full px-4 py-3 bg-pulse-500 text-white rounded-lg font-medium flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Loading...
                  </button>
                  <button className="w-full px-4 py-3 bg-green-500 text-white rounded-lg font-medium flex items-center justify-center gap-2">
                    <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                    Success
                  </button>
                </div>
              </div>

              {/* Hover Effects */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-700">Hover Effects</h4>
                <div className="space-y-2">
                  <button className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg font-medium transition-all duration-300 hover:bg-gray-900 hover:shadow-lg hover:-translate-y-1">
                    Lift Effect
                  </button>
                  <button className="w-full px-4 py-3 border-2 border-pulse-500 text-pulse-500 rounded-lg font-medium transition-all duration-300 hover:bg-pulse-500 hover:text-white hover:scale-105">
                    Fill Effect
                  </button>
                </div>
              </div>

              {/* Gradient Animations */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-700">
                  Gradient Animations
                </h4>
                <div className="space-y-2">
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium transition-all duration-300 hover:from-purple-600 hover:to-pink-600 hover:shadow-lg">
                    Gradient Shift
                  </button>
                  <button className="relative w-full px-4 py-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-lg font-medium overflow-hidden">
                    <span className="relative z-10">Animated Gradient</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-pulse"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Icon Buttons Grid */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Icon Button Collections
            </h3>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
              {[
                { icon: Play, gradient: "bg-mesh-adventure-deep-blue" },
                { icon: Download, gradient: "bg-mesh-adventure-sunset" },
                { icon: Heart, gradient: "bg-mesh-professional-neural" },
                { icon: Share, gradient: "bg-mesh-black-carbon" },
                { icon: Star, gradient: "bg-mesh-adventure-electric" },
                { icon: Shield, gradient: "bg-mesh-professional-quantum" },
                { icon: Gift, gradient: "bg-mesh-black-silk" },
                { icon: Sparkles, gradient: "bg-mesh-adventure-treasure-glow" },
              ].map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={index}
                    className={`group relative w-12 h-12 ${item.gradient} rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110`}
                  >
                    <IconComponent className="w-5 h-5 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 group-hover:scale-125 transition-transform duration-300" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Call-to-Action Buttons */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Call-to-Action Buttons
            </h3>
            <div className="space-y-4">
              <button className="group w-full px-8 py-4 bg-mesh-adventure-treasure-glow text-white rounded-2xl font-bold text-lg transition-all duration-300 hover:shadow-2xl hover:scale-105">
                <span className="flex items-center justify-center gap-3">
                  Start Your Adventure
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>

              <div className="grid md:grid-cols-2 gap-4">
                <button className="group px-6 py-3 bg-mesh-professional-singularity text-white rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:scale-105">
                  <span className="flex items-center justify-center gap-2">
                    Professional Mode
                    <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                  </span>
                </button>

                <button className="group px-6 py-3 bg-mesh-black-obsidian text-white rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:scale-105">
                  <span className="flex items-center justify-center gap-2">
                    Premium Experience
                    <Star className="w-4 h-4 group-hover:fill-current transition-all duration-300" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveButtons;
