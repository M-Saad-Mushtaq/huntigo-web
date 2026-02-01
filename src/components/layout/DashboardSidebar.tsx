import React from "react";
import { cn } from "@/lib/utils";
import {
  BarChart,
  MapPin,
  Target,
  TrendingUp,
  Settings,
  Store,
  Building2,
  Tag,
  Star,
} from "lucide-react";
import { useLocation, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

interface DashboardSidebarProps {
  isCollapsed: boolean;
}

const DashboardSidebar = ({ isCollapsed }: DashboardSidebarProps) => {
  const location = useLocation();
  const currentPath = location.pathname;
  const { isAdmin } = useAuth();

  const navigationItems: Array<{
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    path: string;
    adminOnly?: boolean;
  }> = [
    { id: "overview", label: "Overview", icon: BarChart, path: "/dashboard" },
    {
      id: "merchants",
      label: "Merchants",
      icon: Store,
      path: "/dashboard/merchants",
      adminOnly: true, // Mark as admin-only
    },
    {
      id: "campaigns",
      label: "Campaigns",
      icon: Target,
      path: "/dashboard/campaigns",
    },
    {
      id: "brands",
      label: "Brands",
      icon: Building2,
      path: "/dashboard/brands",
    },
    {
      id: "coupons",
      label: "Coupons",
      icon: Tag,
      path: "/dashboard/coupons",
    },
    {
      id: "treasures",
      label: "Treasures",
      icon: Star,
      path: "/dashboard/treasures",
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: TrendingUp,
      path: "/dashboard/analytics",
    },
    {
      id: "locations",
      label: "Locations",
      icon: MapPin,
      path: "/dashboard/locations",
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      path: "/dashboard/settings",
    },
  ];

  return (
    <aside
      className={cn(
        "bg-white/70 backdrop-blur-sm border-r border-white/20 h-screen transition-all duration-300 fixed left-0 top-0 z-40",
        isCollapsed ? "w-0 -translate-x-full" : "w-64"
      )}
    >
      {!isCollapsed && (
        <>
          {/* Logo Section */}
          <div className="p-6 border-b border-white/20">
            <div>
              <h1 className="text-2xl font-bold font-display text-gray-900">
                Huntigo<span className="text-pulse-500">. </span>
              </h1>
              <p className="text-sm font-sans text-gray-600 mt-1">
                Campaign & Analytics Portal
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-4">
            <div className="space-y-2">
              {navigationItems
                .filter(item => !item.adminOnly || isAdmin)
                .map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    className={cn(
                      "w-full flex items-center px-4 py-3 space-x-3 rounded-xl transition-all duration-200",
                      isActive
                        ? "bg-pulse-500 text-white shadow-lg"
                        : "text-gray-700 hover:bg-white/50 hover:shadow-md"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium font-sans">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        </>
      )}
    </aside>
  );
};

export default DashboardSidebar;
