import { motion } from "framer-motion";
import { impactMetrics } from "@/lib/mockData";

const stats = [
  {
    value: `${(impactMetrics.totalWasteDiverted / 1000).toFixed(1)}K`,
    label: "Tons of Waste Diverted",
    suffix: "tons",
  },
  {
    value: `${(impactMetrics.carbonSaved / 1000).toFixed(1)}K`,
    label: "Carbon Emissions Saved",
    suffix: "tons CO₂",
  },
  {
    value: `$${(impactMetrics.costSavings / 1000).toFixed(0)}K`,
    label: "Cost Savings Generated",
    suffix: "USD",
  },
  {
    value: `${impactMetrics.landfillDiversionRate}%`,
    label: "Landfill Diversion Rate",
    suffix: "",
  },
];

const Stats = () => {
  return (
    <section className="py-20 gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-primary-foreground"
          >
            Real Impact, Measurable Results
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-primary-foreground/70">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
