import React, { useState } from "react";
import {
  Check,
  X,
  Star,
  Crown,
  Zap,
  Shield,
  Users,
  Target,
  ArrowRight,
  Sparkles,
  Gift,
  Trophy,
  Heart,
  DollarSign,
} from "lucide-react";

const PricingCards = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);

  const pricingPlans = [
    {
      id: "explorer",
      name: "Explorer",
      description: "Perfect for casual treasure hunters",
      icon: Target,
      gradient: "bg-mesh-adventure-deep-blue",
      popular: false,
      pricing: {
        monthly: { price: 0, label: "Free" },
        yearly: { price: 0, label: "Free" },
      },
      features: [
        { name: "Basic AR Detection", included: true },
        { name: "Local Treasure Hunts", included: true },
        { name: "Community Access", included: true },
        { name: "Basic Rewards", included: true },
        { name: "Premium Locations", included: false },
        { name: "Advanced Analytics", included: false },
        { name: "Priority Support", included: false },
        { name: "Custom Hunts", included: false },
      ],
      cta: "Start Free",
      limits: {
        hunts: "5 per day",
        locations: "Local only",
        rewards: "Basic rarity",
      },
    },
    {
      id: "adventurer",
      name: "Adventurer",
      description: "For serious treasure hunters",
      icon: Zap,
      gradient: "bg-mesh-adventure-treasure-glow",
      popular: true,
      pricing: {
        monthly: { price: 9.99, label: "$9.99/mo" },
        yearly: { price: 99.99, label: "$99.99/yr", save: "17%" },
      },
      features: [
        { name: "Advanced AR Detection", included: true },
        { name: "Global Treasure Hunts", included: true },
        { name: "Premium Community", included: true },
        { name: "Enhanced Rewards", included: true },
        { name: "Premium Locations", included: true },
        { name: "Basic Analytics", included: true },
        { name: "Priority Support", included: false },
        { name: "Custom Hunts", included: false },
      ],
      cta: "Start Adventure",
      limits: {
        hunts: "Unlimited",
        locations: "Global access",
        rewards: "Premium rarity",
      },
    },
    {
      id: "legend",
      name: "Legend",
      description: "For treasure hunting masters",
      icon: Crown,
      gradient: "bg-mesh-professional-singularity",
      popular: false,
      pricing: {
        monthly: { price: 19.99, label: "$19.99/mo" },
        yearly: { price: 199.99, label: "$199.99/yr", save: "17%" },
      },
      features: [
        { name: "AI-Powered Detection", included: true },
        { name: "Exclusive Treasure Hunts", included: true },
        { name: "VIP Community Access", included: true },
        { name: "Maximum Rewards", included: true },
        { name: "All Premium Locations", included: true },
        { name: "Advanced Analytics", included: true },
        { name: "Priority Support", included: true },
        { name: "Custom Hunts", included: true },
      ],
      cta: "Become Legend",
      limits: {
        hunts: "Unlimited + Exclusive",
        locations: "Global + VIP",
        rewards: "Maximum rarity",
      },
    },
  ];

  const enterpriseFeatures = [
    "Custom branded experience",
    "Dedicated account manager",
    "Advanced merchant dashboard",
    "API access and integrations",
    "Custom treasure hunt creation",
    "Advanced analytics and reporting",
    "White-label solution available",
    "24/7 premium support",
  ];

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-pulse-100 text-pulse-600 rounded-full text-sm font-medium mb-4">
            <DollarSign className="w-4 h-4" />
            Pricing Plans
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Choose Your Adventure
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Flexible pricing plans designed for every type of treasure hunter,
            from casual explorers to legendary masters
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                billingCycle === "monthly"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                billingCycle === "yearly"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Yearly
              <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {pricingPlans.map((plan) => {
            const IconComponent = plan.icon;
            const isHovered = hoveredPlan === plan.id;
            const pricing = plan.pricing[billingCycle];

            return (
              <div
                key={plan.id}
                className={`relative bg-white rounded-3xl p-8 shadow-sm border-2 transition-all duration-300 ${
                  plan.popular
                    ? "border-pulse-500 scale-105 shadow-lg"
                    : "border-gray-200 hover:border-gray-300 hover:shadow-lg"
                } ${isHovered ? "scale-105 shadow-xl" : ""}`}
                onMouseEnter={() => setHoveredPlan(plan.id)}
                onMouseLeave={() => setHoveredPlan(null)}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-mesh-adventure-treasure-glow px-6 py-2 rounded-full flex items-center gap-2">
                      <Star className="w-4 h-4 text-white" />
                      <span className="text-white font-bold text-sm">
                        Most Popular
                      </span>
                    </div>
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-8">
                  <div
                    className={`w-16 h-16 ${
                      plan.gradient
                    } rounded-2xl flex items-center justify-center mx-auto mb-4 ${
                      isHovered ? "scale-110" : ""
                    } transition-transform duration-300`}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>

                  {/* Pricing */}
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-gray-900 mb-2">
                      {pricing.price === 0 ? (
                        <span>Free</span>
                      ) : (
                        <span>${pricing.price}</span>
                      )}
                    </div>
                    {pricing.price > 0 && (
                      <div className="text-gray-600">
                        {billingCycle === "monthly" ? "per month" : "per year"}
                        {pricing.save && (
                          <span className="ml-2 text-green-600 font-medium">
                            Save {pricing.save}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  <button
                    className={`w-full py-3 rounded-xl font-bold transition-all duration-300 ${
                      plan.popular
                        ? `${plan.gradient} text-white hover:shadow-lg hover:scale-105`
                        : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                    }`}
                  >
                    <span className="flex items-center justify-center gap-2">
                      {plan.cta}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>

                {/* Features List */}
                <div className="space-y-4 mb-8">
                  <h4 className="font-semibold text-gray-900">
                    Features included:
                  </h4>
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-gray-300 flex-shrink-0" />
                      )}
                      <span
                        className={`text-sm ${
                          feature.included ? "text-gray-700" : "text-gray-400"
                        }`}
                      >
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Plan Limits */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Plan Limits:
                  </h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>• Daily Hunts: {plan.limits.hunts}</div>
                    <div>• Locations: {plan.limits.locations}</div>
                    <div>• Rewards: {plan.limits.rewards}</div>
                  </div>
                </div>

                {/* Hover Effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 ${
                    isHovered ? "opacity-100" : ""
                  } transition-opacity duration-300 rounded-3xl pointer-events-none`}
                ></div>
              </div>
            );
          })}
        </div>

        {/* Enterprise Section */}
        <div className="bg-white rounded-3xl p-8 shadow-sm mb-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-mesh-black-obsidian rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900">Enterprise</h3>
              </div>

              <p className="text-lg text-gray-600 mb-6">
                Custom solutions for businesses, organizations, and large-scale
                treasure hunt operations.
              </p>

              <div className="grid md:grid-cols-2 gap-3 mb-8">
                {enterpriseFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <button className="bg-mesh-black-obsidian text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg hover:scale-105 transition-all duration-300">
                Contact Sales
              </button>
            </div>

            <div className="relative">
              <div className="bg-mesh-professional-singularity rounded-2xl p-8 text-white">
                <div className="text-center">
                  <Trophy className="w-16 h-16 mx-auto mb-4" />
                  <h4 className="text-2xl font-bold mb-4">Custom Pricing</h4>
                  <p className="text-white/90 mb-6">
                    Tailored solutions with volume discounts, custom features,
                    and dedicated support.
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">500+</div>
                      <div className="text-sm text-white/80">
                        Enterprise Clients
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">99.9%</div>
                      <div className="text-sm text-white/80">Uptime SLA</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-50 rounded-3xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Frequently Asked Questions
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                question: "Can I switch plans anytime?",
                answer:
                  "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.",
              },
              {
                question: "Is there a free trial?",
                answer:
                  "The Explorer plan is completely free forever. Premium plans offer a 14-day free trial.",
              },
              {
                question: "What payment methods do you accept?",
                answer:
                  "We accept all major credit cards, PayPal, and bank transfers for enterprise accounts.",
              },
              {
                question: "Do you offer refunds?",
                answer:
                  "Yes, we offer a 30-day money-back guarantee for all paid plans, no questions asked.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-2">{faq.question}</h4>
                <p className="text-gray-600 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-mesh-adventure-treasure-glow text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <Gift className="w-6 h-6" />
            <span>Start Your Free Adventure Today</span>
            <Sparkles className="w-6 h-6" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingCards;
