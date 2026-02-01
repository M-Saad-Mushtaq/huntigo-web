import React, { useState } from "react";
import {
  Calendar,
  MapPin,
  Users,
  Trophy,
  Rocket,
  Star,
  Target,
  Gift,
  CheckCircle,
  Clock,
  Zap,
  Crown,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const InteractiveTimeline = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [viewMode, setViewMode] = useState<"vertical" | "horizontal">(
    "vertical"
  );

  const timelineEvents = [
    {
      id: 1,
      date: "January 2024",
      title: "Platform Launch",
      description:
        "Huntigo officially launched with basic AR treasure hunting features for local businesses.",
      icon: Rocket,
      gradient: "bg-mesh-adventure-deep-blue",
      stats: { users: "1K", locations: "50", hunts: "500" },
      achievements: ["Beta Release", "First Partners", "Community Start"],
      status: "completed",
    },
    {
      id: 2,
      date: "March 2024",
      title: "Social Features",
      description:
        "Added leaderboards, friend challenges, and social sharing to enhance community engagement.",
      icon: Users,
      gradient: "bg-mesh-adventure-sunset",
      stats: { users: "5K", locations: "150", hunts: "2.5K" },
      achievements: ["Global Leaderboards", "Friend System", "Social Sharing"],
      status: "completed",
    },
    {
      id: 3,
      date: "May 2024",
      title: "Merchant Dashboard",
      description:
        "Launched comprehensive analytics dashboard for business partners with real-time insights.",
      icon: Target,
      gradient: "bg-mesh-professional-singularity",
      stats: { users: "12K", locations: "300", hunts: "8K" },
      achievements: [
        "Analytics Dashboard",
        "Custom Campaigns",
        "Reward Management",
      ],
      status: "completed",
    },
    {
      id: 4,
      date: "August 2024",
      title: "AI Enhancement",
      description:
        "Integrated AI-powered treasure detection and personalized hunt recommendations.",
      icon: Zap,
      gradient: "bg-mesh-adventure-treasure-glow",
      stats: { users: "25K", locations: "500", hunts: "20K" },
      achievements: [
        "AI Detection",
        "Smart Recommendations",
        "Auto-Optimization",
      ],
      status: "current",
    },
    {
      id: 5,
      date: "October 2024",
      title: "Global Expansion",
      description:
        "Expanded to international markets with multi-language support and local partnerships.",
      icon: MapPin,
      gradient: "bg-mesh-black-silk",
      stats: { users: "50K", locations: "1K", hunts: "50K" },
      achievements: [
        "Multi-Language",
        "Global Partners",
        "International Launch",
      ],
      status: "current",
    },
    {
      id: 6,
      date: "December 2024",
      title: "Premium Features",
      description:
        "Launching premium subscription rarities with exclusive content and advanced features.",
      icon: Crown,
      gradient: "bg-mesh-professional-arctic",
      stats: { users: "75K", locations: "1.5K", hunts: "100K" },
      achievements: [
        "Premium Rarities",
        "Exclusive Content",
        "Advanced Analytics",
      ],
      status: "upcoming",
    },
    {
      id: 7,
      date: "Q1 2025",
      title: "AR 2.0 & VR",
      description:
        "Next-generation AR technology with VR support for immersive treasure hunting experiences.",
      icon: Star,
      gradient: "bg-mesh-adventure-electric",
      stats: { users: "100K", locations: "2K", hunts: "200K" },
      achievements: ["AR 2.0", "VR Support", "Immersive Experience"],
      status: "upcoming",
    },
  ];

  const currentEvent = timelineEvents[activeStep];

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-pulse-100 text-pulse-600 rounded-full text-sm font-medium mb-4">
            <Calendar className="w-4 h-4" />
            Interactive Timeline
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Our Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Explore our product evolution and future roadmap with interactive
            timeline elements
          </p>

          {/* View Mode Toggle */}
          <div className="inline-flex items-center bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setViewMode("vertical")}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                viewMode === "vertical"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Vertical
            </button>
            <button
              onClick={() => setViewMode("horizontal")}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                viewMode === "horizontal"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Horizontal
            </button>
          </div>
        </div>

        {/* Active Event Display */}
        <div className="bg-white rounded-3xl p-8 shadow-sm mb-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Event Details */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-12 h-12 ${currentEvent.gradient} rounded-xl flex items-center justify-center`}
                >
                  <currentEvent.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm text-gray-600">
                    {currentEvent.date}
                  </div>
                  <div
                    className={`text-xs px-2 py-1 rounded-full font-medium ${
                      currentEvent.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : currentEvent.status === "current"
                        ? "bg-pulse-100 text-pulse-600"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {currentEvent.status === "completed"
                      ? "Completed"
                      : currentEvent.status === "current"
                      ? "In Progress"
                      : "Upcoming"}
                  </div>
                </div>
              </div>

              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {currentEvent.title}
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                {currentEvent.description}
              </p>

              {/* Achievements */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">
                  Key Achievements:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {currentEvent.achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full"
                    >
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-gray-700">
                        {achievement}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {Object.entries(currentEvent.stats).map(([key, value]) => (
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
                ))}
              </div>
            </div>

            {/* Visual Display */}
            <div className="relative">
              <div
                className={`${currentEvent.gradient} rounded-2xl p-8 text-white relative overflow-hidden`}
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 border border-white/20 rounded-full opacity-30"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 border border-white/20 rounded-full opacity-20"></div>

                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                    <currentEvent.icon className="w-10 h-10 text-white" />
                  </div>

                  <h4 className="text-2xl font-bold mb-2">
                    Milestone Achieved
                  </h4>
                  <p className="text-white/90 mb-6">
                    {currentEvent.status === "completed"
                      ? "Successfully completed this milestone"
                      : currentEvent.status === "current"
                      ? "Currently working on this milestone"
                      : "Planned for future development"}
                  </p>

                  <div className="flex items-center justify-center gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold">
                        Step {activeStep + 1}
                      </div>
                      <div className="text-sm text-white/80">
                        of {timelineEvents.length}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Navigation */}
        {viewMode === "vertical" ? (
          // Vertical Timeline
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>

            <div className="space-y-8">
              {timelineEvents.map((event, index) => {
                const IconComponent = event.icon;
                const isActive = activeStep === index;
                const isPast = index < activeStep;
                const isFuture = index > activeStep;

                return (
                  <div
                    key={event.id}
                    className={`relative flex items-center gap-6 cursor-pointer transition-all duration-300 ${
                      isActive ? "scale-105" : "hover:scale-102"
                    }`}
                    onClick={() => setActiveStep(index)}
                  >
                    {/* Timeline Dot */}
                    <div
                      className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? `${event.gradient} shadow-lg`
                          : isPast
                          ? "bg-green-500"
                          : "bg-gray-300"
                      }`}
                    >
                      <IconComponent
                        className={`w-6 h-6 ${
                          isActive || isPast ? "text-white" : "text-gray-600"
                        }`}
                      />
                    </div>

                    {/* Event Card */}
                    <div
                      className={`flex-1 p-6 rounded-2xl transition-all duration-300 ${
                        isActive
                          ? "bg-white shadow-lg border-2 border-pulse-200"
                          : "bg-gray-50 hover:bg-white hover:shadow-md"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-bold text-gray-900">
                          {event.title}
                        </h4>
                        <span className="text-sm text-gray-600">
                          {event.date}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">
                        {event.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div
                          className={`text-xs px-2 py-1 rounded-full font-medium ${
                            event.status === "completed"
                              ? "bg-green-100 text-green-700"
                              : event.status === "current"
                              ? "bg-pulse-100 text-pulse-600"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {event.status === "completed"
                            ? "Completed"
                            : event.status === "current"
                            ? "In Progress"
                            : "Upcoming"}
                        </div>

                        {isActive && (
                          <div className="flex items-center gap-2 text-pulse-600 text-sm font-medium">
                            <span>View Details</span>
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          // Horizontal Timeline
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-8 left-0 right-0 h-0.5 bg-gray-200"></div>

            <div className="flex overflow-x-auto pb-8 gap-8">
              {timelineEvents.map((event, index) => {
                const IconComponent = event.icon;
                const isActive = activeStep === index;
                const isPast = index < activeStep;

                return (
                  <div
                    key={event.id}
                    className={`relative flex-shrink-0 w-64 cursor-pointer transition-all duration-300 ${
                      isActive ? "scale-105" : "hover:scale-102"
                    }`}
                    onClick={() => setActiveStep(index)}
                  >
                    {/* Timeline Dot */}
                    <div
                      className={`relative z-10 w-16 h-16 mx-auto rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? `${event.gradient} shadow-lg`
                          : isPast
                          ? "bg-green-500"
                          : "bg-gray-300"
                      }`}
                    >
                      <IconComponent
                        className={`w-6 h-6 ${
                          isActive || isPast ? "text-white" : "text-gray-600"
                        }`}
                      />
                    </div>

                    {/* Event Card */}
                    <div
                      className={`mt-6 p-4 rounded-2xl transition-all duration-300 ${
                        isActive
                          ? "bg-white shadow-lg border-2 border-pulse-200"
                          : "bg-gray-50 hover:bg-white hover:shadow-md"
                      }`}
                    >
                      <div className="text-center">
                        <h4 className="text-lg font-bold text-gray-900 mb-2">
                          {event.title}
                        </h4>
                        <span className="text-sm text-gray-600 mb-3 block">
                          {event.date}
                        </span>
                        <p className="text-gray-600 text-xs mb-3">
                          {event.description}
                        </p>

                        <div
                          className={`text-xs px-2 py-1 rounded-full font-medium inline-block ${
                            event.status === "completed"
                              ? "bg-green-100 text-green-700"
                              : event.status === "current"
                              ? "bg-pulse-100 text-pulse-600"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {event.status === "completed"
                            ? "Completed"
                            : event.status === "current"
                            ? "In Progress"
                            : "Upcoming"}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <button
            onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
            disabled={activeStep === 0}
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          >
            Previous
          </button>

          <div className="flex items-center gap-2">
            {timelineEvents.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeStep
                    ? "bg-pulse-500 scale-125"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() =>
              setActiveStep(Math.min(timelineEvents.length - 1, activeStep + 1))
            }
            disabled={activeStep === timelineEvents.length - 1}
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          >
            Next
          </button>
        </div>

        {/* Summary Stats */}
        <div className="mt-16 bg-white rounded-3xl p-8 shadow-sm">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Journey Highlights
            </h3>
            <p className="text-gray-600">
              Key metrics from our development timeline
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "7", label: "Major Milestones", icon: Trophy },
              { value: "50K+", label: "Users Reached", icon: Users },
              { value: "1K+", label: "Partner Locations", icon: MapPin },
              { value: "100K+", label: "Treasure Hunts", icon: Gift },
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

export default InteractiveTimeline;
