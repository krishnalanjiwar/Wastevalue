import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  BookOpen,
  Rocket,
  Code,
  Database,
  Shield,
  ArrowRight,
  FileText,
  Terminal,
  Key,
  Lock,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const sections = [
  {
    icon: Rocket,
    title: "Getting Started",
    description: "Quick start guides to get your organization up and running",
    topics: [
      { title: "Account Registration", desc: "Create and verify your organization account" },
      { title: "First Listing", desc: "Step-by-step guide to your first byproduct listing" },
      { title: "Dashboard Overview", desc: "Navigate and customize your dashboard" },
      { title: "User Management", desc: "Add team members and configure permissions" },
      { title: "Billing Setup", desc: "Configure payment methods and billing preferences" }
    ]
  },
  {
    icon: Code,
    title: "API Usage",
    description: "Comprehensive API documentation for developers and integrators",
    topics: [
      { title: "Authentication", desc: "OAuth 2.0 and API key authentication methods" },
      { title: "REST Endpoints", desc: "Complete reference for all API endpoints" },
      { title: "Webhooks", desc: "Real-time event notifications and callbacks" },
      { title: "Rate Limits", desc: "Understanding and managing API rate limits" },
      { title: "SDKs & Libraries", desc: "Official SDKs for Python, Node.js, and Java" }
    ]
  },
  {
    icon: Database,
    title: "Data Standards",
    description: "Material classification and data format specifications",
    topics: [
      { title: "Material Taxonomy", desc: "Standardized classification system for industrial materials" },
      { title: "Data Formats", desc: "JSON schemas and data structure requirements" },
      { title: "Quality Metrics", desc: "Defining and measuring material quality grades" },
      { title: "Unit Standards", desc: "Supported units of measure and conversions" },
      { title: "Import/Export", desc: "Bulk data import and export specifications" }
    ]
  },
  {
    icon: Shield,
    title: "Security Practices",
    description: "Security protocols and compliance documentation",
    topics: [
      { title: "Data Encryption", desc: "Encryption at rest and in transit protocols" },
      { title: "Access Control", desc: "Role-based access control implementation" },
      { title: "Audit Logging", desc: "Comprehensive audit trail documentation" },
      { title: "Compliance", desc: "SOC 2, GDPR, and industry-specific compliance" },
      { title: "Incident Response", desc: "Security incident procedures and contacts" }
    ]
  }
];

const quickLinks = [
  { icon: Terminal, title: "API Quickstart", desc: "Make your first API call in 5 minutes" },
  { icon: Key, title: "Authentication Guide", desc: "Secure your integrations" },
  { icon: FileText, title: "Data Schemas", desc: "JSON schemas for all data types" },
  { icon: Lock, title: "Security Whitepaper", desc: "Deep dive into our security architecture" }
];

const Documentation = () => {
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
              <BookOpen className="w-4 h-4" />
              Developer Resources
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Documentation & <span className="text-primary">Technical Guides</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Everything you need to integrate, extend, and optimize WasteValue 
              for your organization. Built for developers and enterprise IT teams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link to="/api-reference">
                  API Reference
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/auth">Get API Key</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-4">
            {quickLinks.map((link, index) => (
              <motion.div
                key={link.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-4 hover:border-primary/50 transition-colors cursor-pointer group">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <link.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                        {link.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">{link.desc}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation Sections */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <section.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle>{section.title}</CardTitle>
                        <p className="text-sm text-muted-foreground">{section.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {section.topics.map((topic) => (
                        <li key={topic.title} className="flex items-start gap-3 group cursor-pointer">
                          <ChevronRight className="w-4 h-4 text-muted-foreground mt-0.5 group-hover:text-primary transition-colors" />
                          <div>
                            <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                              {topic.title}
                            </p>
                            <p className="text-xs text-muted-foreground">{topic.desc}</p>
                          </div>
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

      {/* Code Example */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Quick Example</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get started with our API in minutes
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <Card className="overflow-hidden">
              <div className="bg-foreground p-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/70" />
                  <div className="w-3 h-3 rounded-full bg-warning/70" />
                  <div className="w-3 h-3 rounded-full bg-accent/70" />
                </div>
                <span className="text-background/60 text-sm ml-2">Create a listing</span>
              </div>
              <pre className="p-6 bg-foreground/95 text-background overflow-x-auto">
                <code className="text-sm font-mono">
{`curl -X POST https://api.wastevalue.io/v1/listings \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "material_type": "steel_slag",
    "quantity": 500,
    "unit": "tons",
    "quality_grade": "A",
    "price_per_unit": 45.00,
    "location": {
      "city": "Detroit",
      "state": "MI",
      "country": "US"
    }
  }'`}
                </code>
              </pre>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <Card className="bg-primary text-primary-foreground p-8 md:p-12">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Need Technical Support?</h2>
              <p className="text-primary-foreground/80 mb-8">
                Our developer support team is available to help with integration questions 
                and technical issues.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/contact">
                    Contact Support
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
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

export default Documentation;
