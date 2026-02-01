import React from "react";
import {
  Bell,
  Menu,
  PanelLeft,
  X,
  Settings,
  HelpCircle,
  LogOut,
  User,
  Check,
  Clock,
  AlertCircle,
  Star,
  Trophy,
  Gift,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { supabase } from "../../../server/lib/supabase.js";
import { useNavigate } from "react-router-dom";

interface DashboardHeaderProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

// Mock notification data
const notifications = [
  {
    id: 1,
    type: "treasure",
    title: "New Treasure Found!",
    message: "Golden Coffee Cup was discovered by @hunter_mike",
    time: "2 min ago",
    read: false,
    icon: Trophy,
    color: "text-orange-500",
  },
  {
    id: 2,
    type: "campaign",
    title: "Campaign Performance",
    message: "Downtown Hunt exceeded 100 participants",
    time: "15 min ago",
    read: false,
    icon: Star,
    color: "text-blue-500",
  },
  {
    id: 3,
    type: "reward",
    title: "Reward Claimed",
    message: "Epic coupon redeemed at Starbucks",
    time: "1 hour ago",
    read: true,
    icon: Gift,
    color: "text-green-500",
  },
  {
    id: 4,
    type: "system",
    title: "System Update",
    message: "New AR features are now available",
    time: "3 hours ago",
    read: true,
    icon: AlertCircle,
    color: "text-purple-500",
  },
];

const DashboardHeader = ({
  isCollapsed,
  onToggleCollapse,
}: DashboardHeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      navigate("/");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  // Get page name from current path
  const getPageName = (pathname: string) => {
    const segments = pathname.split("/").filter(Boolean);
    const lastSegment = segments[segments.length - 1];

    switch (lastSegment) {
      case "dashboard":
        return "Overview";
      case "merchants":
        return "Merchants";
      case "brands":
        return "Brands";
      case "coupons":
        return "Coupons";
      case "treasures":
        return "Treasures";
      case "campaigns":
        return "Campaigns";
      case "analytics":
        return "Analytics";
      case "locations":
        return "Locations";
      case "settings":
        return "Settings";
      default:
        return "Dashboard";
    }
  };

  const pageName = getPageName(location.pathname);

  return (
    <header
      className={cn(
        "bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-30 transition-all duration-300",
        isCollapsed ? "ml-0" : "ml-64"
      )}
    >
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Collapse Toggle Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleCollapse}
              className="p-2 hover:bg-white/50"
            >
              <PanelLeft className="w-5 h-5 text-gray-600" />
            </Button>

            {/* Page Name */}
            <div>
              <h1 className="text-2xl font-bold font-display text-gray-900">
                {pageName}
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Notifications Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="glass-card border-0 relative"
                >
                  <Bell className="w-4 h-4 mr-2" />
                  Notifications
                  {unreadCount > 0 && (
                    <Badge
                      variant="destructive"
                      className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                    >
                      {unreadCount}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel className="flex items-center justify-between">
                  <span>Notifications</span>
                  {unreadCount > 0 && (
                    <Badge variant="secondary" className="text-xs">
                      {unreadCount} new
                    </Badge>
                  )}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => {
                    const IconComponent = notification.icon;
                    return (
                      <DropdownMenuItem
                        key={notification.id}
                        className="p-4 cursor-pointer"
                      >
                        <div className="flex items-start space-x-3 w-full">
                          <div
                            className={`p-2 rounded-full bg-gray-100 ${notification.color}`}
                          >
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p
                                className={`text-sm font-medium ${
                                  !notification.read
                                    ? "text-gray-900"
                                    : "text-gray-600"
                                }`}
                              >
                                {notification.title}
                              </p>
                              {!notification.read && (
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                              {notification.message}
                            </p>
                            <div className="flex items-center mt-2 text-xs text-gray-400">
                              <Clock className="w-3 h-3 mr-1" />
                              {notification.time}
                            </div>
                          </div>
                        </div>
                      </DropdownMenuItem>
                    );
                  })}
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-center text-sm text-blue-600 cursor-pointer">
                  View all notifications
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-10 w-10 rounded-full p-0 hover:bg-white/50 transition-colors"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-pulse-500 to-pulse-600 rounded-full flex items-center justify-center shadow-lg">
                    <User className="w-5 h-5 text-white" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-64 glass-card border-0 shadow-xl"
              >
                <DropdownMenuLabel className="font-normal p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-pulse-500 to-pulse-600 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-semibold font-display text-gray-900">
                        John Merchant
                      </p>
                      <p className="text-xs font-sans text-gray-500">
                        john@huntigo.com
                      </p>
                      <div className="flex items-center mt-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        <span className="text-xs font-sans text-green-600">
                          Active
                        </span>
                      </div>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer p-3 hover:bg-gray-50 transition-colors">
                  <User className="mr-3 h-4 w-4 text-gray-500" />
                  <span className="font-sans">Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer p-3 hover:bg-gray-50 transition-colors">
                  <Settings className="mr-3 h-4 w-4 text-gray-500" />
                  <span className="font-sans">Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer p-3 hover:bg-gray-50 transition-colors">
                  <HelpCircle className="mr-3 h-4 w-4 text-gray-500" />
                  <span className="font-sans">Help & Support</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer p-3 text-red-600 hover:bg-red-50 transition-colors">
                  <LogOut className="mr-3 h-4 w-4" />
                  <span className="font-sans" onClick={handleLogout}>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
