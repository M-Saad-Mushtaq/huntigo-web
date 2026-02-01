import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import DashboardPortal from "./pages/DashboardPortal";
import MeshGradientShowcase from "./components/showcase/MeshGradientShowcase";
import CustomUIShowcase from "./pages/CustomUIShowcase";
import DashboardLayout from "./components/layout/Dashboard";
import DashboardOverview from "./pages/dashboard/Overview";
import DashboardCampaigns from "./pages/dashboard/Campaigns";
import DashboardAnalytics from "./pages/dashboard/Analytics";
import DashboardLocations from "./pages/dashboard/Locations";
import DashboardMerchants from "./pages/dashboard/Merchants";
import DashboardSettings from "./pages/dashboard/Settings";
import DashboardBrands from "./pages/dashboard/Brands";
import DashboardCoupons from "./pages/dashboard/Coupons";
import DashboardTreasures from "./pages/dashboard/Treasures";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<NotFound />} />
          <Route path="/signup" element={<NotFound />} />
          {/* Protected Dashboard Routes */}
          <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={
                <DashboardLayout>
                  <DashboardOverview />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/campaigns"
              element={
                <DashboardLayout>
                  <DashboardCampaigns />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/analytics"
              element={
                <DashboardLayout>
                  <DashboardAnalytics />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/locations"
              element={
                <DashboardLayout>
                  <DashboardLocations />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/merchants"
              element={
                <DashboardLayout>
                  <DashboardMerchants />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/brands"
              element={
                <DashboardLayout>
                  <DashboardBrands />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/coupons"
              element={
                <DashboardLayout>
                  <DashboardCoupons />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/treasures"
              element={
                <DashboardLayout>
                  <DashboardTreasures />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/settings"
              element={
                <DashboardLayout>
                  <DashboardSettings />
                </DashboardLayout>
              }
            />
          </Route>
          <Route path="/gradients" element={<MeshGradientShowcase />} />
          <Route path="/custom-ui" element={<CustomUIShowcase />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </TooltipProvider>
</QueryClientProvider>
);

export default App;
