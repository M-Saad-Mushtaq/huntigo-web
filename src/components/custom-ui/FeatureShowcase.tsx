import React, { useState } from "react";
import {
  Smartphone,
  Zap,
  Shield,
  Globe,
  Users,
  Trophy,
  Star,
  ArrowRight,
  CheckCircle,
  Eye,
  Heart,
  Share,
  Layers,
  Sparkles,
  Target,
  Gift,
  Crown,
  Rocket,
} from "lucide-react";

const FeatureShowcase = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const mainFeatures = [
    {
      id: 1,
      title: "AR Treasure Detection",
      description:
        "Advanced augmented reality technology that seamlessly integrates with your camera to detect hidden treasures in real-world locations.",
      icon: Eye,
      gradient: "bg-mesh-adventure-treasure-glow",
      image:
        "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=500&h=300&fit=crop",
      benefits: ["Real-time Detection", "High Accuracy", "Intuitive Interface"],
      stats: { accuracy: "99.2%", speed: "< 1s", range: "50m" },
    },
    {
      id: 2,
      title: "Social Competition",
      description:
        "Compete with friends and climb global leaderboards while discovering amazing local businesses and hidden gems.",
      icon: Trophy,
      gradient: "bg-mesh-professional-singularity",
      image:
        "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=500&h=300&fit=crop",
      benefits: [
        "Global Leaderboards",
        "Friend Challenges",
        "Achievement System",
      ],
      stats: { players: "50K+", competitions: "Daily", rewards: "Unlimited" },
    },
    {
      id: 3,
      title: "Merchant Integration",
      description:
        "Seamlessly connect with local businesses to create engaging treasure hunt experiences that drive foot traffic.",
      icon: Users,
      gradient: "bg-mesh-black-silk",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&h=300&fit=crop",
      benefits: ["Easy Setup", "Real-time Analytics", "Custom Rewards"],
      stats: { merchants: "1K+", locations: "5K+", satisfaction: "98%" },
    },
  ];

  const quickFeatures = [
    {
      icon: Smartphone,
      title: "Cross-Platform",
      description: "Works on iOS and Android",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Instant treasure detection",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your data stays protected",
    },
    {
      icon: Globe,
      title: "Global Network",
      description: "Worldwide treasure locations",
    },
    {
      icon: Star,
      title: "Premium Quality",
      description: "5-star user experience",
    },
    {
      icon: Gift,
      title: "Rewarding",
      description: "Earn real prizes and discounts",
    },
  ];

  const comparisonFeatures = [
    { feature: "AR Technology", huntigo: true, competitors: false },
    { feature: "Social Features", huntigo: true, competitors: true },
    { feature: "Merchant Integration", huntigo: true, competitors: false },
    { feature: "Real-time Rewards", huntigo: true, competitors: false },
    { feature: "Global Leaderboards", huntigo: true, competitors: true },
    { feature: "Offline Mode", huntigo: true, competitors: false },
    { feature: "Custom Hunts", huntigo: true, competitors: false },
    { feature: "Analytics Dashboard", huntigo: true, competitors: false },
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white shadow-sm text-gray-700 rounded-full text-sm font-medium mb-4">
            <Layers className="w-4 h-4" />
            Feature Showcase
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Product Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive showcase of product features with interactive elements
            and detailed presentations
          </p>
        </div>

        <div className="space-y-16">
          {/* Main Features Carousel */}
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Core Features
            </h3>

            {/* Feature Navigation */}
            <div className="flex flex-wrap gap-4 mb-8">
              {mainFeatures.map((feature, index) => {
                const IconComponent = feature.icon;
                const isActive = activeFeature === index;

                return (
                  <button
                    key={feature.id}
                    onClick={() => setActiveFeature(index)}
                    className={`flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                      isActive
                        ? `${feature.gradient} text-white shadow-lg scale-105`
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                    <span>{feature.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Feature Display */}
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div>
                  <h4 className="text-3xl font-bold text-gray-900 mb-4">
                    {mainFeatures[activeFeature].title}
                  </h4>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {mainFeatures[activeFeature].description}
                  </p>
                </div>

                {/* Benefits */}
                <div className="space-y-3">
                  <h5 className="font-semibold text-gray-900">Key Benefits:</h5>
                  {mainFeatures[activeFeature].benefits.map(
                    (benefit, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    )
                  )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(mainFeatures[activeFeature].stats).map(
                    ([key, value]) => (
                      <div
                        key={key}
                        className="text-center p-4 bg-gray-50 rounded-xl"
                      >
                        <div className="text-2xl font-bold text-pulse-600">
                          {value}
                        </div>
                        <div className="text-sm text-gray-600 capitalize">
                          {key}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Feature Image */}
              <div className="relative">
                <div
                  className={`absolute inset-0 ${mainFeatures[activeFeature].gradient} rounded-2xl opacity-20`}
                ></div>
                <img
                  src={mainFeatures[activeFeature].image}
                  alt={mainFeatures[activeFeature].title}
                  className="relative z-10 w-full h-80 object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute top-4 right-4 z-20">
                  <div
                    className={`w-12 h-12 ${mainFeatures[activeFeature].gradient} rounded-full flex items-center justify-center`}
                  >
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Features Grid */}
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Why Choose Huntigo?
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quickFeatures.map((feature, index) => {
                const IconComponent = feature.icon;
                const gradients = [
                  "bg-mesh-adventure-electric",
                  "bg-mesh-adventure-sunset",
                  "bg-mesh-professional-arctic",
                  "bg-mesh-black-carbon",
                  "bg-mesh-adventure-treasure-glow",
                  "bg-mesh-professional-singularity",
                ];

                return (
                  <div
                    key={index}
                    className="group p-6 border border-gray-200 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div
                      className={`w-12 h-12 ${gradients[index]} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {feature.description}
                    </p>

                    {/* Hover Effect */}
                    {hoveredCard === index && (
                      <div className="mt-4 flex items-center gap-2 text-pulse-600 font-medium text-sm">
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Feature Comparison */}
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Feature Comparison
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-6 font-bold text-gray-900">
                      Feature
                    </th>
                    <th className="text-center py-4 px-6">
                      <div className="flex items-center justify-center gap-2">
                        <Crown className="w-5 h-5 text-pulse-600" />
                        <span className="font-bold text-pulse-600">
                          Huntigo
                        </span>
                      </div>
                    </th>
                    <th className="text-center py-4 px-6 font-bold text-gray-600">
                      Competitors
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((item, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-6 font-medium text-gray-900">
                        {item.feature}
                      </td>
                      <td className="py-4 px-6 text-center">
                        {item.huntigo ? (
                          <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                        ) : (
                          <div className="w-6 h-6 bg-gray-200 rounded-full mx-auto"></div>
                        )}
                      </td>
                      <td className="py-4 px-6 text-center">
                        {item.competitors ? (
                          <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                        ) : (
                          <div className="w-6 h-6 bg-gray-200 rounded-full mx-auto"></div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Feature Cards */}
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Interactive Features
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Feature Card 1 */}
              <div className="group relative overflow-hidden rounded-2xl bg-mesh-adventure-treasure-glow p-8 text-white">
                <div className="relative z-10">
                  <Target className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="text-2xl font-bold mb-4">
                    Precision Targeting
                  </h4>
                  <p className="text-white/90 mb-6">
                    Our advanced GPS and AR technology ensures pinpoint accuracy
                    when locating treasures, making every hunt exciting and
                    rewarding.
                  </p>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-lg transition-all duration-300">
                      <Eye className="w-4 h-4" />
                      <span>Demo</span>
                    </button>
                    <div className="flex items-center gap-2">
                      <Heart className="w-4 h-4" />
                      <span className="text-sm">1.2K likes</span>
                    </div>
                  </div>
                </div>

                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 border border-white/20 rounded-full opacity-30 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 border border-white/20 rounded-full opacity-20 group-hover:scale-110 transition-transform duration-700"></div>
              </div>

              {/* Feature Card 2 */}
              <div className="group relative overflow-hidden rounded-2xl bg-mesh-professional-singularity p-8 text-white">
                <div className="relative z-10">
                  <Rocket className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="text-2xl font-bold mb-4">Instant Rewards</h4>
                  <p className="text-white/90 mb-6">
                    Get immediate gratification with instant rewards, discounts,
                    and prizes from our network of partner businesses.
                  </p>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-lg transition-all duration-300">
                      <Gift className="w-4 h-4" />
                      <span>Claim</span>
                    </button>
                    <div className="flex items-center gap-2">
                      <Share className="w-4 h-4" />
                      <span className="text-sm">Share</span>
                    </div>
                  </div>
                </div>

                {/* Background Pattern */}
                <div className="absolute top-4 right-4 w-20 h-20 border border-white/20 rounded-full opacity-30 group-hover:rotate-12 transition-transform duration-500"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 border border-white/20 rounded-full opacity-20 group-hover:-rotate-12 transition-transform duration-700"></div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="inline-flex items-center gap-4 px-8 py-4 bg-mesh-adventure-treasure-glow text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <span>Experience All Features</span>
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureShowcase;
 