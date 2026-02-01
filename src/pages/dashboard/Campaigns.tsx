import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Plus, Eye, Edit, Trash2, Download, Filter, Search, Zap, Target, TrendingUp, MoreVertical, Clock, Loader2 } from "lucide-react";
import { getTreasureById } from "@/lib/api/treasures";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import CampaignWizard from "@/components/dashboard/CampaignWizard";
import {
  getCampaigns,
  createCampaign,
  updateCampaign,
  deleteCampaign,
  getCampaignStats,
  type Campaign as ApiCampaign,
  type CreateCampaignData,
} from "@/lib/api/campaigns";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@radix-ui/react-select";
import { useAuth } from "@/contexts/AuthContext";

interface Campaign extends Omit<ApiCampaign, 'treasures' | 'treasure_locations' | 'start_date' | 'end_date' | 'budget'> {
  treasures?: Array<{ id: string; name: string }>;
  treasure_locations?: Array<{ id: string; name: string }>;
  start_date: string | null;
  end_date: string | null;
  budget?: number | null;
  description?: string;
}

const Campaigns = () => {
  const { isAdmin, merchantProfile, canModify } = useAuth();
  const [showCampaignWizard, setShowCampaignWizard] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  const [viewingCampaign, setViewingCampaign] = useState<Campaign | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);
  const [treasures, setTreasures] = useState<Record<string, string>>({});
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  // Fetch campaigns
  const fetchCampaigns = async () => {
    try {
      console.log('Fetching campaigns with:', { isAdmin, merchantProfile: merchantProfile?.id });
      setLoading(true);
      const { data, count, page, totalPages } = await getCampaigns({
        search: searchTerm,
        status: statusFilter || undefined, // Send undefined instead of empty string
        merchant_id: isAdmin ? undefined : merchantProfile?.id, // Filter by merchant for non-admins
        page: pagination.page,
        limit: pagination.limit,
      });
      
      console.log('Campaigns fetched:', data.length);
      setCampaigns(data);
      setPagination(prev => ({
        ...prev,
        total: count,
        totalPages,
      }));
    } catch (error) {
      console.error("Failed to fetch campaigns:", error);
      setCampaigns([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Only fetch if we have the necessary auth info
    // For merchants, wait until merchantProfile is loaded
    if (!isAdmin && !merchantProfile) {
      console.log('Skipping fetch - waiting for merchant profile');
      setLoading(false);
      return;
    }
    fetchCampaigns();
  }, [searchTerm, statusFilter, pagination.page, pagination.limit, isAdmin, merchantProfile?.id]);

  // Fetch treasure names when viewing a campaign
  useEffect(() => {
    const fetchTreasureNames = async () => {
      if (!viewingCampaign?.treasures?.length) {
        return;
      }
      
      try {
        const newTreasuresMap: Record<string, string> = {};
        
        // Handle both string IDs and object formats
        const treasureIds = viewingCampaign.treasures
          .map(treasure => {
            if (typeof treasure === 'string') {
              return treasure; // It's already a string ID
            } else if (treasure?.id) {
              return treasure.id; // It's an object with an id property
            }
            return null;
          })
          .filter((id): id is string => Boolean(id));
        
        // Fetch each treasure by ID to get its name
        for (const treasureId of treasureIds) {
          try {
            const treasureData = await getTreasureById(treasureId);
            if (treasureData?.name) {
              newTreasuresMap[treasureId] = treasureData.name;
            }
          } catch (error) {
            console.error(`Failed to fetch treasure ${treasureId}:`, error);
          }
        }
        
        setTreasures(prev => ({
          ...prev,
          ...newTreasuresMap
        }));
      } catch (error) {
        console.error('Error fetching treasure names:', error);
      }
    };

    fetchTreasureNames();
  }, [viewingCampaign]);

  // Handle campaign creation and updates
  const handleCampaignSuccess = (campaign: Campaign) => {
    setCampaigns(prev => {
      const exists = prev.some(c => c.id === campaign.id);
      if (exists) {
        return prev.map(c => c.id === campaign.id ? campaign : c);
      }
      return [campaign, ...prev];
    });
    setShowCampaignWizard(false);
    setEditingCampaign(null);
  };

  // Handle campaign deletion
  const handleDeleteCampaign = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this campaign?")) {
      return;
    }

    try {
      setDeleteLoading(id);
      await deleteCampaign(id);
      setCampaigns(prev => prev.filter(c => c.id !== id));
      // Update total count
      setPagination(prev => ({
        ...prev,
        total: Math.max(0, prev.total - 1),
      }));
    } catch (error) {
      console.error("Failed to delete campaign:", error);
    } finally {
      setDeleteLoading(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500";
      case "paused":
        return "bg-yellow-500";
      case "completed":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  // Calculate stats for the header
  const totalCampaigns = pagination.total;
  const activeCampaigns = campaigns.filter(c => c.status === "active").length;
  const totalRedemptions = campaigns.reduce((sum, c) => sum + (c.redemptions || 0), 0);
  const totalBudget = campaigns.reduce((sum, c) => sum + (c.budget || 0), 0);
  const avgROI = campaigns.length > 0 
    ? (campaigns.reduce((sum, c) => sum + (c.roi || 0), 0) / campaigns.length).toFixed(1)
    : 0;

  return (
    <div className="space-y-6">
      {/* Campaign Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display text-gray-900">
            Campaign Management
          </h2>
          <p className="text-gray-600 font-sans">
            Create and manage your AR treasure hunt campaigns
          </p>
        </div>
        <Button
          className="bg-pulse-500 hover:bg-pulse-600 text-white shadow-lg"
          onClick={() => setShowCampaignWizard(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Campaign
        </Button>
      </div>

      {/* Campaign Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium font-sans text-gray-600">
                  Total Campaigns
                </p>
                <p className="text-3xl font-bold font-display text-gray-900">
                  {totalCampaigns}
                </p>
              </div>
              <div className="w-8 h-8 bg-pulse-100 rounded-full flex items-center justify-center">
                <Zap className="w-5 h-5 text-pulse-600" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-sm font-sans text-green-600">
                {activeCampaigns} active
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium font-sans text-gray-600">
                  Total Redemptions
                </p>
                <p className="text-3xl font-bold font-display text-gray-900">
                  {totalRedemptions.toLocaleString()}
                </p>
              </div>
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Eye className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium font-sans text-gray-600">
                  Total Budget
                </p>
                <p className="text-3xl font-bold font-display text-gray-900">
                  ${totalBudget.toLocaleString()}
                </p>
              </div>
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium font-sans text-gray-600">
                  Avg. ROI
                </p>
                <p className="text-3xl font-bold font-display text-gray-900">
                  {avgROI}x
                </p>
              </div>
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Campaign Filters */}
      <Card className="glass-card border-0">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-48">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search campaigns..."
                  className="bg-white/50 pl-10"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setPagination(prev => ({ ...prev, page: 1 }));
                  }}
                />
              </div>
            </div>
            <Select 
  value={statusFilter || undefined} 
  onValueChange={(value) => {
    setStatusFilter(value === "all" ? null : value);
    setPagination(prev => ({ ...prev, page: 1 }));
  }}
>
  <SelectTrigger className="w-32 bg-white/50">
    <SelectValue placeholder="All Statuses" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="all">All Statuses</SelectItem>
    <SelectItem value="active">Active</SelectItem>
    <SelectItem value="paused">Paused</SelectItem>
    <SelectItem value="completed">Completed</SelectItem>
  </SelectContent>
</Select>
            <Button variant="outline" className="glass-card border-0">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Campaign List */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <p>Loading campaigns...</p>
        </div>
      ) : campaigns.length === 0 ? (
        <Card className="glass-card border-0">
          <CardContent className="p-8 text-center">
            <p className="text-gray-500">No campaigns found</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4">
            {campaigns.map((campaign) => (
              <Card
                key={campaign.id}
                className="glass-card border-0 hover:shadow-elegant-hover transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div
                        className={cn(
                          "w-3 h-3 rounded-full",
                          getStatusColor(campaign.status)
                        )}
                      ></div>
                      <div>
                        <h3 className="text-lg font-semibold font-display text-gray-900">
                          {campaign.name}
                        </h3>
                        <p className="text-sm font-sans text-gray-600">
                          {campaign.start_date} - {campaign.end_date}
                        </p>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem 
                          onClick={() => setViewingCampaign(campaign)}
                          className="cursor-pointer"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => setEditingCampaign(campaign)}
                          className="cursor-pointer"
                          disabled={!canModify}
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          className="text-red-600 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteCampaign(campaign.id);
                          }}
                          disabled={deleteLoading === campaign.id || !canModify}
                        >
                          {deleteLoading === campaign.id ? (
                            <span className="flex items-center">
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Deleting...
                            </span>
                          ) : (
                            <span className="flex items-center">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </span>
                          )}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm font-sans text-gray-600">Treasures</p>
                      <p className="text-xl font-semibold font-display">
                        {campaign.treasure_count}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-sans text-gray-600">Redemptions</p>
                      <p className="text-xl font-semibold font-display">
                        {campaign.redemptions}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-sans text-gray-600">Budget</p>
                      <p className="text-xl font-semibold font-display">
                        ${campaign.budget?.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-sans text-gray-600">ROI</p>
                      <p className="text-xl font-semibold font-display text-green-600">
                        {campaign.roi}x
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <Badge
                      variant={
                        campaign.status === "active" ? "default" : "secondary"
                      }
                      className={
                        campaign.status === "active"
                          ? "bg-green-500 hover:bg-green-600"
                          : ""
                      }
                    >
                      {campaign.status.charAt(0).toUpperCase() +
                        campaign.status.slice(1)}
                    </Badge>
                    <div className="flex items-center text-sm font-sans text-gray-600">
                      <Zap className="w-4 h-4 mr-1 text-pulse-500" />
                      Performance:{" "}
                      {(
                        (campaign.redemptions / campaign.treasure_count) *
                        100
                      ).toFixed(1)}
                      %
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex justify-between items-center mt-4">
              <Button
                variant="outline"
                disabled={pagination.page === 1}
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
              >
                Previous
              </Button>
              <span className="text-sm text-gray-600">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <Button
                variant="outline"
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}

      {/* Campaign Wizard */}
      {showCampaignWizard || editingCampaign ? (
        <CampaignWizard 
          campaign={editingCampaign || undefined}
          onClose={() => {
            setShowCampaignWizard(false);
            setEditingCampaign(null);
          }}
          onSuccess={handleCampaignSuccess}
        />
      ) : null}

      {/* View Campaign Dialog */}
      {viewingCampaign && (
        <Dialog open={!!viewingCampaign} onOpenChange={(open) => !open && setViewingCampaign(null)}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>{viewingCampaign.name}</DialogTitle>
              <DialogDescription>
                Campaign details and statistics
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              {viewingCampaign.description && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Description</p>
                  <p className="text-sm text-muted-foreground">{viewingCampaign.description}</p>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium">Status</p>
                  <p className="text-sm text-muted-foreground capitalize">{viewingCampaign.status}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Budget</p>
                  <p className="text-sm text-muted-foreground">${viewingCampaign.budget?.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Start Date</p>
                  <p className="text-sm text-muted-foreground">
                    {viewingCampaign.start_date ? new Date(viewingCampaign.start_date).toLocaleDateString() : 'Not set'}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium">End Date</p>
                  <p className="text-sm text-muted-foreground">
                    {viewingCampaign.end_date ? new Date(viewingCampaign.end_date).toLocaleDateString() : 'Not set'}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium mb-2">Treasures ({viewingCampaign.treasures?.length ?? 0})</p>
                <div className="grid gap-2">
                  {viewingCampaign.treasures?.length ? (
                    <>
                      {viewingCampaign.treasures.map((treasure) => {
                        const treasureId = typeof treasure === 'string' ? treasure : treasure?.id;
                        if (!treasureId) return null;
                        
                        const treasureName = treasures[treasureId] || 'Loading...';
                        return (
                          <div key={treasureId} className="flex items-center space-x-2">
                            <div className="w-2 h-2 rounded-full bg-pulse-500" />
                            <span className="text-sm">{treasureName}</span>
                          </div>
                        );
                      })}
                      {!viewingCampaign.treasures.some(t => treasures[typeof t === 'string' ? t : t?.id]) && (
                        <p className="text-xs text-muted-foreground">Loading treasure names...</p>
                      )}
                    </>
                  ) : (
                    <p className="text-sm text-muted-foreground">No treasures added</p>
                  )}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default Campaigns;