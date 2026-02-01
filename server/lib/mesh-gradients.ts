// Huntigo Mesh Gradients System
// Three distinct color schemes: Adventure (orange/blue), Professional (grey/purple), and Black (sophisticated blacks)

export type ColorScheme = "adventure" | "professional" | "black";
export type GradientCategory =
  | "hero"
  | "icon"
  | "subtle"
  | "accent"
  | "corporate"
  | "luxury"
  | "texture"
  | "premium";

export interface GradientConfig {
  id: number;
  name: string;
  description: string;
  scheme: ColorScheme;
  category: GradientCategory;
  cssClass: string;
  style: {
    background: string;
    filter: string;
  };
}

// Adventure Color Scheme (Orange/Blue) - Original Collection (1-19)
export const adventureGradients: GradientConfig[] = [
  {
    id: 1,
    name: "Deep Blue Mesh",
    description: "Blue dominant gradient",
    scheme: "adventure",
    category: "hero",
    cssClass: "mesh-adventure-deep-blue",
    style: {
      background: `
        radial-gradient(circle at 30% 80%, #1e40af 0%, transparent 60%),
        radial-gradient(circle at 80% 30%, #2563eb 0%, transparent 50%),
        radial-gradient(circle at 60% 60%, #3b82f6 0%, transparent 40%),
        linear-gradient(135deg, #1e1b4b 0%, #1e3a8a 100%)
      `,
      filter: "blur(2px)",
    },
  },
  {
    id: 2,
    name: "Blue-Orange Blend",
    description: "Balanced blue-orange mix",
    scheme: "adventure",
    category: "hero",
    cssClass: "mesh-adventure-balanced",
    style: {
      background: `
        radial-gradient(circle at 15% 25%, #ea580c 0%, transparent 50%),
        radial-gradient(circle at 85% 15%, #f97316 0%, transparent 45%),
        radial-gradient(circle at 45% 85%, #1e40af 0%, transparent 55%),
        radial-gradient(circle at 75% 75%, #2563eb 0%, transparent 50%),
        linear-gradient(135deg, #1e1b4b 0%, #1e3a8a 100%)
      `,
      filter: "blur(2px)",
    },
  },
  {
    id: 3,
    name: "Orange Dominant",
    description: "Orange to deep blue",
    scheme: "adventure",
    category: "hero",
    cssClass: "mesh-adventure-orange-dominant",
    style: {
      background: `
        radial-gradient(circle at 75% 75%, #ea580c 0%, transparent 55%),
        radial-gradient(circle at 85% 85%, #f97316 0%, transparent 45%),
        radial-gradient(circle at 25% 25%, #1e40af 0%, transparent 60%),
        radial-gradient(circle at 15% 15%, #312e81 0%, transparent 50%),
        linear-gradient(135deg, #1e1b4b 0%, #7c2d12 100%)
      `,
      filter: "blur(2px)",
    },
  },
  {
    id: 4,
    name: "Smooth Blue-Orange",
    description: "Soft blend variation",
    scheme: "adventure",
    category: "icon",
    cssClass: "mesh-adventure-smooth",
    style: {
      background: `
        radial-gradient(circle at 40% 60%, #2563eb 0%, transparent 55%),
        radial-gradient(circle at 70% 30%, #ea580c 0%, transparent 50%),
        radial-gradient(circle at 20% 80%, #1e40af 0%, transparent 45%),
        linear-gradient(135deg, #1e1b4b 0%, #1e3a8a 100%)
      `,
      filter: "blur(2px)",
    },
  },
  {
    id: 5,
    name: "High Contrast Mix",
    description: "Bold blue-orange contrast",
    scheme: "adventure",
    category: "accent",
    cssClass: "mesh-adventure-high-contrast",
    style: {
      background: `
        radial-gradient(circle at 20% 20%, #1e40af 0%, transparent 50%),
        radial-gradient(circle at 80% 80%, #f97316 0%, transparent 50%),
        radial-gradient(circle at 60% 40%, #2563eb 0%, transparent 45%),
        radial-gradient(circle at 40% 80%, #ea580c 0%, transparent 40%),
        linear-gradient(135deg, #1e1b4b 0%, #7c2d12 100%)
      `,
      filter: "blur(2px)",
    },
  },
  {
    id: 6,
    name: "Deep Ocean",
    description: "Pure blue depths",
    scheme: "adventure",
    category: "icon",
    cssClass: "mesh-adventure-deep-ocean",
    style: {
      background: `
        radial-gradient(circle at 60% 40%, #1e3a8a 0%, transparent 65%),
        radial-gradient(circle at 20% 70%, #1e40af 0%, transparent 50%),
        radial-gradient(circle at 90% 20%, #2563eb 0%, transparent 45%),
        linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)
      `,
      filter: "blur(2px)",
    },
  },
  {
    id: 7,
    name: "Sunset Burst",
    description: "Warm orange glow",
    scheme: "adventure",
    category: "icon",
    cssClass: "mesh-adventure-sunset",
    style: {
      background: `
        radial-gradient(circle at 80% 80%, #f97316 0%, transparent 50%),
        radial-gradient(circle at 90% 70%, #ea580c 0%, transparent 45%),
        radial-gradient(circle at 30% 30%, #fb923c 0%, transparent 40%),
        linear-gradient(135deg, #7c2d12 0%, #431407 100%)
      `,
      filter: "blur(2px)",
    },
  },
  {
    id: 8,
    name: "Electric Mix",
    description: "Dynamic contrast",
    scheme: "adventure",
    category: "accent",
    cssClass: "mesh-adventure-electric",
    style: {
      background: `
        radial-gradient(circle at 25% 75%, #3b82f6 0%, transparent 50%),
        radial-gradient(circle at 75% 25%, #f97316 0%, transparent 50%),
        radial-gradient(circle at 50% 50%, #2563eb 0%, transparent 35%),
        linear-gradient(135deg, #1e1b4b 0%, #92400e 100%)
      `,
      filter: "blur(2px)",
    },
  },
  {
    id: 9,
    name: "Midnight Fire",
    description: "Dark blue to flame",
    scheme: "adventure",
    category: "subtle",
    cssClass: "mesh-adventure-midnight-fire",
    style: {
      background: `
        radial-gradient(circle at 70% 80%, #ea580c 0%, transparent 55%),
        radial-gradient(circle at 30% 20%, #1e40af 0%, transparent 60%),
        radial-gradient(circle at 90% 40%, #f97316 0%, transparent 45%),
        linear-gradient(135deg, #1e1b4b 0%, #7c2d12 100%)
      `,
      filter: "blur(2px)",
    },
  },
  {
    id: 10,
    name: "Ocean Sunrise",
    description: "Blue meets dawn",
    scheme: "adventure",
    category: "subtle",
    cssClass: "mesh-adventure-ocean-sunrise",
    style: {
      background: `
        radial-gradient(circle at 10% 90%, #2563eb 0%, transparent 60%),
        radial-gradient(circle at 90% 10%, #fb923c 0%, transparent 50%),
        radial-gradient(circle at 60% 80%, #1e40af 0%, transparent 45%),
        linear-gradient(135deg, #1e3a8a 0%, #ea580c 100%)
      `,
      filter: "blur(2px)",
    },
  },
  {
    id: 19,
    name: "Treasure Glow",
    description: "Perfect for AR hunting!",
    scheme: "adventure",
    category: "hero",
    cssClass: "mesh-adventure-treasure-glow",
    style: {
      background: `
        radial-gradient(circle at 65% 35%, #f97316 0%, transparent 50%),
        radial-gradient(circle at 35% 65%, #2563eb 0%, transparent 55%),
        radial-gradient(circle at 80% 80%, #fb923c 0%, transparent 40%),
        radial-gradient(circle at 20% 20%, #3b82f6 0%, transparent 45%),
        radial-gradient(circle at 50% 50%, #ea580c 0%, transparent 30%),
        linear-gradient(135deg, #1e1b4b 0%, #92400e 100%)
      `,
      filter: "blur(2px)",
    },
  },
];

// Professional Color Scheme (Grey/Purple) - Futuristic Collection (21-40)
export const professionalGradients: GradientConfig[] = [
  {
    id: 21,
    name: "Deep Space",
    description: "Purple-blue infinity",
    scheme: "professional",
    category: "hero",
    cssClass: "mesh-professional-deep-space",
    style: {
      background: `
        radial-gradient(circle at 25% 25%, #312e81 0%, transparent 60%),
        radial-gradient(circle at 75% 75%, #1e40af 0%, transparent 55%),
        radial-gradient(circle at 50% 80%, #4338ca 0%, transparent 50%),
        linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #6366f1 100%)
      `,
      filter: "blur(1.5px)",
    },
  },
  {
    id: 22,
    name: "Neural Network",
    description: "AI consciousness",
    scheme: "professional",
    category: "hero",
    cssClass: "mesh-professional-neural",
    style: {
      background: `
        radial-gradient(circle at 15% 15%, #c2410c 0%, transparent 55%),
        radial-gradient(circle at 85% 85%, #4338ca 0%, transparent 50%),
        radial-gradient(circle at 60% 40%, #7c2d12 0%, transparent 45%),
        radial-gradient(circle at 40% 70%, #312e81 0%, transparent 55%),
        linear-gradient(135deg, #1e1b4b 0%, #7c2d12 50%, #4338ca 100%)
      `,
      filter: "blur(1.5px)",
    },
  },
  {
    id: 24,
    name: "Steel Mind",
    description: "Metallic intelligence",
    scheme: "professional",
    category: "corporate",
    cssClass: "mesh-professional-steel",
    style: {
      background: `
        radial-gradient(circle at 40% 60%, #6b7280 0%, transparent 50%),
        radial-gradient(circle at 70% 30%, #4338ca 0%, transparent 55%),
        radial-gradient(circle at 20% 80%, #374151 0%, transparent 45%),
        linear-gradient(135deg, #1f2937 0%, #4b5563 50%, #312e81 100%)
      `,
      filter: "blur(1.5px)",
    },
  },
  {
    id: 26,
    name: "Quantum Field",
    description: "Reality distortion",
    scheme: "professional",
    category: "icon",
    cssClass: "mesh-professional-quantum",
    style: {
      background: `
        radial-gradient(circle at 50% 20%, #312e81 0%, transparent 60%),
        radial-gradient(circle at 20% 80%, #4b5563 0%, transparent 50%),
        radial-gradient(circle at 80% 60%, #1e1b4b 0%, transparent 55%),
        linear-gradient(135deg, #0f172a 0%, #374151 50%, #312e81 100%)
      `,
      filter: "blur(1.5px)",
    },
  },
  {
    id: 28,
    name: "Executive Suite",
    description: "Corporate elegance",
    scheme: "professional",
    category: "luxury",
    cssClass: "mesh-professional-executive",
    style: {
      background: `
        radial-gradient(circle at 60% 40%, #78716c 0%, transparent 60%),
        radial-gradient(circle at 30% 70%, #92400e 0%, transparent 50%),
        radial-gradient(circle at 80% 80%, #6b7280 0%, transparent 45%),
        linear-gradient(135deg, #1c1917 0%, #44403c 50%, #78716c 100%)
      `,
      filter: "blur(1.5px)",
    },
  },
  {
    id: 31,
    name: "Arctic Tech",
    description: "Cool precision",
    scheme: "professional",
    category: "icon",
    cssClass: "mesh-professional-arctic",
    style: {
      background: `
        radial-gradient(circle at 30% 30%, #1e40af 0%, transparent 60%),
        radial-gradient(circle at 70% 70%, #6b7280 0%, transparent 50%),
        radial-gradient(circle at 90% 40%, #2563eb 0%, transparent 45%),
        linear-gradient(135deg, #1f2937 0%, #374151 50%, #1e40af 100%)
      `,
      filter: "blur(1.5px)",
    },
  },
  {
    id: 34,
    name: "Corporate Mind",
    description: "Business intelligence",
    scheme: "professional",
    category: "corporate",
    cssClass: "mesh-professional-corporate",
    style: {
      background: `
        radial-gradient(ellipse at 40% 60%, #6b7280 0%, transparent 65%),
        radial-gradient(ellipse at 70% 30%, #4338ca 0%, transparent 55%),
        radial-gradient(ellipse at 20% 20%, #374151 0%, transparent 50%),
        linear-gradient(135deg, #111827 0%, #4b5563 50%, #312e81 100%)
      `,
      filter: "blur(2px)",
    },
  },
  {
    id: 40,
    name: "AI Singularity",
    description: "The perfect blend!",
    scheme: "professional",
    category: "hero",
    cssClass: "mesh-professional-singularity",
    style: {
      background: `
        radial-gradient(circle at 60% 40%, #f97316 0%, transparent 45%),
        radial-gradient(circle at 40% 60%, #7c3aed 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, #fb923c 0%, transparent 40%),
        radial-gradient(circle at 20% 80%, #4338ca 0%, transparent 45%),
        radial-gradient(circle at 50% 50%, #6b7280 0%, transparent 35%),
        radial-gradient(circle at 90% 90%, #ea580c 0%, transparent 50%),
        linear-gradient(135deg, #1e1b4b 0%, #7c2d12 50%, #312e81 100%)
      `,
      filter: "blur(1.5px)",
    },
  },
];

// Black Color Scheme - Professional Black Collection (41-50)
export const blackGradients: GradientConfig[] = [
  {
    id: 41,
    name: "Matte Black",
    description: "Pure matte finish, no shine",
    scheme: "black",
    category: "subtle",
    cssClass: "mesh-black-matte",
    style: {
      background: `
        radial-gradient(circle at 30% 30%, #1f2937 0%, transparent 70%),
        radial-gradient(circle at 70% 70%, #111827 0%, transparent 60%),
        linear-gradient(135deg, #000000 0%, #1f2937 100%)
      `,
      filter: "blur(0.5px)",
    },
  },
  {
    id: 42,
    name: "Glossy Black",
    description: "Shiny, reflective surface",
    scheme: "black",
    category: "premium",
    cssClass: "mesh-black-glossy",
    style: {
      background: `
        radial-gradient(ellipse at 40% 20%, #4b5563 0%, transparent 50%),
        radial-gradient(ellipse at 80% 80%, #374151 0%, transparent 60%),
        radial-gradient(circle at 60% 60%, #6b7280 0%, transparent 40%),
        linear-gradient(135deg, #000000 0%, #111827 100%)
      `,
      filter: "blur(1px)",
    },
  },
  {
    id: 43,
    name: "Carbon Fiber",
    description: "Textured carbon weave pattern",
    scheme: "black",
    category: "texture",
    cssClass: "mesh-black-carbon",
    style: {
      background: `
        radial-gradient(circle at 20% 20%, #374151 0%, transparent 30%),
        radial-gradient(circle at 80% 20%, #1f2937 0%, transparent 30%),
        radial-gradient(circle at 20% 80%, #1f2937 0%, transparent 30%),
        radial-gradient(circle at 80% 80%, #374151 0%, transparent 30%),
        radial-gradient(circle at 50% 50%, #111827 0%, transparent 40%),
        linear-gradient(45deg, #000000 0%, #1f2937 50%, #000000 100%)
      `,
      filter: "blur(0.8px)",
    },
  },
  {
    id: 44,
    name: "Metallic Black",
    description: "Brushed metal finish",
    scheme: "black",
    category: "corporate",
    cssClass: "mesh-black-metallic",
    style: {
      background: `
        linear-gradient(90deg, #374151 0%, #1f2937 10%, #4b5563 20%, #111827 30%, #374151 40%, #1f2937 50%, #4b5563 60%, #111827 70%, #374151 80%, #1f2937 90%, #4b5563 100%),
        linear-gradient(135deg, #000000 0%, #1f2937 100%)
      `,
      filter: "blur(1.5px)",
    },
  },
  {
    id: 45,
    name: "Soft Shadow",
    description: "Gentle, diffused shadow effect",
    scheme: "black",
    category: "subtle",
    cssClass: "mesh-black-shadow",
    style: {
      background: `
        radial-gradient(ellipse at 50% 0%, #4b5563 0%, transparent 70%),
        radial-gradient(ellipse at 0% 50%, #374151 0%, transparent 70%),
        radial-gradient(ellipse at 100% 50%, #374151 0%, transparent 70%),
        radial-gradient(ellipse at 50% 100%, #4b5563 0%, transparent 70%),
        linear-gradient(135deg, #111827 0%, #000000 100%)
      `,
      filter: "blur(2px)",
    },
  },
  {
    id: 46,
    name: "Deep Space",
    description: "Cosmic depth with subtle stars",
    scheme: "black",
    category: "hero",
    cssClass: "mesh-black-space",
    style: {
      background: `
        radial-gradient(circle at 15% 25%, #d1d5db 0%, transparent 2%),
        radial-gradient(circle at 85% 15%, #e5e7eb 0%, transparent 1.5%),
        radial-gradient(circle at 25% 85%, #f3f4f6 0%, transparent 1%),
        radial-gradient(circle at 75% 75%, #d1d5db 0%, transparent 2%),
        radial-gradient(circle at 90% 60%, #e5e7eb 0%, transparent 1.2%),
        radial-gradient(circle at 10% 70%, #f9fafb 0%, transparent 0.8%),
        linear-gradient(135deg, #000000 0%, #111827 100%)
      `,
      filter: "blur(0.2px)",
    },
  },
  {
    id: 47,
    name: "Charcoal Gradient",
    description: "Rich charcoal with soft transitions",
    scheme: "black",
    category: "texture",
    cssClass: "mesh-black-charcoal",
    style: {
      background: `
        radial-gradient(circle at 30% 70%, #374151 0%, transparent 60%),
        radial-gradient(circle at 70% 30%, #4b5563 0%, transparent 50%),
        radial-gradient(circle at 50% 50%, #1f2937 0%, transparent 70%),
        linear-gradient(135deg, #1f2937 0%, #000000 50%, #111827 100%)
      `,
      filter: "blur(1.2px)",
    },
  },
  {
    id: 48,
    name: "Midnight Silk",
    description: "Luxurious silk texture",
    scheme: "black",
    category: "luxury",
    cssClass: "mesh-black-silk",
    style: {
      background: `
        radial-gradient(ellipse at 20% 40%, #6b7280 0%, transparent 60%),
        radial-gradient(ellipse at 80% 60%, #9ca3af 0%, transparent 50%),
        radial-gradient(ellipse at 40% 80%, #4b5563 0%, transparent 70%),
        radial-gradient(ellipse at 60% 20%, #6b7280 0%, transparent 55%),
        linear-gradient(45deg, #000000 0%, #1f2937 100%)
      `,
      filter: "blur(2.5px)",
    },
  },
  {
    id: 49,
    name: "Obsidian Glass",
    description: "Volcanic glass with reflections",
    scheme: "black",
    category: "premium",
    cssClass: "mesh-black-obsidian",
    style: {
      background: `
        radial-gradient(circle at 25% 25%, #f3f4f6 0%, transparent 15%),
        radial-gradient(circle at 75% 35%, #e5e7eb 0%, transparent 20%),
        radial-gradient(circle at 45% 75%, #d1d5db 0%, transparent 18%),
        radial-gradient(circle at 80% 80%, #f9fafb 0%, transparent 12%),
        radial-gradient(circle at 60% 40%, #374151 0%, transparent 50%),
        linear-gradient(135deg, #000000 0%, #111827 100%)
      `,
      filter: "blur(1px)",
    },
  },
  {
    id: 50,
    name: "Velvet Black",
    description: "Rich, luxurious velvet texture",
    scheme: "black",
    category: "luxury",
    cssClass: "mesh-black-velvet",
    style: {
      background: `
        radial-gradient(circle at 40% 60%, #1f2937 0%, transparent 80%),
        radial-gradient(circle at 70% 30%, #374151 0%, transparent 70%),
        radial-gradient(circle at 20% 80%, #111827 0%, transparent 75%),
        radial-gradient(circle at 90% 20%, #1f2937 0%, transparent 65%),
        radial-gradient(circle at 50% 50%, #4b5563 0%, transparent 90%),
        linear-gradient(135deg, #000000 0%, #1f2937 50%, #000000 100%)
      `,
      filter: "blur(3px)",
    },
  },
];

// Combined collections
export const allGradients = [
  ...adventureGradients,
  ...professionalGradients,
  ...blackGradients,
];

// Helper functions
export const getGradientsByScheme = (scheme: ColorScheme): GradientConfig[] => {
  return allGradients.filter((gradient) => gradient.scheme === scheme);
};

export const getGradientsByCategory = (
  category: GradientCategory
): GradientConfig[] => {
  return allGradients.filter((gradient) => gradient.category === category);
};

export const getGradientById = (id: number): GradientConfig | undefined => {
  return allGradients.find((gradient) => gradient.id === id);
};

export const getGradientByClass = (
  cssClass: string
): GradientConfig | undefined => {
  return allGradients.find((gradient) => gradient.cssClass === cssClass);
};

// Quick access for current icon system (backward compatibility)
export const meshGradients = {
  // Adventure scheme icons
  "mesh-icon-blue": adventureGradients[0], // Deep Blue Mesh
  "mesh-icon-orange": adventureGradients[2], // Orange Dominant
  "mesh-icon-mixed": adventureGradients[1], // Blue-Orange Blend

  // Professional scheme icons
  "mesh-professional-blue": professionalGradients[0], // Deep Space
  "mesh-professional-grey": professionalGradients[2], // Steel Mind
  "mesh-professional-mixed": professionalGradients[7], // AI Singularity

  // Black scheme icons
  "mesh-black-matte": blackGradients[0], // Matte Black
  "mesh-black-glossy": blackGradients[1], // Glossy Black
  "mesh-black-carbon": blackGradients[2], // Carbon Fiber
  "mesh-black-space": blackGradients[5], // Deep Space

  // Hero backgrounds
  "mesh-hero-adventure": adventureGradients[9], // Treasure Glow
  "mesh-hero-professional": professionalGradients[0], // Deep Space
  "mesh-hero-black": blackGradients[5], // Deep Space

  // Subtle backgrounds
  "mesh-subtle-adventure": adventureGradients[8], // Midnight Fire
  "mesh-subtle-professional": professionalGradients[3], // Quantum Field
  "mesh-subtle-black": blackGradients[0], // Matte Black
};

// Color palette definitions
export const colorPalettes = {
  adventure: {
    primary: {
      blue: ["#1e40af", "#2563eb", "#3b82f6"],
      orange: ["#ea580c", "#f97316", "#fb923c"],
    },
    accent: {
      darkBlue: ["#1e1b4b", "#1e3a8a", "#312e81"],
      darkOrange: ["#7c2d12", "#92400e", "#431407"],
    },
  },
  professional: {
    primary: {
      purple: ["#312e81", "#4338ca", "#7c3aed"],
      grey: ["#374151", "#4b5563", "#6b7280"],
    },
    accent: {
      darkPurple: ["#1e1b4b", "#1f2937", "#111827"],
      lightGrey: ["#78716c", "#44403c", "#1c1917"],
    },
  },
  black: {
    primary: {
      black: ["#000000", "#111827", "#1f2937"],
      grey: ["#374151", "#4b5563", "#6b7280"],
    },
    accent: {
      lightGrey: ["#9ca3af", "#d1d5db", "#e5e7eb"],
      white: ["#f3f4f6", "#f9fafb", "#ffffff"],
    },
  },
};

export default {
  adventureGradients,
  professionalGradients,
  blackGradients,
  allGradients,
  meshGradients,
  colorPalettes,
  getGradientsByScheme,
  getGradientsByCategory,
  getGradientById,
  getGradientByClass,
};
