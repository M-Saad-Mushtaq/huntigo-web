import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Store,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  MapPin,
  Users,
  TrendingUp,
  DollarSign,
  CheckCircle,
  XCircle,
  Clock,
  Mail,
  Phone,
  Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  getMerchants,
  getMerchant,
  createMerchant,
  updateMerchant,
  deleteMerchant,
  getMerchantStats,
  Merchant,
  GetMerchantsParams,
} from "../../lib/api/merchants";
import { useAuth } from "@/contexts/AuthContext";
import { getUserByAuthId } from "../../lib/api/users";
import { toast } from "@/components/ui/use-toast";

const Merchants = () => {
  const { user, isAdmin } = useAuth();
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [businessTypeFilter, setBusinessTypeFilter] = useState("");
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isStatusChangeDialogOpen, setIsStatusChangeDialogOpen] = useState(false);
  const [statusChangeMerchant, setStatusChangeMerchant] = useState<Merchant | null>(null);
  const [newStatus, setNewStatus] = useState<"active" | "pending" | "suspended">("active");
  const [newMerchant, setNewMerchant] = useState({
    name: "",
    email: "",
    phone: "",
    status: "active" as "active" | "pending" | "suspended",
    business_type: "",
    location: "",
  });
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null); // Track which merchant is being deleted
  const [viewingMerchant, setViewingMerchant] = useState<Merchant | null>(null);
  const [editingMerchant, setEditingMerchant] = useState<Merchant | null>(null);

  // Fetch merchants
  const fetchMerchants = async () => {
    try {
      setLoading(true);
      const params: GetMerchantsParams = {
        search: searchTerm,
        status: statusFilter,
        business_type: businessTypeFilter,
        page: pagination.page,
        limit: pagination.limit,
      };
      
      const { data, count, page, limit, totalPages } = await getMerchants(params);
      setMerchants(data);
      setPagination(prev => ({
        ...prev,
        total: count,
        totalPages,
      }));
    } catch (error) {
      console.error("Failed to fetch merchants:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMerchants();
  }, [searchTerm, statusFilter, businessTypeFilter, pagination.page]);

  // Handle viewing merchant details
  const handleViewMerchant = async (id: string) => {
    try {
      const merchant = await getMerchant(id);
      setViewingMerchant(merchant);
    } catch (error) {
      console.error("Failed to fetch merchant:", error);
      alert("Failed to load merchant details. Please try again.");
    }
  };

  // Handle status change (admin only)
  const handleOpenStatusChange = (merchant: Merchant) => {
    setStatusChangeMerchant(merchant);
    setNewStatus(merchant.status);
    setIsStatusChangeDialogOpen(true);
  };

  const handleStatusChange = async () => {
    if (!statusChangeMerchant) return;
    
    try {
      console.log('Updating merchant status:', statusChangeMerchant.id, 'to', newStatus);
      
      const updatedMerchant = await updateMerchant(statusChangeMerchant.id, {
        status: newStatus,
      });

      console.log('Merchant status updated successfully:', updatedMerchant);

      // Update merchant in the list
      setMerchants(prev => 
        prev.map(m => m.id === updatedMerchant.id ? updatedMerchant : m)
      );

      toast({
        title: "Success",
        description: `Merchant status updated to ${newStatus}`,
        className: "bg-green-100 border-green-600",
      });

      setIsStatusChangeDialogOpen(false);
      setStatusChangeMerchant(null);
    } catch (error) {
      console.error("Failed to update merchant status:", error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to update merchant status. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Handle editing merchant
  const handleUpdateMerchant = async () => {
    if (!editingMerchant) return;
    
    try {
      const updatedMerchant = await updateMerchant(editingMerchant.id, {
        name: editingMerchant.name,
        email: editingMerchant.email,
        phone: editingMerchant.phone,
        status: editingMerchant.status,
        business_type: editingMerchant.business_type,
        location: editingMerchant.location,
      });
      
      // Update the merchants list with the updated merchant
      setMerchants(merchants.map(m => 
        m.id === updatedMerchant.id ? updatedMerchant : m
      ));
      
      setEditingMerchant(null);
      toast({
        title: "Success",
        description: "Merchant updated successfully!",
      });
    } catch (error) {
      console.error("Failed to update merchant:", error);
      alert("Failed to update merchant. Please try again.");
    }
  };

  // Handle merchant deletion
  const handleDeleteMerchant = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this merchant?")) {
      return;
    }

    try {
      setDeleteLoading(id);
      await deleteMerchant(id);
      // Optimistically remove the merchant from the list
      setMerchants(prev => prev.filter(m => m.id !== id));
      // Update total count
      setPagination(prev => ({
        ...prev,
        total: prev.total - 1,
      }));
    } catch (error) {
      console.error("Failed to delete merchant:", error);
      alert(`Failed to delete merchant. This is referenced in other tables (most porbably)`);
    } finally {
      setDeleteLoading(null);
    }
  };

  // Status badge helpers
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500";
      case "pending":
        return "bg-yellow-500";
      case "suspended":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "active":
        return "default";
      case "pending":
        return "secondary";
      case "suspended":
        return "destructive";
      default:
        return "secondary";
    }
  };

  
  const handleAddMerchant = async () => {
    if (!user?.id) {
      alert("User session not found. Please log in again.");
      return;
    }
  
    try {
      // First, get the user details to get the proper user_id
      const userDetails = await getUserByAuthId(user.id);
      
      if (!userDetails) {
        throw new Error("User not found in database");
      }
  
      const createdMerchant = await createMerchant({
        name: newMerchant.name,
        email: newMerchant.email,
        phone: newMerchant.phone,
        status: newMerchant.status,
        business_type: newMerchant.business_type,
        location: newMerchant.location,
        user_id: userDetails.id, // Use the proper user_id from the users table
      });
  
      // Add the new merchant to the list
      setMerchants(prev => [createdMerchant, ...prev]);
      
      // Update pagination total
      setPagination(prev => ({
        ...prev,
        total: prev.total + 1,
      }));
  
      // Reset form and close dialog
      setNewMerchant({
        name: "",
        email: "",
        phone: "",
        status: "active",
        business_type: "",
        location: "",
      });
      setIsAddDialogOpen(false);
    } catch (error) {
      console.error("Failed to create merchant:", error);
      alert("Failed to create merchant. Please try again.");
    }
  };

  // Calculate stats
  const totalMerchants = pagination.total;
  const activeMerchants = merchants.filter((m) => m.status === "active").length;
  const pendingMerchants = merchants.filter((m) => m.status === "pending").length;
  const totalRevenue = merchants.reduce((sum, m) => sum + (m.total_revenue || 0), 0);
  const ratedMerchants = merchants.filter((m) => (m.avg_rating || 0) > 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display text-gray-900">
            Merchant Management
          </h2>
          <p className="text-gray-600 font-sans">
            Manage merchant accounts and business partnerships
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-pulse-500 hover:bg-pulse-600 text-white shadow-lg">
              <Plus className="w-4 h-4 mr-2" />
              Add Merchant
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="font-display">Add New Merchant</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="merchantName">Name</Label>
                  <Input
                    id="merchantName"
                    value={newMerchant.name}
                    onChange={(e) =>
                      setNewMerchant({ ...newMerchant, name: e.target.value })
                    }
                    placeholder="Enter merchant name"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newMerchant.email}
                    onChange={(e) =>
                      setNewMerchant({ ...newMerchant, email: e.target.value })
                    }
                    placeholder="contact@merchant.com"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={newMerchant.phone}
                    onChange={(e) =>
                      setNewMerchant({ ...newMerchant, phone: e.target.value })
                    }
                    placeholder="+1 (555) 123-4567"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={newMerchant.status}
                    onValueChange={(value: "active" | "pending" | "suspended") =>
                      setNewMerchant({ ...newMerchant, status: value })
                    }
                  >
                    <SelectTrigger className="bg-white/50">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="businessType">Business Type</Label>
                  <Input
                    id="businessType"
                    value={newMerchant.business_type}
                    onChange={(e) =>
                      setNewMerchant({ ...newMerchant, business_type: e.target.value })
                    }
                    placeholder="e.g. Restaurant, Retail"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={newMerchant.location}
                    onChange={(e) =>
                      setNewMerchant({ ...newMerchant, location: e.target.value })
                    }
                    placeholder="City, State"
                    className="bg-white/50"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsAddDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAddMerchant}
                  className="bg-pulse-500 hover:bg-pulse-600 text-white"
                  disabled={!newMerchant.name || !newMerchant.email}
                >
                  <Save className="w-4 h-4 mr-2" />
                  Add Merchant
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card border-0 hover:shadow-elegant-hover transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Merchants
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  {totalMerchants}
                </p>
              </div>
              <div className="w-12 h-12 bg-pulse-100 rounded-full flex items-center justify-center">
                <Store className="w-6 h-6 text-pulse-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600">
                +{pendingMerchants} pending approval
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0 hover:shadow-elegant-hover transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Active Merchants
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  {activeMerchants}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600">
                {totalMerchants > 0 
                  ? `${((activeMerchants / totalMerchants) * 100).toFixed(1)}% active rate`
                  : "No data"}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0 hover:shadow-elegant-hover transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Revenue
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  ${totalRevenue.toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600">+18.2% this month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0 hover:shadow-elegant-hover transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg. Rating</p>
                <p className="text-3xl font-bold text-gray-900">
                  {ratedMerchants.length > 0
                    ? (ratedMerchants.reduce((sum, m) => sum + (m.avg_rating || 0), 0) / 
                       ratedMerchants.length).toFixed(1)
                    : "N/A"}
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600">+0.3 improvement</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="glass-card border-0">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-48">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search merchants..."
                  className="bg-white/50 pl-10"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setPagination(prev => ({ ...prev, page: 1 }));
                  }}
                />
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="glass-card border-0">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setStatusFilter("")}>
                  All Statuses
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("active")}>
                  Active
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("pending")}>
                  Pending
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("suspended")}>
                  Suspended
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="glass-card border-0">
                  {businessTypeFilter || "All Types"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setBusinessTypeFilter("")}>
                  All Types
                </DropdownMenuItem>
                {Array.from(
                  new Set(
                    merchants
                      .map((m) => m.business_type || "")
                      .filter(Boolean)
                  )
                ).map((type) => (
                  <DropdownMenuItem 
                    key={type} 
                    onClick={() => setBusinessTypeFilter(type)}
                  >
                    {type}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardContent>
      </Card>

      {/* View Merchant Dialog */}
      <Dialog open={!!viewingMerchant} onOpenChange={(open) => !open && setViewingMerchant(null)}>
        <DialogContent className="sm:max-w-2xl">
          {viewingMerchant && (
            <>
              <DialogHeader>
                <DialogTitle>Merchant Details</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium">Name</h4>
                    <p className="text-gray-700">{viewingMerchant.name}</p>
                  </div>
                  <div>
                    <h4 className="font-medium">Email</h4>
                    <p className="text-gray-700">{viewingMerchant.email}</p>
                  </div>
                  <div>
                    <h4 className="font-medium">Phone</h4>
                    <p className="text-gray-700">{viewingMerchant.phone}</p>
                  </div>
                  <div>
                    <h4 className="font-medium">Status</h4>
                    <Badge variant={getStatusBadgeVariant(viewingMerchant.status)}>
                      {viewingMerchant.status.charAt(0).toUpperCase() + viewingMerchant.status.slice(1)}
                    </Badge>
                  </div>
                  <div>
                    <h4 className="font-medium">Business Type</h4>
                    <p className="text-gray-700">{viewingMerchant.business_type}</p>
                  </div>
                  <div>
                    <h4 className="font-medium">Location</h4>
                    <p className="text-gray-700">{viewingMerchant.location}</p>
                  </div>
                  <div>
                    <h4 className="font-medium">Last Updated</h4>
                    <p className="text-gray-700">
                      {viewingMerchant.updated_at 
                        ? new Date(viewingMerchant.updated_at).toLocaleString()
                        : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={() => setViewingMerchant(null)}>Close</Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Merchant Dialog */}
      <Dialog open={!!editingMerchant} onOpenChange={(open) => !open && setEditingMerchant(null)}>
        <DialogContent className="sm:max-w-2xl">
          {editingMerchant && (
            <>
              <DialogHeader>
                <DialogTitle>Edit Merchant</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-name">Name</Label>
                    <Input
                      id="edit-name"
                      value={editingMerchant.name}
                      onChange={(e) =>
                        setEditingMerchant({ ...editingMerchant, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-email">Email</Label>
                    <Input
                      id="edit-email"
                      type="email"
                      value={editingMerchant.email}
                      onChange={(e) =>
                        setEditingMerchant({ ...editingMerchant, email: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-phone">Phone</Label>
                    <Input
                      id="edit-phone"
                      value={editingMerchant.phone}
                      onChange={(e) =>
                        setEditingMerchant({ ...editingMerchant, phone: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-status">Status</Label>
                    <Select
                      value={editingMerchant.status}
                      onValueChange={(value: "active" | "pending" | "suspended") =>
                        setEditingMerchant({ ...editingMerchant, status: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="edit-business-type">Business Type</Label>
                    <Input
                      id="edit-business-type"
                      value={editingMerchant.business_type || ''}
                      onChange={(e) =>
                        setEditingMerchant({ ...editingMerchant, business_type: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-location">Location</Label>
                    <Input
                      id="edit-location"
                      value={editingMerchant.location || ''}
                      onChange={(e) =>
                        setEditingMerchant({ ...editingMerchant, location: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setEditingMerchant(null)}>
                    Cancel
                  </Button>
                  <Button onClick={handleUpdateMerchant}>
                    Save Changes
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Merchants List */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <p>Loading merchants...</p>
        </div>
      ) : merchants.length === 0 ? (
        <Card className="glass-card border-0">
          <CardContent className="p-8 text-center">
            <p className="text-gray-500">No merchants found</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4">
            {merchants.map((merchant) => (
              <Card
                key={merchant.id}
                className="glass-card border-0 hover:shadow-elegant-hover transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div
                        className={cn(
                          "w-3 h-3 rounded-full mt-2",
                          getStatusColor(merchant.status)
                        )}
                      ></div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                              {merchant.name}
                            </h3>
                            <p className="text-sm text-gray-600 flex items-center mt-1">
                              <MapPin className="w-4 h-4 mr-1" />
                              {merchant.location} • {merchant.business_type}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant={getStatusBadgeVariant(merchant.status)}>
                              {merchant.status.charAt(0).toUpperCase() +
                                merchant.status.slice(1)}
                            </Badge>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleViewMerchant(merchant.id)}>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setEditingMerchant(merchant)}>
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                                {isAdmin && (
                                  <DropdownMenuItem onClick={() => handleOpenStatusChange(merchant)}>
                                    <CheckCircle className="w-4 h-4 mr-2" />
                                    Change Status
                                  </DropdownMenuItem>
                                )}
                                <DropdownMenuItem 
        className="text-red-600"
        onClick={(e) => {
          e.stopPropagation(); // Prevent dropdown from closing immediately
          handleDeleteMerchant(merchant.id);
        }}
        disabled={deleteLoading === merchant.id}
      >
        {deleteLoading === merchant.id ? (
          <span className="flex items-center">
            <Clock className="w-4 h-4 mr-2 animate-spin" />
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
                        </div>

                        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">Campaigns</p>
                            <p className="text-lg font-semibold">
                              {merchant.campaigns_count || 0}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Revenue</p>
                            <p className="text-lg font-semibold">
                              ${(merchant.total_revenue || 0).toLocaleString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Rating</p>
                            <p className="text-lg font-semibold">
                              {(merchant.avg_rating || 0) > 0
                                ? `${merchant.avg_rating}/5`
                                : "N/A"}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Joined</p>
                            <p className="text-lg font-semibold">
                              {merchant.joined_date
                                ? new Date(merchant.joined_date).toLocaleDateString()
                                : "N/A"}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            {merchant.email && (
                              <div className="flex items-center text-sm text-gray-600">
                                <Mail className="w-4 h-4 mr-1" />
                                {merchant.email}
                              </div>
                            )}
                            {merchant.phone && (
                              <div className="flex items-center text-sm text-gray-600">
                                <Phone className="w-4 h-4 mr-1" />
                                {merchant.phone}
                              </div>
                            )}
                          </div>
                          {merchant.last_active && (
                            <div className="flex items-center text-sm text-gray-600">
                              <Clock className="w-4 h-4 mr-1" />
                              Last active:{" "}
                              {new Date(merchant.last_active).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </div>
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

      {/* Status Change Dialog (Admin Only) */}
      <Dialog open={isStatusChangeDialogOpen} onOpenChange={setIsStatusChangeDialogOpen}>
        <DialogContent className="glass-card border-0">
          <DialogHeader>
            <DialogTitle className="font-display">Change Merchant Status</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="font-sans">Merchant</Label>
              <Input
                value={statusChangeMerchant?.name || ""}
                disabled
                className="bg-gray-100"
              />
            </div>
            <div>
              <Label htmlFor="newStatus" className="font-sans">New Status</Label>
              <Select value={newStatus} onValueChange={(value) => setNewStatus(value as "active" | "pending" | "suspended")}>
                <SelectTrigger className="bg-white/50">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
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

export default Merchants;