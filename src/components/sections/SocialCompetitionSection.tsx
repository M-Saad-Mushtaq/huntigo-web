import React from "react";
import { Users, Trophy, Heart, Share2 } from "lucide-react";
import GlobalLeaderboard from "../dashboard/GlobalLeaderboard";

const SocialCompetitionSection = () => {
  const features = [
    {
      icon: Users,
      title: "Team Hunts",
      description:
        "Join friends for collaborative treasure hunts and share the rewards",
      meshClass: "mesh-icon-blue",
    },
    {
      icon: Trophy,
      title: "Global Rankings",
      description: "Compete with hunters worldwide and see where you rank",
      meshClass: "mesh-icon-orange",
    },
    {
      icon: Heart,
      title: "Friend Challenges",
      description:
        "Challenge friends to beat your high scores and treasure counts",
      meshClass: "mesh-icon-mixed",
    },
    {
      icon: Share2,
      title: "Social Sharing",
      description: "Share your epic finds and rare treasures on social media",
      meshClass: "mesh-icon-blue",
    },
  ];

  const leaderboard = [
    { rank: 1, name: "TreasureKing", score: "15,420", badge: "👑" },
    { rank: 2, name: "AR_Hunter_Pro", score: "14,890", badge: "🥈" },
    { rank: 3, name: "CouponMaster", score: "13,750", badge: "🥉" },
    { rank: 4, name: "You", score: "12,340", badge: "🔥" },
    { rank: 5, name: "ShopExplorer", score: "11,920", badge: "⭐" },
  ];

  return (
    <section className="w-full py-8 sm:py-12 bg-white" id="leaderboard">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header with badge and line */}
        <div className="flex items-center gap-4 mb-8 sm:mb-12">
          <div className="pulse-chip">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
              08
            </span>
            <span>Social & Competition</span>
          </div>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Features */}
          <div className="animate-on-scroll opacity-0">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-gray-900 mb-6">
              Hunt Together,{" "}
              <span className="text-pulse-500">Win Together</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Make treasure hunting a social experience. Connect with friends,
              compete in global leaderboards, and share your greatest
              discoveries with the Huntigo community.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div
                      className={`w-10 h-10 ${feature.meshClass} rounded-lg flex items-center justify-center shadow-md`}
                    >
                      <feature.icon className="w-5 h-5 text-white drop-shadow-sm" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Leaderboard */}
          {/* <div className="animate-on-scroll opacity-0">
            <div className="bg-gradient-to-br from-pulse-50 to-orange-50 rounded-3xl p-8">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-gray-900">
                    Global Leaderboard
                  </h3>
                  <div className="text-xs text-gray-500">This Week</div>
                </div>

                <div className="space-y-3">
                  {leaderboard.map((player, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                        player.name === "You"
                          ? "bg-pulse-100 border-2 border-pulse-300"
                          : "bg-gray-50 hover:bg-gray-100"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                            player.rank === 1
                              ? "bg-yellow-400 text-yellow-900"
                              : player.rank === 2
                              ? "bg-gray-300 text-gray-800"
                              : player.rank === 3
                              ? "bg-orange-400 text-orange-900"
                              : "bg-gray-200 text-gray-700"
                          }`}
                        >
                          {player.rank}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">
                            {player.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {player.score} XP
                          </div>
                        </div>
                      </div>
                      <div className="text-lg">{player.badge}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 text-center">
                  <button className="text-pulse-500 hover:text-pulse-600 text-sm font-medium">
                    View Full Leaderboard →
                  </button>
                </div>
              </div>
            </div>
          </div> */}
          <GlobalLeaderboard />
        </div>
      </div>
    </section>
  );
};

export default SocialCompetitionSection;
