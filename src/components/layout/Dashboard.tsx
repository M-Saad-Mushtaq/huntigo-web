import React, { useState } from "react";
import { cn } from "@/lib/utils";
import DashboardHeader from "./DashboardHeader";
import DashboardSidebar from "./DashboardSidebar";

interface DashboardProps {
  children: React.ReactNode;
}

const Dashboard = ({ children }: DashboardProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-pulse-50/20">
      {/* Sidebar */}
      <DashboardSidebar isCollapsed={isCollapsed} />

      {/* Header */}
      <DashboardHeader
        isCollapsed={isCollapsed}
        onToggleCollapse={toggleCollapse}
      />

      {/* Main Content */}
      <main
        className={cn(
          "transition-all duration-300 p-6",
          isCollapsed ? "ml-0" : "ml-64"
        )}
      >
        {children}
      </main>
    </div>
  );
};

export default Dashboard;
