"use client";

import React, { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Building2,
  Tag,
  Users,
  TrendingUp,
  Star,
  Calendar,
  MapPin,
  Globe,
  Phone,
  Mail,
  Save,
  X,
  Loader2,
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
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

import { getBrands, getBrandStats, updateBrand, deleteBrand, createBrand } from "@/lib/api/brands";
import { getMerchants } from "@/lib/api/merchants";
import { useAuth } from "@/contexts/AuthContext";

interface Brand {
  id: string;
  name: string;
  description: string;
  logo: string;
  merchant_id: string;
  merchantName: string;
  category: string;
  status: "active" | "inactive" | "pending";
  couponsCount: number;
  treasuresCount: number;
  website: string;
  email: string;
  phone: string;
  address: string;
  created_at: string;
  rating: number;
  total_redemptions: number;
}

interface Merchant {
  id: string;
  name: string;
}

const Brands = () => {
  const { isAdmin, merchantProfile, canModify } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [currentBrand, setCurrentBrand] = useState<Brand | null>(null);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [merchantsLoading, setMerchantsLoading] = useState(true);
  const [newBrand, setNewBrand] = useState({
    name: "",
    description: "",
    logo: "/api/placeholder/40/40",
    merchant_id: isAdmin ? "" : (merchantProfile?.id || ""),
    category: "",
    website: "",
    email: "",
    phone: "",
    address: "",
    status: "active" as 'active' | 'inactive' | 'pending',
  });
  const [isDeleting, setIsDeleting] = useState(false);

  const categories = [
    "Electronics",
    "Fashion",
    "Food & Beverage",
    "Sports & Recreation",
    "Health & Beauty",
    "Home & Garden",
    "Travel & Tourism",
    "Entertainment",
  ];

  useEffect(() => {
    const fetchMerchants = async () => {
      try {
        setMerchantsLoading(true);
        const response = await fetch('/api/merchants?limit=100'); // Get all merchants (up to 100)
        if (!response.ok) throw new Error('Failed to fetch merchants');
        const result = await response.json();
        
        // Extract the data array from the response
        const merchantsData = result.data || [];
        setMerchants(merchantsData);
      } catch (err) {
        console.error('Error fetching merchants:', err);
        setMerchants([]); // Fallback to empty array
      } finally {
        setMerchantsLoading(false);
      }
    };

    fetchMerchants();
  }, []);

  const fetchBrands = async () => {
    try {
      setLoading(true);
      const result = await getBrands({
        search: searchQuery,
        status: statusFilter === "all" ? "" : statusFilter,
        category: categoryFilter === "all" ? "" : categoryFilter,
        merchant_id: isAdmin ? "" : (merchantProfile?.id || ""),
        limit: 100,
        page: 1,
      });
      
      const brandsWithStats = await Promise.all(
        result.data.map(async (b: Brand) => {
          const stats = await getBrandStats(b.id);
          return {
            ...b,
            merchantName: merchants.find((m) => m.id === b.merchant_id)?.name || "Unknown",
            couponsCount: stats.couponsCount,
            treasuresCount: stats.treasuresCount,
          };
        })
      );
  
      setBrands(brandsWithStats);
    } catch (err) {
      console.error("Error fetching brands:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, [searchQuery, statusFilter, categoryFilter]);

  const handleAddBrand = async () => {
    try {
      const created = await createBrand({
        ...newBrand,
        merchant_id: newBrand.merchant_id,
      });

      setBrands((prev) => [
        ...prev,
        {
          ...created,
          merchantName: merchants.find((m) => m.id === created.merchant_id)?.name || "Unknown",
          couponsCount: 0,
          treasuresCount: 0,
        },
      ]);
    } catch (err) {
      console.error("Error creating brand:", err);
    } finally {
      setIsAddDialogOpen(false);
      setNewBrand({
        name: "",
        description: "",
        logo: "/api/placeholder/40/40",
        merchant_id: isAdmin ? "" : (merchantProfile?.id || ""),
        category: "",
        website: "",
        email: "",
        phone: "",
        address: "",
        status: "active",
      });
    }
  };

  const handleViewBrand = (brand: Brand) => {
    setCurrentBrand(brand);
    setIsViewDialogOpen(true);
  };

  const handleEditBrand = (brand: Brand) => {
    setCurrentBrand(brand);
    setNewBrand({
      name: brand.name,
      description: brand.description,
      logo: brand.logo,
      merchant_id: brand.merchant_id,
      category: brand.category,
      website: brand.website,
      email: brand.email,
      phone: brand.phone,
      address: brand.address,
      status: brand.status,
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdateBrand = async () => {
    if (!currentBrand) return;
    
    try {
      const updated = await updateBrand(currentBrand.id, {
        ...newBrand,
        status: newBrand.status
      });
      
      setBrands(prev => 
        prev.map(brand => 
          brand.id === currentBrand.id 
            ? { 
                ...updated, 
                merchantName: brand.merchantName,
                couponsCount: brand.couponsCount,
                treasuresCount: brand.treasuresCount
              } 
            : brand
        )
      );
      
      toast.success('Brand updated successfully');
      setIsEditDialogOpen(false);
    } catch (error) {
      console.error('Error updating brand:', error);
      toast.error('Failed to update brand');
    }
  };

  const handleDeleteBrand = async () => {
    if (!currentBrand) return;
    
    try {
      setIsDeleting(true);
      await deleteBrand(currentBrand.id);
      
      setBrands(prev => prev.filter(brand => brand.id !== currentBrand.id));
      toast.success('Brand deleted successfully');
    } catch (error) {
      console.error('Error deleting brand:', error);
      toast.error('Failed to delete brand');
    } finally {
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
    }
  };

  const handleDeleteClick = (brand: Brand) => {
    setCurrentBrand(brand);
    setIsDeleteDialogOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-200";
      case "inactive":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display text-gray-900">
            Brands
          </h2>
          <p className="text-gray-600 font-sans">
            Manage merchant brands and their associated campaigns
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-pulse-500 hover:bg-pulse-600 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add Brand
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="font-display">Add New Brand</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="brandName" className="font-sans">
                    Brand Name
                  </Label>
                  <Input
                    id="brandName"
                    value={newBrand.name}
                    onChange={(e) =>
                      setNewBrand({ ...newBrand, name: e.target.value })
                    }
                    placeholder="Enter brand name"
                    className="bg-white/50"
                  />
                </div>
                {/* Only show merchant field to admins */}
                {isAdmin && (
                  <div>
                    <Label htmlFor="merchant" className="font-sans">
                      Merchant
                    </Label>
                    <Select
                      value={newBrand.merchant_id}
                      onValueChange={(value) =>
                        setNewBrand({ ...newBrand, merchant_id: value })
                      }
                      disabled={merchantsLoading || merchants.length === 0}
                    >
                      <SelectTrigger className="bg-white/50">
                        <SelectValue placeholder={
                          merchantsLoading ? "Loading merchants..." : 
                          merchants.length === 0 ? "No merchants available" : "Select merchant"
                        } />
                      </SelectTrigger>
                      {merchants.length > 0 && (
                        <SelectContent>
                          {merchants.map((merchant) => (
                            <SelectItem key={merchant.id} value={merchant.id}>
                              {merchant.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      )}
                    </Select>
                    {merchants.length === 0 && !merchantsLoading && (
                      <p className="text-sm text-red-500 mt-1">
                        No merchants found. Please add merchants first.
                      </p>
                    )}
                  </div>
                )}
                <div>
                  <Label htmlFor="category" className="font-sans">
                    Category
                  </Label>
                  <Select
                    value={newBrand.category}
                    onValueChange={(value) =>
                      setNewBrand({ ...newBrand, category: value })
                    }
                  >
                    <SelectTrigger className="bg-white/50">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="website" className="font-sans">
                    Website
                  </Label>
                  <Input
                    id="website"
                    value={newBrand.website}
                    onChange={(e) =>
                      setNewBrand({ ...newBrand, website: e.target.value })
                    }
                    placeholder="https://example.com"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="font-sans">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={newBrand.email}
                    onChange={(e) =>
                      setNewBrand({ ...newBrand, email: e.target.value })
                    }
                    placeholder="contact@brand.com"
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="font-sans">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    value={newBrand.phone}
                    onChange={(e) =>
                      setNewBrand({ ...newBrand, phone: e.target.value })
                    }
                    placeholder="+1 (555) 123-4567"
                    className="bg-white/50"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="address" className="font-sans">
                  Address
                </Label>
                <Input
                  id="address"
                  value={newBrand.address}
                  onChange={(e) =>
                    setNewBrand({ ...newBrand, address: e.target.value })
                  }
                  placeholder="Enter full address"
                  className="bg-white/50"
                />
              </div>
              <div>
                <Label htmlFor="description" className="font-sans">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={newBrand.description}
                  onChange={(e) =>
                    setNewBrand({ ...newBrand, description: e.target.value })
                  }
                  placeholder="Describe the brand..."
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
                  onClick={handleAddBrand}
                  className="bg-pulse-500 hover:bg-pulse-600 text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Add Brand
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
                <p className="text-sm font-sans text-gray-600">Total Brands</p>
                <p className="text-2xl font-bold font-display text-gray-900">
                  {brands.length}
                </p>
              </div>
              <Building2 className="w-8 h-8 text-pulse-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-sans text-gray-600">Active Brands</p>
                <p className="text-2xl font-bold font-display text-gray-900">
                  {brands.filter((b) => b.status === "active").length}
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
                <p className="text-sm font-sans text-gray-600">Total Coupons</p>
                <p className="text-2xl font-bold font-display text-gray-900">
                  {brands.reduce((sum, b) => sum + b.couponsCount, 0)}
                </p>
              </div>
              <Tag className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-sans text-gray-600">
                  Total Treasures
                </p>
                <p className="text-2xl font-bold font-display text-gray-900">
                  {brands.reduce((sum, b) => sum + b.treasuresCount, 0)}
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
                  placeholder="Search brands or merchants..."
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
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-40 bg-white/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
  
      {/* Brands Table */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="font-display">Brands Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-sans">Brand</TableHead>
                <TableHead className="font-sans">Merchant</TableHead>
                <TableHead className="font-sans">Category</TableHead>
                <TableHead className="font-sans">Status</TableHead>
                <TableHead className="font-sans">Coupons</TableHead>
                <TableHead className="font-sans">Treasures</TableHead>
                <TableHead className="font-sans">Rating</TableHead>
                <TableHead className="font-sans">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {brands.map((brand) => (
                <TableRow key={brand.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-pulse-500 to-pulse-600 rounded-lg flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium font-sans">{brand.name}</p>
                        <p className="text-sm text-gray-500 font-sans">
                          {brand.description?.substring(0, 40)}...
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-sans">
                    {brand.merchantName}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-sans">
                      {brand.category}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(brand.status)}>
                      {brand.status.charAt(0).toUpperCase() +
                        brand.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-sans">
                    {brand.couponsCount}
                  </TableCell>
                  <TableCell className="font-sans">
                    {brand.treasuresCount}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="font-sans">{brand.rating}</span>
                    </div>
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
                          onClick={() => handleViewBrand(brand)}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleEditBrand(brand)}
                          disabled={!canModify}
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDeleteClick(brand)}
                          className="text-red-600"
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
        </CardContent>
      </Card>

      {/* View Brand Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Brand Details</DialogTitle>
          </DialogHeader>
          {currentBrand && (
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-r from-pulse-500 to-pulse-600 rounded-lg flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{currentBrand.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {currentBrand.merchantName}
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Status</p>
                  <Badge className={getStatusColor(currentBrand.status)}>
                    {currentBrand.status.charAt(0).toUpperCase() + currentBrand.status.slice(1)}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Category</p>
                  <p>{currentBrand.category}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Email</p>
                  <p>{currentBrand.email || '-'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Phone</p>
                  <p>{currentBrand.phone || '-'}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm font-medium text-muted-foreground">Address</p>
                  <p>{currentBrand.address || '-'}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm font-medium text-muted-foreground">Website</p>
                  <a 
                    href={currentBrand.website?.startsWith('http') ? currentBrand.website : `https://${currentBrand.website}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-pulse-600 hover:underline"
                  >
                    {currentBrand.website || '-'}
                  </a>
                </div>
                <div className="col-span-2">
                  <p className="text-sm font-medium text-muted-foreground">Description</p>
                  <p className="text-sm">{currentBrand.description || 'No description provided.'}</p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setIsViewDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Delete Brand</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete {currentBrand?.name}? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsDeleteDialogOpen(false)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDeleteBrand}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                'Delete Brand'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Brand Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Brand</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Brand Name</Label>
                <Input
                  id="name"
                  value={newBrand.name}
                  onChange={(e) => setNewBrand({...newBrand, name: e.target.value})}
                  placeholder="Enter brand name"
                />
              </div>
              {/* Only show merchant field to admins in edit */}
              {isAdmin && (
                <div className="space-y-2">
                  <Label htmlFor="merchant">Merchant</Label>
                  <Select 
                    value={newBrand.merchant_id} 
                    onValueChange={(value) => setNewBrand({...newBrand, merchant_id: value})}
                  >
                    <SelectTrigger>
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
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select 
                  value={newBrand.category} 
                  onValueChange={(value) => setNewBrand({...newBrand, category: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select 
                  value={newBrand.status} 
                  onValueChange={(value) => setNewBrand({...newBrand, status: value as 'active' | 'inactive' | 'pending'})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  value={newBrand.website}
                  onChange={(e) => setNewBrand({...newBrand, website: e.target.value})}
                  placeholder="https://example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={newBrand.email}
                  onChange={(e) => setNewBrand({...newBrand, email: e.target.value})}
                  placeholder="contact@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={newBrand.phone}
                  onChange={(e) => setNewBrand({...newBrand, phone: e.target.value})}
                  placeholder="+1234567890"
                />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={newBrand.address}
                  onChange={(e) => setNewBrand({...newBrand, address: e.target.value})}
                  placeholder="123 Main St, City, Country"
                />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newBrand.description}
                  onChange={(e) => setNewBrand({...newBrand, description: e.target.value})}
                  placeholder="Enter brand description..."
                  rows={3}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsEditDialogOpen(false)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleUpdateBrand}
              disabled={isDeleting}
              className="bg-pulse-500 hover:bg-pulse-600"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Brands;