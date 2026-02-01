import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Menu,
  X,
  Zap,
  MapPin,
  Trophy,
  Users,
  Download,
  ArrowRight,
  Store,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import AuthModal from "@/components/auth/AuthModal";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, openAuthModal, authModalOpen, authModalView, closeAuthModal } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    // Prevent background scrolling when menu is open
    document.body.style.overflow = !isMenuOpen ? "hidden" : "";
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    // Close mobile menu if open
    if (isMenuOpen) {
      setIsMenuOpen(false);
      document.body.style.overflow = "";
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    // Close mobile menu if open
    if (isMenuOpen) {
      setIsMenuOpen(false);
      document.body.style.overflow = "";
    }
  };

  const navigationItems = [
    { label: "Features", href: "#features", icon: Zap },
    { label: "How It Works", href: "#how-it-works", icon: MapPin },
    { label: "Community", href: "#locations", icon: Users },
    { label: "Leaderboard", href: "#leaderboard", icon: Trophy },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 py-3 md:py-4 transition-all duration-500",
        isScrolled
          ? "bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center space-x-3 group"
          onClick={(e) => {
            e.preventDefault();
            scrollToTop();
          }}
          aria-label="Huntigo"
        >
          <div className="relative">
            {/* Logo Icon */}
            {/* <div className="w-10 h-10 bg-mesh-black-matte rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300">
              <span className="text-white font-bold text-lg">H</span>
              <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div> */}
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-mesh-black-matte rounded-xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="font-bold font-brockmann text-2xl md:text-3xl textblack">
              Huntigo<span className="text-orange-500">.</span>
            </span>
            <Badge
              variant="outline"
              className="text-xs bg-mesh-black-matte text-white border-none px-2 py-1 rounded-full shadow-sm"
            >
              beta
            </Badge>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                className="group relative px-4 py-2 rounded-xl text-gray-700 hover:text-white font-medium transition-all duration-300 hover:scale-105"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href.substring(1));
                }}
              >
                {/* Background on hover */}
                <div className="absolute inset-0 bg-mesh-black-matte rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Content */}
                <div className="relative flex items-center space-x-2">
                  <IconComponent className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
              </a>
            );
          })}
        </nav>

        {/* Auth Buttons - Desktop */}
        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <a
              href="/dashboard"
              className="group relative px-6 py-3 bg-mesh-black-matte text-white rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <span className="relative flex items-center space-x-2">
                <Store className="w-4 h-4" />
                <span>Dashboard</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300 rounded-xl"></div>
            </a>
          ) : (
            <>
              <button
                onClick={() => openAuthModal("login")}
                className="group relative px-6 py-3 bg-mesh-black-matte text-white rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
              >
                <span className="relative">Log in</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300 rounded-xl"></div>
              </button>
              <button
                onClick={() => openAuthModal("signup")}
                className="group relative px-6 py-3 bg-mesh-black-matte text-white rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <span className="relative">Sign up</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300 rounded-xl"></div>
              </button>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden relative p-3 text-gray-700 hover:text-white focus:outline-none group"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-mesh-black-matte rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          {/* Icon */}
          <div className="relative">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-mesh-black-matte flex flex-col pt-20 px-6 md:hidden transition-all duration-500 ease-in-out",
          isMenuOpen
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-full pointer-events-none"
        )}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-8 w-32 h-32 border border-white/30 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 left-8 w-24 h-24 border border-white/20 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-white/10 rounded-full"></div>
        </div>

        {/* Mobile Navigation Content */}
        <div className="relative z-10 flex-1 flex flex-col">
          {/* Navigation Links */}
          <nav className="flex flex-col space-y-4 mt-8">
            <a
              href="#"
              className="group flex items-center space-x-4 text-white text-xl font-medium py-4 px-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
                setIsMenuOpen(false);
                document.body.style.overflow = "";
              }}
            >
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold">H</span>
              </div>
              <span>Home</span>
              <ArrowRight className="w-5 h-5 ml-auto group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center space-x-4 text-white text-xl font-medium py-4 px-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href.substring(1));
                  }}
                >
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <span>{item.label}</span>
                  <ArrowRight className="w-5 h-5 ml-auto group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              );
            })}
          </nav>

          {/* Mobile CTA */}
          <div className="mt-auto mb-8 space-y-4">
            <button className="w-full py-4 bg-white/20 backdrop-blur-sm text-white rounded-xl font-bold text-lg border border-white/30 hover:bg-white/30 transition-all duration-300 flex items-center justify-center space-x-2">
              <Download className="w-5 h-5" />
              <span>Download App</span>
            </button>

            <div className="text-center text-white/80 text-sm">
              Join 100K+ treasure hunters worldwide
            </div>
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={authModalOpen} 
        onClose={closeAuthModal}
        defaultView={authModalView}
      />
    </header>
  );
};

export default Navbar;
