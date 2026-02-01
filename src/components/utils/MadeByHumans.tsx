import React from "react";
import { Badge } from "./ui/badge";

const MadeByHumans = () => {
  return (
    <section id="made-by-humans" className="w-full py-0 m-0">
      <div className="section-container opacity-0 animate-on-scroll pb-0 mb-0">
        <div className="w-full rounded-t-2xl sm:rounded-t-3xl overflow-hidden relative mt-6 sm:mt-8">
          <div
            className="bg-no-repeat bg-cover bg-center p-4 sm:p-5 min-h-[250px] sm:min-h-[350px] flex flex-col justify-between"
            style={{
              backgroundImage: "url('/background-section3.png')",
            }}
          >
            <div className="flex items-center text-white">
              <span className="font-bold font-brockmann text-3xl text-white">
                Crafted by Treasure Hunters
              </span>
            </div>

            <div
              style={{
                overflow: "hidden",
                maxHeight: "80px",
                marginTop: "40px",
              }}
            >
              <h2
                style={{
                  marginBottom: "-30px",
                  padding: "0px 0px 100px",
                }}
                className="sm:text-5xl font-playfair text-white italic mt-0 mx-0 font-thin text-6xl md:text-7xl py-0 px-0 text-center lg:text-7xl"
              >
                The hunt is on!
              </h2>
            </div>
          </div>
        </div>

        {/* Additional context section
        <div className="bg-white py-8 sm:py-12">
          <div className="text-center max-w-3xl mx-auto px-4">
            <p className="text-lg text-gray-700 mb-6">
              Every treasure hunt, every AR experience, and every merchant
              partnership is thoughtfully designed by our team of adventure
              enthusiasts and local business advocates.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-pulse-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-pulse-600 text-xl">🎯</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Human-Curated Hunts
                </h3>
                <p className="text-sm text-gray-600">
                  Each treasure hunt is carefully crafted to showcase the best
                  of your local community
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-pulse-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-pulse-600 text-xl">🤝</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Local Partnerships
                </h3>
                <p className="text-sm text-gray-600">
                  We work directly with merchants to create meaningful
                  connections with customers
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-pulse-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-pulse-600 text-xl">✨</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Magical Experiences
                </h3>
                <p className="text-sm text-gray-600">
                  Advanced AR technology meets human creativity to create
                  unforgettable moments
                </p>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default MadeByHumans;
