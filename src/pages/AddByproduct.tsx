import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { 
  Package, 
  MapPin, 
  DollarSign, 
  Beaker, 
  Recycle, 
  Upload,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ImagePlus,
  Info,
  Truck,
  Calendar,
  Factory,
  Sparkles,
  Eye,
  Save,
  Send
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import WizardProgress from "@/components/waste-listing/WizardProgress";
import ReusabilityScore from "@/components/waste-listing/ReusabilityScore";
import SustainabilityPreview from "@/components/waste-listing/SustainabilityPreview";
import AIClassificationBadge from "@/components/waste-listing/AIClassificationBadge";
import MarketPriceIndicator from "@/components/waste-listing/MarketPriceIndicator";

const categories = [
  "Metal Scraps",
  "Plastic Waste",
  "Chemical Byproducts",
  "Organic Waste",
  "Electronic Waste",
  "Textile Waste",
  "Glass & Ceramics",
  "Paper & Cardboard",
  "Rubber & Tires",
  "Wood & Biomass",
];

const materialCompositions = [
  "Aluminum", "Steel", "Copper", "Iron", "Zinc",
  "PET", "HDPE", "PVC", "LDPE", "PP",
  "Organic Matter", "Cellulose", "Lignin",
  "Silicon", "Rare Earth", "Precious Metals",
];

const physicalForms = [
  { value: "solid", label: "Solid" },
  { value: "liquid", label: "Liquid" },
  { value: "powder", label: "Powder" },
  { value: "pellets", label: "Pellets" },
  { value: "slurry", label: "Slurry" },
  { value: "gas", label: "Gas" },
];

const frequencyOptions = [
  { value: "one-time", label: "One-time" },
  { value: "monthly", label: "Monthly" },
  { value: "continuous", label: "Continuous" },
];

const packagingTypes = [
  "Bulk", "Drums", "IBC Containers", "Bags", "Pallets", "Loose",
];

const transportPreferences = [
  { value: "buyer", label: "Buyer arranges transport" },
  { value: "seller", label: "Seller arranges transport" },
  { value: "third-party", label: "Third-party logistics" },
];

const buyerIndustries = [
  "Construction", "Manufacturing", "Agriculture", "Automotive",
  "Textile", "Chemical", "Electronics", "Energy", "Recycling",
];

const steps = [
  { number: 1, title: "Basic Details", description: "Waste information" },
  { number: 2, title: "Specifications", description: "Quality & logistics" },
  { number: 3, title: "Review", description: "Confirm & publish" },
];

const AddByproduct = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isNegotiable, setIsNegotiable] = useState(false);
  const [confirmedAccuracy, setConfirmedAccuracy] = useState(false);
  
  const [formData, setFormData] = useState({
    // Step 1 - Basic Details
    name: "",
    category: "",
    industrySource: "TechCorp Manufacturing Ltd.",
    description: "",
    
    // Step 2 - Composition & Quality
    materialComposition: [] as string[],
    purityGrade: "",
    contaminationLevel: "",
    physicalForm: "",
    
    // Quantity & Availability
    quantity: "",
    unit: "kg",
    frequency: "",
    availabilityDate: "",
    
    // Location & Logistics
    pickupLocation: "Mumbai, Maharashtra",
    packagingType: "",
    transportPreference: "",
    
    // Pricing
    price: "",
    minOrderQuantity: "",
    preferredBuyerIndustries: [] as string[],
  });

  // AI Category Suggestion based on name/description
  const [aiSuggestion, setAiSuggestion] = useState<{category: string; confidence: number} | null>(null);

  useEffect(() => {
    const nameWords = formData.name.toLowerCase();
    const descWords = formData.description.toLowerCase();
    const combined = nameWords + " " + descWords;

    let suggestion = null;
    if (combined.includes("aluminum") || combined.includes("steel") || combined.includes("copper") || combined.includes("metal")) {
      suggestion = { category: "Metal Scraps", confidence: 92 };
    } else if (combined.includes("plastic") || combined.includes("pet") || combined.includes("hdpe") || combined.includes("polymer")) {
      suggestion = { category: "Plastic Waste", confidence: 88 };
    } else if (combined.includes("chemical") || combined.includes("acid") || combined.includes("solvent")) {
      suggestion = { category: "Chemical Byproducts", confidence: 85 };
    } else if (combined.includes("organic") || combined.includes("food") || combined.includes("biomass")) {
      suggestion = { category: "Organic Waste", confidence: 87 };
    } else if (combined.includes("electronic") || combined.includes("circuit") || combined.includes("pcb")) {
      suggestion = { category: "Electronic Waste", confidence: 90 };
    } else if (combined.includes("textile") || combined.includes("fabric") || combined.includes("cloth")) {
      suggestion = { category: "Textile Waste", confidence: 86 };
    }

    setAiSuggestion(suggestion);
  }, [formData.name, formData.description]);

  // Calculate reusability score
  const calculateReusabilityScore = () => {
    let score = 50;
    
    if (formData.purityGrade === "high") score += 25;
    else if (formData.purityGrade === "medium") score += 15;
    else if (formData.purityGrade === "low") score += 5;
    
    if (formData.contaminationLevel === "low") score += 20;
    else if (formData.contaminationLevel === "medium") score += 10;
    else if (formData.contaminationLevel === "high") score -= 10;
    
    if (formData.materialComposition.length > 0) score += 5;
    
    return Math.min(100, Math.max(0, score));
  };

  const getReusabilitySuggestion = () => {
    const suggestions: Record<string, string> = {
      "Metal Scraps": "This material is commonly reused in steel manufacturing, automotive parts, and construction industries.",
      "Plastic Waste": "This waste can be recycled into packaging materials, construction products, or converted to fuel.",
      "Chemical Byproducts": "Chemical byproducts often find use in water treatment, agriculture, or other chemical processes.",
      "Organic Waste": "Organic waste is ideal for composting, biogas production, or as agricultural fertilizer.",
      "Electronic Waste": "E-waste contains valuable metals like gold, silver, and copper that can be recovered.",
      "Textile Waste": "Textile waste can be recycled into insulation, cleaning materials, or new fabric blends.",
    };
    return suggestions[formData.category] || "This material has potential for reuse in various industrial applications.";
  };

  const handleMaterialToggle = (material: string) => {
    setFormData(prev => ({
      ...prev,
      materialComposition: prev.materialComposition.includes(material)
        ? prev.materialComposition.filter(m => m !== material)
        : [...prev.materialComposition, material]
    }));
  };

  const handleIndustryToggle = (industry: string) => {
    setFormData(prev => ({
      ...prev,
      preferredBuyerIndustries: prev.preferredBuyerIndustries.includes(industry)
        ? prev.preferredBuyerIndustries.filter(i => i !== industry)
        : [...prev.preferredBuyerIndustries, industry]
    }));
  };

  const validateStep = (step: number) => {
    switch (step) {
      case 1:
        if (!formData.name || !formData.category) {
          toast.error("Please fill in the waste name and category");
          return false;
        }
        return true;
      case 2:
        if (!formData.quantity || !formData.frequency) {
          toast.error("Please fill in quantity and availability details");
          return false;
        }
        if (Number(formData.quantity) <= 0) {
          toast.error("Quantity must be greater than zero");
          return false;
        }
        return true;
      case 3:
        if (!confirmedAccuracy) {
          toast.error("Please confirm the accuracy of your listing");
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const [isLoading, setIsLoading] = useState(false);

  const handleSaveDraft = async () => {
    setIsLoading(true);
    try {
      const { error } = await supabase.from("waste_listings").insert({
        name: formData.name,
        category: formData.category,
        industry_source: formData.industrySource,
        description: formData.description || null,
        material_composition: formData.materialComposition.length > 0 ? formData.materialComposition : null,
        purity_grade: formData.purityGrade || null,
        contamination_level: formData.contaminationLevel || null,
        physical_form: formData.physicalForm || null,
        quantity: Number(formData.quantity) || 0,
        unit: formData.unit,
        frequency: formData.frequency || null,
        availability_date: formData.availabilityDate || null,
        pickup_location: formData.pickupLocation || null,
        packaging_type: formData.packagingType || null,
        transport_preference: formData.transportPreference || null,
        price: formData.price ? Number(formData.price) : null,
        is_negotiable: isNegotiable,
        min_order_quantity: formData.minOrderQuantity ? Number(formData.minOrderQuantity) : null,
        preferred_buyer_industries: formData.preferredBuyerIndustries.length > 0 ? formData.preferredBuyerIndustries : null,
        carbon_savings: Math.round(Number(formData.quantity) * 0.5),
        match_score: 85,
        status: "draft",
      });
      
      if (error) throw error;
      toast.success("Draft saved successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to save draft");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePublish = async () => {
    if (!validateStep(3)) return;
    setIsLoading(true);
    
    try {
      const { error } = await supabase.from("waste_listings").insert({
        name: formData.name,
        category: formData.category,
        industry_source: formData.industrySource,
        description: formData.description || null,
        material_composition: formData.materialComposition.length > 0 ? formData.materialComposition : null,
        purity_grade: formData.purityGrade || null,
        contamination_level: formData.contaminationLevel || null,
        physical_form: formData.physicalForm || null,
        quantity: Number(formData.quantity),
        unit: formData.unit,
        frequency: formData.frequency || null,
        availability_date: formData.availabilityDate || null,
        pickup_location: formData.pickupLocation || null,
        packaging_type: formData.packagingType || null,
        transport_preference: formData.transportPreference || null,
        price: formData.price ? Number(formData.price) : null,
        is_negotiable: isNegotiable,
        min_order_quantity: formData.minOrderQuantity ? Number(formData.minOrderQuantity) : null,
        preferred_buyer_industries: formData.preferredBuyerIndustries.length > 0 ? formData.preferredBuyerIndustries : null,
        carbon_savings: Math.round(Number(formData.quantity) * 0.5),
        match_score: 85,
        status: "available",
      });
      
      if (error) throw error;
      setIsSubmitted(true);
      toast.success("Listing published successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to publish listing");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewListing = () => {
    setIsSubmitted(false);
    setCurrentStep(1);
    setConfirmedAccuracy(false);
    setFormData({
      name: "",
      category: "",
      industrySource: "TechCorp Manufacturing Ltd.",
      description: "",
      materialComposition: [],
      purityGrade: "",
      contaminationLevel: "",
      physicalForm: "",
      quantity: "",
      unit: "kg",
      frequency: "",
      availabilityDate: "",
      pickupLocation: "Mumbai, Maharashtra",
      packagingType: "",
      transportPreference: "",
      price: "",
      minOrderQuantity: "",
      preferredBuyerIndustries: [],
    });
    setIsNegotiable(false);
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-success" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Listing Published Successfully!
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Your waste listing is now live. Our AI will match it with potential buyers and you'll be notified of interest.
              </p>
              
              <Card className="max-w-lg mx-auto mb-8">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-muted-foreground">Listing Status</span>
                    <Badge className="bg-success/10 text-success">Active</Badge>
                  </div>
                  <div className="space-y-3 text-left">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Product</span>
                      <span className="text-sm font-medium">{formData.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Category</span>
                      <span className="text-sm font-medium">{formData.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Quantity</span>
                      <span className="text-sm font-medium">{formData.quantity} {formData.unit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Price</span>
                      <span className="text-sm font-medium">
                        {isNegotiable ? "Negotiable" : `₹${formData.price}`}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-4 justify-center flex-wrap">
                <Button variant="outline" onClick={handleNewListing}>
                  Add Another Listing
                </Button>
                <Button variant="outline" onClick={() => navigate("/dashboard/marketplace")}>
                  <Eye className="w-4 h-4 mr-2" />
                  View Listing
                </Button>
                <Button onClick={() => navigate("/dashboard/marketplace")}>
                  See Matched Industries
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Header */}
              <div className="text-center">
                <h1 className="text-3xl font-bold text-foreground">List Your Waste</h1>
                <p className="text-muted-foreground mt-2">
                  Turn your industrial waste into valuable resources
                </p>
              </div>

              {/* Progress */}
              <WizardProgress steps={steps} currentStep={currentStep} />

              {/* Step Content */}
              <AnimatePresence mode="wait">
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    {/* Basic Details */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <Package className="w-5 h-5 text-primary" />
                          Waste Basic Details
                        </CardTitle>
                        <CardDescription>
                          Provide essential information about your waste or byproduct
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Waste / Byproduct Name *</Label>
                          <Input
                            id="name"
                            placeholder="e.g., Aluminum Shavings, PET Bottle Scrap"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>

                        {aiSuggestion && !formData.category && (
                          <AIClassificationBadge
                            suggestedCategory={aiSuggestion.category}
                            confidence={aiSuggestion.confidence}
                            onAccept={() => setFormData({ ...formData, category: aiSuggestion.category })}
                          />
                        )}

                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="category">Category *</Label>
                            <Select
                              value={formData.category}
                              onValueChange={(value) => setFormData({ ...formData, category: value })}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select category" />
                              </SelectTrigger>
                              <SelectContent className="bg-card border-border">
                                {categories.map((cat) => (
                                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label className="flex items-center gap-2">
                              <Factory className="w-4 h-4" />
                              Industry Source
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger>
                                    <Info className="w-3 h-3 text-muted-foreground" />
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p className="text-xs">Auto-filled from your organization profile</p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            </Label>
                            <Input
                              value={formData.industrySource}
                              onChange={(e) => setFormData({ ...formData, industrySource: e.target.value })}
                              className="bg-muted/50"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            placeholder="Describe your waste material in detail. Include origin, characteristics, and any special handling requirements..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={4}
                          />
                          <p className="text-xs text-muted-foreground">
                            Example: "Clean aluminum shavings from CNC machining process. Free from oil and contaminants. Stored in covered containers."
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    {/* Composition & Quality */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <Beaker className="w-5 h-5 text-primary" />
                          Composition & Quality
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label>Material Composition (select all that apply)</Label>
                          <div className="flex flex-wrap gap-2">
                            {materialCompositions.map((material) => (
                              <Badge
                                key={material}
                                variant={formData.materialComposition.includes(material) ? "default" : "outline"}
                                className="cursor-pointer transition-all hover:scale-105"
                                onClick={() => handleMaterialToggle(material)}
                              >
                                {material}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-3">
                          <div className="space-y-2">
                            <Label>Purity / Grade</Label>
                            <Select
                              value={formData.purityGrade}
                              onValueChange={(value) => setFormData({ ...formData, purityGrade: value })}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select grade" />
                              </SelectTrigger>
                              <SelectContent className="bg-card border-border">
                                <SelectItem value="high">High (90%+)</SelectItem>
                                <SelectItem value="medium">Medium (70-90%)</SelectItem>
                                <SelectItem value="low">Low (&lt;70%)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Contamination Level</Label>
                            <Select
                              value={formData.contaminationLevel}
                              onValueChange={(value) => setFormData({ ...formData, contaminationLevel: value })}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select level" />
                              </SelectTrigger>
                              <SelectContent className="bg-card border-border">
                                <SelectItem value="low">Low</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="high">High</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Physical Form</Label>
                            <Select
                              value={formData.physicalForm}
                              onValueChange={(value) => setFormData({ ...formData, physicalForm: value })}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select form" />
                              </SelectTrigger>
                              <SelectContent className="bg-card border-border">
                                {physicalForms.map((form) => (
                                  <SelectItem key={form.value} value={form.value}>{form.label}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        {formData.category && (formData.purityGrade || formData.contaminationLevel) && (
                          <ReusabilityScore
                            score={calculateReusabilityScore()}
                            suggestion={getReusabilitySuggestion()}
                          />
                        )}
                      </CardContent>
                    </Card>

                    {/* Quantity & Availability */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <Calendar className="w-5 h-5 text-primary" />
                          Quantity & Availability
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-3">
                          <div className="space-y-2">
                            <Label>Quantity *</Label>
                            <div className="flex gap-2">
                              <Input
                                type="number"
                                placeholder="Amount"
                                value={formData.quantity}
                                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                className="flex-1"
                                min="0"
                              />
                              <Select
                                value={formData.unit}
                                onValueChange={(value) => setFormData({ ...formData, unit: value })}
                              >
                                <SelectTrigger className="w-24">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-card border-border">
                                  <SelectItem value="kg">kg</SelectItem>
                                  <SelectItem value="tons">tons</SelectItem>
                                  <SelectItem value="liters">liters</SelectItem>
                                  <SelectItem value="units">units</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label>Frequency *</Label>
                            <Select
                              value={formData.frequency}
                              onValueChange={(value) => setFormData({ ...formData, frequency: value })}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select frequency" />
                              </SelectTrigger>
                              <SelectContent className="bg-card border-border">
                                {frequencyOptions.map((opt) => (
                                  <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Availability Start Date</Label>
                            <Input
                              type="date"
                              value={formData.availabilityDate}
                              onChange={(e) => setFormData({ ...formData, availabilityDate: e.target.value })}
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Location & Logistics */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <Truck className="w-5 h-5 text-primary" />
                          Location & Logistics
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              Pickup Location
                            </Label>
                            <Input
                              value={formData.pickupLocation}
                              onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Packaging Type</Label>
                            <Select
                              value={formData.packagingType}
                              onValueChange={(value) => setFormData({ ...formData, packagingType: value })}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select packaging" />
                              </SelectTrigger>
                              <SelectContent className="bg-card border-border">
                                {packagingTypes.map((type) => (
                                  <SelectItem key={type} value={type}>{type}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label>Transport Preference</Label>
                          <Select
                            value={formData.transportPreference}
                            onValueChange={(value) => setFormData({ ...formData, transportPreference: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Who arranges transport?" />
                            </SelectTrigger>
                            <SelectContent className="bg-card border-border">
                              {transportPreferences.map((pref) => (
                                <SelectItem key={pref.value} value={pref.value}>{pref.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        {formData.pickupLocation && formData.quantity && (
                          <div className="p-3 rounded-lg bg-muted/50 border border-border">
                            <p className="text-sm text-muted-foreground">
                              <Truck className="w-4 h-4 inline mr-2" />
                              Estimated transport radius: 100-500 km | Cost range: ₹15-35 per km
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Pricing */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <DollarSign className="w-5 h-5 text-primary" />
                          Pricing & Preferences
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="price">Expected Price (₹)</Label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                              <Input
                                id="price"
                                type="number"
                                placeholder="0"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                className="pl-8"
                                disabled={isNegotiable}
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label>Price Negotiable</Label>
                            <div className="flex items-center gap-3 h-10">
                              <Switch
                                checked={isNegotiable}
                                onCheckedChange={setIsNegotiable}
                              />
                              <span className="text-sm text-muted-foreground">
                                {isNegotiable ? "Open to negotiation" : "Fixed price"}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label>Minimum Order Quantity</Label>
                          <Input
                            type="number"
                            placeholder="e.g., 100"
                            value={formData.minOrderQuantity}
                            onChange={(e) => setFormData({ ...formData, minOrderQuantity: e.target.value })}
                          />
                        </div>

                        {formData.category && formData.quantity && (
                          <MarketPriceIndicator
                            category={formData.category}
                            quantity={Number(formData.quantity)}
                            unit={formData.unit}
                          />
                        )}

                        <div className="space-y-2">
                          <Label>Preferred Buyer Industries</Label>
                          <div className="flex flex-wrap gap-2">
                            {buyerIndustries.map((industry) => (
                              <Badge
                                key={industry}
                                variant={formData.preferredBuyerIndustries.includes(industry) ? "default" : "outline"}
                                className="cursor-pointer transition-all hover:scale-105"
                                onClick={() => handleIndustryToggle(industry)}
                              >
                                {industry}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Sustainability Preview */}
                    {formData.category && Number(formData.quantity) > 0 && (
                      <SustainabilityPreview
                        quantity={Number(formData.quantity)}
                        unit={formData.unit}
                        category={formData.category}
                      />
                    )}

                    {/* Images */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <ImagePlus className="w-5 h-5 text-primary" />
                          Product Images
                        </CardTitle>
                        <CardDescription>Add photos to help buyers understand the material</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                          <p className="text-sm font-medium text-foreground">Drop images here or click to upload</p>
                          <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB each</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    {/* Review Summary */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                          Review Your Listing
                        </CardTitle>
                        <CardDescription>
                          Please review all details before publishing
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* Basic Details Summary */}
                        <div className="p-4 rounded-lg bg-muted/30 border border-border">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-semibold text-foreground flex items-center gap-2">
                              <Package className="w-4 h-4" />
                              Basic Details
                            </h4>
                            <Button variant="ghost" size="sm" onClick={() => setCurrentStep(1)}>
                              Edit
                            </Button>
                          </div>
                          <div className="grid gap-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Name</span>
                              <span className="font-medium">{formData.name || "-"}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Category</span>
                              <span className="font-medium">{formData.category || "-"}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Industry Source</span>
                              <span className="font-medium">{formData.industrySource || "-"}</span>
                            </div>
                          </div>
                        </div>

                        {/* Specifications Summary */}
                        <div className="p-4 rounded-lg bg-muted/30 border border-border">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-semibold text-foreground flex items-center gap-2">
                              <Beaker className="w-4 h-4" />
                              Specifications
                            </h4>
                            <Button variant="ghost" size="sm" onClick={() => setCurrentStep(2)}>
                              Edit
                            </Button>
                          </div>
                          <div className="grid gap-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Quantity</span>
                              <span className="font-medium">{formData.quantity} {formData.unit}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Frequency</span>
                              <span className="font-medium capitalize">{formData.frequency || "-"}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Physical Form</span>
                              <span className="font-medium capitalize">{formData.physicalForm || "-"}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Purity Grade</span>
                              <span className="font-medium capitalize">{formData.purityGrade || "-"}</span>
                            </div>
                          </div>
                        </div>

                        {/* Location & Pricing Summary */}
                        <div className="p-4 rounded-lg bg-muted/30 border border-border">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-semibold text-foreground flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              Location & Pricing
                            </h4>
                            <Button variant="ghost" size="sm" onClick={() => setCurrentStep(2)}>
                              Edit
                            </Button>
                          </div>
                          <div className="grid gap-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Pickup Location</span>
                              <span className="font-medium">{formData.pickupLocation || "-"}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Price</span>
                              <span className="font-medium">
                                {isNegotiable ? "Negotiable" : formData.price ? `₹${formData.price}` : "-"}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Transport</span>
                              <span className="font-medium capitalize">
                                {formData.transportPreference?.replace("-", " ") || "-"}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Sustainability Impact */}
                        {formData.category && Number(formData.quantity) > 0 && (
                          <SustainabilityPreview
                            quantity={Number(formData.quantity)}
                            unit={formData.unit}
                            category={formData.category}
                          />
                        )}

                        {/* Confirmation Checkbox */}
                        <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
                          <Checkbox
                            id="confirm"
                            checked={confirmedAccuracy}
                            onCheckedChange={(checked) => setConfirmedAccuracy(checked as boolean)}
                          />
                          <label
                            htmlFor="confirm"
                            className="text-sm text-foreground cursor-pointer"
                          >
                            I confirm that the information provided is accurate and I have the authority to list this waste material for sale.
                          </label>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex gap-4 justify-between pt-4">
                <div>
                  {currentStep > 1 && (
                    <Button type="button" variant="outline" onClick={handlePrevious}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                  )}
                </div>
                <div className="flex gap-3">
                  <Button type="button" variant="outline" onClick={handleSaveDraft}>
                    <Save className="w-4 h-4 mr-2" />
                    Save as Draft
                  </Button>
                  {currentStep < 3 ? (
                    <Button onClick={handleNext}>
                      Next
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button onClick={handlePublish} className="gap-2">
                      <Send className="w-4 h-4" />
                      Publish Listing
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
};

export default AddByproduct;
