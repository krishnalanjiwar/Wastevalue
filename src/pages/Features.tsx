import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Package, 
  Brain, 
  ShoppingCart, 
  BarChart3, 
  Shield, 
  ArrowRight,
  CheckCircle,
  Zap,
  Globe,
  Recycle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const features = [
  {
    icon: Package,
    title: "Waste & Byproduct Listing System",
    description: "Comprehensive digital cataloging of industrial waste streams and byproducts with standardized classification.",
    benefits: [
      "Standardized waste categorization aligned with industry codes",
      "Detailed composition and quality specifications",
      "Real-time inventory management and updates",
      "Multi-location support for enterprise operations",
      "Compliance documentation and certification tracking"
    ],
    value: "Reduce listing time by 80% with automated classification and streamlined data entry workflows."
  },
  {
    icon: Brain,
    title: "AI-Powered Waste-to-Industry Matching",
    description: "Machine learning algorithms that identify optimal reuse pathways and connect waste generators with potential consumers.",
    benefits: [
      "Intelligent matching based on material properties and requirements",
      "Cross-industry opportunity identification",
      "Quality compatibility analysis",
      "Geographic proximity optimization",
      "Demand prediction and proactive matching"
    ],
    value: "Increase match rates by 300% compared to traditional marketplace approaches."
  },
  {
    icon: ShoppingCart,
    title: "Smart Marketplace for Industrial Byproducts",
    description: "B2B marketplace designed specifically for industrial materials with negotiation, contracting, and fulfillment tools.",
    benefits: [
      "Secure buyer-seller communication channels",
      "Flexible pricing models: fixed, auction, negotiated",
      "Sample request and quality verification workflows",
      "Contract generation and digital signatures",
      "Logistics coordination and tracking"
    ],
    value: "Complete transactions 60% faster with integrated contracting and fulfillment."
  },
  {
    icon: BarChart3,
    title: "Analytics & Sustainability Dashboards",
    description: "Comprehensive reporting on environmental impact, cost savings, and operational efficiency metrics.",
    benefits: [
      "Real-time carbon footprint calculations",
      "Cost-benefit analysis for each transaction",
      "Regulatory compliance reporting",
      "ESG metric tracking and benchmarking",
      "Custom report generation for stakeholders"
    ],
    value: "Generate audit-ready sustainability reports in minutes, not weeks."
  },
  {
    icon: Shield,
    title: "Secure Transaction & Traceability Layer",
    description: "Enterprise-grade security with full audit trails and optional blockchain verification for high-value transactions.",
    benefits: [
      "End-to-end transaction encryption",
      "Complete audit trail and documentation",
      "Optional blockchain verification for provenance",
      "Role-based access controls",
      "Integration with existing ERP systems"
    ],
    value: "Meet the most stringent compliance requirements with immutable transaction records."
  }
];

const Features = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Recycle className="w-4 h-4" />
              Platform Capabilities
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Enterprise-Grade Features for{" "}
              <span className="text-primary">Industrial Circularity</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Purpose-built tools that transform waste management from a cost center 
              into a revenue stream. Designed for manufacturing leaders who demand 
              efficiency, compliance, and measurable impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <div className="space-y-16">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden border-border/50">
                  <div className={`grid md:grid-cols-2 gap-8 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                    <div className={`p-8 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                      <CardHeader className="p-0 mb-6">
                        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                          <feature.icon className="w-7 h-7 text-primary" />
                        </div>
                        <CardTitle className="text-2xl">{feature.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <p className="text-muted-foreground mb-6">{feature.description}</p>
                        <ul className="space-y-3 mb-6">
                          {feature.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                              <span className="text-sm text-foreground">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </div>
                    <div className={`bg-primary/5 p-8 flex flex-col justify-center ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                      <div className="bg-card rounded-xl p-6 shadow-lg">
                        <Zap className="w-8 h-8 text-accent mb-4" />
                        <h4 className="font-semibold text-foreground mb-2">Business Impact</h4>
                        <p className="text-muted-foreground">{feature.value}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Seamless Enterprise Integration
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Connect WasteValue with your existing systems for unified operations
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Globe, title: "ERP Systems", desc: "SAP, Oracle, Microsoft Dynamics" },
              { icon: BarChart3, title: "Analytics Platforms", desc: "Power BI, Tableau, custom dashboards" },
              { icon: Shield, title: "Compliance Systems", desc: "Environmental reporting, audit tools" }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6 h-full">
                  <item.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <Card className="bg-primary text-primary-foreground p-8 md:p-12">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Waste Management?</h2>
              <p className="text-primary-foreground/80 mb-8">
                Schedule a demo to see how WasteValue can drive efficiency and sustainability for your operations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/auth">
                    Get Started Free
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link to="/contact">Contact Sales</Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Features;
