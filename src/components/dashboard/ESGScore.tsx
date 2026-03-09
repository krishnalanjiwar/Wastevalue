import { motion } from "framer-motion";
import { Shield, TrendingUp, Leaf, Users } from "lucide-react";
import { impactMetrics } from "@/lib/mockData";

const esgComponents = [
  { label: "Environmental", score: 92, icon: Leaf, color: "bg-success" },
  { label: "Social", score: 78, icon: Users, color: "bg-info" },
  { label: "Governance", score: 85, icon: Shield, color: "bg-primary" },
];

const ESGScore = () => {
  const overallScore = impactMetrics.esgScore;

  return (
    <div className="p-6 rounded-2xl bg-card border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">ESG Score</h3>
          <p className="text-sm text-muted-foreground">Environmental, Social & Governance</p>
        </div>
        <div className="flex items-center gap-1 text-sm font-medium text-success">
          <TrendingUp className="w-4 h-4" />
          +5 pts
        </div>
      </div>

      {/* Overall Score Circle */}
      <div className="flex justify-center mb-8">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="8"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 42}
              initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - overallScore / 100) }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-foreground">{overallScore}</span>
            <span className="text-xs text-muted-foreground">/ 100</span>
          </div>
        </div>
      </div>

      {/* Component Scores */}
      <div className="space-y-4">
        {esgComponents.map((component) => (
          <div key={component.label} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <component.icon className="w-4 h-4" />
                {component.label}
              </div>
              <span className="font-medium text-foreground">{component.score}</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className={`h-full ${component.color} rounded-full`}
                initial={{ width: 0 }}
                animate={{ width: `${component.score}%` }}
                transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ESGScore;
