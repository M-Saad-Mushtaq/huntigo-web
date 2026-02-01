import React from "react";
import {
  Smartphone,
  MapPin,
  Mail,
  Twitter,
  Instagram,
  Facebook,
  Award,
  Globe,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-white py-12 mt-0">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <span className="font-bold font-brockmann text-2xl text-white">
                Huntigo
              </span>
              <Badge
                variant="outline"
                className="text-xs text-blue-500 border-blue-500 ml-2 mb-4"
              >
                beta
              </Badge>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Transform your shopping into an exciting AR treasure hunt.
              Discover amazing deals, support local businesses, and turn every
              outing into an adventure.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* App Downloads */}
          <div>
            <h3 className="font-semibold text-white mb-4">Get the App</h3>
            <div className="space-y-3">
              <a
                href="#"
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
              >
                <Smartphone className="w-4 h-4" />
                <span className="text-sm">Download for iOS</span>
              </a>
              <a
                href="#"
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
              >
                <Smartphone className="w-4 h-4" />
                <span className="text-sm">Download for Android</span>
              </a>
            </div>
          </div>

          {/* Contact & Support */}
          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <div className="space-y-3">
              <a
                href="mailto:hello@huntigo.app"
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="text-sm">hello@huntigo.app</span>
              </a>
              <a
                href="#"
                className="block text-gray-300 hover:text-white transition-colors text-sm"
              >
                Help Center
              </a>
              <a
                href="#"
                className="block text-gray-300 hover:text-white transition-colors text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="block text-gray-300 hover:text-white transition-colors text-sm"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Huntigo. All rights reserved. Making shopping an adventure,
              one treasure hunt at a time.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <div className="flex items-center space-x-1">
                <Award className="w-4 h-4" />
                <span>Featured on App Store</span>
              </div>
              <div className="flex items-center space-x-1">
                <Smartphone className="w-4 h-4" />
                <span>iOS 12+ • Android 8+</span>
              </div>
              <div className="flex items-center space-x-1">
                <Globe className="w-4 h-4" />
                <span>Available Worldwide</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
