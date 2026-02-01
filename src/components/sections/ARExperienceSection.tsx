import React from "react";
import { Smartphone, MapPin, Gift, Zap, QrCode, Download } from "lucide-react";

const ARExperienceSection = () => {
  const steps = [
    {
      icon: MapPin,
      title: "Discover Locations",
      description:
        "Find treasure hunt spots near you using our interactive map",
      meshClass: "bg-mesh-black-matte",
    },
    {
      icon: Smartphone,
      title: "AR Scanning",
      description:
        "Point your camera and scan for hidden treasures using augmented reality",
      meshClass: "bg-mesh-black-matte",
    },
    {
      icon: Gift,
      title: "Collect Rewards",
      description: "Unlock amazing coupons and discounts from local businesses",
      meshClass: "bg-mesh-black-matte",
    },
    {
      icon: Zap,
      title: "Level Up",
      description: "Gain XP, earn badges, and climb the leaderboard",
      meshClass: "bg-mesh-black-matte",
    },
  ];

  return (
    <section className="w-full py-8 sm:py-12 bg-white" id="ar-experience">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header with badge and line */}
        <div className="flex items-center gap-4 mb-8 sm:mb-12">
          <div className="pulse-chip">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
              05
            </span>
            <span>AR Experience</span>
          </div>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="animate-on-scroll opacity-0">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-gray-900 mb-6">
              Turn Shopping Into An{" "}
              <span className="text-pulse-500">Adventure</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Experience the thrill of treasure hunting with cutting-edge AR
              technology. Discover hidden rewards in real-world locations and
              unlock exclusive deals from your favorite stores.
            </p>

            {/* Steps */}
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div
                      className={`w-12 h-12 ${step.meshClass} rounded-xl flex items-center justify-center shadow-md relative`}
                    >
                      <step.icon className="w-6 h-6 text-white drop-shadow-sm relative z-10" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - App Download with QR Code */}
          <div className="animate-on-scroll opacity-0 relative">
            <div className="relative rounded-3xl p-8 overflow-hidden mesh-adventure-midnight-fire min-h-[500px] flex flex-col items-center justify-center text-center">
              {/* Download Header */}
              <div className="mb-8 relative z-10">
                <div className="w-16 h-16 bg-mesh-black-matte rounded-2xl flex items-center justify-center shadow-lg mb-4 mx-auto relative">
                  <Download className="w-8 h-8 text-white drop-shadow-sm relative z-10" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">
                  Download Huntigo
                </h3>
                <p className="text-white/90 drop-shadow-sm">
                  Start your treasure hunting adventure today
                </p>
              </div>

              {/* QR Code */}
              <div className="bg-white rounded-2xl p-6 shadow-2xl mb-6 relative z-10">
                <div className="w-32 h-32 bg-gray-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <QrCode className="w-24 h-24 text-gray-400" />
                </div>
                <p className="text-sm text-gray-600 font-medium">
                  Scan to Download
                </p>
              </div>

              {/* App Store Buttons */}
              <div className="space-y-3 w-full max-w-xs relative z-10">
                <button className="w-full bg-mesh-black-matte text-white rounded-xl py-3 px-6 flex items-center justify-center space-x-3 shadow-lg hover:bg-gray-800 transition-colors">
                  <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                    <span className="text-black text-xs font-bold">📱</span>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-300">Download on the</div>
                    <div className="text-sm font-semibold">App Store</div>
                  </div>
                </button>

                <button className="w-full bg-mesh-black-matte text-white rounded-xl py-3 px-6 flex items-center justify-center space-x-3 shadow-lg hover:bg-gray-800 transition-colors">
                  <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                    <span className="text-black text-xs font-bold">▶</span>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-300">Get it on</div>
                    <div className="text-sm font-semibold">Google Play</div>
                  </div>
                </button>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-center space-x-6 mt-6 relative z-10">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white drop-shadow-lg">
                    10K+
                  </div>
                  <div className="text-sm text-white/80 drop-shadow-sm">
                    Downloads
                  </div>
                </div>
                <div className="w-px h-8 bg-white/30"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white drop-shadow-lg">
                    4.8★
                  </div>
                  <div className="text-sm text-white/80 drop-shadow-sm">
                    Rating
                  </div>
                </div>
              </div>

              {/* Floating elements for visual interest */}
              <div className="absolute top-6 left-6 animate-float z-20">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg shadow-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-xs font-medium text-white">
                      Free Download
                    </span>
                  </div>
                </div>
              </div>

              <div
                className="absolute bottom-6 right-6 animate-float z-20"
                style={{ animationDelay: "2s" }}
              >
                <div className="bg-white/20 backdrop-blur-sm rounded-lg shadow-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-pulse-400 rounded-full"></div>
                    <span className="text-xs font-medium text-white">
                      AR Ready
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ARExperienceSection;
