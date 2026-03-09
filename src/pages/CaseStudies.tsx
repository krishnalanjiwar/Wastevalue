import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  FileText,
  ArrowRight,
  TrendingUp,
  DollarSign,
  Leaf,
  Factory,
  Recycle,
  Zap,
  Building2,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const caseStudies = [
  {
    title: "Steel Manufacturing: Slag to Cement Revenue",
    company: "Great Lakes Steel Corp.",
    industry: "Steel Manufacturing",
    challenge: "Annual disposal cost of $2.4M for steel slag, combined with increasing landfill restrictions and sustainability pressure from customers.",
    solution: "Partnered with 3 cement manufacturers identified through WasteValue AI matching. Established long-term supply contracts with quality specifications and delivery schedules.",
    results: [
      { metric: "Revenue Generated", value: "$1.8M/year", icon: DollarSign },
      { metric: "Disposal Costs Eliminated", value: "$2.4M/year", icon: TrendingUp },
      { metric: "CO2 Emissions Reduced", value: "12,000 tons/year", icon: Leaf },
      { metric: "Landfill Diversion", value: "45,000 tons/year", icon: Recycle }
    ],
    quote: "WasteValue transformed our slag disposal problem into our most profitable waste stream. The AI matching connected us with cement manufacturers we never knew were looking for our exact material specifications.",
    quotee: "Jennifer Morrison, VP of Operations"
  },
  {
    title: "Chemical Processing: Solvent Recovery & Reuse",
    company: "Midwest Chemical Industries",
    industry: "Chemical Manufacturing",
    challenge: "High-value spent solvents being disposed at significant cost. Regulatory compliance burden for hazardous waste transportation.",
    solution: "Connected with specialty chemical reclaimers through the platform. Implemented quality testing protocols and secure logistics coordination.",
    results: [
      { metric: "Material Value Recovered", value: "$890K/year", icon: DollarSign },
      { metric: "Compliance Cost Reduction", value: "45%", icon: TrendingUp },
      { metric: "Hazardous Waste Reduction", value: "78%", icon: Leaf },
      { metric: "Processing Time", value: "-60%", icon: Zap }
    ],
    quote: "The traceability features gave us confidence in our compliance posture while the matching algorithm found reclaimers we didn't know existed in our region.",
    quotee: "Robert Chen, Environmental Manager"
  },
  {
    title: "Automotive: Plastic Scrap Circular Loop",
    company: "Precision Auto Components",
    industry: "Automotive Manufacturing",
    challenge: "Plastic injection molding scrap was being sold at commodity rates despite high-quality, single-polymer composition.",
    solution: "Listed materials with detailed specifications on WasteValue. AI matching identified specialty recyclers willing to pay premium for quality-verified materials.",
    results: [
      { metric: "Price Premium Achieved", value: "340%", icon: DollarSign },
      { metric: "New Buyer Relationships", value: "7 partners", icon: Building2 },
      { metric: "Carbon Footprint Reduction", value: "2,400 tons CO2e", icon: Leaf },
      { metric: "Supply Chain Resilience", value: "+3 alternative buyers", icon: Factory }
    ],
    quote: "We were leaving money on the table by treating our premium scrap like commodity waste. The platform helped us realize the true value of our materials.",
    quotee: "Amanda Foster, Sustainability Director"
  },
  {
    title: "Food Processing: Organic Waste to Biogas",
    company: "Valley Foods Processing",
    industry: "Food & Beverage",
    challenge: "High volumes of organic waste with disposal costs and methane emissions from landfill decomposition.",
    solution: "Matched with regional biogas operators and animal feed manufacturers. Established pickup schedules and quality standards for consistent supply.",
    results: [
      { metric: "Disposal Cost Savings", value: "$420K/year", icon: DollarSign },
      { metric: "Renewable Energy Generated", value: "2.8 GWh/year", icon: Zap },
      { metric: "Methane Emissions Avoided", value: "890 tons CH4", icon: Leaf },
      { metric: "Scope 3 Reduction", value: "15%", icon: TrendingUp }
    ],
    quote: "Our organic waste now powers over 500 homes through biogas generation. That's a story our customers love and our sustainability report needed.",
    quotee: "Michael Park, CEO"
  }
];

const CaseStudies = () => {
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
              <FileText className="w-4 h-4" />
              Success Stories
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Real Results from{" "}
              <span className="text-primary">Real Manufacturers</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              See how leading industrial organizations are transforming waste streams into 
              revenue opportunities with measurable environmental and financial impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Aggregate Stats */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: "Total Value Created", value: "$24M+", icon: DollarSign },
              { label: "Waste Diverted", value: "180K+ tons", icon: Recycle },
              { label: "CO2 Emissions Saved", value: "45K+ tons", icon: Leaf },
              { label: "Active Partnerships", value: "340+", icon: Building2 }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6">
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="space-y-12">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden">
                  <CardHeader className="bg-primary/5 p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <Badge className="mb-2">{study.industry}</Badge>
                        <CardTitle className="text-2xl">{study.title}</CardTitle>
                        <CardDescription className="text-base mt-1">{study.company}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 md:p-8">
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                      <div>
                        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-destructive/10 text-destructive flex items-center justify-center text-sm">!</span>
                          Challenge
                        </h4>
                        <p className="text-muted-foreground">{study.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-accent" />
                          Solution
                        </h4>
                        <p className="text-muted-foreground">{study.solution}</p>
                      </div>
                    </div>
                    
                    {/* Results Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                      {study.results.map((result) => (
                        <Card key={result.metric} className="p-4 text-center bg-accent/5 border-accent/20">
                          <result.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                          <p className="text-xl font-bold text-foreground">{result.value}</p>
                          <p className="text-xs text-muted-foreground">{result.metric}</p>
                        </Card>
                      ))}
                    </div>
                    
                    {/* Quote */}
                    <div className="bg-muted/50 rounded-xl p-6 border-l-4 border-primary">
                      <p className="text-foreground italic mb-3">"{study.quote}"</p>
                      <p className="text-sm text-muted-foreground font-medium">— {study.quotee}</p>
                    </div>
                  </CardContent>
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
              <h2 className="text-3xl font-bold mb-4">Ready to Write Your Success Story?</h2>
              <p className="text-primary-foreground/80 mb-8">
                Join leading manufacturers who are transforming their waste management 
                operations and discovering new revenue opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/auth">
                    Get Started Free
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link to="/contact">Talk to Sales</Link>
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

export default CaseStudies;
