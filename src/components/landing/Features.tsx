import { motion } from "framer-motion";
import { Brain, Link2, BarChart3, Shield, Truck, Globe } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Matching",
    description: "Smart algorithms analyze waste composition and find optimal industry matches for maximum reusability.",
  },
  {
    icon: Link2,
    title: "Blockchain Transparency",
    description: "Every transaction is logged on-chain, ensuring complete traceability and ESG compliance.",
  },
  {
    icon: BarChart3,
    title: "Impact Analytics",
    description: "Real-time dashboards track carbon savings, cost reduction, and sustainability metrics.",
  },
  {
    icon: Shield,
    title: "Regulatory Compliance",
    description: "Built-in compliance tools for environmental regulations and sustainability reporting.",
  },
  {
    icon: Truck,
    title: "Logistics Optimization",
    description: "Geo-distance calculations and route optimization for cost-effective waste transport.",
  },
  {
    icon: Globe,
    title: "Circular Economy Hub",
    description: "Connect with a network of industries committed to sustainable resource management.",
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-primary mb-4 tracking-wide uppercase"
          >
            Platform Features
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-foreground mb-6"
          >
            Intelligent Infrastructure for
            <span className="text-primary"> Sustainable Industry</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            A comprehensive platform combining AI, blockchain, and data analytics 
            to create a transparent and efficient industrial waste ecosystem.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-2xl gradient-accent opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
