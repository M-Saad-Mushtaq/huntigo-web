import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  TrendingDown,
  Users,
  MapPin,
  Trophy,
  Clock,
  Target,
  Zap,
  BarChart3,
  PieChart,
  Activity,
  Star,
  Gift,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const StatsDisplay = () => {
  const [animatedValues, setAnimatedValues] = useState({
    users: 0,
    treasures: 0,
    locations: 0,
    time: 0,
  });

  const targetValues = {
    users: 12847,
    treasures: 3429,
    locations: 156,
    time: 24,
  };

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setAnimatedValues({
        users: Math.floor(targetValues.users * easeOutQuart),
        treasures: Math.floor(targetValues.treasures * easeOutQuart),
        locations: Math.floor(targetValues.locations * easeOutQuart),
        time: Math.floor(targetValues.time * easeOutQuart),
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedValues(targetValues);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, []);

  const mainStats = [
    {
      id: "users",
      title: "Active Hunters",
      value: animatedValues.users.toLocaleString(),
      change: "+12%",
      changeType: "positive",
      icon: Users,
      gradient: "bg-mesh-adventure-deep-blue",
      description: "Currently exploring",
    },
    {
      id: "treasures",
      title: "Treasures Found",
      value: animatedValues.treasures.toLocaleString(),
      change: "+8%",
      changeType: "positive",
      icon: Trophy,
      gradient: "bg-mesh-adventure-sunset",
      description: "Discovered today",
    },
    {
      id: "locations",
      title: "Partner Locations",
      value: animatedValues.locations.toLocaleString(),
      change: "+15%",
      changeType: "positive",
      icon: MapPin,
      gradient: "bg-mesh-professional-arctic",
      description: "Active hunt spots",
    },
    {
      id: "time",
      title: "Avg. Hunt Time",
      value: `${animatedValues.time}m`,
      change: "-5%",
      changeType: "negative",
      icon: Clock,
      gradient: "bg-mesh-black-carbon",
      description: "Per treasure hunt",
    },
  ];

  const progressStats = [
    { label: "Daily Goal", current: 847, target: 1000, color: "bg-pulse-500" },
    {
      label: "Weekly Target",
      current: 4250,
      target: 5000,
      color: "bg-blue-500",
    },
    {
      label: "Monthly Objective",
      current: 15600,
      target: 20000,
      color: "bg-green-500",
    },
    {
      label: "Quarterly Milestone",
      current: 42300,
      target: 60000,
      color: "bg-purple-500",
    },
  ];

  const performanceMetrics = [
    {
      label: "User Engagement",
      value: 94,
      icon: Activity,
      gradient: "bg-mesh-adventure-electric",
    },
    {
      label: "Satisfaction Rate",
      value: 98,
      icon: Star,
      gradient: "bg-mesh-professional-singularity",
    },
    {
      label: "Retention Rate",
      value: 87,
      icon: Target,
      gradient: "bg-mesh-adventure-treasure-glow",
    },
    {
      label: "Conversion Rate",
      value: 76,
      icon: Gift,
      gradient: "bg-mesh-black-silk",
    },
  ];

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-pulse-100 text-pulse-600 rounded-full text-sm font-medium mb-4">
            <BarChart3 className="w-4 h-4" />
            Statistics Display
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Data Visualization
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Beautiful animated statistics with progress indicators, trend
            analysis, and performance metrics
          </p>
        </div>

        <div className="space-y-16">
          {/* Main Statistics Cards */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Key Metrics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mainStats.map((stat) => {
                const IconComponent = stat.icon;
                const isPositive = stat.changeType === "positive";

                return (
                  <div
                    key={stat.id}
                    className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Background Gradient */}
                    <div
                      className={`absolute top-0 right-0 w-24 h-24 ${stat.gradient} rounded-bl-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
                    ></div>

                    {/* Icon */}
                    <div
                      className={`w-12 h-12 ${stat.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <p className="text-gray-600 text-sm font-medium">
                        {stat.title}
                      </p>
                      <div className="flex items-end justify-between">
                        <span className="text-3xl font-bold text-gray-900">
                          {stat.value}
                        </span>
                        <div
                          className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full ${
                            isPositive
                              ? "text-green-600 bg-green-100"
                              : "text-red-600 bg-red-100"
                          }`}
                        >
                          {isPositive ? (
                            <ArrowUpRight className="w-3 h-3" />
                          ) : (
                            <ArrowDownRight className="w-3 h-3" />
                          )}
                          {stat.change}
                        </div>
                      </div>
                      <p className="text-gray-500 text-xs">
                        {stat.description}
                      </p>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Progress Bars */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Progress Tracking
            </h3>
            <div className="space-y-6">
              {progressStats.map((stat, index) => {
                const percentage = (stat.current / stat.target) * 100;

                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">
                        {stat.label}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">
                          {stat.current.toLocaleString()} /{" "}
                          {stat.target.toLocaleString()}
                        </span>
                        <span className="text-sm font-bold text-gray-900">
                          {Math.round(percentage)}%
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full ${stat.color} rounded-full transition-all duration-1000 ease-out relative`}
                        style={{ width: `${percentage}%` }}
                      >
                        <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Performance Metrics
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {performanceMetrics.map((metric, index) => {
                const IconComponent = metric.icon;

                return (
                  <div key={index} className="relative">
                    {/* Circular Progress */}
                    <div className="relative w-32 h-32 mx-auto mb-4">
                      <svg
                        className="w-32 h-32 transform -rotate-90"
                        viewBox="0 0 128 128"
                      >
                        {/* Background Circle */}
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          className="text-gray-200"
                        />
                        {/* Progress Circle */}
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke="url(#gradient-{index})"
                          strokeWidth="8"
                          fill="none"
                          strokeLinecap="round"
                          strokeDasharray={`${2 * Math.PI * 56}`}
                          strokeDashoffset={`${
                            2 * Math.PI * 56 * (1 - metric.value / 100)
                          }`}
                          className="transition-all duration-1000 ease-out"
                        />
                        <defs>
                          <linearGradient
                            id={`gradient-${index}`}
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="100%"
                          >
                            <stop offset="0%" stopColor="#ea580c" />
                            <stop offset="100%" stopColor="#2563eb" />
                          </linearGradient>
                        </defs>
                      </svg>

                      {/* Center Content */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <div
                          className={`w-8 h-8 ${metric.gradient} rounded-lg flex items-center justify-center mb-1`}
                        >
                          <IconComponent className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-2xl font-bold text-gray-900">
                          {metric.value}%
                        </span>
                      </div>
                    </div>

                    {/* Label */}
                    <p className="text-center font-medium text-gray-700">
                      {metric.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Real-time Activity */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Real-time Activity
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Live Stats */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-700 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  Live Statistics
                </h4>
                <div className="space-y-3">
                  {[
                    { label: "Active Users", value: "1,247", icon: Users },
                    { label: "Hunts in Progress", value: "89", icon: Target },
                    { label: "Recent Discoveries", value: "23", icon: Eye },
                  ].map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <IconComponent className="w-4 h-4 text-gray-600" />
                          <span className="text-sm text-gray-700">
                            {item.label}
                          </span>
                        </div>
                        <span className="font-bold text-pulse-600">
                          {item.value}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Trend Chart Placeholder */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-700">Activity Trend</h4>
                <div className="h-40 bg-gradient-to-t from-pulse-100 to-transparent rounded-lg flex items-end justify-between p-4">
                  {[40, 65, 45, 80, 55, 90, 70].map((height, index) => (
                    <div
                      key={index}
                      className="bg-pulse-500 rounded-t-sm transition-all duration-500 hover:bg-pulse-600"
                      style={{
                        height: `${height}%`,
                        width: "12%",
                        animationDelay: `${index * 100}ms`,
                      }}
                    ></div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-700">Quick Actions</h4>
                <div className="space-y-2">
                  {[
                    {
                      label: "Export Data",
                      icon: ArrowUpRight,
                      gradient: "bg-mesh-professional-arctic",
                    },
                    {
                      label: "Generate Report",
                      icon: BarChart3,
                      gradient: "bg-mesh-adventure-sunset",
                    },
                    {
                      label: "View Analytics",
                      icon: PieChart,
                      gradient: "bg-mesh-black-carbon",
                    },
                  ].map((action, index) => {
                    const IconComponent = action.icon;
                    return (
                      <button
                        key={index}
                        className={`w-full p-3 ${action.gradient} text-white rounded-lg text-sm font-medium hover:scale-105 transition-transform duration-300 flex items-center justify-between`}
                      >
                        <span>{action.label}</span>
                        <IconComponent className="w-4 h-4" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsDisplay;
 