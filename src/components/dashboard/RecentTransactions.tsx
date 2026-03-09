import { CheckCircle2, Clock, AlertCircle, ExternalLink } from "lucide-react";
import { mockTransactions } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const statusConfig = {
  completed: {
    icon: CheckCircle2,
    color: "text-success",
    bg: "bg-success/10",
  },
  verified: {
    icon: Clock,
    color: "text-info",
    bg: "bg-info/10",
  },
  pending: {
    icon: AlertCircle,
    color: "text-warning",
    bg: "bg-warning/10",
  },
};

const RecentTransactions = () => {
  return (
    <div className="p-6 rounded-2xl bg-card border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Recent Transactions</h3>
          <p className="text-sm text-muted-foreground">Latest blockchain-verified exchanges</p>
        </div>
        <button className="text-sm text-primary font-medium hover:underline">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {mockTransactions.map((tx) => {
          const StatusIcon = statusConfig[tx.status].icon;
          return (
            <div
              key={tx.id}
              className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                statusConfig[tx.status].bg
              )}>
                <StatusIcon className={cn("w-5 h-5", statusConfig[tx.status].color)} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground truncate">{tx.wasteType}</span>
                  {tx.blockchainHash && (
                    <button className="text-muted-foreground hover:text-primary transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <p className="text-sm text-muted-foreground truncate">
                  {tx.producer} → {tx.consumer}
                </p>
              </div>

              <div className="text-right">
                <div className="font-semibold text-foreground">
                  {tx.quantity} {tx.unit}
                </div>
                <div className="text-sm text-success">
                  -{tx.carbonSaved} kg CO₂
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentTransactions;
