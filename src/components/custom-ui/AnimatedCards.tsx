import React, { useState } from "react";
import {
  TrendingUp,
  Users,
  MapPin,
  Clock,
  Star,
  Trophy,
  Zap,
  Gift,
  Eye,
  Heart,
  Share,
  MoreHorizontal,
  ArrowUpRight,
  Activity,
} from "lucide-react";

const AnimatedCards = () => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);
  const [likedCards, setLikedCards] = useState<Set<number>>(new Set());

  const toggleLike = (cardId: number) => {
    const newLiked = new Set(likedCards);
    if (newLiked.has(cardId)) {
      newLiked.delete(cardId);
    } else {
      newLiked.add(cardId);
    }
    setLikedCards(newLiked);
  };

  const statsCards = [
    {
      id: 1,
      title: "Active Hunters",
      value: "12,847",
      change: "+12%",
      icon: Users,
      gradient: "bg-mesh-adventure-deep-blue",
      description: "Treasure hunters currently exploring",
    },
    {
      id: 2,
      title: "Treasures Found",
      value: "3,429",
      change: "+8%",
      icon: Trophy,
      gradient: "bg-mesh-adventure-sunset",
      description: "Total treasures discovered today",
    },
    {
      id: 3,
      title: "Active Locations",
      value: "156",
      change: "+15%",
      icon: MapPin,
      gradient: "bg-mesh-professional-arctic",
      description: "Partner locations with active hunts",
    },
    {
      id: 4,
      title: "Avg. Hunt Time",
      value: "24m",
      change: "-5%",
      icon: Clock,
      gradient: "bg-mesh-black-carbon",
      description: "Average time to complete a hunt",
    },
  ];

  const featureCards = [
    {
      id: 1,
      title: "AR Treasure Detection",
      description:
        "Advanced augmented reality technology to detect hidden treasures in real-world locations.",
      image:
        "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=400&h=300&fit=crop",
      gradient: "bg-mesh-adventure-treasure-glow",
      category: "Technology",
      readTime: "3 min read",
    },
    {
      id: 2,
      title: "Social Competition",
      description:
        "Compete with friends and climb leaderboards while discovering amazing local businesses.",
      image:
        "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=400&h=300&fit=crop",
      gradient: "bg-mesh-professional-neural",
      category: "Social",
      readTime: "5 min read",
    },
    {
      id: 3,
      title: "Merchant Partnerships",
      description:
        "Partner with local businesses to create engaging treasure hunt experiences for customers.",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
      gradient: "bg-mesh-black-silk",
      category: "Business",
      readTime: "4 min read",
    },
  ];

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-pulse-100 text-pulse-600 rounded-full text-sm font-medium mb-4">
            <Activity className="w-4 h-4" />
            Animated Cards
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Dynamic Card Layouts
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Beautiful cards with smooth animations, hover effects, and
            interactive elements
          </p>
        </div>

        <div className="space-y-16">
          {/* Stats Cards */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Statistics Cards
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {statsCards.map((card) => {
                const IconComponent = card.icon;
                const isPositive = card.change.startsWith("+");

                return (
                  <div
                    key={card.id}
                    className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Background Gradient */}
                    <div
                      className={`absolute top-0 right-0 w-20 h-20 ${card.gradient} rounded-bl-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
                    ></div>

                    {/* Icon */}
                    <div
                      className={`w-12 h-12 ${card.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <p className="text-gray-600 text-sm font-medium">
                        {card.title}
                      </p>
                      <div className="flex items-end justify-between">
                        <span className="text-3xl font-bold text-gray-900">
                          {card.value}
                        </span>
                        <span
                          className={`text-sm font-medium px-2 py-1 rounded-full ${
                            isPositive
                              ? "text-green-600 bg-green-100"
                              : "text-red-600 bg-red-100"
                          }`}
                        >
                          {card.change}
                        </span>
                      </div>
                      <p className="text-gray-500 text-xs">
                        {card.description}
                      </p>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Feature Cards */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Feature Cards
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {featureCards.map((card) => (
                <div
                  key={card.id}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div
                      className={`absolute inset-0 ${card.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}
                    ></div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-medium rounded-full">
                        {card.category}
                      </span>
                    </div>

                    {/* Like Button */}
                    <button
                      onClick={() => toggleLike(card.id)}
                      className="absolute top-4 right-4 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                    >
                      <Heart
                        className={`w-4 h-4 transition-colors duration-300 ${
                          likedCards.has(card.id)
                            ? "text-red-500 fill-current"
                            : "text-gray-600"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-gray-500 font-medium">
                        {card.readTime}
                      </span>
                      <button className="text-gray-400 hover:text-gray-600 transition-colors duration-300">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>

                    <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-pulse-600 transition-colors duration-300">
                      {card.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {card.description}
                    </p>

                    {/* Actions */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-1 text-gray-500 hover:text-pulse-600 transition-colors duration-300">
                          <Eye className="w-4 h-4" />
                          <span className="text-xs">234</span>
                        </button>
                        <button className="flex items-center gap-1 text-gray-500 hover:text-pulse-600 transition-colors duration-300">
                          <Share className="w-4 h-4" />
                          <span className="text-xs">12</span>
                        </button>
                      </div>
                      <button className="flex items-center gap-1 text-pulse-600 hover:text-pulse-700 font-medium text-sm transition-colors duration-300">
                        Read More
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Flip Cards */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Flip Cards
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((index) => (
                <div
                  key={index}
                  className="group relative h-64 perspective-1000"
                  onMouseEnter={() => setFlippedCard(index)}
                  onMouseLeave={() => setFlippedCard(null)}
                >
                  <div
                    className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
                      flippedCard === index ? "rotate-y-180" : ""
                    }`}
                  >
                    {/* Front Side */}
                    <div className="absolute inset-0 w-full h-full backface-hidden rounded-2xl bg-mesh-adventure-electric flex items-center justify-center">
                      <div className="text-center text-white">
                        <Zap className="w-12 h-12 mx-auto mb-4" />
                        <h4 className="text-xl font-bold mb-2">
                          Power Feature {index}
                        </h4>
                        <p className="text-white/80">Hover to discover more</p>
                      </div>
                    </div>

                    {/* Back Side */}
                    <div className="absolute inset-0 w-full h-full backface-hidden rounded-2xl bg-white shadow-lg rotate-y-180 p-6 flex flex-col justify-center">
                      <Gift className="w-8 h-8 text-pulse-500 mb-4" />
                      <h4 className="text-lg font-bold text-gray-900 mb-3">
                        Amazing Feature Details
                      </h4>
                      <p className="text-gray-600 text-sm mb-4">
                        This feature provides incredible value to users through
                        innovative technology and seamless user experience.
                      </p>
                      <button className="px-4 py-2 bg-pulse-500 text-white rounded-lg text-sm font-medium hover:bg-pulse-600 transition-colors duration-300">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Glassmorphic Cards */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Glassmorphic Cards
            </h3>
            <div className="relative bg-mesh-adventure-treasure-glow rounded-3xl p-8 min-h-[400px]">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "Transparent Design",
                    icon: Eye,
                    stats: "98% Clarity",
                  },
                  {
                    title: "Backdrop Blur",
                    icon: Star,
                    stats: "Advanced Effects",
                  },
                  {
                    title: "Modern UI",
                    icon: TrendingUp,
                    stats: "Future Ready",
                  },
                ].map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <div
                      key={index}
                      className="group relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105"
                    >
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2">
                        {item.title}
                      </h4>
                      <p className="text-white/80 text-sm mb-4">
                        Beautiful glassmorphic design with modern aesthetics and
                        smooth interactions.
                      </p>
                      <div className="text-white/60 text-xs font-medium">
                        {item.stats}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Floating Elements */}
              <div className="absolute top-8 right-8 w-20 h-20 border border-white/30 rounded-full animate-pulse"></div>
              <div className="absolute bottom-8 left-8 w-16 h-16 border border-white/20 rounded-full animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnimatedCards;
 