import { motion } from "framer-motion";
import { Sparkles, Brain } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AIClassificationBadgeProps {
  suggestedCategory: string;
  confidence: number;
  onAccept: () => void;
}

const AIClassificationBadge = ({ suggestedCategory, confidence, onAccept }: AIClassificationBadgeProps) => {
  if (!suggestedCategory) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20"
    >
      <div className="flex items-center gap-2 flex-1">
        <Brain className="w-4 h-4 text-primary" />
        <span className="text-sm text-foreground">
          AI suggests: <strong>{suggestedCategory}</strong>
        </span>
        <Badge variant="secondary" className="text-xs">
          {confidence}% match
        </Badge>
      </div>
      <button
        type="button"
        onClick={onAccept}
        className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 font-medium transition-colors"
      >
        <Sparkles className="w-3 h-3" />
        Apply
      </button>
    </motion.div>
  );
};

export default AIClassificationBadge;
