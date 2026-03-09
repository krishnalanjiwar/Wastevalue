import { motion } from "framer-motion";
import { Leaf, TreePine, Recycle, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface SustainabilityPreviewProps {
  quantity: number;
  unit: string;
  category: string;
}

const SustainabilityPreview = ({ quantity, unit, category }: SustainabilityPreviewProps) => {
  // Calculate estimated impact based on quantity and category
  const calculateCO2Savings = () => {
    const baseMultiplier: Record<string, number> = {
      "Metal Scraps": 2.5,
      "Plastic Waste": 1.8,
      "Chemical Byproducts": 1.2,
      "Organic Waste": 0.8,
      "Electronic Waste": 3.2,
      "Textile Waste": 1.5,
      "Glass & Ceramics": 0.6,
      "Paper & Cardboard": 1.1,
      "Rubber & Tires": 2.0,
      "Wood & Biomass": 0.9,
    };
    const multiplier = baseMultiplier[category] || 1;
    const quantityInKg = unit === "tons" ? quantity * 1000 : quantity;
    return Math.round(quantityInKg * multiplier);
  };

  const calculateLandfillDiversion = () => {
    const quantityInKg = unit === "tons" ? quantity * 1000 : quantity;
    return quantityInKg;
  };

  const co2Savings = calculateCO2Savings();
  const landfillDiversion = calculateLandfillDiversion();

  const getBadgeLevel = () => {
    if (co2Savings >= 5000) return { label: "Platinum Impact", color: "bg-primary" };
    if (co2Savings >= 2000) return { label: "Gold Impact", color: "bg-warning" };
    if (co2Savings >= 500) return { label: "Silver Impact", color: "bg-muted-foreground" };
    return { label: "Bronze Impact", color: "bg-amber-700" };
  };

  const badge = getBadgeLevel();

  const impactItems = [
    {
      icon: Leaf,
      label: "CO₂ Emissions Avoided",
      value: `${co2Savings.toLocaleString()} kg`,
      description: "Equivalent greenhouse gas reduction",
    },
    {
      icon: TreePine,
      label: "Trees Equivalent",
      value: Math.round(co2Savings / 21).toLocaleString(),
      description: "Annual CO₂ absorption equivalent",
    },
    {
      icon: Recycle,
      label: "Landfill Diversion",
      value: `${landfillDiversion.toLocaleString()} kg`,
      description: "Waste diverted from landfills",
    },
  ];

  if (!quantity || quantity <= 0) {
    return null;
  }

  return (
    <Card className="border-success/30 bg-success/5">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Leaf className="w-5 h-5 text-success" />
            Sustainability Impact Preview
          </CardTitle>
          <Badge className={`${badge.color} text-primary-foreground`}>
            <Award className="w-3 h-3 mr-1" />
            {badge.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-3">
          {impactItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-4 rounded-lg bg-card"
            >
              <item.icon className="w-8 h-8 text-success mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">{item.value}</p>
              <p className="text-sm font-medium text-foreground">{item.label}</p>
              <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default SustainabilityPreview;
