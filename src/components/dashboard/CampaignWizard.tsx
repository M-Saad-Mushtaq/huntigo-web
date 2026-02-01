import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Target,
  Calendar,
  DollarSign,
  Sparkles,
  Upload,
  Eye,
  Settings,
  Check,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getTreasures } from "@/lib/api/treasures";
import { getLocations } from "@/lib/api/locations";
import { getMerchants, type Merchant } from "@/lib/api/merchants";
import { createCampaign, updateCampaign } from "@/lib/api/campaigns";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

interface Campaign {
  id: string;
  name: string;
  description: string;
  start_date: string;
  end_date: string;
  budget: number;
  status: 'active' | 'paused' | 'completed';
  treasure_density: string;
  coverage_area: string;
  treasure_locations: Location[];
  treasures: Treasure[];
  rewards: string[];
}

interface CampaignWizardProps {
  campaign?: Campaign; // Existing campaign data for edit mode
  onSuccess?: (campaign: Campaign) => void;
  onClose: () => void;
}

interface Treasure {
  id: string;
  name: string;
  description: string | null;
  type: string | null;
  rarity: string | null;
  xp_reward: number;
}

interface Location {
  id: string;
  name: string | null;
  address: string | null;
  lat: number | null;
  lng: number | null;
  type: string | null;
}

interface CampaignData {
  name: string;
  description: string;
  start_date: string;
  end_date: string;
  budget: string;
  status: 'active' | 'paused' | 'completed';
  merchant_id: string;
  treasure_density: string;
  coverage_area: string;
  treasure_locations: string[];
  rewards: string[];
}

const CampaignWizard = ({ campaign, onSuccess, onClose }: CampaignWizardProps) => {
  const { isAdmin, merchantProfile } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [treasures, setTreasures] = useState<Treasure[]>([]);
  const [selectedTreasures, setSelectedTreasures] = useState<string[]>(
    campaign?.treasures?.map((t: Treasure) => t.id) || []
  );
  const [selectedLocations, setSelectedLocations] = useState<string[]>(
    campaign?.treasure_locations?.map((l: Location) => l.id) || []
  );
  const isEditMode = !!campaign;
  const [locations, setLocations] = useState<Location[]>([]);
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [merchantsLoading, setMerchantsLoading] = useState(true);
  const [isLoading, setIsLoading] = useState({
    treasures: false,
    locations: false
  });
  
  const [campaignData, setCampaignData] = useState<CampaignData>(() => ({
    name: campaign?.name || "",
    description: campaign?.description || "",
    start_date: campaign?.start_date || "",
    end_date: campaign?.end_date || "",
    budget: campaign?.budget?.toString() || "",
    status: campaign?.status || "active",
    merchant_id: isAdmin ? "" : (merchantProfile?.id || ""),
    treasure_density: campaign?.treasure_density || "Medium (10-15)",
    coverage_area: campaign?.coverage_area || "Block Radius",
    treasure_locations: campaign?.treasure_locations?.map((l: Location) => l.id) || [],
    rewards: campaign?.rewards || [],
  }));

  // Fetch merchants on component mount
  useEffect(() => {
    const fetchMerchants = async () => {
      try {
        setMerchantsLoading(true);
        const { data } = await getMerchants({ limit: 100 });
        if (isAdmin) {
          setMerchants(data || []);
        } else {
          // For merchants, only show their own merchant
          const userMerchant = data?.find((m: Merchant) => m.id === merchantProfile?.id);
          setMerchants(userMerchant ? [userMerchant] : []);
        }
      } catch (error) {
        console.error('Error fetching merchants:', error);
        setMerchants([]);
      } finally {
        setMerchantsLoading(false);
      }
    };

    fetchMerchants();
  }, [isAdmin, merchantProfile?.id]);

  // Fetch treasures when component mounts and when on step 2
  useEffect(() => {
    const fetchTreasures = async () => {
      if (currentStep === 2) {
        setIsLoading(prev => ({ ...prev, treasures: true }));
        try {
          // Use the selected merchant_id from campaignData
          const targetMerchantId = isAdmin ? campaignData.merchant_id : (merchantProfile?.id || "");
          const { data } = await getTreasures({ 
            status: 'active', 
            limit: 100,
            merchant_id: targetMerchantId
          });
          setTreasures(data);
        } catch (error) {
          console.error('Error fetching treasures:', error);
        } finally {
          setIsLoading(prev => ({ ...prev, treasures: false }));
        }
      }
    };

    fetchTreasures();
  }, [currentStep, isAdmin, merchantProfile?.id, campaignData.merchant_id]);

  // Fetch locations when component mounts and when on step 3
  useEffect(() => {
    const fetchLocations = async () => {
      if (currentStep === 3) {
        setIsLoading(prev => ({ ...prev, locations: true }));
        try {
          // Use the selected merchant_id from campaignData
          const targetMerchantId = isAdmin ? campaignData.merchant_id : (merchantProfile?.id || "");
          const { data } = await getLocations({ 
            status: 'active', 
            limit: 100,
            merchant_id: targetMerchantId
          });
          setLocations(data || []);
        } catch (error) {
          console.error('Error fetching locations:', error);
          setLocations([]);
        } finally {
          setIsLoading(prev => ({ ...prev, locations: false }));
        }
      }
    };

    fetchLocations();
  }, [currentStep, isAdmin, merchantProfile?.id, campaignData.merchant_id]);

  const handleTreasureToggle = (treasureId: string) => {
    setSelectedTreasures(prev => 
      prev.includes(treasureId)
        ? prev.filter(id => id !== treasureId)
        : [...prev, treasureId]
    );
  };

  const handleLocationToggle = (locationId: string) => {
    setSelectedLocations(prev => 
      prev.includes(locationId)
        ? prev.filter(id => id !== locationId)
        : [...prev, locationId]
    );
  };

  const steps = [
    { id: 1, title: "Campaign Basics", icon: Settings },
    { id: 2, title: "Treasure Setup", icon: Sparkles },
    { id: 3, title: "Location Mapping", icon: MapPin },
    { id: 4, title: "Preview & Launch", icon: Eye },
  ];

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-pulse-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-pulse-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Campaign Basics
              </h3>
              <p className="text-gray-600">
                Set up the foundation of your AR treasure hunt
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <Label
                  htmlFor="campaign-name"
                  className="text-sm font-medium text-gray-700"
                >
                  Campaign Name *
                </Label>
                <Input
                  id="campaign-name"
                  placeholder="e.g., Holiday Treasure Hunt"
                  value={campaignData.name}
                  onChange={(e) =>
                    setCampaignData({ ...campaignData, name: e.target.value })
                  }
                  className="mt-1 glass-card border-0"
                />
              </div>

              <div>
                <Label
                  htmlFor="description"
                  className="text-sm font-medium text-gray-700"
                >
                  Description
                </Label>
                <Textarea
                  id="description"
                  placeholder="Describe your campaign and what makes it special..."
                  value={campaignData.description}
                  onChange={(e) =>
                    setCampaignData({
                      ...campaignData,
                      description: e.target.value,
                    })
                  }
                  className="mt-1 glass-card border-0 min-h-24"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label
                    htmlFor="start-date"
                    className="text-sm font-medium text-gray-700"
                  >
                    Start Date *
                  </Label>
                  <Input
                    id="start-date"
                    type="date"
                    value={campaignData.start_date}
                    onChange={(e) =>
                      setCampaignData({
                        ...campaignData,
                        start_date: e.target.value,
                      })
                    }
                    className="mt-1 glass-card border-0"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="end-date"
                    className="text-sm font-medium text-gray-700"
                  >
                    End Date *
                  </Label>
                  <Input
                    id="end-date"
                    type="date"
                    value={campaignData.end_date}
                    onChange={(e) =>
                      setCampaignData({
                        ...campaignData,
                        end_date: e.target.value,
                      })
                    }
                    className="mt-1 glass-card border-0"
                  />
                </div>
              </div>

              <div>
                <Label
                  htmlFor="budget"
                  className="text-sm font-medium text-gray-700"
                >
                  Campaign Budget *
                </Label>
                <div className="relative mt-1">
                  <DollarSign className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    id="budget"
                    type="number"
                    placeholder="5000"
                    value={campaignData.budget}
                    onChange={(e) =>
                      setCampaignData({
                        ...campaignData,
                        budget: e.target.value,
                      })
                    }
                    className="pl-10 glass-card border-0"
                  />
                </div>
              </div>

              {/* Only show merchant field to admins */}
              {isAdmin && (
                <div>
                  <Label
                    htmlFor="merchant"
                    className="text-sm font-medium text-gray-700"
                  >
                    Merchant {merchantsLoading && "(Loading...)"}
                  </Label>
                  <Select
                    value={campaignData.merchant_id || "none"}
                    onValueChange={(value) => {
                      console.log("Merchant selected:", value);
                      setCampaignData({ 
                        ...campaignData, 
                        merchant_id: value === "none" ? "" : value 
                      });
                    }}
                    disabled={merchantsLoading}
                  >
                    <SelectTrigger className="mt-1 glass-card border-0">
                      <SelectValue placeholder="Select merchant (optional)" />
                    </SelectTrigger>
                    <SelectContent className="z-[100]">
                      <SelectItem value="none">All Merchants</SelectItem>
                      {merchants.length === 0 && !merchantsLoading && (
                        <SelectItem value="no-merchants" disabled>No merchants available</SelectItem>
                      )}
                      {merchants.map((merchant) => (
                        <SelectItem key={merchant.id} value={merchant.id}>
                          {merchant.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {!merchantsLoading && merchants.length === 0 && (
                    <p className="text-xs text-gray-500 mt-1">No merchants found</p>
                  )}
                  {!merchantsLoading && merchants.length > 0 && (
                    <p className="text-xs text-gray-500 mt-1">{merchants.length} merchants available</p>
                  )}
                </div>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-pulse-100 to-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-pulse-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Treasure Setup
              </h3>
              <p className="text-gray-600">
                Select treasures to include in your campaign
              </p>
            </div>

            <Card className="glass-card border-0">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold">Available Treasures</h4>
                    <div className="text-sm text-gray-500">
                      {selectedTreasures.length} selected
                    </div>
                  </div>

                  {isLoading.treasures ? (
                    <div className="flex justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pulse-600"></div>
                    </div>
                  ) : treasures.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <p>No treasures found. Please create some treasures first.</p>
                      <Button className="mt-4" onClick={() => onClose()}>
                        Go to Treasures
                      </Button>
                    </div>
                  ) : (
                    <div className="grid gap-3 max-h-96 overflow-y-auto p-1">
                      {treasures.map((treasure) => (
                        <div 
                          key={treasure.id}
                          className={`p-4 rounded-lg border transition-colors cursor-pointer ${
                            selectedTreasures.includes(treasure.id)
                              ? 'bg-pulse-50 border-pulse-200'
                              : 'bg-white hover:bg-gray-50 border-gray-200'
                          }`}
                          onClick={() => handleTreasureToggle(treasure.id)}
                        >
                          <div className="flex items-start space-x-3">
                            <div className="flex-shrink-0 mt-0.5">
                              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                selectedTreasures.includes(treasure.id)
                                  ? 'bg-pulse-600 border-pulse-700'
                                  : 'border-gray-300'
                              }`}>
                                {selectedTreasures.includes(treasure.id) && (
                                  <Check className="w-3 h-3 text-white" />
                                )}
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <h5 className="font-medium text-gray-900 truncate">
                                  {treasure.name}
                                </h5>
                                {treasure.rarity && (
                                  <Badge 
                                    variant="outline" 
                                    className="ml-2 text-xs capitalize"
                                  >
                                    {treasure.rarity}
                                  </Badge>
                                )}
                              </div>
                              {treasure.description && (
                                <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                  {treasure.description}
                                </p>
                              )}
                              <div className="flex items-center mt-2 text-xs text-gray-500">
                                <span className="flex items-center">
                                  <Sparkles className="w-3 h-3 mr-1 text-yellow-500" />
                                  {treasure.xp_reward} XP
                                </span>
                                {treasure.type && (
                                  <span className="ml-3">
                                    {treasure.type}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-green-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Location Mapping
              </h3>
              <p className="text-gray-600">
                Select locations for your campaign
              </p>
            </div>

            <Card className="glass-card border-0">
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold mb-4">Available Locations</h4>
                    
                    {isLoading.locations ? (
                      <div className="flex justify-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pulse-600"></div>
                      </div>
                    ) : locations.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <p>No locations found. Please create some locations first.</p>
                        <Button className="mt-4" onClick={() => onClose()}>
                          Go to Locations
                        </Button>
                      </div>
                    ) : (
                      <div className="grid gap-3 max-h-64 overflow-y-auto p-1 mb-6">
                        {locations.map((location) => (
                          <div 
                            key={location.id}
                            className={`p-4 rounded-lg border transition-colors cursor-pointer ${
                              selectedLocations.includes(location.id)
                                ? 'bg-pulse-50 border-pulse-200'
                                : 'bg-white hover:bg-gray-50 border-gray-200'
                            }`}
                            onClick={() => handleLocationToggle(location.id)}
                          >
                            <div className="flex items-start space-x-3">
                              <div className="flex-shrink-0 mt-0.5">
                                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                  selectedLocations.includes(location.id)
                                    ? 'bg-pulse-600 border-pulse-700'
                                    : 'border-gray-300'
                                }`}>
                                  {selectedLocations.includes(location.id) && (
                                    <Check className="w-3 h-3 text-white" />
                                  )}
                                </div>
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <h5 className="font-medium text-gray-900 truncate">
                                    {location.name || 'Unnamed Location'}
                                  </h5>
                                  {location.type && (
                                    <Badge 
                                      variant="outline" 
                                      className="ml-2 text-xs capitalize"
                                    >
                                      {String(location.type).replace('_', ' ')}
                                    </Badge>
                                  )}
                                </div>
                                {location.address && (
                                  <p className="text-sm text-gray-600 mt-1 line-clamp-1">
                                    {location.address}
                                  </p>
                                )}
                                {location.lat !== null && location.lng !== null && (
                                  <div className="flex items-center mt-2 text-xs text-gray-500">
                                    <MapPin className="w-3 h-3 mr-1 text-red-500" />
                                    {Number(location.lat).toFixed(4)}, {Number(location.lng).toFixed(4)}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="text-lg font-semibold mb-4">Campaign Settings</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium block mb-2">
                            Treasure Density
                          </Label>
                          <div className="flex flex-wrap gap-2">
                            {['Low (5-10)', 'Medium (10-15)', 'High (15+)'].map((density) => (
                              <Button
                                key={density}
                                variant="outline"
                                size="sm"
                                className={`${
                                  campaignData.treasure_density === density
                                    ? 'bg-pulse-100 border-pulse-600 text-pulse-800'
                                    : 'bg-white hover:bg-gray-50'
                                }`}
                                onClick={() =>
                                  setCampaignData({
                                    ...campaignData,
                                    treasure_density: density,
                                  })
                                }
                              >
                                {density}
                                {campaignData.treasure_density === density && (
                                  <Check className="w-4 h-4 ml-1.5" />
                                )}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium block mb-2">
                            Coverage Area
                          </Label>
                          <div className="flex flex-wrap gap-2">
                            {['Block Radius', 'City-Wide', 'Custom'].map((area) => (
                              <Button
                                key={area}
                                variant="outline"
                                size="sm"
                                className={`${
                                  campaignData.coverage_area === area
                                    ? 'bg-pulse-100 border-pulse-600 text-pulse-800'
                                    : 'bg-white hover:bg-gray-50'
                                }`}
                                onClick={() =>
                                  setCampaignData({
                                    ...campaignData,
                                    coverage_area: area,
                                  })
                                }
                              >
                                {area}
                                {campaignData.coverage_area === area && (
                                  <Check className="w-4 h-4 ml-1.5" />
                                )}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-pulse-100 to-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-pulse-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Preview & Launch
              </h3>
              <p className="text-gray-600">
                Review your campaign before going live
              </p>
            </div>

            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>Campaign Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-600">
                      Campaign Name
                    </Label>
                    <p className="font-semibold">
                      {campaignData.name || "Untitled Campaign"}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">
                      Duration
                    </Label>
                    <p className="font-semibold">
                      {campaignData.start_date && campaignData.end_date
                        ? `${campaignData.start_date} to ${campaignData.end_date}`
                        : "Not set"}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">
                      Budget
                    </Label>
                    <p className="font-semibold">
                      ${campaignData.budget || "0"}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">
                      Estimated Reach
                    </Label>
                    <p className="font-semibold">500-1,000 users</p>
                  </div>
                </div>

                <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                  <div className="flex items-center">
                    <Target className="w-5 h-5 text-green-600 mr-2" />
                    <span className="font-medium text-green-800">
                      Ready to Launch!
                    </span>
                  </div>
                  <p className="text-sm text-green-700 mt-1">
                    Your campaign meets all requirements and is ready to go
                    live.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  const handleSubmit = async () => {
    try {
      const campaignDataToSubmit = {
        name: campaignData.name,
        description: campaignData.description,
        start_date: campaignData.start_date,
        end_date: campaignData.end_date,
        budget: campaignData.budget ? parseFloat(campaignData.budget) : undefined,
        status: campaignData.status as 'active' | 'paused' | 'completed',
        merchant_id: isAdmin ? campaignData.merchant_id : merchantProfile?.id,
        treasure_locations: selectedLocations,
        treasures: selectedTreasures
      };

      let response;
      if (isEditMode && campaign) {
        response = await updateCampaign(campaign.id, campaignDataToSubmit);
        toast.success('Campaign updated successfully!');
      } else {
        response = await createCampaign(campaignDataToSubmit);
        toast.success('Campaign created successfully!');
      }
      
      onSuccess?.(response);
      onClose();
    } catch (error) {
      console.error(`Error ${isEditMode ? 'updating' : 'creating'} campaign:`, error);
      toast.error(`Failed to ${isEditMode ? 'update' : 'create'} campaign. Please try again.`);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl max-h-[90vh] overflow-auto">
        <Card className="glass-card border-0 shadow-2xl">
          <CardHeader className="bg-gradient-to-r from-pulse-50 to-pulse-100/50 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeft className="w-4 h-4" />
                </Button>
                <div>
                  <CardTitle className="text-xl">Create New Campaign</CardTitle>
                  <p className="text-sm text-gray-600">
                    Step {currentStep} of {steps.length}
                  </p>
                </div>
              </div>

              {/* Progress Steps */}
              <div className="flex items-center space-x-2">
                {steps.map((step) => (
                  <div
                    key={step.id}
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all",
                      step.id <= currentStep
                        ? "bg-pulse-500 text-white"
                        : "bg-gray-200 text-gray-600"
                    )}
                  >
                    {step.id}
                  </div>
                ))}
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-8">{renderStepContent()}</CardContent>

          <div className="p-6 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="glass-card border-0"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              <div className="text-sm text-gray-600">
                {currentStep} of {steps.length} steps
              </div>

              {currentStep === steps.length ? (
                <Button
                  className="bg-pulse-500 hover:bg-pulse-600 text-white shadow-lg"
                  onClick={handleSubmit}
                >
                  {isEditMode ? 'Update Campaign' : 'Create Campaign'}
                </Button>
              ) : (
                <Button
                  onClick={nextStep}
                  className="bg-pulse-500 hover:bg-pulse-600 text-white"
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CampaignWizard;
