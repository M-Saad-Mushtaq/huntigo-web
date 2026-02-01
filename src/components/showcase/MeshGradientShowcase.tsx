import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  adventureGradients,
  professionalGradients,
  blackGradients,
  colorPalettes,
  type ColorScheme,
  type GradientCategory,
  getGradientById,
  getGradientsByScheme,
  getGradientsByCategory,
  allGradients,
} from "../../../server/lib/mesh-gradients.js";
import {
  Target,
  Trophy,
  Zap,
  MapPin,
  Users,
  Sparkles,
  Smartphone,
  Building,
  TrendingUp,
  Shield,
  Eye,
  Heart,
  Star,
  Crown,
  Rocket,
  Globe,
  Compass,
  Camera,
  Palette,
  Code,
  Copy,
  Check,
} from "lucide-react";

const iconExamples = [
  { icon: Target, name: "Target" },
  { icon: Trophy, name: "Trophy" },
  { icon: Zap, name: "Zap" },
  { icon: MapPin, name: "MapPin" },
  { icon: Users, name: "Users" },
  { icon: Sparkles, name: "Sparkles" },
  { icon: Smartphone, name: "Smartphone" },
  { icon: Building, name: "Building" },
  { icon: TrendingUp, name: "TrendingUp" },
  { icon: Shield, name: "Shield" },
  { icon: Eye, name: "Eye" },
  { icon: Heart, name: "Heart" },
  { icon: Star, name: "Star" },
  { icon: Crown, name: "Crown" },
  { icon: Rocket, name: "Rocket" },
  { icon: Globe, name: "Globe" },
  { icon: Compass, name: "Compass" },
  { icon: Camera, name: "Camera" },
];

export default function MeshGradientShowcase() {
  const [selectedScheme, setSelectedScheme] = useState<ColorScheme | "all">(
    "all"
  );
  const [selectedCategory, setSelectedCategory] = useState<
    GradientCategory | "all"
  >("all");
  const [copiedClass, setCopiedClass] = useState<string | null>(null);
  const [showBackgroundClasses, setShowBackgroundClasses] = useState(false);

  const filteredGradients = allGradients.filter((gradient) => {
    const schemeMatch =
      selectedScheme === "all" || gradient.scheme === selectedScheme;
    const categoryMatch =
      selectedCategory === "all" || gradient.category === selectedCategory;
    return schemeMatch && categoryMatch;
  });

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedClass(text);
    setTimeout(() => setCopiedClass(null), 2000);
  };

  const getBgClassName = (cssClass: string) => {
    return cssClass.replace("mesh-", "bg-mesh-");
  };

  const GradientCard = ({
    gradient,
    index,
  }: {
    gradient: any;
    index: number;
  }) => {
    const IconComponent = iconExamples[index % iconExamples.length].icon;
    const iconName = iconExamples[index % iconExamples.length].name;

    const displayClass = showBackgroundClasses
      ? getBgClassName(gradient.cssClass)
      : gradient.cssClass;
    const isBlurred = !showBackgroundClasses;

    return (
      <Card className="overflow-hidden border border-white/10 bg-black/20 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg text-white">
              {gradient.name}
            </CardTitle>
            <Badge
              variant="outline"
              className="text-xs border-white/20 text-white/70"
            >
              ID: {gradient.id}
            </Badge>
          </div>
          <CardDescription className="text-white/60">
            {gradient.category} • {gradient.scheme}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Hero Example */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-white/80 mb-2">
              Hero Background
            </h4>
            <div
              className={`relative h-32 rounded-lg ${displayClass} flex items-center justify-center`}
            >
              <div className="text-center relative z-10">
                <h3 className="text-xl font-bold text-white drop-shadow-lg">
                  Huntigo
                </h3>
                <p className="text-white/90 drop-shadow-md">
                  AR Treasure Hunt Experience
                </p>
              </div>
            </div>
            <code className="text-xs text-white/60 mt-1 block">
              className="{displayClass}"
            </code>
          </div>

          {/* Icon Example */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-white/80 mb-2">
              Icon Background
            </h4>
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-lg ${displayClass} flex items-center justify-center relative`}
              >
                <IconComponent className="w-6 h-6 text-white drop-shadow-lg relative z-10" />
              </div>
              <div>
                <p className="text-white font-medium">{iconName} Icon</p>
                <code className="text-xs text-white/60">
                  &lt;{iconName} className="w-6 h-6 text-white" /&gt;
                </code>
              </div>
            </div>
          </div>

          {/* Usage Examples */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-white/80">
              Usage Examples
            </h4>
            <div className="bg-black/40 rounded-md p-3 text-xs">
              <div className="text-emerald-400 mb-1">HTML/JSX:</div>
              <code className="text-white/80">
                &lt;div className="{displayClass}"&gt;
                <br />
                &nbsp;&nbsp;Content with gradient background
                <br />
                &lt;/div&gt;
              </code>
            </div>
            <div className="bg-black/40 rounded-md p-3 text-xs">
              <div className="text-blue-400 mb-1">With Icon:</div>
              <code className="text-white/80">
                &lt;div className="{displayClass} w-12 h-12 rounded-lg flex
                items-center justify-center"&gt;
                <br />
                &nbsp;&nbsp;&lt;{iconName} className="w-6 h-6 text-white
                drop-shadow-lg relative z-10" /&gt;
                <br />
                &lt;/div&gt;
              </code>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border mb-4">
            <Palette className="w-5 h-5 text-pulse-500" />
            <span className="text-sm font-medium">Huntigo Gradient System</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Mesh Gradient Showcase
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our complete collection of mesh gradients with two distinct
            color schemes: Adventure (orange/blue) for gaming experiences and
            Professional (grey/purple) for corporate applications.
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Scheme Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Color Scheme
              </label>
              <select
                value={selectedScheme}
                onChange={(e) =>
                  setSelectedScheme(e.target.value as ColorScheme | "all")
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pulse-500 focus:border-transparent"
              >
                <option value="all">All Schemes</option>
                <option value="adventure">Adventure (Orange/Blue)</option>
                <option value="professional">Professional (Grey/Purple)</option>
                <option value="black">Black (Sophisticated Blacks)</option>
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(
                    e.target.value as GradientCategory | "all"
                  )
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pulse-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="hero">Hero Backgrounds</option>
                <option value="icon">Icon Backgrounds</option>
                <option value="subtle">Subtle Backgrounds</option>
                <option value="accent">Accent Elements</option>
                <option value="corporate">Corporate</option>
                <option value="luxury">Luxury</option>
                <option value="texture">Texture Effects</option>
                <option value="premium">Premium Finishes</option>
              </select>
            </div>

            {/* Class Type Toggle */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Class Type
              </label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowBackgroundClasses(false)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    !showBackgroundClasses
                      ? "bg-pulse-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Mesh Classes
                </button>
                <button
                  onClick={() => setShowBackgroundClasses(true)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    showBackgroundClasses
                      ? "bg-pulse-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  BG Classes
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Gradient Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredGradients.map((gradient) => {
            const displayClass = showBackgroundClasses
              ? getBgClassName(gradient.cssClass)
              : gradient.cssClass;
            const isBlurred = !showBackgroundClasses;

            return (
              <div
                key={gradient.id}
                className="bg-white rounded-xl shadow-sm border overflow-hidden"
              >
                {/* Gradient Preview */}
                <div className="relative h-32 overflow-hidden">
                  <div
                    className={`absolute inset-0 ${displayClass}`}
                    style={showBackgroundClasses ? {} : undefined}
                  />

                  {/* Overlay Content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-900 mb-2">
                        <Eye className="w-3 h-3" />
                        ID: {gradient.id}
                      </div>
                      {isBlurred && (
                        <div className="inline-flex items-center gap-1 bg-blue-500/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-white">
                          Blurred
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Gradient Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">
                        {gradient.name}
                      </h3>
                      <p className="text-xs text-gray-600 mt-1">
                        {gradient.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          gradient.scheme === "adventure"
                            ? "bg-orange-100 text-orange-800"
                            : gradient.scheme === "professional"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {gradient.scheme}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                      {gradient.category}
                    </span>
                  </div>

                  {/* CSS Class */}
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-gray-700">
                        CSS Class:
                      </span>
                      <button
                        onClick={() => copyToClipboard(displayClass)}
                        className="flex items-center gap-1 text-xs text-pulse-600 hover:text-pulse-700 transition-colors"
                      >
                        {copiedClass === displayClass ? (
                          <>
                            <Check className="w-3 h-3" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <code className="text-xs bg-white px-2 py-1 rounded border font-mono text-gray-800 block">
                      {displayClass}
                    </code>
                  </div>

                  {/* Usage Example */}
                  <div className="mt-3 bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Code className="w-3 h-3 text-gray-600" />
                      <span className="text-xs font-medium text-gray-700">
                        Usage Example:
                      </span>
                    </div>
                    <code className="text-xs bg-white px-2 py-1 rounded border font-mono text-gray-800 block">
                      &lt;div className="{displayClass}"&gt;
                    </code>
                  </div>

                  {/* Live Demo */}
                  <div className="mt-3">
                    <span className="text-xs font-medium text-gray-700 mb-2 block">
                      Live Demo:
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {/* Icon Demo */}
                      <div
                        className={`w-full h-12 ${displayClass} rounded-lg flex items-center justify-center relative`}
                      >
                        <Palette className="w-5 h-5 text-white drop-shadow-sm relative z-10" />
                      </div>

                      {/* Text Demo */}
                      <div
                        className={`w-full h-12 ${displayClass} rounded-lg flex items-center justify-center relative`}
                      >
                        <span className="text-white text-xs font-bold drop-shadow-sm relative z-10">
                          TEXT
                        </span>
                      </div>

                      {/* Badge Demo */}
                      <div
                        className={`w-full h-12 ${displayClass} rounded-lg flex items-center justify-center relative`}
                      >
                        <div className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full relative z-10">
                          <span className="text-white text-xs font-medium drop-shadow-sm">
                            Badge
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Implementation Guide */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Implementation Guide
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">
                Mesh Classes (With Blur Effect)
              </h3>
              <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
                <div className="text-gray-600 mb-2">
                  // Uses ::before pseudo-element with blur
                </div>
                <div className="text-blue-600">
                  &lt;div className="mesh-adventure-midnight-fire"&gt;
                </div>
                <div className="text-gray-800 ml-4">
                  Content with blurred background
                </div>
                <div className="text-blue-600">&lt;/div&gt;</div>
              </div>

              <div className="mt-4 text-sm text-gray-600">
                ✨ Perfect for sections and containers where you want a subtle
                blurred gradient effect behind content.
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">
                Background Classes (No Blur)
              </h3>
              <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
                <div className="text-gray-600 mb-2">
                  // Direct background property
                </div>
                <div className="text-blue-600">
                  &lt;div className="bg-mesh-adventure-midnight-fire"&gt;
                </div>
                <div className="text-gray-800 ml-4">
                  Content with sharp gradient background
                </div>
                <div className="text-blue-600">&lt;/div&gt;</div>
              </div>

              <div className="mt-4 text-sm text-gray-600">
                🎯 Perfect for icons, buttons, and elements where you need
                sharp, clear gradients.
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">Pro Tips:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>
                • Use Adventure scheme for gaming, AR, and dynamic experiences
              </li>
              <li>
                • Use Professional scheme for corporate, AI, and sophisticated
                applications
              </li>
              <li>
                • Combine with white text and drop-shadow for optimal
                readability
              </li>
              <li>
                • Use relative z-10 for content that needs to appear above
                gradient backgrounds
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
