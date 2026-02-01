import React, { useState } from "react";
import { Smartphone, Users, MapPin, Trophy, Zap, Shield } from "lucide-react";
import { toast } from "sonner";

const SpecsSection = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email) {
      toast.error("Please fill in all required fields");
      return;
    }

    toast.success("Request submitted successfully!");

    setFormData({
      fullName: "",
      email: "",
      company: "",
    });
  };

  const appFeatures = [
    {
      icon: Smartphone,
      title: "Cross-Platform",
      description: "iOS & Android compatible",
      meshClass: "mesh-icon-blue",
    },
    {
      icon: Users,
      title: "Multi-Player",
      description: "Team hunts up to 8 players",
      meshClass: "mesh-icon-orange",
    },
    {
      icon: MapPin,
      title: "GPS Precision",
      description: "1-meter location accuracy",
      meshClass: "mesh-icon-mixed",
    },
    {
      icon: Trophy,
      title: "Reward System",
      description: "Instant coupon redemption",
      meshClass: "mesh-icon-blue",
    },
    {
      icon: Zap,
      title: "Real-Time",
      description: "Live treasure updates",
      meshClass: "mesh-icon-orange",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Encrypted user data",
      meshClass: "mesh-icon-mixed",
    },
  ];

  const specifications = [
    { label: "Supported Devices", value: "iOS 12+, Android 8+" },
    { label: "AR Framework", value: "ARKit & ARCore" },
    { label: "Storage Required", value: "150MB" },
    { label: "Network", value: "4G/5G/WiFi" },
    { label: "Battery Usage", value: "Optimized for 2+ hours" },
    { label: "Offline Mode", value: "Limited functionality" },
  ];

  return (
    <section className="w-full py-6 sm:py-10 bg-white" id="specifications">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header with badge and line */}
        <div className="flex items-center gap-4 mb-8 sm:mb-16">
          <div className="flex items-center gap-4">
            <div className="pulse-chip">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
                08
              </span>
              <span>App Features</span>
            </div>
          </div>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        {/* Main content with text mask image */}
        <div className="max-w-full text-justify pl-4 sm:pl-8 mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display leading-tight mb-8 sm:mb-12">
            <span className="block bg-clip-text text-transparent bg-[url('/text-mask-image.jpg')] bg-cover bg-center py-2">
              Huntigo transforms everyday shopping into an exciting adventure.
              By combining cutting-edge AR technology with gamification,
              real-world rewards, and social features, Huntigo helps consumers
              discover amazing deals while supporting local businesses.
            </span>
          </h2>
        </div>

        {/* App Features Grid */}
        <div className="mb-12 sm:mb-16">
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-center mb-8 sm:mb-12">
            Powerful Features for Every Hunter
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {appFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div
                    className={`w-12 h-12 ${feature.meshClass} rounded-xl flex items-center justify-center shadow-md relative`}
                  >
                    <feature.icon className="w-6 h-6 text-white drop-shadow-sm relative z-10" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* App Showcase */}
        <div className="mb-12 sm:mb-16">
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-elegant mx-auto max-w-4xl animate-on-scroll">
            <div className="w-full">
              <img
                src="/public/lovable-uploads/c3d5522b-6886-4b75-8ffc-d020016bb9c2.png"
                alt="Huntigo AR treasure hunting app interface showing augmented reality features"
                className="w-full h-64 sm:h-80 object-cover"
              />
            </div>
            <div className="bg-white p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-display font-semibold mb-3 sm:mb-4">
                Next Generation AR Experience
              </h3>
              <p className="text-gray-700 text-sm sm:text-base">
                Built with cutting-edge augmented reality technology, Huntigo
                seamlessly integrates digital treasures into the real world,
                creating immersive experiences that drive foot traffic and boost
                local business engagement.
              </p>
            </div>
          </div>
        </div>

        {/* Two-Column Layout: Specifications & Contact Form */}
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
          {/* Left Card - Technical Specifications */}
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-elegant">
            <div className="relative h-48 sm:h-64 p-6 sm:p-8 flex items-end bg-mesh-professional-singularity">
              <h2 className="text-2xl sm:text-3xl font-display text-white font-bold relative z-10 drop-shadow-lg">
                Technical Specs
              </h2>
            </div>

            <div
              className="bg-white p-4 sm:p-8"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #ECECEC",
              }}
            >
              <h3 className="text-lg sm:text-xl font-display mb-6 sm:mb-8">
                Advanced AR technology meets seamless performance
              </h3>

              <div className="space-y-4 sm:space-y-6">
                {specifications.map((spec, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-pulse-500 flex items-center justify-center mt-1 flex-shrink-0">
                      <svg
                        width="14"
                        height="10"
                        viewBox="0 0 14 10"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1 5L5 9L13 1"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="p-3 rounded-lg bg-pulse-50/80 backdrop-blur-sm border border-pulse-100">
                        <span className="font-semibold text-base">
                          {spec.label}:
                        </span>{" "}
                        {spec.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Card - Contact Form */}
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-elegant">
            <div className="relative h-48 sm:h-64 p-6 sm:p-8 flex flex-col items-start bg-mesh-professional-corporate">
              <div className="inline-block px-4 sm:px-6 py-2 border border-white text-white rounded-full text-xs mb-4 relative z-10">
                Join Beta Program
              </div>
              <h2 className="text-2xl sm:text-3xl font-display text-white font-bold mt-auto relative z-10 drop-shadow-lg">
                Start Hunting Today
              </h2>
            </div>

            <div
              className="bg-white p-4 sm:p-8"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #ECECEC",
              }}
            >
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Full name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pulse-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email address"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pulse-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Company (optional)"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pulse-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-pulse-500 hover:bg-pulse-600 text-white font-medium rounded-full transition-colors duration-300"
                  >
                    Join Beta Program
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecsSection;
