import React from "react";
import { Trophy, Medal, Award, Flame, Star, ArrowRight } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  username: string;
  xp: number;
  isCurrentUser?: boolean;
}

const GlobalLeaderboard = () => {
  const leaderboardData: LeaderboardEntry[] = [
    { rank: 1, username: "TreasureKing", xp: 15420 },
    { rank: 2, username: "AR_Hunter_Pro", xp: 14890 },
    { rank: 3, username: "CouponMaster", xp: 13750 },
    { rank: 4, username: "You", xp: 12340, isCurrentUser: true },
    { rank: 5, username: "ShopExplorer", xp: 11920 },
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-4 h-4 text-yellow-600" />;
      case 2:
        return <Medal className="w-4 h-4 text-gray-500" />;
      case 3:
        return <Award className="w-4 h-4 text-amber-700" />;
      case 4:
        return <Flame className="w-4 h-4 text-orange-500" />;
      default:
        return <Star className="w-4 h-4 text-blue-500" />;
    }
  };

  const getRankBadgeStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-b from-yellow-400 via-yellow-500 to-yellow-600 text-yellow-900 shadow-md border border-yellow-300";
      case 2:
        return "bg-gradient-to-b from-gray-300 via-gray-400 to-gray-500 text-gray-800 shadow-md border border-gray-200";
      case 3:
        return "bg-gradient-to-b from-amber-500 via-amber-600 to-amber-700 text-amber-900 shadow-md border border-amber-400";
      default:
        return "bg-gray-200 text-gray-700";
    }
  };

  return (
    <div className="animate-on-scroll opacity-0">
      <div className="bg-gradient-to-br from-pulse-50 to-orange-50 rounded-3xl p-8">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Global Leaderboard
            </h3>
            <div className="text-xs text-gray-500">This Week</div>
          </div>

          <div className="space-y-3">
            {leaderboardData.map((entry) => (
              <div
                key={entry.rank}
                className={`flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                  entry.isCurrentUser
                    ? "bg-pulse-100 border-2 border-pulse-300"
                    : "bg-gray-50 hover:bg-gray-100"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${getRankBadgeStyle(
                      entry.rank
                    )}`}
                  >
                    {entry.rank}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      {entry.username}
                    </div>
                    <div className="text-xs text-gray-500">
                      {entry.xp.toLocaleString()} XP
                    </div>
                  </div>
                </div>
                <div className="text-lg">{getRankIcon(entry.rank)}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <button className="inline-flex items-center space-x-1 text-pulse-500 hover:text-pulse-600 text-sm font-medium transition-colors duration-200">
              <span>View Full Leaderboard</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalLeaderboard;
