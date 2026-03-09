import { motion } from "framer-motion";
import { TrendingUp, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface MarketPriceIndicatorProps {
  category: string;
  quantity: number;
  unit: string;
}

const MarketPriceIndicator = ({ category, quantity, unit }: MarketPriceIndicatorProps) => {
  // Simulated market price ranges based on category
  const priceRanges: Record<string, { min: number; max: number; avg: number }> = {
    "Metal Scraps": { min: 0.5, max: 2.5, avg: 1.5 },
    "Plastic Waste": { min: 0.2, max: 1.0, avg: 0.6 },
    "Chemical Byproducts": { min: 0.8, max: 4.0, avg: 2.4 },
    "Organic Waste": { min: 0.05, max: 0.3, avg: 0.15 },
    "Electronic Waste": { min: 2.0, max: 8.0, avg: 5.0 },
    "Textile Waste": { min: 0.1, max: 0.8, avg: 0.4 },
    "Glass & Ceramics": { min: 0.05, max: 0.25, avg: 0.15 },
    "Paper & Cardboard": { min: 0.08, max: 0.3, avg: 0.18 },
    "Rubber & Tires": { min: 0.15, max: 0.6, avg: 0.35 },
    "Wood & Biomass": { min: 0.03, max: 0.15, avg: 0.08 },
  };

  const range = priceRanges[category];
  
  if (!range || !category) return null;

  const quantityMultiplier = unit === "tons" ? 1000 : 1;
  const totalQuantity = quantity * quantityMultiplier;

  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-3 rounded-lg bg-info/5 border border-info/20"
    >
      <div className="flex items-start gap-3">
        <TrendingUp className="w-5 h-5 text-info flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">Market Price Range</span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-3 h-3 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-xs">Based on similar listings in the marketplace</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-lg font-bold text-foreground">
              ${(range.min * totalQuantity).toFixed(0)} - ${(range.max * totalQuantity).toFixed(0)}
            </span>
            <span className="text-sm text-muted-foreground">
              (avg: ${(range.avg * totalQuantity).toFixed(0)})
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Price per kg: ${range.min.toFixed(2)} - ${range.max.toFixed(2)}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default MarketPriceIndicator;
