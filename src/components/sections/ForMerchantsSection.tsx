import React from "react";
import { BarChart3, Users, MapPin, Smartphone } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const ForMerchantsSection = () => {
  const navigate = useNavigate();
  const { user, openAuthModal } = useAuth();

  const handleCampaignClick = () => {
    if (user) {
      navigate("/dashboard/campaigns");
    } else {
      openAuthModal("login");
    }
  };

  const benefits = [
    {
      icon: Users,
      title: "Drive Foot Traffic",
      description:
        "Attract new customers to your physical location with engaging AR treasure hunts",
      meshClass: "mesh-icon-blue",
    },
    {
      icon: BarChart3,
      title: "Track Performance",
      description:
        "Get detailed analytics on customer visits, engagement, and coupon redemption rates",
      meshClass: "mesh-icon-orange",
    },
    {
      icon: MapPin,
      title: "Location Marketing",
      description:
        "Place virtual treasures strategically around your store to guide customer flow",
      meshClass: "mesh-icon-mixed",
    },
    {
      icon: Smartphone,
      title: "Easy Setup",
      description:
        "Create campaigns in minutes with our intuitive merchant dashboard",
      meshClass: "mesh-icon-blue",
    },
  ];

  return (
    <section className="w-full py-8 sm:py-12 bg-white" id="merchants">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header with badge and line */}
        <div className="flex items-center gap-4 mb-8 sm:mb-12">
          <div className="pulse-chip">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
              06
            </span>
            <span>For Merchants</span>
          </div>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="animate-on-scroll opacity-0">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-gray-900 mb-6">
              Boost Your Business With{" "}
              <span className="text-pulse-500">AR Marketing</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Transform your marketing strategy with Huntigo's innovative AR
              platform. Create engaging treasure hunts that bring customers
              directly to your door and turn casual browsers into loyal
              customers.
            </p>

            {/* Benefits */}
            <div className="space-y-6 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div
                      className={`w-12 h-12 ${benefit.meshClass} rounded-xl flex items-center justify-center shadow-md relative`}
                    >
                      <benefit.icon className="w-6 h-6 text-white drop-shadow-sm relative z-10" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibo onClick={handleCampaignClick}>
              Start Your Campaign
            1">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="button-primary" onClick={handleCampaignClick}>
              Start Your Campaign
            </button>
          </div>

          {/* Right side - Merchant Dashboard Mockup */}
          <div className="animate-on-scroll opacity-0">
            <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-pulse-200 rounded-full opacity-30 -translate-y-16 translate-x-16"></div>

              {/* Dashboard mockup */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">
                    Campaign Dashboard
                  </h3>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>

                {/* Stats cards */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-pulse-50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-pulse-500">234</div>
                    <div className="text-xs text-gray-600">Visitors Today</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-green-500">89%</div>
                    <div className="text-xs text-gray-600">Redemption Rate</div>
                  </div>
                </div>

                {/* Chart area */}
                <div className="h-24 bg-gray-100 rounded-lg flex items-end justify-center space-x-1 p-2">
                  {[40, 60, 30, 80, 50, 70, 45].map((height, index) => (
                    <div
                      key={index}
                      className="bg-pulse-400 rounded-sm w-3"
                      style={{ height: `${height}%` }}
                    ></div>
                  ))}
                </div>
              </div>

              {/* Floating notification */}
              <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 animate-float">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-pulse-500 rounded-full"></div>
                  <span className="text-xs font-medium">
                    New treasure found!
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForMerchantsSection;
