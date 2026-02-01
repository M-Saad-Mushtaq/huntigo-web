import React, { useState } from "react";
import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Database,
  Key,
  Mail,
  Smartphone,
  Save,
  Eye,
  EyeOff,
  Upload,
  Download,
  Trash2,
  AlertTriangle,
  Check,
  X,
  ExternalLink,
  Calendar,
  MessageSquare,
  Phone,
  Zap,
  FileText,
  Clock,
  Settings as SettingsIcon,
  Lock,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const Settings = () => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedTab, setSelectedTab] = useState("profile");

  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john.doe@huntigo.com",
    role: "Admin",
    company: "Huntigo Inc.",
    phone: "+1 (555) 123-4567",
    timezone: "America/Los_Angeles",
  });

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactorEnabled: true,
    smsAuth: false,
    appAuth: true,
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    marketingCommunications: false,
  });

  const [integrations, setIntegrations] = useState({
    gmail: { connected: false, email: "" },
    outlook: { connected: true, email: "john.doe@company.com" },
    slack: { connected: true, workspace: "huntigo-team" },
    zoom: { connected: false, email: "" },
    calendly: { connected: false, username: "" },
    zapier: { connected: false, webhooks: 0 },
    webhook: { connected: false, url: "" },
    sms: { connected: true, provider: "Twilio" },
  });

  const [privacy, setPrivacy] = useState({
    dataRetention: "1year",
    analyticsTracking: true,
    personalizedAds: false,
    thirdPartySharing: false,
    locationTracking: true,
    cookiePreferences: "essential",
  });

  const integrationsList = [
    {
      id: "gmail",
      name: "Gmail",
      description: "Connect your Gmail account for email notifications",
      icon: Mail,
      color: "text-red-500",
      category: "Email",
    },
    {
      id: "outlook",
      name: "Microsoft Outlook",
      description: "Sync with Outlook for calendar and email integration",
      icon: Mail,
      color: "text-blue-500",
      category: "Email",
    },
    {
      id: "slack",
      name: "Slack",
      description: "Receive notifications and updates in your Slack workspace",
      icon: MessageSquare,
      color: "text-purple-500",
      category: "Communication",
    },
    {
      id: "zoom",
      name: "Zoom",
      description: "Schedule and manage meetings directly from dashboard",
      icon: Phone,
      color: "text-blue-600",
      category: "Communication",
    },
    {
      id: "calendly",
      name: "Calendly",
      description: "Sync scheduling and availability",
      icon: Calendar,
      color: "text-orange-500",
      category: "Scheduling",
    },
    {
      id: "zapier",
      name: "Zapier",
      description: "Automate workflows with 1000+ apps",
      icon: Zap,
      color: "text-orange-600",
      category: "Automation",
    },
    {
      id: "webhook",
      name: "Custom Webhooks",
      description: "Send data to custom endpoints",
      icon: Globe,
      color: "text-gray-600",
      category: "Developer",
    },
    {
      id: "sms",
      name: "SMS Provider",
      description: "Send SMS notifications via Twilio or similar",
      icon: Smartphone,
      color: "text-green-500",
      category: "Communication",
    },
  ];

  const handleIntegrationToggle = (integrationId: string) => {
    setIntegrations((prev) => ({
      ...prev,
      [integrationId]: {
        ...prev[integrationId as keyof typeof prev],
        connected: !prev[integrationId as keyof typeof prev].connected,
      },
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-display text-gray-900">
          Settings
        </h2>
        <p className="text-gray-600 font-sans">
          Manage your account settings and preferences
        </p>
      </div>

      <Tabs
        value={selectedTab}
        onValueChange={setSelectedTab}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="profile" className="flex items-center space-x-2">
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Profile</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center space-x-2">
            <Shield className="w-4 h-4" />
            <span className="hidden sm:inline">Security</span>
          </TabsTrigger>
          <TabsTrigger
            value="notifications"
            className="flex items-center space-x-2"
          >
            <Bell className="w-4 h-4" />
            <span className="hidden sm:inline">Notifications</span>
          </TabsTrigger>
          <TabsTrigger
            value="appearance"
            className="flex items-center space-x-2"
          >
            <Palette className="w-4 h-4" />
            <span className="hidden sm:inline">Appearance</span>
          </TabsTrigger>
          <TabsTrigger
            value="integrations"
            className="flex items-center space-x-2"
          >
            <Globe className="w-4 h-4" />
            <span className="hidden sm:inline">Integrations</span>
          </TabsTrigger>
          <TabsTrigger value="data" className="flex items-center space-x-2">
            <Database className="w-4 h-4" />
            <span className="hidden sm:inline">Data & Privacy</span>
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center font-display">
                <User className="w-5 h-5 mr-2 text-pulse-500" />
                Profile Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-pulse-500 to-pulse-600 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <Button variant="outline" className="glass-card border-0">
                    <Upload className="w-4 h-4 mr-2" />
                    Change Avatar
                  </Button>
                  <p className="text-sm font-sans text-gray-600 mt-2">
                    JPG, PNG or GIF. Max size 2MB.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName" className="font-sans">
                    Full Name
                  </Label>
                  <Input
                    id="fullName"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="emailAddress" className="font-sans">
                    Email Address
                  </Label>
                  <Input
                    id="emailAddress"
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="role" className="font-sans">
                    Role
                  </Label>
                  <Input
                    id="role"
                    value={profile.role}
                    disabled
                    className="bg-gray-100"
                  />
                </div>
                <div>
                  <Label htmlFor="company" className="font-sans">
                    Company
                  </Label>
                  <Input
                    id="company"
                    value={profile.company}
                    onChange={(e) =>
                      setProfile({ ...profile, company: e.target.value })
                    }
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="phoneNumber" className="font-sans">
                    Phone Number
                  </Label>
                  <Input
                    id="phoneNumber"
                    value={profile.phone}
                    onChange={(e) =>
                      setProfile({ ...profile, phone: e.target.value })
                    }
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="timezone" className="font-sans">
                    Timezone
                  </Label>
                  <Select
                    value={profile.timezone}
                    onValueChange={(value) =>
                      setProfile({ ...profile, timezone: value })
                    }
                  >
                    <SelectTrigger className="bg-white/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/Los_Angeles">
                        Pacific Time
                      </SelectItem>
                      <SelectItem value="America/Denver">
                        Mountain Time
                      </SelectItem>
                      <SelectItem value="America/Chicago">
                        Central Time
                      </SelectItem>
                      <SelectItem value="America/New_York">
                        Eastern Time
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button className="bg-pulse-500 hover:bg-pulse-600 text-white">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center font-display">
                <Shield className="w-5 h-5 mr-2 text-pulse-500" />
                Security & Authentication
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold font-display">
                  Change Password
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label htmlFor="currentPassword" className="font-sans">
                      Current Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="currentPassword"
                        type={showCurrentPassword ? "text" : "password"}
                        value={security.currentPassword}
                        onChange={(e) =>
                          setSecurity({
                            ...security,
                            currentPassword: e.target.value,
                          })
                        }
                        className="bg-white/50 pr-10"
                        placeholder="Enter current password"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3"
                        onClick={() =>
                          setShowCurrentPassword(!showCurrentPassword)
                        }
                      >
                        {showCurrentPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="newPassword" className="font-sans">
                      New Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="newPassword"
                        type={showNewPassword ? "text" : "password"}
                        value={security.newPassword}
                        onChange={(e) =>
                          setSecurity({
                            ...security,
                            newPassword: e.target.value,
                          })
                        }
                        className="bg-white/50 pr-10"
                        placeholder="Enter new password"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                      >
                        {showNewPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword" className="font-sans">
                      Confirm New Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={security.confirmPassword}
                        onChange={(e) =>
                          setSecurity({
                            ...security,
                            confirmPassword: e.target.value,
                          })
                        }
                        className="bg-white/50 pr-10"
                        placeholder="Confirm new password"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold font-display">
                  Two-Factor Authentication
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium font-sans">
                        SMS Authentication
                      </p>
                      <p className="text-sm font-sans text-gray-600">
                        Receive codes via SMS
                      </p>
                    </div>
                    <Switch
                      checked={security.smsAuth}
                      onCheckedChange={(checked) =>
                        setSecurity({ ...security, smsAuth: checked })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium font-sans">
                        App Authentication
                      </p>
                      <p className="text-sm font-sans text-gray-600">
                        Use authenticator app
                      </p>
                    </div>
                    <Switch
                      checked={security.appAuth}
                      onCheckedChange={(checked) =>
                        setSecurity({ ...security, appAuth: checked })
                      }
                    />
                  </div>
                </div>
              </div>

              <Button className="bg-pulse-500 hover:bg-pulse-600 text-white">
                <Save className="w-4 h-4 mr-2" />
                Update Security
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center font-display">
                <Bell className="w-5 h-5 mr-2 text-pulse-500" />
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium font-sans">Email Notifications</p>
                    <p className="text-sm font-sans text-gray-600">
                      Campaign updates and alerts
                    </p>
                  </div>
                  <Switch
                    checked={notifications.emailNotifications}
                    onCheckedChange={(checked) =>
                      setNotifications({
                        ...notifications,
                        emailNotifications: checked,
                      })
                    }
                  />
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium font-sans">Push Notifications</p>
                    <p className="text-sm font-sans text-gray-600">
                      Real-time dashboard alerts
                    </p>
                  </div>
                  <Switch
                    checked={notifications.pushNotifications}
                    onCheckedChange={(checked) =>
                      setNotifications({
                        ...notifications,
                        pushNotifications: checked,
                      })
                    }
                  />
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium font-sans">SMS Notifications</p>
                    <p className="text-sm font-sans text-gray-600">
                      Critical system alerts
                    </p>
                  </div>
                  <Switch
                    checked={notifications.smsNotifications}
                    onCheckedChange={(checked) =>
                      setNotifications({
                        ...notifications,
                        smsNotifications: checked,
                      })
                    }
                  />
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium font-sans">
                      Marketing Communications
                    </p>
                    <p className="text-sm font-sans text-gray-600">
                      Product updates and news
                    </p>
                  </div>
                  <Switch
                    checked={notifications.marketingCommunications}
                    onCheckedChange={(checked) =>
                      setNotifications({
                        ...notifications,
                        marketingCommunications: checked,
                      })
                    }
                  />
                </div>
              </div>

              <Button className="bg-pulse-500 hover:bg-pulse-600 text-white">
                <Save className="w-4 h-4 mr-2" />
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance" className="space-y-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center font-display">
                <Palette className="w-5 h-5 mr-2 text-pulse-500" />
                Appearance Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label className="font-sans">Theme</Label>
                  <Select defaultValue="light">
                    <SelectTrigger className="bg-white/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="auto">Auto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="font-sans">Language</Label>
                  <Select defaultValue="en">
                    <SelectTrigger className="bg-white/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button className="bg-pulse-500 hover:bg-pulse-600 text-white">
                <Save className="w-4 h-4 mr-2" />
                Save Appearance
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integrations Tab */}
        <TabsContent value="integrations" className="space-y-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center font-display">
                <Globe className="w-5 h-5 mr-2 text-pulse-500" />
                Integrations
              </CardTitle>
              <p className="text-sm font-sans text-gray-600">
                Connect with third-party services and APIs to enhance your
                workflow
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {integrationsList.map((integration) => {
                  const Icon = integration.icon;
                  const isConnected =
                    integrations[integration.id as keyof typeof integrations]
                      ?.connected;

                  return (
                    <div
                      key={integration.id}
                      className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`p-2 rounded-lg bg-gray-50 ${integration.color}`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-semibold font-display">
                              {integration.name}
                            </h3>
                            <Badge variant="outline" className="text-xs">
                              {integration.category}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {isConnected ? (
                            <Badge className="bg-green-100 text-green-800 border-green-200">
                              <Check className="w-3 h-3 mr-1" />
                              Connected
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-gray-600">
                              Not Connected
                            </Badge>
                          )}
                        </div>
                      </div>

                      <p className="text-sm font-sans text-gray-600 mb-4">
                        {integration.description}
                      </p>

                      {isConnected ? (
                        <div className="space-y-2">
                          {integration.id === "outlook" && (
                            <p className="text-xs font-sans text-gray-500">
                              Connected: {integrations.outlook.email}
                            </p>
                          )}
                          {integration.id === "slack" && (
                            <p className="text-xs font-sans text-gray-500">
                              Workspace: {integrations.slack.workspace}
                            </p>
                          )}
                          {integration.id === "sms" && (
                            <p className="text-xs font-sans text-gray-500">
                              Provider: {integrations.sms.provider}
                            </p>
                          )}
                          <div className="flex space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="flex-1"
                            >
                              <SettingsIcon className="w-3 h-3 mr-1" />
                              Configure
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                handleIntegrationToggle(integration.id)
                              }
                              className="text-red-600 hover:text-red-700"
                            >
                              <X className="w-3 h-3 mr-1" />
                              Disconnect
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <Button
                          onClick={() =>
                            handleIntegrationToggle(integration.id)
                          }
                          className="w-full bg-pulse-500 hover:bg-pulse-600 text-white"
                          size="sm"
                        >
                          <ExternalLink className="w-3 h-3 mr-1" />
                          Connect
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-semibold font-display">
                  Custom Webhook Configuration
                </h3>
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="webhookUrl" className="font-sans">
                      Webhook URL
                    </Label>
                    <Input
                      id="webhookUrl"
                      placeholder="https://your-app.com/webhook"
                      className="bg-white/50"
                    />
                  </div>
                  <div>
                    <Label htmlFor="webhookSecret" className="font-sans">
                      Secret Key (Optional)
                    </Label>
                    <Input
                      id="webhookSecret"
                      type="password"
                      placeholder="Enter webhook secret"
                      className="bg-white/50"
                    />
                  </div>
                  <Button variant="outline" size="sm">
                    Test Webhook
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data & Privacy Tab */}
        <TabsContent value="data" className="space-y-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center font-display">
                <Database className="w-5 h-5 mr-2 text-pulse-500" />
                Data & Privacy
              </CardTitle>
              <p className="text-sm font-sans text-gray-600">
                Manage your data, privacy settings, and account preferences
              </p>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Privacy Controls */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold font-display flex items-center">
                  <Lock className="w-4 h-4 mr-2 text-pulse-500" />
                  Privacy Controls
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium font-sans">
                        Analytics Tracking
                      </p>
                      <p className="text-sm font-sans text-gray-600">
                        Allow collection of usage analytics to improve
                        experience
                      </p>
                    </div>
                    <Switch
                      checked={privacy.analyticsTracking}
                      onCheckedChange={(checked) =>
                        setPrivacy({ ...privacy, analyticsTracking: checked })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium font-sans">Location Tracking</p>
                      <p className="text-sm font-sans text-gray-600">
                        Enable location services for treasure hunt features
                      </p>
                    </div>
                    <Switch
                      checked={privacy.locationTracking}
                      onCheckedChange={(checked) =>
                        setPrivacy({ ...privacy, locationTracking: checked })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium font-sans">Personalized Ads</p>
                      <p className="text-sm font-sans text-gray-600">
                        Show personalized advertisements based on your activity
                      </p>
                    </div>
                    <Switch
                      checked={privacy.personalizedAds}
                      onCheckedChange={(checked) =>
                        setPrivacy({ ...privacy, personalizedAds: checked })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium font-sans">
                        Third-Party Sharing
                      </p>
                      <p className="text-sm font-sans text-gray-600">
                        Allow sharing data with trusted partners
                      </p>
                    </div>
                    <Switch
                      checked={privacy.thirdPartySharing}
                      onCheckedChange={(checked) =>
                        setPrivacy({ ...privacy, thirdPartySharing: checked })
                      }
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Data Management */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold font-display flex items-center">
                  <FileText className="w-4 h-4 mr-2 text-pulse-500" />
                  Data Management
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="font-sans">Data Retention Period</Label>
                    <Select
                      value={privacy.dataRetention}
                      onValueChange={(value) =>
                        setPrivacy({ ...privacy, dataRetention: value })
                      }
                    >
                      <SelectTrigger className="bg-white/50">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="6months">6 Months</SelectItem>
                        <SelectItem value="1year">1 Year</SelectItem>
                        <SelectItem value="2years">2 Years</SelectItem>
                        <SelectItem value="indefinite">Indefinite</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="font-sans">Cookie Preferences</Label>
                    <Select
                      value={privacy.cookiePreferences}
                      onValueChange={(value) =>
                        setPrivacy({ ...privacy, cookiePreferences: value })
                      }
                    >
                      <SelectTrigger className="bg-white/50">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="essential">
                          Essential Only
                        </SelectItem>
                        <SelectItem value="functional">Functional</SelectItem>
                        <SelectItem value="analytics">Analytics</SelectItem>
                        <SelectItem value="all">All Cookies</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Export Data */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold font-display flex items-center">
                  <Download className="w-4 h-4 mr-2 text-pulse-500" />
                  Export Data
                </h3>
                <p className="text-sm font-sans text-gray-600">
                  Download your account data in various formats
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Button variant="outline" className="glass-card border-0">
                    <Download className="w-4 h-4 mr-2" />
                    Profile Data (JSON)
                  </Button>
                  <Button variant="outline" className="glass-card border-0">
                    <Download className="w-4 h-4 mr-2" />
                    Activity History (CSV)
                  </Button>
                  <Button variant="outline" className="glass-card border-0">
                    <Download className="w-4 h-4 mr-2" />
                    Complete Archive (ZIP)
                  </Button>
                </div>
              </div>

              <Separator />

              {/* Account Activity */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold font-display flex items-center">
                  <Clock className="w-4 h-4 mr-2 text-pulse-500" />
                  Recent Account Activity
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium font-sans">
                          Login from Chrome
                        </p>
                        <p className="text-xs font-sans text-gray-500">
                          San Francisco, CA
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-sans text-gray-500">
                      2 hours ago
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium font-sans">
                          Password changed
                        </p>
                        <p className="text-xs font-sans text-gray-500">
                          Security update
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-sans text-gray-500">
                      1 day ago
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium font-sans">
                          Slack integration connected
                        </p>
                        <p className="text-xs font-sans text-gray-500">
                          huntigo-team workspace
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-sans text-gray-500">
                      3 days ago
                    </span>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  View Full Activity Log
                </Button>
              </div>

              <Separator />

              {/* Danger Zone */}
              <div className="border border-red-200 rounded-lg p-6 bg-red-50">
                <div className="flex items-center mb-4">
                  <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
                  <h3 className="text-lg font-semibold font-display text-red-900">
                    Danger Zone
                  </h3>
                </div>
                <p className="text-sm font-sans text-red-700 mb-6">
                  These actions are irreversible. Please proceed with caution.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-red-200">
                    <div>
                      <p className="font-medium font-sans text-red-900">
                        Delete All Data
                      </p>
                      <p className="text-sm font-sans text-red-600">
                        Permanently delete all your data while keeping your
                        account
                      </p>
                    </div>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="sm">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete All Data
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Are you absolutely sure?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently
                            delete all your data including campaigns, analytics,
                            and user activity.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                            Delete All Data
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-red-200">
                    <div>
                      <p className="font-medium font-sans text-red-900">
                        Delete Account
                      </p>
                      <p className="text-sm font-sans text-red-600">
                        Permanently delete your account and all associated data
                      </p>
                    </div>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="sm">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete Account
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Account</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently
                            delete your account, all data, and remove access to
                            all services.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                            Delete Account
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button className="bg-pulse-500 hover:bg-pulse-600 text-white">
                  <Save className="w-4 h-4 mr-2" />
                  Save Privacy Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
