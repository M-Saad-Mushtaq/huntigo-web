import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  RadialBar,
  RadialBarChart,
} from "recharts";
import {
  BarChart3,
  TrendingUp,
  Users,
  Clock,
  Target,
  MapPin,
  Calendar,
  Zap,
  Eye,
  MousePointer,
} from "lucide-react";

// Analytics data
const userBehaviorData = [
  { hour: "00", visits: 45, engagement: 65, conversions: 12 },
  { hour: "02", visits: 32, engagement: 58, conversions: 8 },
  { hour: "04", visits: 28, engagement: 45, conversions: 5 },
  { hour: "06", visits: 89, engagement: 72, conversions: 25 },
  { hour: "08", visits: 156, engagement: 85, conversions: 45 },
  { hour: "10", visits: 234, engagement: 92, conversions: 78 },
  { hour: "12", visits: 298, engagement: 88, conversions: 95 },
  { hour: "14", visits: 276, engagement: 90, conversions: 87 },
  { hour: "16", visits: 245, engagement: 86, conversions: 72 },
  { hour: "18", visits: 189, engagement: 82, conversions: 58 },
  { hour: "20", visits: 134, engagement: 78, conversions: 42 },
  { hour: "22", visits: 87, engagement: 70, conversions: 28 },
];

const conversionFunnelData = [
  { stage: "Treasure Discovered", users: 2847, percentage: 100 },
  { stage: "AR View Opened", users: 2156, percentage: 76 },
  { stage: "Interaction Started", users: 1689, percentage: 59 },
  { stage: "Challenge Completed", users: 1234, percentage: 43 },
  { stage: "Reward Claimed", users: 892, percentage: 31 },
];

const deviceData = [
  { name: "Mobile", value: 68, color: "#f97316" },
  { name: "Tablet", value: 22, color: "#2563eb" },
  { name: "Desktop", value: 10, color: "#16a34a" },
];

const ageGroupData = [
  { group: "18-24", users: 456, percentage: 32 },
  { group: "25-34", users: 612, percentage: 43 },
  { group: "35-44", users: 298, percentage: 21 },
  { group: "45-54", users: 89, percentage: 6 },
  { group: "55+", users: 34, percentage: 2 },
];

const engagementMetrics = [
  { metric: "Session Duration", value: 85, target: 80 },
  { metric: "Bounce Rate", value: 24, target: 30 },
  { metric: "Page Views", value: 92, target: 85 },
  { metric: "Return Visitors", value: 67, target: 60 },
];

// Chart configurations
const behaviorChartConfig = {
  visits: { label: "Visits", color: "#f97316" },
  engagement: { label: "Engagement %", color: "#2563eb" },
  conversions: { label: "Conversions", color: "#16a34a" },
};

const funnelChartConfig = {
  users: { label: "Users", color: "#f97316" },
  percentage: { label: "Conversion %", color: "#2563eb" },
};

const Analytics = () => {
  const [selectedTab, setSelectedTab] = useState("overview");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-display text-gray-900">
          Analytics & Insights
        </h2>
        <p className="text-gray-600 font-sans">
          Deep dive into your campaign performance and user behavior
        </p>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="behavior">User Behavior</TabsTrigger>
          <TabsTrigger value="conversion">Conversion</TabsTrigger>
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="glass-card border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium font-sans text-gray-600">
                      Total Sessions
                    </p>
                    <p className="text-3xl font-bold font-display text-gray-900">
                      12,847
                    </p>
                  </div>
                  <Eye className="w-8 h-8 text-pulse-500" />
                </div>
                <div className="mt-4">
                  <span className="text-sm font-sans text-green-600">
                    ↗ +12.5% from last month
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium font-sans text-gray-600">
                      Avg. Session Duration
                    </p>
                    <p className="text-3xl font-bold font-display text-gray-900">
                      4:32
                    </p>
                  </div>
                  <Clock className="w-8 h-8 text-pulse-500" />
                </div>
                <div className="mt-4">
                  <span className="text-sm font-sans text-green-600">
                    ↗ +8.2% from last month
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium font-sans text-gray-600">
                      Conversion Rate
                    </p>
                    <p className="text-3xl font-bold font-display text-gray-900">
                      31.4%
                    </p>
                  </div>
                  <Target className="w-8 h-8 text-pulse-500" />
                </div>
                <div className="mt-4">
                  <span className="text-sm font-sans text-green-600">
                    ↗ +5.1% from last month
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium font-sans text-gray-600">
                      Bounce Rate
                    </p>
                    <p className="text-3xl font-bold font-display text-gray-900">
                      24.1%
                    </p>
                  </div>
                  <MousePointer className="w-8 h-8 text-pulse-500" />
                </div>
                <div className="mt-4">
                  <span className="text-sm font-sans text-red-600">
                    ↗ +2.3% from last month
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Engagement Metrics & Top Performers */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center font-display">
                  <Zap className="w-5 h-5 mr-2 text-pulse-500" />
                  Engagement Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{}}
                  className="h-48 justify-center items-center mx-auto"
                >
                  <RadialBarChart
                    cx="50%"
                    cy="50%"
                    innerRadius="10%"
                    outerRadius="80%"
                    data={engagementMetrics}
                  >
                    <RadialBar
                      dataKey="value"
                      cornerRadius={10}
                      fill="#f97316"
                    />
                    <ChartTooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-white p-3 border rounded-lg shadow-lg">
                              <p className="font-medium font-sans">
                                {data.metric}
                              </p>
                              <p className="text-sm font-sans text-gray-600">
                                {data.value}% (Target: {data.target}%)
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                  </RadialBarChart>
                </ChartContainer>

                {/* Engagement Metrics Details */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {engagementMetrics.map((metric, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium font-sans text-gray-700">
                          {metric.metric}
                        </span>
                        <span
                          className={`text-sm font-sans ${
                            metric.value >= metric.target
                              ? "text-green-600"
                              : "text-orange-600"
                          }`}
                        >
                          {metric.value >= metric.target ? "✓" : "⚠"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold font-display text-gray-900">
                          {metric.value}%
                        </span>
                        <span className="text-xs font-sans text-gray-500">
                          Target: {metric.target}%
                        </span>
                      </div>
                      <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            metric.value >= metric.target
                              ? "bg-green-500"
                              : "bg-orange-500"
                          }`}
                          style={{ width: `${Math.min(metric.value, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center font-display">
                  <Target className="w-5 h-5 mr-2 text-pulse-500" />
                  Top Performing Treasures
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg border border-orange-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                        <Target className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium font-sans text-gray-900">
                          Golden Coffee Cup
                        </p>
                        <p className="text-sm font-sans text-gray-600">
                          Epic Tier
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold font-display text-gray-900">
                        145
                      </p>
                      <p className="text-sm font-sans text-gray-600">finds</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                        <Users className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium font-sans text-gray-900">
                          Street Musician
                        </p>
                        <p className="text-sm font-sans text-gray-600">
                          Legendary Tier
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold font-display text-gray-900">89</p>
                      <p className="text-sm font-sans text-gray-600">finds</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                        <Zap className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium font-sans text-gray-900">
                          Chef's Special
                        </p>
                        <p className="text-sm font-sans text-gray-600">
                          Rare Tier
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold font-display text-gray-900">67</p>
                      <p className="text-sm font-sans text-gray-600">finds</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium font-sans text-gray-900">
                          Vintage Poster
                        </p>
                        <p className="text-sm font-sans text-gray-600">
                          Uncommon Tier
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold font-display text-gray-900">52</p>
                      <p className="text-sm font-sans text-gray-600">finds</p>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-sans text-gray-600">
                        Total Active Treasures
                      </span>
                      <span className="font-bold font-display text-gray-900">
                        24
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-sans text-gray-600">
                        Avg. Success Rate
                      </span>
                      <span className="font-bold font-display text-green-600">
                        68%
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="behavior" className="space-y-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center font-display">
                <BarChart3 className="w-5 h-5 mr-2 text-pulse-500" />
                Hourly User Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={behaviorChartConfig} className="h-80">
                <LineChart data={userBehaviorData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Line
                    type="monotone"
                    dataKey="visits"
                    stroke="#f97316"
                    strokeWidth={3}
                  />
                  <Line
                    type="monotone"
                    dataKey="engagement"
                    stroke="#2563eb"
                    strokeWidth={3}
                  />
                  <Line
                    type="monotone"
                    dataKey="conversions"
                    stroke="#16a34a"
                    strokeWidth={3}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center font-display">
                  <Users className="w-5 h-5 mr-2 text-pulse-500" />
                  Device Usage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={{}} className="h-64">
                  <PieChart>
                    <Pie
                      data={deviceData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {deviceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip />
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center font-display">
                  <Calendar className="w-5 h-5 mr-2 text-pulse-500" />
                  Age Groups
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={{}} className="h-64">
                  <BarChart data={ageGroupData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="group" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="users" fill="#f97316" />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="conversion" className="space-y-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center font-display">
                <Target className="w-5 h-5 mr-2 text-pulse-500" />
                Conversion Funnel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={funnelChartConfig} className="h-96">
                <BarChart data={conversionFunnelData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="stage" type="category" width={150} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="users" fill="#f97316" />
                </BarChart>
              </ChartContainer>
              <div className="mt-6 space-y-2">
                {conversionFunnelData.map((stage, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <span className="font-medium font-sans">{stage.stage}</span>
                    <div className="flex items-center space-x-4">
                      <span className="font-bold font-display">
                        {stage.users.toLocaleString()}
                      </span>
                      <span className="text-sm font-sans text-gray-600">
                        ({stage.percentage}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="demographics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center font-display">
                  <MapPin className="w-5 h-5 mr-2 text-pulse-500" />
                  Geographic Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium font-sans">United States</span>
                    <span className="font-bold font-display">45.2%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium font-sans">Canada</span>
                    <span className="font-bold font-display">23.8%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium font-sans">
                      United Kingdom
                    </span>
                    <span className="font-bold font-display">12.4%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium font-sans">Australia</span>
                    <span className="font-bold font-display">8.9%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium font-sans">Other</span>
                    <span className="font-bold font-display">9.7%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center font-display">
                  <TrendingUp className="w-5 h-5 mr-2 text-pulse-500" />
                  User Acquisition
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium font-sans">
                      Organic Search
                    </span>
                    <span className="font-bold font-display">38.5%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium font-sans">Social Media</span>
                    <span className="font-bold font-display">28.2%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium font-sans">Direct</span>
                    <span className="font-bold font-display">18.7%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium font-sans">Referral</span>
                    <span className="font-bold font-display">9.3%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium font-sans">Paid Ads</span>
                    <span className="font-bold font-display">5.3%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analytics;
