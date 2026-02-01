import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  Users,
  Target,
  DollarSign,
  Clock,
  TrendingUp,
  Activity,
  MapPin,
  Calendar,
  Zap,
} from "lucide-react";

interface Analytics {
  total_visits: number;
  total_redemptions: number;
  conversion_rate: number;
  avg_dwell_time: number;
  revenue_generated: number;
  active_campaigns: number;
}

// Chart data
const activityData = [
  { date: "Jan", visits: 2400, redemptions: 800, revenue: 12000 },
  { date: "Feb", visits: 2100, redemptions: 750, revenue: 11500 },
  { date: "Mar", visits: 2800, redemptions: 920, revenue: 14200 },
  { date: "Apr", visits: 3200, redemptions: 1100, revenue: 16800 },
  { date: "May", visits: 2900, redemptions: 980, revenue: 15600 },
  { date: "Jun", visits: 3400, redemptions: 1250, revenue: 18900 },
  { date: "Jul", visits: 2847, redemptions: 892, revenue: 15420 },
];

const locationData = [
  { name: "Downtown", value: 35, color: "#f97316" },
  { name: "Mall District", value: 28, color: "#ea580c" },
  { name: "University", value: 22, color: "#2563eb" },
  { name: "Waterfront", value: 15, color: "#1e40af" },
];

const campaignPerformance = [
  { campaign: "Holiday Hunt", active: 85, completed: 142, paused: 8 },
  { campaign: "Weekend Warriors", active: 65, completed: 87, paused: 12 },
  { campaign: "Summer Adventure", active: 92, completed: 156, paused: 4 },
  { campaign: "City Explorer", active: 78, completed: 98, paused: 15 },
];

// Chart configurations
const activityChartConfig = {
  visits: {
    label: "Visits",
    color: "#f97316",
  },
  redemptions: {
    label: "Redemptions",
    color: "#2563eb",
  },
  revenue: {
    label: "Revenue",
    color: "#16a34a",
  },
};

const campaignChartConfig = {
  active: {
    label: "Active",
    color: "#16a34a",
  },
  completed: {
    label: "Completed",
    color: "#2563eb",
  },
  paused: {
    label: "Paused",
    color: "#f59e0b",
  },
};

const Overview = () => {
  const [analytics] = useState<Analytics>({
    total_visits: 2847,
    total_redemptions: 892,
    conversion_rate: 31.4,
    avg_dwell_time: 8.5,
    revenue_generated: 15420,
    active_campaigns: 3,
  });

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card border-0 hover:shadow-elegant-hover transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium font-sans text-gray-600">
                  Total Visits
                </p>
                <p className="text-3xl font-bold font-display text-gray-900">
                  {analytics.total_visits.toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 bg-pulse-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-pulse-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm font-sans text-green-600">
                +12.5% from last month
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0 hover:shadow-elegant-hover transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium font-sans text-gray-600">
                  Redemptions
                </p>
                <p className="text-3xl font-bold font-display text-gray-900">
                  {analytics.total_redemptions}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Target className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm font-sans text-green-600">
                +8.2% conversion rate
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0 hover:shadow-elegant-hover transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium font-sans text-gray-600">
                  Revenue Generated
                </p>
                <p className="text-3xl font-bold font-display text-gray-900">
                  ${analytics.revenue_generated.toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm font-sans text-green-600">
                ROI: {analytics.conversion_rate}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0 hover:shadow-elegant-hover transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium font-sans text-gray-600">
                  Avg. Dwell Time
                </p>
                <p className="text-3xl font-bold font-display text-gray-900">
                  {analytics.avg_dwell_time}m
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm font-sans text-green-600">
                +2.1m increase
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activity Trends Chart */}
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Activity className="w-5 h-5 mr-2 text-pulse-500" />
              Activity Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={activityChartConfig} className="h-64">
              <AreaChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Area
                  type="monotone"
                  dataKey="visits"
                  stackId="1"
                  stroke="#f97316"
                  fill="#f97316"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="redemptions"
                  stackId="1"
                  stroke="#2563eb"
                  fill="#2563eb"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Location Distribution */}
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <MapPin className="w-5 h-5 mr-2 text-pulse-500" />
              Location Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-64">
              <PieChart>
                <Pie
                  data={locationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {locationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-white p-3 border rounded-lg shadow-lg">
                          <p className="font-medium font-sans">{data.name}</p>
                          <p className="text-sm font-sans text-gray-600">
                            {data.value}% of total visits
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </PieChart>
            </ChartContainer>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {locationData.map((location, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: location.color }}
                  ></div>
                  <span className="text-sm font-sans text-gray-600">
                    {location.name} ({location.value}%)
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Campaign Performance Chart */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center font-display">
            <Target className="w-5 h-5 mr-2 text-pulse-500" />
            Campaign Performance Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={campaignChartConfig} className="h-80">
            <BarChart
              data={campaignPerformance}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="campaign" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="active" fill="#16a34a" />
              <Bar dataKey="completed" fill="#2563eb" />
              <Bar dataKey="paused" fill="#f59e0b" />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default Overview;
