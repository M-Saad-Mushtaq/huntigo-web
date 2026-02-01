import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Home,
  ArrowLeft,
  Search,
  Zap,
  Users,
  Map,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  // Check if we're in dashboard context
  const isDashboardContext = location.pathname.startsWith("/dashboard");

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );

    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const landingPageLinks = [
    { name: "Features", path: "/#features", icon: Zap },
    { name: "How It Works", path: "/#how-it-works", icon: Map },
    { name: "Community", path: "/#community", icon: Users },
    { name: "Dashboard", path: "/dashboard", icon: Sparkles },
  ];

  const dashboardLinks = [
    { name: "Overview", path: "/dashboard", icon: Home },
    { name: "Campaigns", path: "/dashboard/campaigns", icon: Zap },
    { name: "Locations", path: "/dashboard/locations", icon: Map },
    { name: "Analytics", path: "/dashboard/analytics", icon: Sparkles },
  ];

  const links = isDashboardContext ? dashboardLinks : landingPageLinks;

  if (isDashboardContext) {
    // Dashboard-style 404
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Dashboard Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold font-brockmann text-gray-900">Huntigo</h1>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                Campaign & Analytics Portal
              </span>
            </div>
            <Button
              onClick={() => navigate("/dashboard")}
              variant="outline"
              size="sm"
            >
              <Home className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
          </div>
        </div>

        {/* 404 Content */}
        <div
          className={`flex-1 flex items-center justify-center px-4 py-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <h1 className="text-8xl font-bold font-brockmann text-gray-200 mb-4">404</h1>
              <h2 className="text-3xl font-bold font-brockmann text-gray-900 mb-4">
                Page Not Found
              </h2>
              <p className="text-lg text-gray-600 mb-2">
                The dashboard page you're looking for doesn't exist.
              </p>
              <p className="text-sm text-gray-500">
                Path:{" "}
                <code className="bg-gray-100 px-2 py-1 rounded text-orange-600">
                  {location.pathname}
                </code>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button
                onClick={() => navigate("/dashboard")}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3"
              >
                <Home className="mr-2 w-5 h-5" />
                Back to Dashboard
              </Button>

              <Button
                onClick={() => navigate(-1)}
                variant="outline"
                className="px-6 py-3"
              >
                <ArrowLeft className="mr-2 w-5 h-5" />
                Go Back
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {links.map((link) => {
                const IconComponent = link.icon;
                return (
                  <button
                    key={link.path}
                    onClick={() => navigate(link.path)}
                    className="p-4 bg-white border border-gray-200 rounded-lg hover:border-orange-300 hover:shadow-md transition-all duration-200 group"
                  >
                    <IconComponent className="w-6 h-6 text-orange-500 mx-auto mb-2 group-hover:text-orange-600" />
                    <span className="text-sm text-gray-700 group-hover:text-gray-900">
                      {link.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Landing page-style 404
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      {/* <nav className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-gray-900">Huntigo</span>
              <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full font-medium">
                beta
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a
                href="/#features"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Features
              </a>
              <a
                href="/#how-it-works"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                How It Works
              </a>
              <a
                href="/#community"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Community
              </a>
              <Button
                onClick={() => navigate("/dashboard")}
                className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-full"
              >
                Dashboard →
              </Button>
            </div>
          </div>
        </div>
      </nav> */}

      {/* 404 Hero Section */}
      <div
        className={`flex-1 flex items-center justify-center px-4 py-20 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Large 404 Number */}
          <div className="mb-12">
            <h1 className="text-[12rem] md:text-[16rem] font-bold font-brockmann text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600 leading-none">
              404
            </h1>
          </div>

          {/* Error Message */}
          <div className="mb-12 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold font-brockmann text-gray-900">
              Treasure Hunt Interrupted
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              The page you're hunting for has vanished into the digital realm.
              But don't worry, every great explorer gets lost sometimes.
            </p>
            <div className="flex items-center justify-center gap-2 text-gray-500">
              <span>Path attempted:</span>
              <code className="bg-gray-100 px-3 py-1 rounded text-orange-600 font-mono">
                {location.pathname}
              </code>
            </div>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mb-12 max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search for what you need..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-full focus:border-orange-400 focus:ring-orange-400/20"
              />
            </div>
          </form>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              onClick={() => navigate("/")}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <Home className="mr-2 w-5 h-5" />
              Return Home
            </Button>

            <Button
              onClick={() => navigate(-1)}
              variant="outline"
              className="border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 px-8 py-4 text-lg rounded-full font-semibold"
            >
              <ArrowLeft className="mr-2 w-5 h-5" />
              Go Back
            </Button>
          </div>

          {/* Quick Links */}
          <div className="border-t border-gray-100 pt-12">
            <h3 className="text-xl font-semibold font-brockmann text-gray-900 mb-8">
              Popular Destinations
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {links.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <button
                    key={link.path}
                    onClick={() => navigate(link.path)}
                    className={`group p-6 bg-gray-50 hover:bg-orange-50 border border-gray-200 hover:border-orange-200 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                      isVisible ? "animate-fade-in-up" : "opacity-0"
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <IconComponent className="w-8 h-8 text-orange-500 mx-auto mb-3 group-hover:text-orange-600 transition-colors" />
                    <span className="text-lg font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                      {link.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Message */}
      <div className="border-t border-gray-100 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-500">
            Lost? That's part of the adventure. Every wrong turn leads to new
            discoveries.
          </p>
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default NotFound;
