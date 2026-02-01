import React, { useState, useEffect } from "react";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
  Play,
  Heart,
  MessageCircle,
  Award,
  Users,
} from "lucide-react";

const TestimonialCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Coffee Shop Owner",
      company: "Bean There Café",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&h=100&fit=crop&crop=face",
      content:
        "Huntigo has completely transformed our foot traffic! We've seen a 40% increase in new customers since partnering with them. The treasure hunt experience brings families together and creates such joy.",
      rating: 5,
      gradient: "bg-mesh-adventure-treasure-glow",
      stats: { customers: "+40%", engagement: "95%", satisfaction: "4.9/5" },
      location: "Portland, OR",
      video: true,
    },
    {
      id: 2,
      name: "Marcus Chen",
      role: "Treasure Hunter",
      company: "Adventure Enthusiast",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      content:
        "I've been using Huntigo for 6 months and it's absolutely incredible! The AR technology is so smooth and finding treasures feels magical. I've discovered amazing local businesses I never knew existed.",
      rating: 5,
      gradient: "bg-mesh-professional-singularity",
      stats: { hunts: "127", discoveries: "89", rewards: "$340" },
      location: "San Francisco, CA",
      video: false,
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      role: "Restaurant Manager",
      company: "Tapas & Tales",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      content:
        "The analytics dashboard is phenomenal! We can see exactly when hunters visit, what they're interested in, and how to optimize our rewards. It's like having a marketing team in your pocket.",
      rating: 5,
      gradient: "bg-mesh-adventure-sunset",
      stats: { analytics: "Real-time", conversion: "23%", retention: "78%" },
      location: "Austin, TX",
      video: false,
    },
    {
      id: 4,
      name: "David Kim",
      role: "Family Explorer",
      company: "Weekend Adventurer",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      content:
        "My kids absolutely love Huntigo! It's turned our weekend walks into exciting adventures. We've explored parts of our city we never knew existed and the kids are learning about local history.",
      rating: 5,
      gradient: "bg-mesh-black-silk",
      stats: { adventures: "52", locations: "34", memories: "Priceless" },
      location: "Seattle, WA",
      video: true,
    },
    {
      id: 5,
      name: "Amelia Thompson",
      role: "Boutique Owner",
      company: "Vintage Vibes",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
      content:
        "Setting up treasure hunts for our boutique was so easy! The campaign wizard walked me through everything. Now we have regular customers who come specifically for our weekly treasure events.",
      rating: 5,
      gradient: "bg-mesh-professional-arctic",
      stats: { setup: "< 30min", events: "Weekly", growth: "+60%" },
      location: "Nashville, TN",
      video: false,
    },
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const currentTestimonial = testimonials[currentSlide];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white shadow-sm text-gray-700 rounded-full text-sm font-medium mb-4">
            <MessageCircle className="w-4 h-4" />
            Customer Stories
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            What People Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real stories from treasure hunters and business owners who love
            using Huntigo
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="bg-white rounded-3xl p-8 shadow-sm mb-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Testimonial Content */}
            <div className="relative">
              {/* Quote Icon */}
              <div
                className={`w-16 h-16 ${currentTestimonial.gradient} rounded-2xl flex items-center justify-center mb-6`}
              >
                <Quote className="w-8 h-8 text-white" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                  />
                ))}
                <span className="ml-2 text-gray-600 text-sm">5.0 out of 5</span>
              </div>

              {/* Content */}
              <blockquote className="text-xl text-gray-700 leading-relaxed mb-6">
                "{currentTestimonial.content}"
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-gray-900">
                    {currentTestimonial.name}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {currentTestimonial.role}
                  </div>
                  <div className="text-gray-500 text-xs">
                    {currentTestimonial.company} • {currentTestimonial.location}
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {Object.entries(currentTestimonial.stats).map(
                  ([key, value]) => (
                    <div
                      key={key}
                      className="text-center p-3 bg-gray-50 rounded-xl"
                    >
                      <div className="text-lg font-bold text-pulse-600">
                        {value}
                      </div>
                      <div className="text-xs text-gray-600 capitalize">
                        {key}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Visual Content */}
            <div className="relative">
              <div
                className={`${currentTestimonial.gradient} rounded-2xl p-8 text-white relative overflow-hidden`}
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 border border-white/20 rounded-full opacity-30"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 border border-white/20 rounded-full opacity-20"></div>

                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                    {currentTestimonial.video ? (
                      <Play className="w-8 h-8 text-white" />
                    ) : (
                      <Award className="w-8 h-8 text-white" />
                    )}
                  </div>

                  <h3 className="text-2xl font-bold mb-2">
                    {currentTestimonial.video
                      ? "Watch Video Story"
                      : "Success Story"}
                  </h3>
                  <p className="text-white/90 mb-6">
                    {currentTestimonial.video
                      ? "See how Huntigo transformed their business"
                      : "Discover the impact of our platform"}
                  </p>

                  <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105">
                    {currentTestimonial.video ? "Play Video" : "Read More"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <button
            onClick={prevSlide}
            className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center hover:shadow-md transition-all duration-300 hover:scale-105"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-pulse-500 scale-125"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center hover:shadow-md transition-all duration-300 hover:scale-105"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Auto-play Control */}
        <div className="text-center mb-12">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              isAutoPlaying
                ? "bg-pulse-100 text-pulse-600"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {isAutoPlaying ? "Pause Auto-play" : "Resume Auto-play"}
          </button>
        </div>

        {/* Testimonial Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              onClick={() => goToSlide(index)}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-gray-900 text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-600 text-xs">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                {testimonial.video && (
                  <div className="w-8 h-8 bg-pulse-100 rounded-full flex items-center justify-center">
                    <Play className="w-3 h-3 text-pulse-600" />
                  </div>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-3 h-3 text-yellow-400 fill-current"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-3">
                "{testimonial.content}"
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  {testimonial.location}
                </span>
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-gray-400" />
                  <span className="text-xs text-gray-500">Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 bg-white rounded-3xl p-8 shadow-sm">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Trusted by Thousands
            </h3>
            <p className="text-gray-600">
              Join our growing community of satisfied users
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "50K+", label: "Happy Users", icon: Users },
              { value: "4.9/5", label: "Average Rating", icon: Star },
              { value: "1K+", label: "Partner Businesses", icon: Award },
              { value: "99%", label: "Satisfaction Rate", icon: Heart },
            ].map((stat, index) => {
              const IconComponent = stat.icon;
              const gradients = [
                "bg-mesh-adventure-electric",
                "bg-mesh-adventure-sunset",
                "bg-mesh-professional-arctic",
                "bg-mesh-black-carbon",
              ];

              return (
                <div key={index} className="text-center">
                  <div
                    className={`w-12 h-12 ${gradients[index]} rounded-xl flex items-center justify-center mx-auto mb-3`}
                  >
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
