import { MapPin, Leaf, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Tables } from "@/integrations/supabase/types";

type WasteListing = Tables<"waste_listings">;

interface WasteCardProps {
  item: WasteListing;
}

const statusStyles: Record<string, string> = {
  available: "bg-success/10 text-success border-success/20",
  matched: "bg-info/10 text-info border-info/20",
  "in-transit": "bg-warning/10 text-warning border-warning/20",
  processed: "bg-muted text-muted-foreground border-border",
  draft: "bg-muted text-muted-foreground border-border",
};

const WasteCard = ({ item }: WasteCardProps) => {
  const status = item.status || "available";
  
  return (
    <div className="p-5 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className={cn(
            "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border",
            statusStyles[status] || statusStyles.available
          )}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>
        <div className="flex items-center gap-1 text-sm font-medium text-primary">
          <Zap className="w-4 h-4" />
          {item.match_score || 85}% match
        </div>
      </div>

      <h3 className="text-lg font-semibold text-foreground mb-1">{item.name}</h3>
      <p className="text-sm text-muted-foreground mb-4">{item.category}</p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          {item.pickup_location || "Location not specified"}
        </div>
        <div className="flex items-center gap-2 text-sm text-success">
          <Leaf className="w-4 h-4" />
          {item.carbon_savings || 0} kg CO₂ potential
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div>
          <span className="text-2xl font-bold text-foreground">{Number(item.quantity).toLocaleString()}</span>
          <span className="text-sm text-muted-foreground ml-1">{item.unit}</span>
        </div>
        <Button 
          variant={status === 'available' ? 'default' : 'secondary'} 
          size="sm"
          disabled={status !== 'available'}
        >
          {status === 'available' ? 'Request Match' : 'View Details'}
        </Button>
      </div>
    </div>
  );
};

export default WasteCard;
