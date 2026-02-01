import React, { useState, useEffect } from "react";
import {
  Plus,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Star,
  Zap,
  MapPin,
  Users,
  TrendingUp,
  Clock,
  Target,
  Save,
  Camera,
  Sparkles,
  Gift,
  Trophy,
  Crown,
  Gem,
  Flame,
  LucideIcon,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { getTreasures, createTreasure, deleteTreasure, getTreasureStats } from "@/lib/api/treasures";
import { getBrands } from "@/lib/api/brands";
import { getCoupons } from "@/lib/api/coupons";
import { getMerchants } from "@/lib/api/merchants"; // Add this import
import { useAuth } from "@/contexts/AuthContext";

// Add Merchant interface
interface Merchant {
  id: string;
  name: string;
}
type TreasureRarity =
  | "common"
  | "uncommon"
  | "rare"
  | "epic"
  | "legendary"
  | "mythic"
  | "exotic"
  | "supreme";
type TreasureType =
  | "object"
  | "human"
  | "activity"
  | "landmark"
  | "nature"
  | "vehicle"
  | "animal"
  | "artwork";

interface Treasure {
  id: string;
  name: string;
  description: string;
  type: TreasureType;
  rarity: TreasureRarity;
  xpReward: number;
  difficulty: number;
  detectionKeywords: string[];
  couponId: string;
  couponTitle: string;
  merchantId: string;
  merchantName: string;
  brandId: string;
  brandName: string;
  locationId?: string;
  locationName?: string;
  status: "active" | "inactive" | "draft";
  createdAt: string;
  totalFinds: number;
  successRate: number;
  estimatedDuration: number;
}

interface Brand {
  id: string;
  name: string;
}

interface Coupon {
  id: string;
  title: string;
}

const Treasures = () => {
  const { isAdmin, merchantProfile, canModify } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [rarityFilter, setRarityFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [viewTreasure, setViewTreasure] = useState<Treasure | undefined>();
  const [editTreasure, setEditTreasure] = useState<Treasure | undefined>();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [merchants, setMerchants] = useState<Merchant[]>([]); // Add merchants state
  const [treasures, setTreasures] = useState<Treasure[]>([]);
  const [newTreasure, setNewTreasure] = useState<{
    name: string;
    description: string;
    type: TreasureType;
    rarity: TreasureRarity;
    xpReward: number;
    difficulty: number;
    detectionKeywords: string[];
    couponId: string;
    merchantId: string;
    brandId: string;
    status: "active" | "inactive" | "draft";
    estimatedDuration: number;
  }>({
    name: "",
    description: "",
    type: "object",
    rarity: "common",
    xpReward: 10,
    difficulty: 3,
    detectionKeywords: [],
    couponId: "",
    merchantId: isAdmin ? "" : (merchantProfile?.id || ""),
    brandId: "",
    status: "active",
    estimatedDuration: 10,
  });
  const [keywordInput, setKeywordInput] = useState("");

  const typeConfig = {
    object: { name: "Object", icon: Target },
    human: { name: "Human", icon: Users },
    activity: { name: "Activity", icon: Zap },
    landmark: { name: "Landmark", icon: MapPin },
    nature: { name: "Nature", icon: Star },
    vehicle: { name: "Vehicle", icon: Clock },
    animal: { name: "Animal", icon: Target },
    artwork: { name: "Artwork", icon: Sparkles },
  } as const satisfies Record<TreasureType, { name: string; icon: LucideIcon }>;

  const rarityConfig = {
    common: {
      color: "bg-gray-100 text-gray-800 border-gray-200",
      name: "Common",
      icon: Target,
    },
    uncommon: {
      color: "bg-green-100 text-green-800 border-green-200",
      name: "Uncommon",
      icon: Star,
    },
    rare: {
      color: "bg-blue-100 text-blue-800 border-blue-200",
      name: "Rare",
      icon: Gem,
    },
    epic: {
      color: "bg-purple-100 text-purple-800 border-purple-200",
      name: "Epic",
      icon: Trophy,
    },
    legendary: {
      color: "bg-orange-100 text-orange-800 border-orange-200",
      name: "Legendary",
      icon: Crown,
    },
    mythic: {
      color: "bg-yellow-100 text-yellow-800 border-yellow-200",
      name: "Mythic",
      icon: Sparkles,
    },
    exotic: {
      color: "bg-indigo-100 text-indigo-800 border-indigo-200",
      name: "Exotic",
      icon: Zap,
    },
    supreme: {
      color: "bg-red-100 text-red-800 border-red-200",
      name: "Supreme",
      icon: Flame,
    },
  } as const satisfies Record<TreasureRarity, { color: string; name: string; icon: LucideIcon }>;

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Determine target merchant ID
        const targetMerchantId = isAdmin ? newTreasure.merchantId : merchantProfile?.id;
        
        // Fetch treasures, brands, coupons, and merchants in parallel
        const [treasuresResponse, brandsResponse, couponsResponse, merchantsResponse] = await Promise.all([
          getTreasures({
            search: searchQuery,
            status: statusFilter === "all" ? "" : statusFilter,
            type: typeFilter === "all" ? "" : typeFilter,
            rarity: rarityFilter === "all" ? "" : rarityFilter,
            merchant_id: isAdmin ? "" : (merchantProfile?.id || ""),
            limit: 100,
            page: 1,
          }),
          getBrands({ 
            limit: 100,
            merchant_id: targetMerchantId || ""
          }),
          getCoupons({ 
            limit: 100,
            merchant_id: targetMerchantId || ""
          }),
          getMerchants({ limit: 100 }), // Fetch merchants
        ]);

        // Enhance treasures with additional data
        const enhancedTreasures = await Promise.all(
          treasuresResponse.data.map(async (treasure: any) => {
            const stats = await getTreasureStats(treasure.id);
            const brand = brandsResponse.data.find((b: any) => b.id === treasure.brand_id);
            const coupon = couponsResponse.data.find((c: any) => c.id === treasure.coupon_id);
            const merchant = merchantsResponse.data.find((m: any) => m.id === treasure.merchant_id);

            return {
              ...treasure,
              xpReward: treasure.xp_reward,
              detectionKeywords: treasure.detection_keywords || [],
              couponId: treasure.coupon_id,
              couponTitle: coupon?.title || "Unknown Coupon",
              merchantId: treasure.merchant_id,
              merchantName: merchant?.name || "Unknown Merchant", // Use actual merchant name
              brandId: treasure.brand_id,
              brandName: brand?.name || "Unknown Brand",
              locationId: treasure.location_id,
              status: treasure.status,
              createdAt: treasure.created_at,
              totalFinds: stats.totalFinds,
              successRate: stats.successRate,
              estimatedDuration: treasure.estimated_duration,
            };
          })
        );

        setTreasures(enhancedTreasures);
        setBrands(brandsResponse.data);
        setCoupons(couponsResponse.data);
        setMerchants(merchantsResponse.data); // Set merchants
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [searchQuery, statusFilter, typeFilter, rarityFilter, newTreasure.merchantId, merchantProfile?.id, isAdmin]);

  const handleAddTreasure = async () => {
    // Validate required fields
    if (!newTreasure.couponId || !newTreasure.brandId) {
      alert("Please select both a coupon and a brand");
      return;
    }

    try {
      const createdTreasure = await createTreasure({
        name: newTreasure.name,
        description: newTreasure.description,
        type: newTreasure.type,
        rarity: newTreasure.rarity,
        xp_reward: newTreasure.xpReward,
        difficulty: newTreasure.difficulty,
        detection_keywords: newTreasure.detectionKeywords,
        coupon_id: newTreasure.couponId,
        merchant_id: newTreasure.merchantId || null, // Send null if empty
        brand_id: newTreasure.brandId,
        status: newTreasure.status,
        estimated_duration: newTreasure.estimatedDuration,
      });

      // Find the brand, coupon, and merchant for the new treasure
      const brand = brands.find(b => b.id === newTreasure.brandId);
      const coupon = coupons.find(c => c.id === newTreasure.couponId);
      const merchant = merchants.find(m => m.id === newTreasure.merchantId);

      // Add the new treasure to the state
      setTreasures(prev => [
        ...prev,
        {
          ...createdTreasure,
          xpReward: createdTreasure.xp_reward,
          detectionKeywords: createdTreasure.detection_keywords || [],
          couponId: createdTreasure.coupon_id,
          couponTitle: coupon?.title || "Unknown Coupon",
          merchantId: createdTreasure.merchant_id,
          merchantName: merchant?.name || "Unknown Merchant",
          brandId: createdTreasure.brand_id,
          brandName: brand?.name || "Unknown Brand",
          locationId: createdTreasure.location_id,
          status: createdTreasure.status,
          createdAt: createdTreasure.created_at,
          totalFinds: 0,
          successRate: 0,
          estimatedDuration: createdTreasure.estimated_duration,
        },
      ]);

      setIsAddDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error('Error adding treasure:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateTreasure = async () => {
    if (!editTreasure?.id) return;
    
    try {
      setIsLoading(true);
      // Use your update API function here
      // Example: await updateTreasure(editTreasure.id, editTreasure);
      
      // Update local state
      setTreasures(treasures.map(t => 
        t.id === editTreasure.id ? { ...editTreasure } : t
      ));
      
      setEditTreasure(undefined);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating treasure:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteTreasure = async (id: string) => {
    try {
      await deleteTreasure(id);
      setTreasures(treasures.filter(treasure => treasure.id !== id));
    } catch (error) {
      console.error('Error deleting treasure:', error);
    }
  };

  const handleEditClick = (treasure: Treasure) => {
    setEditTreasure(treasure);
    setIsEditing(true);
  };

  const resetForm = () => {
    setNewTreasure({
      name: "",
      description: "",
      type: "object",
      rarity: "common",
      xpReward: 10,
      difficulty: 3,
      detectionKeywords: [],
      couponId: "",
      merchantId: isAdmin ? "" : (merchantProfile?.id || ""),
      brandId: "",
      status: "active",
      estimatedDuration: 10,
    });
  };

  const addKeyword = () => {
    if (keywordInput.trim() && !newTreasure.detectionKeywords.includes(keywordInput.trim())) {
      setNewTreasure({
        ...newTreasure,
        detectionKeywords: [...newTreasure.detectionKeywords, keywordInput.trim()],
      });
      setKeywordInput("");
    }
  };

  const removeKeyword = (keyword: string) => {
    setNewTreasure({
      ...newTreasure,
      detectionKeywords: newTreasure.detectionKeywords.filter(k => k !== keyword),
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-200";
      case "inactive":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "draft":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const filteredTreasures = treasures.filter((treasure) => {
    return (
      (statusFilter === "all" || treasure.status === statusFilter) &&
      (rarityFilter === "all" || treasure.rarity === rarityFilter as TreasureRarity) &&
      (typeFilter === "all" || treasure.type === typeFilter as TreasureType)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display text-gray-900">
            Treasures
          </h2>
          <p className="text-gray-600 font-sans">
            Manage AR treasure hunts and AI detection challenges
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-pulse-500 hover:bg-pulse-600 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add Treasure
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="font-display">Add New Treasure</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="treasureName" className="font-sans">
                    Treasure Name
                  </Label>
                  <Input
                    id="treasureName"
                    value={newTreasure.name}
                    onChange={(e) =>
                      setNewTreasure({ ...newTreasure, name: e.target.value })
                    }
                    placeholder="Enter treasure name"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="brand" className="font-sans">
                    Brand
                  </Label>
                  <Select
                    value={newTreasure.brandId}
                    onValueChange={(value) =>
                      setNewTreasure({ ...newTreasure, brandId: value })
                    }
                    disabled={isAdmin ? (!newTreasure.merchantId || brands.length === 0) : (isLoading || brands.length === 0)}
                  >
                    <SelectTrigger className="bg-white/50">
                      <SelectValue placeholder={
                        isAdmin
                          ? (newTreasure.merchantId
                              ? (isLoading ? "Loading brands..." : (brands.length === 0 ? "No brands for this merchant" : "Select brand"))
                              : "Select merchant first")
                          : (isLoading ? "Loading brands..." : (brands.length === 0 ? "No brands for your merchant" : "Select brand"))
                      } />
                    </SelectTrigger>
                    {brands.length > 0 && (
                      <SelectContent>
                        {brands.map((brand) => (
                          <SelectItem key={brand.id} value={brand.id}>
                            {brand.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    )}
                  </Select>
                  {brands.length === 0 && !isLoading && (
                    <p className="text-sm text-red-500 mt-1">
                      {isAdmin 
                        ? (newTreasure.merchantId ? "No brands found for this merchant." : "Select a merchant first.")
                        : "No brands found for your merchant. Please add brands first."}
                    </p>
                  )}
                </div>
                {/* Only show merchant field to admins */}
                {isAdmin && (
                  <div>
                    <Label htmlFor="merchant" className="font-sans">
                      Merchant (Optional)
                    </Label>
                    <Select
                      value={newTreasure.merchantId || "none"} // Use "none" as the empty value
                      onValueChange={(value) => {
                        const newMerchantId = value === "none" ? "" : value;
                        setNewTreasure({ 
                          ...newTreasure, 
                          merchantId: newMerchantId,
                          brandId: "",  // Reset brand when merchant changes
                          couponId: ""  // Reset coupon when merchant changes
                        });
                      }}
                      disabled={isLoading || merchants.length === 0}
                    >
                      <SelectTrigger className="bg-white/50">
                        <SelectValue placeholder={
                          isLoading ? "Loading merchants..." : 
                          merchants.length === 0 ? "No merchants available" : "Select merchant"
                        } />
                      </SelectTrigger>
                      {merchants.length > 0 && (
                        <SelectContent>
                          <SelectItem value="none">None</SelectItem>
                          {merchants.map((merchant) => (
                            <SelectItem key={merchant.id} value={merchant.id}>
                              {merchant.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      )}
                    </Select>
                  </div>
                )}
                <div>
                  <Label htmlFor="type" className="font-sans">
                    Type
                  </Label>
                  <Select
                    value={newTreasure.type}
                    onValueChange={(value) =>
                      setNewTreasure({ ...newTreasure, type: value as TreasureType })
                    }
                  >
                    <SelectTrigger className="bg-white/50">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(typeConfig).map(([type, config]) => (
                        <SelectItem key={type} value={type}>
                          {config.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="rarity" className="font-sans">
                    Rarity
                  </Label>
                  <Select
                    value={newTreasure.rarity}
                    onValueChange={(value) =>
                      setNewTreasure({ ...newTreasure, rarity: value as TreasureRarity })
                    }
                  >
                    <SelectTrigger className="bg-white/50">
                      <SelectValue placeholder="Select rarity" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(rarityConfig).map(([rarity, config]) => (
                        <SelectItem key={rarity} value={rarity}>
                          {config.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="coupon" className="font-sans">
                    Coupon Reward
                  </Label>
                  <Select
                    value={newTreasure.couponId}
                    onValueChange={(value) =>
                      setNewTreasure({ ...newTreasure, couponId: value })
                    }
                    disabled={isAdmin ? (!newTreasure.merchantId || coupons.length === 0) : (isLoading || coupons.length === 0)}
                  >
                    <SelectTrigger className="bg-white/50">
                      <SelectValue placeholder={
                        isAdmin
                          ? (newTreasure.merchantId
                              ? (isLoading ? "Loading coupons..." : (coupons.length === 0 ? "No coupons for this merchant" : "Select coupon"))
                              : "Select merchant first")
                          : (isLoading ? "Loading coupons..." : (coupons.length === 0 ? "No coupons for your merchant" : "Select coupon"))
                      } />
                    </SelectTrigger>
                    {coupons.length > 0 && (
                      <SelectContent>
                        {coupons.map((coupon) => (
                          <SelectItem key={coupon.id} value={coupon.id}>
                            {coupon.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    )}
                  </Select>
                  {coupons.length === 0 && !isLoading && (
                    <p className="text-sm text-red-500 mt-1">
                      {isAdmin 
                        ? (newTreasure.merchantId ? "No coupons found for this merchant." : "Select a merchant first.")
                        : "No coupons found for your merchant. Please add coupons first."}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="xpReward" className="font-sans">
                    XP Reward
                  </Label>
                  <Input
                    id="xpReward"
                    type="number"
                    value={newTreasure.xpReward}
                    onChange={(e) =>
                      setNewTreasure({ ...newTreasure, xpReward: parseInt(e.target.value) || 0 })
                    }
                    placeholder="Enter XP reward amount"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="difficulty" className="font-sans">
                    Difficulty (1-10)
                  </Label>
                  <Input
                    id="difficulty"
                    type="number"
                    min="1"
                    max="10"
                    value={newTreasure.difficulty}
                    onChange={(e) =>
                      setNewTreasure({ ...newTreasure, difficulty: parseInt(e.target.value) || 3 })
                    }
                    placeholder="Enter difficulty level"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="duration" className="font-sans">
                    Estimated Duration (minutes)
                  </Label>
                  <Input
                    id="duration"
                    type="number"
                    value={newTreasure.estimatedDuration}
                    onChange={(e) =>
                      setNewTreasure({ ...newTreasure, estimatedDuration: parseInt(e.target.value) || 10 })
                    }
                    placeholder="Enter estimated duration"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="status" className="font-sans">
                    Status
                  </Label>
                  <Select
                    value={newTreasure.status}
                    onValueChange={(value) =>
                      setNewTreasure({ ...newTreasure, status: value as "active" | "inactive" | "draft" })
                    }
                  >
                    <SelectTrigger className="bg-white/50">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="description" className="font-sans">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={newTreasure.description}
                  onChange={(e) =>
                    setNewTreasure({ ...newTreasure, description: e.target.value })
                  }
                  placeholder="Describe the treasure hunt..."
                  className="bg-white/50"
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="keywords" className="font-sans">
                  Detection Keywords
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="keywords"
                    value={keywordInput}
                    onChange={(e) => setKeywordInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addKeyword()}
                    placeholder="Add keywords for AI detection"
                    className="bg-white/50"
                  />
                  <Button onClick={addKeyword} variant="outline">
                    Add
                  </Button>
                </div>
                {newTreasure.detectionKeywords.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {newTreasure.detectionKeywords.map((keyword) => (
                      <Badge key={keyword} variant="outline" className="flex items-center gap-1">
                        {keyword}
                        <button 
                          onClick={() => removeKeyword(keyword)}
                          className="text-gray-500 hover:text-red-500"
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsAddDialogOpen(false);
                    resetForm();
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAddTreasure}
                  className="bg-pulse-500 hover:bg-pulse-600 text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Add Treasure
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-sans text-gray-600">
                  Total Treasures
                </p>
                <p className="text-2xl font-bold font-display text-gray-900">
                  {treasures.length}
                </p>
              </div>
              <Star className="w-8 h-8 text-pulse-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-sans text-gray-600">Active Hunts</p>
                <p className="text-2xl font-bold font-display text-gray-900">
                  {treasures.filter((t) => t.status === "active").length}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-sans text-gray-600">Total Finds</p>
                <p className="text-2xl font-bold font-display text-gray-900">
                  {treasures.reduce(
                    (sum, treasure) => sum + treasure.totalFinds,
                    0
                  )}
                </p>
              </div>
              <Target className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-sans text-gray-600">
                  Avg Success Rate
                </p>
                <p className="text-2xl font-bold font-display text-gray-900">
                  {Math.round(
                    treasures.reduce(
                      (sum, treasure) => sum + treasure.successRate,
                      0
                    ) / treasures.length
                  )}
                  %
                </p>
              </div>
              <Trophy className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="glass-card border-0">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search treasures, keywords, or descriptions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/50"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32 bg-white/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                </SelectContent>
              </Select>
              <Select value={rarityFilter} onValueChange={setRarityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by rarity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Rarities</SelectItem>
                  {Object.keys(rarityConfig).map((key) => (
                    <SelectItem key={key} value={key}>
                      {rarityConfig[key as TreasureRarity].name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-32 bg-white/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {Object.entries(typeConfig).map(([type, config]) => (
                    <SelectItem key={type} value={type}>
                      {config.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Treasures Table */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="font-display">
            Treasure Hunts Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-sans">Treasure</TableHead>
                <TableHead className="font-sans">Type</TableHead>
                <TableHead className="font-sans">Rarity</TableHead>
                <TableHead className="font-sans">Difficulty</TableHead>
                <TableHead className="font-sans">Reward</TableHead>
                <TableHead className="font-sans">Performance</TableHead>
                <TableHead className="font-sans">Duration</TableHead>
                <TableHead className="font-sans">Status</TableHead>
                <TableHead className="font-sans">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTreasures.map((treasure) => {
                const RarityIcon = rarityConfig[treasure.rarity].icon;
                const TypeIcon = typeConfig[treasure.type].icon;

                return (
                  <TableRow key={treasure.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-pulse-500 to-pulse-600 rounded-lg flex items-center justify-center">
                          <RarityIcon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium font-sans">
                            {treasure.name}
                          </p>
                          <p className="text-sm text-gray-500 font-sans">
                            {treasure.description.substring(0, 40)}...
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <TypeIcon className="w-4 h-4 text-gray-500" />
                        <span className="font-sans">
                          {typeConfig[treasure.type].name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={rarityConfig[treasure.rarity].color}
                      >
                        <RarityIcon className="w-3 h-3 mr-1" />
                        {rarityConfig[treasure.rarity].name}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            treasure.difficulty <= 3
                              ? "bg-green-500"
                              : treasure.difficulty <= 6
                              ? "bg-yellow-500"
                              : treasure.difficulty <= 8
                              ? "bg-orange-500"
                              : "bg-red-500"
                          }`}
                        ></div>
                        <span className="font-sans">
                          {treasure.difficulty}/10
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-orange-400" />
                          <span className="font-sans">
                            {treasure.xpReward} XP
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Gift className="w-4 h-4 text-green-400" />
                          <span className="text-xs text-gray-500 font-sans">
                            {treasure.couponTitle.substring(0, 15)}...
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="font-sans">
                            {treasure.totalFinds} finds
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="font-sans text-gray-500">
                            {treasure.successRate}% success
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="font-sans">
                          {treasure.estimatedDuration}m
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(treasure.status)}>
                        {treasure.status.charAt(0).toUpperCase() +
                          treasure.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem 
                            onClick={() => handleEditClick(treasure)}
                            disabled={!canModify}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem disabled={!canModify}>
                            <Camera className="mr-2 h-4 w-4" />
                            Test AR
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setViewTreasure(treasure)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-red-600"
                            onClick={() => handleDeleteTreasure(treasure.id)}
                            disabled={!canModify}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* View Treasure Dialog */}
      <Dialog open={!!viewTreasure} onOpenChange={(open) => !open && setViewTreasure(undefined)}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-display flex items-center">
              {viewTreasure?.name || 'Treasure Details'}
              {viewTreasure?.status && (
                <Badge 
                  className={`ml-3 ${getStatusColor(viewTreasure.status)}`}
                >
                  {viewTreasure.status.charAt(0).toUpperCase() + viewTreasure.status.slice(1)}
                </Badge>
              )}
            </DialogTitle>
          </DialogHeader>
          {viewTreasure && (
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 font-sans">Description</h4>
                    <p className="mt-1 text-gray-900 font-sans">
                      {viewTreasure.description || 'No description provided.'}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 font-sans">Type & Rarity</h4>
                    <div className="mt-1 flex items-center space-x-4">
                      <div className="flex items-center">
                        {viewTreasure?.type && typeConfig[viewTreasure.type]?.icon && (
                          React.createElement(typeConfig[viewTreasure.type].icon as LucideIcon, { className: "w-4 h-4 mr-1 text-gray-500" })
                        )}
                        <span className="text-gray-900 font-sans">
                          {viewTreasure?.type ? (typeConfig[viewTreasure.type]?.name || viewTreasure.type) : 'N/A'}
                        </span>
                      </div>
                      <div className="flex items-center">
                        {viewTreasure?.rarity && rarityConfig[viewTreasure.rarity]?.icon && (
                          React.createElement(rarityConfig[viewTreasure.rarity].icon as LucideIcon, { className: "w-4 h-4 mr-1 text-gray-500" })
                        )}
                        <span className="text-gray-900 font-sans">
                          {viewTreasure?.rarity ? (rarityConfig[viewTreasure.rarity]?.name || viewTreasure.rarity) : 'N/A'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 font-sans">Difficulty</h4>
                    <div className="mt-1 flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                        <div 
                          className={`h-2.5 rounded-full ${
                            viewTreasure.difficulty <= 3 
                              ? 'bg-green-500' 
                              : viewTreasure.difficulty <= 6 
                                ? 'bg-yellow-500' 
                                : viewTreasure.difficulty <= 8 
                                  ? 'bg-orange-500' 
                                  : 'bg-red-500'
                          }`}
                          style={{ width: `${viewTreasure.difficulty * 10}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-700 font-sans">
                        {viewTreasure.difficulty}/10
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 font-sans">Detection Keywords</h4>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {viewTreasure.detectionKeywords?.length ? (
                        viewTreasure.detectionKeywords.map((keyword, i) => (
                          <Badge key={i} variant="outline" className="font-normal">
                            {keyword}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-sm text-gray-500 font-sans">No keywords specified</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="text-sm font-medium text-gray-500 font-sans mb-3">Rewards</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-500 mr-2" />
                          <span className="font-sans">XP Reward</span>
                        </div>
                        <span className="font-medium font-sans">{viewTreasure.xpReward} XP</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Gift className="w-4 h-4 text-green-500 mr-2" />
                          <span className="font-sans">Coupon</span>
                        </div>
                        <span className="font-medium font-sans">
                          {viewTreasure.couponTitle || 'No coupon'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="text-sm font-medium text-gray-500 font-sans mb-3">Performance</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold font-display">{viewTreasure.totalFinds}</p>
                        <p className="text-xs text-gray-500 font-sans">Total Finds</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold font-display">{viewTreasure.successRate}%</p>
                        <p className="text-xs text-gray-500 font-sans">Success Rate</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="text-sm font-medium text-gray-500 font-sans mb-3">Details</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500 font-sans">Estimated Duration</span>
                        <span className="text-sm font-medium font-sans">
                          {viewTreasure.estimatedDuration} minutes
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500 font-sans">Brand</span>
                        <span className="text-sm font-medium font-sans">
                          {viewTreasure.brandName || 'N/A'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500 font-sans">Merchant</span>
                        <span className="text-sm font-medium font-sans">
                          {viewTreasure.merchantName || 'N/A'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500 font-sans">Created</span>
                        <span className="text-sm font-medium font-sans">
                          {new Date(viewTreasure.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewTreasure(undefined)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Treasure Dialog */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-display flex items-center">
              Edit Treasure: {editTreasure?.name}
            </DialogTitle>
          </DialogHeader>
          {editTreasure && (
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="edit-name" className="font-sans">Name</Label>
                  <Input
                    id="edit-name"
                    value={editTreasure.name}
                    onChange={(e) => setEditTreasure({...editTreasure, name: e.target.value})}
                    placeholder="Enter treasure name"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-status" className="font-sans">Status</Label>
                  <Select
                    value={editTreasure.status}
                    onValueChange={(value) =>
                      setEditTreasure({...editTreasure, status: value as "active" | "inactive" | "draft"})
                    }
                  >
                    <SelectTrigger className="bg-white/50">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit-type" className="font-sans">Type</Label>
                  <Select
                    value={editTreasure.type}
                    onValueChange={(value) =>
                      setEditTreasure({...editTreasure, type: value as TreasureType})
                    }
                  >
                    <SelectTrigger className="bg-white/50">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(typeConfig).map(([type, config]) => (
                        <SelectItem key={type} value={type}>
                          <div className="flex items-center">
                            {React.createElement(config.icon, { className: "w-4 h-4 mr-2" })}
                            {config.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit-rarity" className="font-sans">Rarity</Label>
                  <Select
                    value={editTreasure.rarity}
                    onValueChange={(value) =>
                      setEditTreasure({...editTreasure, rarity: value as TreasureRarity})
                    }
                  >
                    <SelectTrigger className="bg-white/50">
                      <SelectValue placeholder="Select rarity" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(rarityConfig).map(([rarity, config]) => (
                        <SelectItem key={rarity} value={rarity}>
                          <div className="flex items-center">
                            {React.createElement(config.icon, { className: "w-4 h-4 mr-2" })}
                            {config.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit-xp" className="font-sans">XP Reward</Label>
                  <Input
                    id="edit-xp"
                    type="number"
                    value={editTreasure.xpReward}
                    onChange={(e) =>
                      setEditTreasure({...editTreasure, xpReward: parseInt(e.target.value) || 0})
                    }
                    placeholder="Enter XP reward"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-difficulty" className="font-sans">Difficulty (1-10)</Label>
                  <Input
                    id="edit-difficulty"
                    type="number"
                    min="1"
                    max="10"
                    value={editTreasure.difficulty}
                    onChange={(e) =>
                      setEditTreasure({...editTreasure, difficulty: parseInt(e.target.value) || 3})
                    }
                    placeholder="Enter difficulty level"
                    className="bg-white/50"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="edit-description" className="font-sans">Description</Label>
                <Textarea
                  id="edit-description"
                  value={editTreasure.description}
                  onChange={(e) =>
                    setEditTreasure({...editTreasure, description: e.target.value})
                  }
                  placeholder="Describe the treasure..."
                  className="bg-white/50"
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="edit-keywords" className="font-sans">Detection Keywords</Label>
                <div className="flex gap-2">
                  <Input
                    id="edit-keywords"
                    value={keywordInput}
                    onChange={(e) => setKeywordInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        if (keywordInput && !editTreasure.detectionKeywords.includes(keywordInput)) {
                          setEditTreasure({
                            ...editTreasure,
                            detectionKeywords: [...editTreasure.detectionKeywords, keywordInput]
                          });
                          setKeywordInput('');
                        }
                      }
                    }}
                    placeholder="Add keywords for AI detection"
                    className="bg-white/50"
                  />
                  <Button 
                    onClick={() => {
                      if (keywordInput && !editTreasure.detectionKeywords.includes(keywordInput)) {
                        setEditTreasure({
                          ...editTreasure,
                          detectionKeywords: [...editTreasure.detectionKeywords, keywordInput]
                        });
                        setKeywordInput('');
                      }
                    }}
                    variant="outline"
                  >
                    Add
                  </Button>
                </div>
                {editTreasure.detectionKeywords.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {editTreasure.detectionKeywords.map((keyword) => (
                      <Badge key={keyword} variant="outline" className="flex items-center gap-1">
                        {keyword}
                        <button 
                          onClick={() => {
                            setEditTreasure({
                              ...editTreasure,
                              detectionKeywords: editTreasure.detectionKeywords.filter(k => k !== keyword)
                            });
                          }}
                          className="text-gray-500 hover:text-red-500"
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleUpdateTreasure}
                  className="bg-pulse-500 hover:bg-pulse-600 text-white"
                  disabled={isLoading}
                >
                  {isLoading ? 'Saving...' : 'Save Changes'}
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Treasures;