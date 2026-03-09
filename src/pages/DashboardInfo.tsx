import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  LayoutDashboard,
  Package,
  Brain,
  FileText,
  Leaf,
  ArrowRight,
  BarChart3,
  TrendingUp,
  Bell,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const dashboardFeatures = [
  {
    icon: BarChart3,
    title: "Overview Metrics",
    description: "At-a-glance visibility into your circular economy performance",
    items: [
      "Total waste diverted from landfill (tons/month)",
      "Revenue generated from byproduct sales",
      "Active matches and pending opportunities",
      "Cost savings vs. traditional disposal",
      "Month-over-month performance trends"
    ]
  },
  {
    icon: Package,
    title: "Active Listings Management",
    description: "Complete control over your material listings",
    items: [
      "Real-time inventory levels and availability",
      "Listing performance metrics (views, inquiries)",
      "Quick-edit capabilities for pricing and quantities",
      "Expiration alerts and renewal prompts",
      "Bulk listing management tools"
    ]
  },
  {
    icon: Brain,
    title: "Matches & Recommendations",
    description: "AI-curated opportunities tailored to your materials",
    items: [
      "Compatibility scores for each match (0-100%)",
      "Buyer/seller profiles and verification status",
      "Historical transaction data and reliability ratings",
      "One-click connection requests",
      "Saved searches and match alerts"
    ]
  },
  {
    icon: FileText,
    title: "Transaction Status",
    description: "End-to-end visibility from inquiry to completion",
    items: [
      "Pipeline view of all active negotiations",
      "Contract status and signature tracking",
      "Shipment tracking and delivery confirmation",
      "Payment status and settlement details",
      "Dispute management and resolution"
    ]
  },
  {
    icon: Leaf,
    title: "Environmental Impact Insights",
    description: "Quantified sustainability metrics for reporting and compliance",
    items: [
      "CO2 emissions avoided (tons CO2e)",
      "Water and energy savings calculations",
      "Landfill diversion certificates",
      "ESG score and benchmarking",
      "Exportable reports for sustainability disclosures"
    ]
  }
];

const DashboardInfo = () => {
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
              <LayoutDashboard className="w-4 h-4" />
              Platform Dashboard
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Data-Driven Decisions for{" "}
              <span className="text-primary">Circular Operations</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Your command center for industrial circularity. Monitor performance, 
              manage transactions, and track environmental impact—all in one place.
            </p>
            <Button asChild size="lg">
              <Link to="/dashboard">
                Access Your Dashboard
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden border-2 border-primary/20">
              <div className="bg-foreground p-4 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/70" />
                  <div className="w-3 h-3 rounded-full bg-warning/70" />
                  <div className="w-3 h-3 rounded-full bg-accent/70" />
                </div>
                <span className="text-background/60 text-sm ml-4">WasteValue Dashboard</span>
              </div>
              <div className="p-8 bg-muted/30">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {[
                    { label: "Waste Diverted", value: "2,450 tons", trend: "+12%" },
                    { label: "Revenue", value: "$184,500", trend: "+8%" },
                    { label: "Active Matches", value: "23", trend: "+5" },
                    { label: "CO2 Saved", value: "890 tons", trend: "+15%" }
                  ].map((stat) => (
                    <Card key={stat.label} className="p-4">
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-sm text-accent flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        {stat.trend}
                      </p>
                    </Card>
                  ))}
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-foreground">Recent Activity</h4>
                      <Bell className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="space-y-3">
                      {[
                        { text: "New match: Cement manufacturer interested in slag", time: "2h ago" },
                        { text: "Contract signed: 200 tons plastic recyclables", time: "5h ago" },
                        { text: "Payment received: $24,500 for Q4 delivery", time: "1d ago" }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3 text-sm">
                          <div className="w-2 h-2 rounded-full bg-accent mt-1.5" />
                          <div className="flex-1">
                            <p className="text-foreground">{item.text}</p>
                            <p className="text-muted-foreground text-xs flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {item.time}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-foreground">Top Opportunities</h4>
                      <Brain className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="space-y-3">
                      {[
                        { material: "Steel Slag", match: "92%", buyer: "BuildCo Inc." },
                        { material: "Plastic Flakes", match: "88%", buyer: "RecycleTech" },
                        { material: "Sawdust", match: "85%", buyer: "BioFuel Corp" }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between text-sm">
                          <div>
                            <p className="text-foreground font-medium">{item.material}</p>
                            <p className="text-muted-foreground text-xs">{item.buyer}</p>
                          </div>
                          <span className="px-2 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                            {item.match} match
                          </span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Dashboard Features */}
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
              Everything You Need, One View
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Designed for manufacturing leaders who need actionable insights without information overload
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dashboardFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full p-6">
                  <CardHeader className="p-0 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.items.map((item, i) => (
                        <li key={i} className="text-sm text-foreground flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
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
              <h2 className="text-3xl font-bold mb-4">See It In Action</h2>
              <p className="text-primary-foreground/80 mb-8">
                Create a free account and explore the dashboard with sample data, 
                or schedule a personalized demo with our team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/auth">
                    Get Started Free
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link to="/contact">Request Demo</Link>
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

export default DashboardInfo;
