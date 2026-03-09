import { motion } from "framer-motion";
import { Sparkles, TrendingUp } from "lucide-react";

interface ReusabilityScoreProps {
  score: number;
  suggestion: string;
}

const ReusabilityScore = ({ score, suggestion }: ReusabilityScoreProps) => {
  const getScoreColor = () => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-primary";
    if (score >= 40) return "text-warning";
    return "text-destructive";
  };

  const getScoreBg = () => {
    if (score >= 80) return "bg-success/10";
    if (score >= 60) return "bg-primary/10";
    if (score >= 40) return "bg-warning/10";
    return "bg-destructive/10";
  };

  const getScoreLabel = () => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Moderate";
    return "Low";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-4 rounded-xl border border-border ${getScoreBg()}`}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className={`w-16 h-16 rounded-full ${getScoreBg()} flex items-center justify-center`}>
            <span className={`text-2xl font-bold ${getScoreColor()}`}>{score}</span>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className={`w-4 h-4 ${getScoreColor()}`} />
            <span className={`font-semibold ${getScoreColor()}`}>
              Reusability Score: {getScoreLabel()}
            </span>
          </div>
          <div className="flex items-start gap-2 mt-2">
            <Sparkles className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            <p className="text-sm text-muted-foreground">{suggestion}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ReusabilityScore;
