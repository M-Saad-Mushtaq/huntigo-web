import React from "react";
import { MapPin, Store, Coffee, ShoppingBag } from "lucide-react";

const LocationPartnersSection = () => {
  const partners = [
    {
      name: "MegaMall Central",
      type: "Shopping Mall",
      treasures: 45,
      image:
        "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=400&h=250&fit=crop",
    },
    {
      name: "Downtown Food Court",
      type: "Food & Dining",
      treasures: 28,
      image:
        "https://images.unsplash.com/photo-1562159278-1253a58da141?w=400&h=250&fit=crop",
    },
    {
      name: "Fashion District",
      type: "Retail Stores",
      treasures: 62,
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=250&fit=crop",
    },
    {
      name: "Tech Plaza",
      type: "Electronics",
      treasures: 33,
      image:
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=250&fit=crop",
    },
  ];

  const stats = [
    {
      icon: Store,
      value: "500+",
      label: "Partner Locations",
      meshClass: "bg-mesh-black-matte",
    },
    {
      icon: MapPin,
      value: "50",
      label: "Cities Covered",
      meshClass: "bg-mesh-black-matte",
    },
    {
      icon: Coffee,
      value: "1000+",
      label: "Active Treasures",
      meshClass: "bg-mesh-black-matte",
    },
    {
      icon: ShoppingBag,
      value: "10K+",
      label: "Deals Available",
      meshClass: "bg-mesh-black-matte",
    },
  ];

  return (
    <section className="w-full py-8 sm:py-12 bg-gray-50" id="locations">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header with badge and line */}
        <div className="flex items-center gap-4 mb-8 sm:mb-12">
          <div className="pulse-chip">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
              07
            </span>
            <span>Partner Locations</span>
          </div>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-gray-900 mb-6">
            Hunt At <span className="text-pulse-500">Amazing Locations</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover treasures at premier shopping destinations, malls, and
            retail stores. Our growing network of partners ensures you always
            have exciting places to explore.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12 animate-on-scroll opacity-0">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div
                className={`w-12 h-12 ${stat.meshClass} rounded-xl flex items-center justify-center mx-auto mb-3 shadow-md`}
              >
                <stat.icon className="w-6 h-6 text-white drop-shadow-sm" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Partner Locations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-on-scroll opacity-0">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden hover-lift"
            >
              <div className="relative">
                <img
                  src={partner.image}
                  alt={partner.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
                  <span className="text-xs font-medium text-pulse-600">
                    {partner.treasures} treasures
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-1">
                  {partner.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3">{partner.type}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    Active hunts available
                  </span>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="button-secondary mr-4">View All Locations</button>
          <button className="button-primary">Start Hunting Near Me</button>
        </div>
      </div>
    </section>
  );
};

export default LocationPartnersSection;
