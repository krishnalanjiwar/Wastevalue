import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Code,
  Package,
  Brain,
  CreditCard,
  BarChart3,
  ArrowRight,
  CheckCircle,
  ChevronRight,
  Copy
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const apis = [
  {
    icon: Package,
    title: "Waste Listing API",
    description: "Create, manage, and search industrial waste and byproduct listings",
    version: "v1",
    endpoints: [
      { method: "POST", path: "/listings", desc: "Create a new listing" },
      { method: "GET", path: "/listings", desc: "Search and filter listings" },
      { method: "GET", path: "/listings/{id}", desc: "Get listing details" },
      { method: "PUT", path: "/listings/{id}", desc: "Update a listing" },
      { method: "DELETE", path: "/listings/{id}", desc: "Delete a listing" }
    ],
    useCases: [
      "Sync inventory data from ERP systems",
      "Automate listing creation from production data",
      "Build custom listing management interfaces"
    ]
  },
  {
    icon: Brain,
    title: "Matching & Recommendation API",
    description: "Access AI-powered matching algorithms and recommendation engine",
    version: "v1",
    endpoints: [
      { method: "GET", path: "/matches/{listing_id}", desc: "Get matches for a listing" },
      { method: "POST", path: "/matches/search", desc: "Custom match search with filters" },
      { method: "GET", path: "/recommendations", desc: "Get personalized recommendations" },
      { method: "POST", path: "/compatibility", desc: "Check material compatibility" }
    ],
    useCases: [
      "Integrate matching results into internal systems",
      "Build custom recommendation dashboards",
      "Automate buyer/seller notifications"
    ]
  },
  {
    icon: CreditCard,
    title: "Transaction API",
    description: "Manage negotiations, contracts, and transaction lifecycle",
    version: "v1",
    endpoints: [
      { method: "POST", path: "/transactions", desc: "Initiate a transaction" },
      { method: "GET", path: "/transactions/{id}", desc: "Get transaction details" },
      { method: "PUT", path: "/transactions/{id}/status", desc: "Update transaction status" },
      { method: "POST", path: "/contracts", desc: "Generate contract document" },
      { method: "GET", path: "/shipments/{id}/track", desc: "Track shipment status" }
    ],
    useCases: [
      "Automate contract generation and signing",
      "Integrate payment processing with existing systems",
      "Build logistics tracking dashboards"
    ]
  },
  {
    icon: BarChart3,
    title: "Analytics API",
    description: "Access sustainability metrics, reports, and performance data",
    version: "v1",
    endpoints: [
      { method: "GET", path: "/analytics/summary", desc: "Get performance summary" },
      { method: "GET", path: "/analytics/impact", desc: "Get environmental impact metrics" },
      { method: "GET", path: "/analytics/trends", desc: "Get historical trends data" },
      { method: "POST", path: "/reports", desc: "Generate custom reports" },
      { method: "GET", path: "/reports/{id}", desc: "Download generated report" }
    ],
    useCases: [
      "Feed data into corporate ESG reporting systems",
      "Build custom analytics dashboards",
      "Automate sustainability report generation"
    ]
  }
];

const ApiReference = () => {
  const methodColors: { [key: string]: string } = {
    GET: "bg-info/10 text-info",
    POST: "bg-accent/10 text-accent",
    PUT: "bg-warning/10 text-warning",
    DELETE: "bg-destructive/10 text-destructive"
  };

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
              <Code className="w-4 h-4" />
              REST API v1
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              API <span className="text-primary">Reference</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Integrate WasteValue capabilities directly into your systems. RESTful APIs 
              with comprehensive documentation, SDKs, and developer support.
            </p>
            <Card className="inline-block p-4 bg-foreground text-background">
              <div className="flex items-center gap-3 font-mono text-sm">
                <span className="text-background/60">Base URL:</span>
                <code>https://api.wastevalue.io/v1</code>
                <Button variant="ghost" size="icon" className="h-6 w-6 text-background/60 hover:text-background">
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* API Sections */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <div className="space-y-12">
            {apis.map((api, index) => (
              <motion.div
                key={api.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                          <api.icon className="w-7 h-7 text-primary" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-xl">{api.title}</CardTitle>
                            <Badge variant="outline" className="font-mono">{api.version}</Badge>
                          </div>
                          <CardDescription className="mt-1">{api.description}</CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Endpoints */}
                      <div>
                        <h4 className="font-semibold text-foreground mb-4">Endpoints</h4>
                        <div className="space-y-2">
                          {api.endpoints.map((endpoint) => (
                            <div key={endpoint.path} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors group cursor-pointer">
                              <Badge className={`font-mono text-xs ${methodColors[endpoint.method]}`}>
                                {endpoint.method}
                              </Badge>
                              <code className="text-sm font-mono text-foreground">{endpoint.path}</code>
                              <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Use Cases */}
                      <div>
                        <h4 className="font-semibold text-foreground mb-4">Integration Use Cases</h4>
                        <ul className="space-y-2">
                          {api.useCases.map((useCase) => (
                            <li key={useCase} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                              {useCase}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Authentication */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Authentication</h2>
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-6">
                  All API requests require authentication using Bearer tokens. Obtain your API key 
                  from the dashboard settings.
                </p>
                <Card className="overflow-hidden">
                  <div className="bg-foreground p-3 flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-destructive/70" />
                      <div className="w-3 h-3 rounded-full bg-warning/70" />
                      <div className="w-3 h-3 rounded-full bg-accent/70" />
                    </div>
                    <span className="text-background/60 text-sm ml-2">Request Header</span>
                  </div>
                  <pre className="p-4 bg-foreground/95 text-background overflow-x-auto">
                    <code className="text-sm font-mono">
{`Authorization: Bearer YOUR_API_KEY
Content-Type: application/json`}
                    </code>
                  </pre>
                </Card>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Rate Limits */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Rate Limits</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { plan: "Starter", limit: "100 requests/hour", burst: "10 requests/second" },
              { plan: "Professional", limit: "10,000 requests/hour", burst: "100 requests/second" },
              { plan: "Enterprise", limit: "Unlimited", burst: "Custom" }
            ].map((tier, index) => (
              <motion.div
                key={tier.plan}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6">
                  <h3 className="font-semibold text-foreground mb-4">{tier.plan}</h3>
                  <p className="text-2xl font-bold text-primary mb-2">{tier.limit}</p>
                  <p className="text-sm text-muted-foreground">Burst: {tier.burst}</p>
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
              <h2 className="text-3xl font-bold mb-4">Ready to Integrate?</h2>
              <p className="text-primary-foreground/80 mb-8">
                Create a free account to get your API key and start building.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/auth">
                    Get API Key
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link to="/documentation">View Full Docs</Link>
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

export default ApiReference;
