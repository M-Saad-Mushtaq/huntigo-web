import React, { useState, useCallback, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  MapPin, 
  Plus, 
  Search, 
  Filter, 
  X, 
  Navigation, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Trash2, 
  ArrowLeft,
  Target,
  Users,
  TrendingUp,
  Zap
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Wrapper, Status } from "@googlemaps/react-wrapper";
import {
  getLocations,
  createLocation,
  updateLocation,
  deleteLocation,
  getLocationStats,
  getLocationTypes,
  getLocationStatuses,
  type Location,
  type CreateLocationData,
} from "@/lib/api/locations";
import { getMerchants, type Merchant } from "@/lib/api/merchants";
import { useAuth } from "@/contexts/AuthContext";

// Google Maps component
interface MapProps {
  center: google.maps.LatLngLiteral;
  zoom: number;
  locations: Location[];
  onLocationSelect: (location: Location) => void;
}

const Map: React.FC<MapProps> = ({
  center,
  zoom,
  locations,
  onLocationSelect,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map>();

  const initMap = useCallback(() => {
    if (ref.current && !map) {
      const newMap = new window.google.maps.Map(ref.current, {
        center,
        zoom,
        styles: [
          {
            featureType: "all",
            elementType: "geometry",
            stylers: [{ color: "#f5f5f5" }],
          },
          {
            featureType: "water",
            elementType: "geometry",
            stylers: [{ color: "#e9e9e9" }],
          },
          {
            featureType: "water",
            elementType: "labels.text.fill",
            stylers: [{ color: "#9e9e9e" }],
          },
        ],
      });

      // Add markers for each location
      locations.forEach((location) => {
        if (!location.lat || !location.lng) return;
        
        const marker = new window.google.maps.Marker({
          position: { lat: location.lat, lng: location.lng },
          map: newMap,
          title: location.name || undefined,
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: location.type === "store" ? "#f97316" : "#2563eb",
            fillOpacity: 0.8,
            strokeColor: "#ffffff",
            strokeWeight: 2,
          },
        });

        marker.addListener("click", () => {
          if (location) onLocationSelect(location);
        });
      });

      setMap(newMap);
    }
  }, [center, zoom, locations, onLocationSelect, map]);

  React.useEffect(() => {
    initMap();
  }, [initMap]);

  return <div ref={ref} className="w-full h-full" />;
};

const render = (status: Status) => {
  if (status === Status.LOADING) return <div>Loading...</div>;
  if (status === Status.FAILURE) return <div>Error loading map</div>;
  return null;
};

const Locations = () => {
  const { isAdmin, merchantProfile, canModify } = useAuth();
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const selectedLocationRef = useRef<HTMLDivElement>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingLocationId, setEditingLocationId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedTab, setSelectedTab] = useState("map");
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [merchantsLoading, setMerchantsLoading] = useState(true);
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);
  const [statusLocation, setStatusLocation] = useState<Location | null>(null);
  const [newStatus, setNewStatus] = useState<string>("");
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  // Form state for new location
  const [newLocation, setNewLocation] = useState<CreateLocationData>({
    name: "",
    address: "",
    type: "store",
    status: "pending",
    merchant_id: isAdmin ? "" : (merchantProfile?.id || ""),
    visits: 0,
    conversions: 0,
    revenue: 0,
    treasures: 0,
  });

  // Fetch locations
  const fetchLocations = async () => {
    try {
      setLoading(true);
      const { data, count, totalPages } = await getLocations({
        search: searchTerm,
        type: filterType === "all" ? "" : filterType,
        status: filterStatus === "all" ? "" : filterStatus,
        merchant_id: isAdmin ? "" : (merchantProfile?.id || ""),
        page: pagination.page,
        limit: pagination.limit,
      });

      setLocations(data);
      setPagination(prev => ({
        ...prev,
        total: count || 0,
        totalPages,
      }));
    } catch (error) {
      console.error("Failed to fetch locations:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLocations();
  }, [searchTerm, filterType, filterStatus, pagination.page]);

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

  // Handle location creation
  const handleAddLocation = async () => {
    try {
      if (!newLocation.name || !newLocation.address) {
        throw new Error("Name and address are required");
      }
      
      // Add merchant_id for non-admin users
      const locationData: CreateLocationData = {
        ...newLocation,
        merchant_id: isAdmin ? newLocation.merchant_id : merchantProfile?.id,
      };
      
      await createLocation(locationData);
      await fetchLocations();
      resetForm();
    } catch (error) {
      console.error("Failed to add location:", error);
      alert("Failed to add location. Please try again.");
    }
  };

  const handleUpdateLocation = async () => {
    if (!editingLocationId) return;
    
    try {
      await updateLocation(editingLocationId, newLocation);
      await fetchLocations();
      resetForm();
    } catch (error) {
      console.error("Failed to update location:", error);
      alert("Failed to update location. Please try again.");
    }
  };

  const resetForm = () => {
    setIsDialogOpen(false);
    setIsEditing(false);
    setEditingLocationId(null);
    setNewLocation({
      name: "",
      address: "",
      type: "store",
      status: "pending",
      merchant_id: isAdmin ? "" : (merchantProfile?.id || ""),
      visits: 0,
      conversions: 0,
      revenue: 0,
      treasures: 0,
    });
  };
  
  const openAddDialog = () => {
    setIsEditing(false);
    setEditingLocationId(null);
    setIsDialogOpen(true);
  };

  const handleEditClick = async (location: Location) => {
    // Switch to the map tab first
    setSelectedTab('map');
    
    // Wait for the tab to switch
    await new Promise(resolve => setTimeout(resolve, 50));
    
    // Set the form data and open the dialog
    setNewLocation({
      name: location.name || "",
      address: location.address || "",
      type: location.type || "store",
      status: location.status || "pending",
      merchant_id: location.merchant_id || (isAdmin ? "" : (merchantProfile?.id || "")),
      visits: location.visits || 0,
      conversions: location.conversions || 0,
      revenue: location.revenue || 0,
      treasures: location.treasures || 0,
    });
    
    setEditingLocationId(location.id || null);
    setIsEditing(true);
    setIsDialogOpen(true);
  };

  // Handle status change
  const handleOpenStatusChange = (location: Location) => {
    console.log('Opening status dialog for:', location);
    setStatusLocation(location);
    setNewStatus(location.status || "pending");
    setIsStatusDialogOpen(true);
  };

  const handleStatusChange = async () => {
    if (!statusLocation || !statusLocation.id) return;
    
    console.log('Changing status to:', newStatus);
    try {
      await updateLocation(statusLocation.id, { status: newStatus as "active" | "inactive" | "pending" });
      await fetchLocations();
      setIsStatusDialogOpen(false);
      setStatusLocation(null);
    } catch (error) {
      console.error('Failed to update location status:', error);
      alert('Failed to update location status. Please try again.');
    }
  };

  // Handle location deletion
  const handleDeleteLocation = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this location?")) {
      return;
    }

    try {
      await deleteLocation(id);
      setLocations(prev => prev.filter(l => l.id !== id));
      setPagination(prev => ({
        ...prev,
        total: prev.total - 1,
      }));
      if (selectedLocation?.id === id) {
        setSelectedLocation(null);
      }
    } catch (error) {
      console.error("Failed to delete location:", error);
      alert("Failed to delete location. Please try again.");
    }
  };

  // Status badge helpers
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500";
      case "inactive":
        return "bg-gray-500";
      case "pending":
        return "bg-yellow-500";
      default:
        return "bg-gray-500";
    }
  };

  const getTypeLabel = (type: string | null) => {
    switch (type) {
      case "store":
        return "Store";
      case "treasure_point":
        return "Treasure Point";
      case "partner":
        return "Partner";
      default:
        return "Unknown";
    }
  };

  // Calculate stats
  const totalLocations = pagination.total;
  const activeLocations = locations.filter(l => l.status === "active").length;
  const totalVisits = locations.reduce((sum, l) => sum + (l.visits || 0), 0);
  const totalRevenue = locations.reduce((sum, l) => sum + (l.revenue || 0), 0);
  const totalConversions = locations.reduce((sum, l) => sum + (l.conversions || 0), 0);
  const avgConversionRate = totalVisits > 0 ? (totalConversions / totalVisits) * 100 : 0;

  const locationTypes = getLocationTypes();
  const locationStatuses = getLocationStatuses();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-display text-gray-900">
          Location Management
        </h2>
        <p className="text-gray-600 font-sans">
          Manage your store locations and AR treasure points
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium font-sans text-gray-600">
                  Total Locations
                </p>
                <p className="text-3xl font-bold font-display text-gray-900">
                  {totalLocations}
                </p>
              </div>
              <MapPin className="w-8 h-8 text-pulse-500" />
            </div>
            <div className="mt-4">
              <span className="text-sm font-sans text-green-600">
                {activeLocations} active locations
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium font-sans text-gray-600">
                  Total Visits
                </p>
                <p className="text-3xl font-bold font-display text-gray-900">
                  {totalVisits.toLocaleString()}
                </p>
              </div>
              <Users className="w-8 h-8 text-pulse-500" />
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
                  Total Revenue
                </p>
                <p className="text-3xl font-bold font-display text-gray-900">
                  ${totalRevenue.toLocaleString()}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-pulse-500" />
            </div>
            <div className="mt-4">
              <span className="text-sm font-sans text-green-600">
                ↗ +18.2% from last month
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium font-sans text-gray-600">
                  Avg. Conversion
                </p>
                <p className="text-3xl font-bold font-display text-gray-900">
                  {avgConversionRate.toFixed(1)}%
                </p>
              </div>
              <Target className="w-8 h-8 text-pulse-500" />
            </div>
            <div className="mt-4">
              <span className="text-sm font-sans text-green-600">
                ↗ +5.3% from last month
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="map">Interactive Map</TabsTrigger>
          <TabsTrigger value="list">Location List</TabsTrigger>
        </TabsList>

        <TabsContent value="map" className="space-y-6">
          {/* Map Controls */}
          <Card className="glass-card border-0">
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex-1 min-w-48">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search locations..."
                      className="bg-white/50 pl-10"
                      value={searchTerm}
                      onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setPagination(prev => ({ ...prev, page: 1 }));
                      }}
                    />
                  </div>
                </div>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-48 bg-white/50">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {locationTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-48 bg-white/50">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    {locationStatuses.map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      className="bg-pulse-500 hover:bg-pulse-600 text-white"
                      onClick={openAddDialog}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Location
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="font-display">
                        {isEditing ? 'Edit Location' : 'Add New Location'}
                      </DialogTitle>
                      <DialogDescription className="font-sans">
                        {isEditing ? 'Update the location details below.' : 'Create a new location for your treasure hunt campaigns.'}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-6">
                      {selectedLocation && (
                        <Button 
                          variant="ghost" 
                          className="mb-4" 
                          onClick={() => {
                            setSelectedLocation(null);
                            setSelectedTab('map');
                          }}
                        >
                          <ArrowLeft className="w-4 h-4 mr-2" />
                          Back to all locations
                        </Button>
                      )}
                      <div>
                        <Label htmlFor="name">Location Name</Label>
                        <Input
                          id="name"
                          placeholder="Enter location name"
                          value={newLocation.name || ""}
                          onChange={(e) =>
                            setNewLocation({ ...newLocation, name: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="address">Address</Label>
                        <Input
                          id="address"
                          placeholder="Enter full address"
                          value={newLocation.address || ""}
                          onChange={(e) =>
                            setNewLocation({ ...newLocation, address: e.target.value })
                          }
                        />
                      </div>
                      {/* Only show merchant field to admins */}
                      {isAdmin && (
                        <div>
                          <Label htmlFor="merchant">Merchant</Label>
                          <Select
                            value={newLocation.merchant_id || "none"}
                            onValueChange={(value) =>
                              setNewLocation({ 
                                ...newLocation, 
                                merchant_id: value === "none" ? "" : value 
                              })
                            }
                            disabled={merchantsLoading || merchants.length === 0}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder={
                                merchantsLoading ? "Loading merchants..." : 
                                merchants.length === 0 ? "No merchants available" : "Select merchant (optional)"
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
                        <Label htmlFor="type">Type</Label>
                        <Select
                          value={newLocation.type || "store"}
                          onValueChange={(value: "store" | "treasure_point" | "partner") =>
                            setNewLocation({ ...newLocation, type: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select location type" />
                          </SelectTrigger>
                          <SelectContent>
                            {locationTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Status is automatically set to 'pending' and not shown to the user */}
                      <input type="hidden" value="pending" />
                      <div className="flex justify-end space-x-2">
                        <Button
                          variant="outline"
                          onClick={resetForm}
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={isEditing ? handleUpdateLocation : handleAddLocation}
                          className="bg-pulse-500 hover:bg-pulse-600 text-white"
                          disabled={!newLocation.name || !newLocation.address}
                        >
                          {isEditing ? 'Update Location' : 'Add Location'}
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6" key={selectedLocation?.id}>
            {selectedLocation && (
              <Button 
                variant="ghost" 
                className="mb-4" 
                onClick={() => setSelectedLocation(null)}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to all locations
              </Button>
            )}
            {/* Interactive Map */}
            <Card className="glass-card border-0">
              <CardContent className="p-0">
                <div className="h-96 rounded-lg overflow-hidden">
                  <Wrapper
                    apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ""}
                    render={render}
                  >
                    <Map
                      center={{ lat: 40.7128, lng: -74.006 }}
                      zoom={12}
                      locations={locations.filter(l => l.lat && l.lng)}
                      onLocationSelect={(location) => {
                        setSelectedLocation(location);
                        setTimeout(() => {
                          selectedLocationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 100);
                      }}
                    />
                  </Wrapper>
                </div>
              </CardContent>
            </Card>

            {/* Selected Location Details */}
            <div ref={selectedLocationRef}>
              {selectedLocation && (
                <Card className="glass-card border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between font-display">
                      <div className="flex items-center">
                        <MapPin className="w-5 h-5 mr-2 text-pulse-500" />
                        {selectedLocation.name}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="capitalize">
                          {getTypeLabel(selectedLocation.type)}
                        </Badge>
                        <div
                          className={`w-3 h-3 rounded-full ${getStatusColor(
                            selectedLocation.status
                          )}`}
                        ></div>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div>
                        <p className="text-sm font-sans text-gray-600">Address</p>
                        <p className="font-medium font-sans">
                          {selectedLocation.address}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-sans text-gray-600">Visits</p>
                        <p className="text-xl font-bold font-display">
                          {selectedLocation.visits}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-sans text-gray-600">
                          Conversions
                        </p>
                        <p className="text-xl font-bold font-display">
                          {selectedLocation.conversions}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-sans text-gray-600">Revenue</p>
                        <p className="text-xl font-bold font-display">
                          ${selectedLocation.revenue}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <Button
                        variant="destructive"
                        onClick={() => selectedLocation.id && handleDeleteLocation(selectedLocation.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="list" className="space-y-6">
          {/* Location List */}
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <p>Loading locations...</p>
            </div>
          ) : locations.length === 0 ? (
            <Card className="glass-card border-0">
              <CardContent className="p-8 text-center">
                <p className="text-gray-500">No locations found</p>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="grid gap-4">
                {locations.map((location) => (
                  <Card
                    key={location.id}
                    className="glass-card border-0 hover:shadow-elegant-hover transition-all duration-300 cursor-pointer"
                    onClick={() => setSelectedLocation(location)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <div
                            className={`w-3 h-3 rounded-full mt-2 ${getStatusColor(
                              location.status
                            )}`}
                          ></div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <div>
                                <h3 className="text-lg font-semibold font-display text-gray-900">
                                  {location.name}
                                </h3>
                                <p className="text-sm font-sans text-gray-600 flex items-center mt-1">
                                  <Navigation className="w-4 h-4 mr-1" />
                                  {location.address}
                                </p>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline" className="capitalize">
                                  {getTypeLabel(location.type)}
                                </Badge>
                                <Badge className={getStatusColor(location.status)}>
                                  {location.status.charAt(0).toUpperCase() +
                                    location.status.slice(1)}
                                </Badge>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="h-8 w-8 p-0" onClick={(e) => e.stopPropagation()}>
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={async (e) => {
                                      e.stopPropagation();
                                      // First switch to the map tab
                                      setSelectedTab('map');
                                      
                                      // Wait for the tab to switch
                                      await new Promise(resolve => setTimeout(resolve, 50));
                                      
                                      // Then update the selected location
                                      setSelectedLocation(location);
                                      
                                      // Scroll to the selected location details
                                      setTimeout(() => {
                                        selectedLocationRef.current?.scrollIntoView({ 
                                          behavior: 'smooth', 
                                          block: 'start' 
                                        });
                                      }, 100);
                                    }}>
                                      <Eye className="mr-2 h-4 w-4" />
                                      View Details
                                    </DropdownMenuItem>
                                    <DropdownMenuItem 
                                      onClick={async (e) => {
                                        e.stopPropagation();
                                        await handleEditClick(location);
                                      }}
                                      disabled={!canModify}
                                    >
                                      <Edit className="mr-2 h-4 w-4" />
                                      Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleOpenStatusChange(location);
                                      }}
                                      disabled={!canModify}
                                    >
                                      <Target className="mr-2 h-4 w-4" />
                                      Change Status
                                    </DropdownMenuItem>
                                    <DropdownMenuItem 
                                      className="text-red-600"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        location.id && handleDeleteLocation(location.id);
                                      }}
                                      disabled={!canModify}
                                    >
                                      <Trash2 className="mr-2 h-4 w-4" />
                                      Delete
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </div>

                            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                              <div>
                                <p className="text-sm font-sans text-gray-600">
                                  Visits
                                </p>
                                <p className="text-xl font-semibold font-display">
                                  {location.visits}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm font-sans text-gray-600">
                                  Conversions
                                </p>
                                <p className="text-xl font-semibold font-display">
                                  {location.conversions}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm font-sans text-gray-600">
                                  Revenue
                                </p>
                                <p className="text-xl font-semibold font-display">
                                  ${location.revenue}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm font-sans text-gray-600">
                                  Treasures
                                </p>
                                <p className="text-xl font-semibold font-display">
                                  {location.treasures}
                                </p>
                              </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                              <Badge
                                variant={
                                  location.status === "active"
                                    ? "default"
                                    : "secondary"
                                }
                                className={
                                  location.status === "active"
                                    ? "bg-green-500 hover:bg-green-600"
                                    : ""
                                }
                              >
                                {location.status.charAt(0).toUpperCase() +
                                  location.status.slice(1)}
                              </Badge>
                              <div className="flex items-center text-sm font-sans text-gray-600">
                                <Zap className="w-4 h-4 mr-1 text-pulse-500" />
                                Conversion Rate:{" "}
                                {location.visits > 0
                                  ? ((location.conversions / location.visits) * 100).toFixed(1)
                                  : 0}
                                %
                              </div>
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
        </TabsContent>
      </Tabs>

      {/* Status Change Dialog */}
      <Dialog open={isStatusDialogOpen} onOpenChange={setIsStatusDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change Location Status</DialogTitle>
            <DialogDescription>
              Update the status for {statusLocation?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="status">New Status</Label>
              <Select value={newStatus} onValueChange={setNewStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {locationStatuses.map((status) => (
                    <SelectItem key={status.value} value={status.value}>
                      {status.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button
              variant="outline"
              onClick={() => setIsStatusDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleStatusChange}
              className="bg-pulse-500 hover:bg-pulse-600 text-white"
            >
              Update Status
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Locations;