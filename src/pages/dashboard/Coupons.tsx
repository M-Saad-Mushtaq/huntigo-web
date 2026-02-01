import React, { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Tag,
  Calendar,
  Percent,
  DollarSign,
  Users,
  TrendingUp,
  Clock,
  Building2,
  Star,
  Save,
  Copy,
  QrCode,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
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
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import {
  getCoupons,
  createCoupon,
  updateCoupon,
  deleteCoupon,
  getCouponStats,
  type Coupon as APICoupon,
  type DiscountType,
  type CouponStatus,
} from "../../lib/api/coupons";

import { 
  getMerchants,
  type Merchant 
} from "../../lib/api/merchants";
import { 
  getBrands,
  type Brand
} from "../../lib/api/brands";
import { useAuth } from "@/contexts/AuthContext";

type CouponRarity =
  | "common"
  | "uncommon"
  | "rare"
  | "epic"
  | "legendary"
  | "mythic"
  | "exotic"
  | "supreme";

interface Coupon extends APICoupon {
  rarity: CouponRarity;
  merchantName: string;
  brandName: string;
}

const Coupons = () => {
  const { isAdmin, merchantProfile, canModify } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [rarityFilter, setRarityFilter] = useState("all");
  const [merchantFilter, setMerchantFilter] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isStatusChangeDialogOpen, setIsStatusChangeDialogOpen] = useState(false);
  const [statusChangeCoupon, setStatusChangeCoupon] = useState<Coupon | null>(null);
  const [newStatus, setNewStatus] = useState<CouponStatus>("active");
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);

  interface NewCouponState {
    title: string;
    description: string;
    code: string;
    rarity: CouponRarity;
    discountType: DiscountType;
    discountValue: number;
    minimumPurchase: number;
    maxRedemptions: number;
    merchant_id: string;
    brand_id: string;
    start_date: string;
    end_date: string;
    xp_reward: number;
    status: CouponStatus;
  }

  const [newCoupon, setNewCoupon] = useState<NewCouponState>({
    title: "",
    description: "",
    code: "",
    rarity: "common",
    discountType: "percentage",
    discountValue: 0,
    minimumPurchase: 0,
    maxRedemptions: 100,
    merchant_id: isAdmin ? "" : (merchantProfile?.id || ""),
    brand_id: "",
    start_date: "",
    end_date: "",
    xp_reward: 10,
    status: "draft",
  });

  const rarityConfig = {
    common: {
      color: "bg-gray-100 text-gray-800 border-gray-200",
      name: "Common",
    },
    uncommon: {
      color: "bg-green-100 text-green-800 border-green-200",
      name: "Uncommon",
    },
    rare: { color: "bg-blue-100 text-blue-800 border-blue-200", name: "Rare" },
    epic: {
      color: "bg-purple-100 text-purple-800 border-purple-200",
      name: "Epic",
    },
    legendary: {
      color: "bg-orange-100 text-orange-800 border-orange-200",
      name: "Legendary",
    },
    mythic: {
      color: "bg-yellow-100 text-yellow-800 border-yellow-200",
      name: "Mythic",
    },
    exotic: {
      color: "bg-indigo-100 text-indigo-800 border-indigo-200",
      name: "Exotic",
    },
    supreme: {
      color: "bg-red-100 text-red-800 border-red-200",
      name: "Supreme",
    },
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Fetch merchants - filter for non-admin users
        const merchantsData = await getMerchants();
        if (isAdmin) {
          setMerchants(merchantsData.data || []);
        } else {
          // For merchants, only show their own merchant in the list
          const userMerchant = merchantsData.data?.find((m: Merchant) => m.id === merchantProfile?.id);
          setMerchants(userMerchant ? [userMerchant] : []);
        }
  
        // Fetch coupons
        await fetchCoupons();
      } catch (error) {
        toast.error("Failed to fetch data");
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };
  
    fetchData();
  }, [isAdmin, merchantProfile?.id]);
  
  useEffect(() => {
  const fetchBrandsForMerchant = async () => {
    // For admins: only fetch brands when merchant is selected
    // For merchants: fetch brands for their own merchant_id
    const targetMerchantId = isAdmin ? newCoupon.merchant_id : merchantProfile?.id;
    
    if (targetMerchantId) {
      try {
        const brandsData = await getBrands({ 
          merchant_id: targetMerchantId,
          status: 'active'
        });
        setBrands(brandsData.data || []);
      } catch (error) {
        toast.error("Failed to fetch brands");
        console.error("Error fetching brands:", error);
      }
    } else {
      setBrands([]);
    }
  };

  fetchBrandsForMerchant();
}, [newCoupon.merchant_id, merchantProfile?.id, isAdmin]);

  useEffect(() => {
    // Only fetch if we have the necessary auth info
    // For merchants, wait until merchantProfile is loaded
    if (!isAdmin && !merchantProfile) {
      console.log('Skipping coupons fetch - waiting for merchant profile');
      setIsLoading(false);
      return;
    }
    fetchCoupons();
  }, [page, statusFilter, rarityFilter, merchantFilter, searchQuery, isAdmin, merchantProfile?.id]);

  const fetchCoupons = async () => {
    console.log('Fetching coupons with:', { isAdmin, merchantProfile: merchantProfile?.id });
    setIsLoading(true);
    try {
      const params = {
        search: searchQuery,
        status: statusFilter !== "all" ? statusFilter : undefined,
        merchant_id: isAdmin 
          ? (merchantFilter !== "all" ? merchantFilter : undefined)
          : merchantProfile?.id,
        page,
        limit: 10,
      };

      const { data, count } = await getCoupons(params);
      
      console.log('Coupons fetched:', data.length);
      // Enhance coupons with merchant and brand names
      const enhancedCoupons = data.map(coupon => ({
        ...coupon,
        rarity: (coupon.rarity || "common") as CouponRarity,
        merchantName: merchants.find(m => m.id === coupon.merchant_id)?.name || "Unknown Merchant",
        brandName: brands.find(b => b.id === coupon.brand_id)?.name || "Unknown Brand"
      }));

      setCoupons(enhancedCoupons);
      setTotalPages(Math.ceil((count || 1) / 10));
    } catch (error) {
      console.error("Error fetching coupons:", error);
      setCoupons([]);
      toast.error("Failed to fetch coupons");
    } finally {
      setIsLoading(false);
    }
  };

  const filteredCoupons = coupons.filter((coupon) => {
    const matchesSearch =
      coupon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coupon.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coupon.brandName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || coupon.status === statusFilter;
    const matchesRarity =
      rarityFilter === "all" || coupon.rarity === rarityFilter;
    const matchesMerchant =
      merchantFilter === "all" || coupon.merchant_id === merchantFilter;

    return matchesSearch && matchesStatus && matchesRarity && matchesMerchant;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-200";
      case "inactive":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "expired":
        return "bg-red-100 text-red-800 border-red-200";
      case "draft":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Handlers for 3-dot menu actions
  const handleViewCoupon = (coupon: Coupon) => {
    setSelectedCoupon(coupon);
    setIsViewDialogOpen(true);
  };

  const handleEditCoupon = (coupon: Coupon) => {
    setSelectedCoupon(coupon);
    setNewCoupon({
      title: coupon.title,
      description: coupon.description || "",
      code: coupon.code,
      rarity: coupon.rarity,
      discountType: coupon.discount_type,
      discountValue: coupon.discount_value,
      minimumPurchase: coupon.minimum_purchase || 0,
      maxRedemptions: coupon.max_redemptions || 100,
      merchant_id: coupon.merchant_id,
      brand_id: coupon.brand_id || "",
      start_date: coupon.start_date || "",
      end_date: coupon.end_date || "",
      xp_reward: coupon.xp_reward,
      status: coupon.status
    });
    setIsEditDialogOpen(true);
  };

  const handleDeleteClick = (coupon: Coupon) => {
    setSelectedCoupon(coupon);
    setIsDeleteDialogOpen(true);
  };

  const handleOpenStatusChange = (coupon: Coupon) => {
    setStatusChangeCoupon(coupon);
    setNewStatus(coupon.status);
    setIsStatusChangeDialogOpen(true);
  };

  const handleStatusChange = async () => {
    if (!statusChangeCoupon) return;
    
    try {
      console.log('Updating coupon status:', statusChangeCoupon.id, 'to', newStatus);
      
      const updatedCoupon = await updateCoupon(statusChangeCoupon.id, {
        title: statusChangeCoupon.title,
        description: statusChangeCoupon.description,
        code: statusChangeCoupon.code,
        discount_type: statusChangeCoupon.discount_type,
        discount_value: statusChangeCoupon.discount_value,
        minimum_purchase: statusChangeCoupon.minimum_purchase,
        max_redemptions: statusChangeCoupon.max_redemptions,
        merchant_id: statusChangeCoupon.merchant_id,
        brand_id: statusChangeCoupon.brand_id,
        start_date: statusChangeCoupon.start_date,
        end_date: statusChangeCoupon.end_date,
        xp_reward: statusChangeCoupon.xp_reward,
        status: newStatus,
      });

      console.log('Coupon status updated successfully:', updatedCoupon);

      // Update coupon in the list
      setCoupons(prev => 
        prev.map(c => c.id === updatedCoupon.id ? {
          ...c,
          ...updatedCoupon,
          rarity: c.rarity,
          merchantName: c.merchantName,
          brandName: c.brandName
        } : c)
      );

      toast.success(`Coupon status updated to ${newStatus}`);
      setIsStatusChangeDialogOpen(false);
      setStatusChangeCoupon(null);
    } catch (error) {
      console.error('Failed to update coupon status:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to update coupon status. Please try again.');
    }
  };

  const confirmDeleteCoupon = async () => {
    if (!selectedCoupon) return;
    
    setIsDeleting(true);
    try {
      await deleteCoupon(selectedCoupon.id);
      setCoupons(prev => prev.filter(c => c.id !== selectedCoupon.id));
      toast.success('Coupon deleted successfully');
      setIsDeleteDialogOpen(false);
    } catch (error) {
      console.error('Error deleting coupon:', error);
      toast.error('Failed to delete coupon');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleUpdateCoupon = async () => {
    if (!selectedCoupon) return;
    
    try {
      const updated = await updateCoupon(selectedCoupon.id, {
        title: newCoupon.title,
        description: newCoupon.description,
        code: newCoupon.code,
        rarity: newCoupon.rarity,
        discount_type: newCoupon.discountType,
        discount_value: newCoupon.discountValue,
        minimum_purchase: newCoupon.minimumPurchase,
        max_redemptions: newCoupon.maxRedemptions,
        merchant_id: newCoupon.merchant_id,
        brand_id: newCoupon.brand_id || null,
        start_date: newCoupon.start_date || null,
        end_date: newCoupon.end_date || null,
        xp_reward: newCoupon.xp_reward,
        status: newCoupon.status
      });
      
      setCoupons(prev => 
        prev.map(coupon => 
          coupon.id === selectedCoupon.id 
            ? { 
                ...updated, 
                rarity: updated.rarity as CouponRarity,
                merchantName: coupon.merchantName,
                brandName: coupon.brandName
              } 
            : coupon
        )
      );
      
      toast.success('Coupon updated successfully');
      setIsEditDialogOpen(false);
    } catch (error) {
      console.error('Error updating coupon:', error);
      toast.error('Failed to update coupon');
    }
  };

  const generateCouponCode = () => {
    const code = `HUNTIGO-${Math.random()
      .toString(36)
      .substr(2, 6)
      .toUpperCase()}`;
    setNewCoupon({ ...newCoupon, code });
  };

  const getXPByRarity = (rarity: CouponRarity) => {
    switch (rarity) {
      case "common":
        return 10;
      case "uncommon":
        return 20;
      case "rare":
        return 30;
      case "epic":
        return 50;
      case "legendary":
        return 75;
      case "mythic":
        return 100;
      case "exotic":
        return 150;
      case "supreme":
        return 200;
      default:
        return 10;
    }
  };

 const handleAddCoupon = async () => {
  try {
    const couponData = {
      merchant_id: newCoupon.merchant_id,
      brand_id: newCoupon.brand_id || null,
      title: newCoupon.title,
      description: newCoupon.description || null,
      code: newCoupon.code,
      rarity: newCoupon.rarity,
      discount_type: newCoupon.discountType,
      discount_value: newCoupon.discountValue,
      minimum_purchase: newCoupon.minimumPurchase || null,
      max_redemptions: newCoupon.maxRedemptions || null,
      start_date: newCoupon.start_date || null,
      end_date: newCoupon.end_date || null,
      xp_reward: newCoupon.xp_reward,
      status: newCoupon.status,
    };

    await createCoupon(couponData);
    toast.success("Coupon created successfully");
    setIsAddDialogOpen(false);
    setNewCoupon({
      title: "",
      description: "",
      code: "",
      rarity: "common",
      discountType: "percentage",
      discountValue: 0,
      minimumPurchase: 0,
      maxRedemptions: 100,
      merchant_id: "",
      brand_id: "",
      start_date: "",
      end_date: "",
      xp_reward: 10,
      status: "draft",
    });
    fetchCoupons();
  } catch (error) {
    toast.error("Failed to create coupon");
    console.error("Error creating coupon:", error);
  }
};

  const handleDeleteCoupon = async (id: string) => {
    try {
      await deleteCoupon(id);
      toast.success("Coupon deleted successfully");
      fetchCoupons();
    } catch (error) {
      toast.error("Failed to delete coupon");
      console.error("Error deleting coupon:", error);
    }
  };

  const handleRarityChange = (rarity: CouponRarity) => {
    const xp = getXPByRarity(rarity);
    setNewCoupon({ ...newCoupon, rarity, xp_reward: xp });
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success("Coupon code copied to clipboard");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display text-gray-900">
            Coupons
          </h2>
          <p className="text-gray-600 font-sans">
            Manage discount coupons and promotional offers
          </p>
        </div>
        {isAdmin && (
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-pulse-500 hover:bg-pulse-600 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Add Coupon
              </Button>
            </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="font-display">
                Create New Coupon
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="couponTitle" className="font-sans">
                    Coupon Title
                  </Label>
                  <Input
                    id="couponTitle"
                    value={newCoupon.title}
                    onChange={(e) =>
                      setNewCoupon({ ...newCoupon, title: e.target.value })
                    }
                    placeholder="Enter coupon title"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="couponCode" className="font-sans">
                    Coupon Code
                  </Label>
                  <div className="flex space-x-2">
                    <Input
                      id="couponCode"
                      value={newCoupon.code}
                      onChange={(e) =>
                        setNewCoupon({
                          ...newCoupon,
                          code: e.target.value.toUpperCase(),
                        })
                      }
                      placeholder="COUPON123"
                      className="bg-white/50"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={generateCouponCode}
                      className="shrink-0"
                    >
                      Generate
                    </Button>
                  </div>
                </div>
{/* Only show merchant field to admins */}
{isAdmin && (
<div>
  <Label htmlFor="merchant" className="font-sans">
    Merchant
  </Label>
  <Select
    value={newCoupon.merchant_id}
    onValueChange={(value) =>
      setNewCoupon({
        ...newCoupon,
        merchant_id: value,
        brand_id: "",
      })
    }
  >
    <SelectTrigger className="bg-white/50">
      <SelectValue placeholder="Select merchant" />
    </SelectTrigger>
    <SelectContent>
      {merchants.map((merchant) => (
        <SelectItem key={merchant.id} value={merchant.id}>
          {merchant.name}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
</div>
)}

{/* Brand Select */}
<div>
  <Label htmlFor="brand" className="font-sans">
    Brand
  </Label>
  <Select
    value={newCoupon.brand_id}
    onValueChange={(value) =>
      setNewCoupon({ ...newCoupon, brand_id: value })
    }
    disabled={isAdmin ? !newCoupon.merchant_id : false}
  >
    <SelectTrigger className="bg-white/50">
      <SelectValue placeholder={
        isAdmin 
          ? (newCoupon.merchant_id 
              ? (brands.length > 0 ? "Select brand" : "No brands available")
              : "Select merchant first")
          : (brands.length > 0 ? "Select brand" : "No brands available for your merchant")
      } />
    </SelectTrigger>
    <SelectContent>
      {brands.length > 0 ? (
        brands.map((brand) => (
          <SelectItem key={brand.id} value={brand.id}>
            {brand.name}
          </SelectItem>
        ))
      ) : (
        <div className="px-2 py-1.5 text-sm text-muted-foreground">
          {isAdmin
            ? (newCoupon.merchant_id 
                ? "No brands available for this merchant" 
                : "Please select a merchant first")
            : "No brands available for your merchant"}
        </div>
      )}
    </SelectContent>
  </Select>
</div>
                <div>
                  <Label htmlFor="rarity" className="font-sans">
                    Rarity
                  </Label>
                  <Select
                    value={newCoupon.rarity}
                    onValueChange={(value) =>
                      handleRarityChange(value as CouponRarity)
                    }
                  >
                    <SelectTrigger className="bg-white/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(rarityConfig).map(([rarity, config]) => (
                        <SelectItem key={rarity} value={rarity}>
                          <div className="flex items-center space-x-2">
                            <Badge className={config.color} variant="outline">
                              {config.name}
                            </Badge>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="xpReward" className="font-sans">
                    XP Reward
                  </Label>
                  <Input
                    id="xpReward"
                    type="number"
                    value={newCoupon.xp_reward}
                    onChange={(e) =>
                      setNewCoupon({
                        ...newCoupon,
                        xp_reward: parseInt(e.target.value),
                      })
                    }
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="discountType" className="font-sans">
                    Discount Type
                  </Label>
                  <Select
                    value={newCoupon.discountType}
                    onValueChange={(value) =>
                      setNewCoupon({
                        ...newCoupon,
                        discountType: value as DiscountType,
                      })
                    }
                  >
                    <SelectTrigger className="bg-white/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">Percentage (%)</SelectItem>
                      <SelectItem value="fixed">Fixed Amount ($)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="discountValue" className="font-sans">
                    Discount Value
                  </Label>
                  <Input
                    id="discountValue"
                    type="number"
                    value={newCoupon.discountValue}
                    onChange={(e) =>
                      setNewCoupon({
                        ...newCoupon,
                        discountValue: parseFloat(e.target.value),
                      })
                    }
                    placeholder={
                      newCoupon.discountType === "percentage" ? "25" : "50"
                    }
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="minimumPurchase" className="font-sans">
                    Minimum Purchase ($)
                  </Label>
                  <Input
                    id="minimumPurchase"
                    type="number"
                    value={newCoupon.minimumPurchase}
                    onChange={(e) =>
                      setNewCoupon({
                        ...newCoupon,
                        minimumPurchase: parseFloat(e.target.value),
                      })
                    }
                    placeholder="0"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="maxRedemptions" className="font-sans">
                    Max Redemptions
                  </Label>
                  <Input
                    id="maxRedemptions"
                    type="number"
                    value={newCoupon.maxRedemptions}
                    onChange={(e) =>
                      setNewCoupon({
                        ...newCoupon,
                        maxRedemptions: parseInt(e.target.value),
                      })
                    }
                    placeholder="100"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="startDate" className="font-sans">
                    Start Date
                  </Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={newCoupon.start_date}
                    onChange={(e) =>
                      setNewCoupon({ ...newCoupon, start_date: e.target.value })
                    }
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="endDate" className="font-sans">
                    End Date
                  </Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={newCoupon.end_date}
                    onChange={(e) =>
                      setNewCoupon({ ...newCoupon, end_date: e.target.value })
                    }
                    className="bg-white/50"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="description" className="font-sans">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={newCoupon.description}
                  onChange={(e) =>
                    setNewCoupon({ ...newCoupon, description: e.target.value })
                  }
                  placeholder="Describe the coupon offer..."
                  className="bg-white/50"
                  rows={3}
                />
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsAddDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAddCoupon}
                  className="bg-pulse-500 hover:bg-pulse-600 text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Create Coupon
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-sans text-gray-600">Total Coupons</p>
                <p className="text-2xl font-bold font-display text-gray-900">
                  {coupons.length}
                </p>
              </div>
              <Tag className="w-8 h-8 text-pulse-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-sans text-gray-600">
                  Active Coupons
                </p>
                <p className="text-2xl font-bold font-display text-gray-900">
                  {coupons.filter((c) => c.status === "active").length}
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
                <p className="text-sm font-sans text-gray-600">
                  Total Redemptions
                </p>
                <p className="text-2xl font-bold font-display text-gray-900">
                  {coupons.reduce(
                    (sum, coupon) => sum + coupon.current_redemptions,
                    0
                  )}
                </p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-sans text-gray-600">
                  XP Distributed
                </p>
                <p className="text-2xl font-bold font-display text-gray-900">
                  {coupons.reduce(
                    (sum, coupon) =>
                      sum + coupon.current_redemptions * coupon.xp_reward,
                    0
                  )}
                </p>
              </div>
              <Star className="w-8 h-8 text-orange-500" />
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
                  placeholder="Search coupons, codes, or brands..."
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
                  <SelectItem value="expired">Expired</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                </SelectContent>
              </Select>
              <Select value={rarityFilter} onValueChange={setRarityFilter}>
                <SelectTrigger className="w-32 bg-white/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Rarities</SelectItem>
                  {Object.entries(rarityConfig).map(([rarity, config]) => (
                    <SelectItem key={rarity} value={rarity}>
                      {config.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={merchantFilter} onValueChange={setMerchantFilter}>
                <SelectTrigger className="w-40 bg-white/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Merchants</SelectItem>
                  {merchants.map((merchant) => (
                    <SelectItem key={merchant.id} value={merchant.id}>
                      {merchant.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Coupons Table */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="font-display">Coupons Overview</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pulse-500"></div>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-sans">Coupon</TableHead>
                  <TableHead className="font-sans">Code</TableHead>
                  <TableHead className="font-sans">Brand</TableHead>
                  <TableHead className="font-sans">Rarity</TableHead>
                  <TableHead className="font-sans">Discount</TableHead>
                  <TableHead className="font-sans">Usage</TableHead>
                  <TableHead className="font-sans">XP</TableHead>
                  <TableHead className="font-sans">Status</TableHead>
                  <TableHead className="font-sans">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCoupons.map((coupon) => (
                  <TableRow key={coupon.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-pulse-500 to-pulse-600 rounded-lg flex items-center justify-center">
                          <Tag className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium font-sans">{coupon.title}</p>
                          <p className="text-sm text-gray-500 font-sans">
                            {coupon.description?.substring(0, 30)}...
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <code className="px-2 py-1 bg-gray-100 rounded text-sm font-mono">
                          {coupon.code}
                        </code>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCopyCode(coupon.code)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium font-sans">
                          {coupon.brandName}
                        </p>
                        <p className="text-sm text-gray-500 font-sans">
                          {coupon.merchantName}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={rarityConfig[coupon.rarity].color}>
                        {rarityConfig[coupon.rarity].name}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        {coupon.discount_type === "percentage" ? (
                          <Percent className="w-4 h-4 text-green-500" />
                        ) : (
                          <DollarSign className="w-4 h-4 text-green-500" />
                        )}
                        <span className="font-sans">
                          {coupon.discount_value}
                          {coupon.discount_type === "percentage" ? "%" : ""}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="font-sans">
                            {coupon.current_redemptions}
                          </span>
                          <span className="font-sans text-gray-500">
                            / {coupon.max_redemptions}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-pulse-500 h-2 rounded-full"
                            style={{
                              width: `${Math.min(
                                (coupon.current_redemptions / (coupon.max_redemptions || 1)) * 100,
                                100
                              )}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-orange-400" />
                        <span className="font-sans">{coupon.xp_reward}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(coupon.status)}>
                        {coupon.status.charAt(0).toUpperCase() +
                          coupon.status.slice(1)}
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
                          <DropdownMenuItem onClick={() => handleViewCoupon(coupon)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleEditCoupon(coupon)}
                            disabled={!canModify}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          {isAdmin && (
                            <DropdownMenuItem onClick={() => handleOpenStatusChange(coupon)}>
                              <Clock className="mr-2 h-4 w-4" />
                              Change Status
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem disabled={!canModify}>
                            <QrCode className="mr-2 h-4 w-4" />
                            Generate QR
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-red-600"
                            onClick={() => handleDeleteClick(coupon)}
                            disabled={!canModify}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* View Coupon Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          {selectedCoupon && (
            <>
              <DialogHeader>
                <DialogTitle>Coupon Details</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-pulse-500 to-pulse-600 rounded-lg flex items-center justify-center">
                    <Tag className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{selectedCoupon.title}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge className={getStatusColor(selectedCoupon.status)}>
                        {selectedCoupon.status.charAt(0).toUpperCase() + selectedCoupon.status.slice(1)}
                      </Badge>
                      <Badge className={rarityConfig[selectedCoupon.rarity].color}>
                        {rarityConfig[selectedCoupon.rarity].name}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Code</p>
                    <p className="font-mono bg-muted p-2 rounded mt-1">{selectedCoupon.code}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Discount</p>
                    <div className="flex items-center space-x-1 mt-1">
                      {selectedCoupon.discount_type === 'percentage' ? (
                        <Percent className="w-4 h-4 text-green-500" />
                      ) : (
                        <DollarSign className="w-4 h-4 text-green-500" />
                      )}
                      <span>
                        {selectedCoupon.discount_value}
                        {selectedCoupon.discount_type === 'percentage' ? '%' : ''}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Brand</p>
                    <p>{selectedCoupon.brandName}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Merchant</p>
                    <p>{selectedCoupon.merchantName}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">XP Reward</p>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span>{selectedCoupon.xp_reward}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Usage</p>
                    <p>{selectedCoupon.current_redemptions} / {selectedCoupon.max_redemptions || '∞'}</p>
                  </div>
                  {selectedCoupon.start_date && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Start Date</p>
                      <p>{new Date(selectedCoupon.start_date).toLocaleDateString()}</p>
                    </div>
                  )}
                  {selectedCoupon.end_date && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">End Date</p>
                      <p>{new Date(selectedCoupon.end_date).toLocaleDateString()}</p>
                    </div>
                  )}
                  {selectedCoupon.minimum_purchase && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Min. Purchase</p>
                      <p>${selectedCoupon.minimum_purchase}</p>
                    </div>
                  )}
                </div>

                {selectedCoupon.description && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Description</p>
                    <p className="mt-1 text-sm">{selectedCoupon.description}</p>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Delete Coupon</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the coupon "{selectedCoupon?.title}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-3 pt-4">
            <Button 
              variant="outline" 
              onClick={() => setIsDeleteDialogOpen(false)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={confirmDeleteCoupon}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                'Delete Coupon'
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Coupon Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Coupon</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title" className="font-sans">
                  Title
                </Label>
                <Input
                  id="title"
                  value={newCoupon.title}
                  onChange={(e) => setNewCoupon({...newCoupon, title: e.target.value})}
                  placeholder="Enter coupon title"
                  className="bg-white/50"
                />
              </div>
              <div>
                <Label htmlFor="code" className="font-sans">
                  Coupon Code
                </Label>
                <div className="flex space-x-2">
                  <Input
                    id="code"
                    value={newCoupon.code}
                    onChange={(e) =>
                      setNewCoupon({
                        ...newCoupon,
                        code: e.target.value.toUpperCase(),
                      })
                    }
                    placeholder="COUPON123"
                    className="bg-white/50"
                  />
                  <Button variant="outline" onClick={generateCouponCode}>
                    Generate
                  </Button>
                </div>
              </div>
              <div>
                <Label htmlFor="merchant" className="font-sans">
                  Merchant
                </Label>
                <Select
                  value={newCoupon.merchant_id}
                  onValueChange={(value) =>
                    setNewCoupon({
                      ...newCoupon,
                      merchant_id: value,
                      brand_id: "",
                    })
                  }
                >
                  <SelectTrigger className="bg-white/50">
                    <SelectValue placeholder="Select merchant" />
                  </SelectTrigger>
                  <SelectContent>
                    {merchants.map((merchant) => (
                      <SelectItem key={merchant.id} value={merchant.id}>
                        {merchant.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="brand" className="font-sans">
                  Brand
                </Label>
                <Select
                  value={newCoupon.brand_id}
                  onValueChange={(value) =>
                    setNewCoupon({ ...newCoupon, brand_id: value })
                  }
                  disabled={!newCoupon.merchant_id}
                >
                  <SelectTrigger className="bg-white/50">
                    <SelectValue
                      placeholder={
                        newCoupon.merchant_id
                          ? brands.length > 0
                            ? "Select brand"
                            : "No brands available"
                          : "Select merchant first"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {brands.length > 0 ? (
                      brands.map((brand) => (
                        <SelectItem key={brand.id} value={brand.id}>
                          {brand.name}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="px-2 py-1.5 text-sm text-muted-foreground">
                        {newCoupon.merchant_id
                          ? "No brands available for this merchant"
                          : "Please select a merchant first"}
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="rarity" className="font-sans">
                  Rarity
                </Label>
                <Select
                  value={newCoupon.rarity}
                  onValueChange={(value) =>
                    handleRarityChange(value as CouponRarity)
                  }
                >
                  <SelectTrigger className="bg-white/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(rarityConfig).map(([rarity, config]) => (
                      <SelectItem key={rarity} value={rarity}>
                        <div className="flex items-center space-x-2">
                          <Badge className={config.color} variant="outline">
                            {config.name}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="xpReward" className="font-sans">
                  XP Reward
                </Label>
                <Input
                  id="xpReward"
                  type="number"
                  value={newCoupon.xp_reward}
                  onChange={(e) =>
                    setNewCoupon({
                      ...newCoupon,
                      xp_reward: parseInt(e.target.value) || 0,
                    })
                  }
                  className="bg-white/50"
                />
              </div>
              <div>
                <Label htmlFor="discountType" className="font-sans">
                  Discount Type
                </Label>
                <Select
                  value={newCoupon.discountType}
                  onValueChange={(value) =>
                    setNewCoupon({
                      ...newCoupon,
                      discountType: value as DiscountType,
                    })
                  }
                >
                  <SelectTrigger className="bg-white/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage (%)</SelectItem>
                    <SelectItem value="fixed">Fixed Amount ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="discountValue" className="font-sans">
                  Discount Value
                </Label>
                <Input
                  id="discountValue"
                  type="number"
                  value={newCoupon.discountValue}
                  onChange={(e) =>
                    setNewCoupon({
                      ...newCoupon,
                      discountValue: parseFloat(e.target.value) || 0,
                    })
                  }
                  placeholder={
                    newCoupon.discountType === "percentage" ? "25" : "50"
                  }
                  className="bg-white/50"
                />
              </div>
              <div>
                <Label htmlFor="minimumPurchase" className="font-sans">
                  Minimum Purchase ($)
                </Label>
                <Input
                  id="minimumPurchase"
                  type="number"
                  value={newCoupon.minimumPurchase}
                  onChange={(e) =>
                    setNewCoupon({
                      ...newCoupon,
                      minimumPurchase: parseFloat(e.target.value) || 0,
                    })
                  }
                  placeholder="0"
                  className="bg-white/50"
                />
              </div>
              <div>
                <Label htmlFor="maxRedemptions" className="font-sans">
                  Max Redemptions
                </Label>
                <Input
                  id="maxRedemptions"
                  type="number"
                  value={newCoupon.maxRedemptions}
                  onChange={(e) =>
                    setNewCoupon({
                      ...newCoupon,
                      maxRedemptions: parseInt(e.target.value) || 0,
                    })
                  }
                  placeholder="100"
                  className="bg-white/50"
                />
              </div>
              <div>
                <Label htmlFor="startDate" className="font-sans">
                  Start Date
                </Label>
                <Input
                  id="startDate"
                  type="date"
                  value={newCoupon.start_date}
                  onChange={(e) =>
                    setNewCoupon({ ...newCoupon, start_date: e.target.value })
                  }
                  className="bg-white/50"
                />
              </div>
              <div>
                <Label htmlFor="endDate" className="font-sans">
                  End Date
                </Label>
                <Input
                  id="endDate"
                  type="date"
                  value={newCoupon.end_date}
                  onChange={(e) =>
                    setNewCoupon({ ...newCoupon, end_date: e.target.value })
                  }
                  className="bg-white/50"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="status" className="font-sans">
                  Status
                </Label>
                <Select
                  value={newCoupon.status}
                  onValueChange={(value) =>
                    setNewCoupon({ ...newCoupon, status: value as CouponStatus })
                  }
                >
                  <SelectTrigger className="bg-white/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="description" className="font-sans">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={newCoupon.description}
                  onChange={(e) =>
                    setNewCoupon({ ...newCoupon, description: e.target.value })
                  }
                  placeholder="Describe the coupon offer..."
                  className="bg-white/50"
                  rows={3}
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2 pt-4">
              <Button
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={handleUpdateCoupon}>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Status Change Dialog */}
      <Dialog open={isStatusChangeDialogOpen} onOpenChange={setIsStatusChangeDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-display">Change Coupon Status</DialogTitle>
            <DialogDescription>
              Update the status for this coupon
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="font-sans">Coupon</Label>
              <Input
                value={statusChangeCoupon?.title || ""}
                disabled
                className="bg-gray-100"
              />
            </div>
            <div>
              <Label htmlFor="newStatus" className="font-sans">New Status</Label>
              <Select value={newStatus} onValueChange={(value) => setNewStatus(value as CouponStatus)}>
                <SelectTrigger className="bg-white/50">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end space-x-2 pt-4">
              <Button
                variant="outline"
                onClick={() => setIsStatusChangeDialogOpen(false)}
                className="glass-card border-0"
              >
                Cancel
              </Button>
              <Button
                onClick={handleStatusChange}
                className="bg-pulse-500 hover:bg-pulse-600"
              >
                <Save className="w-4 h-4 mr-2" />
                Update Status
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Coupons;