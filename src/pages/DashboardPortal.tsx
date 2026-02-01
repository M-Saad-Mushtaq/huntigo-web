import React from "react";
import Dashboard from "@/components/layout/Dashboard";
import { Outlet } from "react-router-dom";
import ProtectedRoute from "@/components/ProtectedRoute";

const DashboardPortal = () => {
  return (
    <ProtectedRoute>
      <Dashboard>
        <Outlet />
      </Dashboard>
    </ProtectedRoute>
  );
};

export default DashboardPortal;
