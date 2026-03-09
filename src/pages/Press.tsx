import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Newspaper,
  ArrowRight,
  Calendar,
  Download,
  ExternalLink,
  Award,
  TrendingUp,
  Mic,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const pressReleases = [
  {
    date: "January 2, 2026",
    title: "WasteValue Announces $45M Series B to Accelerate Global Expansion",
    excerpt: "Funding led by Sequoia Capital will support expansion into European and Asian markets, with plans to reach 50 countries by 2027.",
    type: "Funding"
  },
  {
    date: "December 15, 2025",
    title: "WasteValue Platform Surpasses 100,000 Tons of Industrial Waste Diverted",
    excerpt: "Milestone achievement demonstrates growing adoption of circular economy principles among manufacturing leaders.",
    type: "Milestone"
  },
  {
    date: "November 8, 2025",
    title: "WasteValue Partners with SAP to Enable Enterprise-Wide Circular Economy Integration",
    excerpt: "Strategic partnership brings AI-powered waste matching directly into SAP S/4HANA environments for seamless adoption.",
    type: "Partnership"
  },
  {
    date: "October 22, 2025",
    title: "WasteValue Launches Blockchain Traceability for High-Value Material Streams",
    excerpt: "New feature provides immutable provenance tracking for regulated industries and premium byproduct markets.",
    type: "Product"
  },
  {
    date: "September 5, 2025",
    title: "WasteValue Named to Fast Company's Most Innovative Companies List",
    excerpt: "Recognition highlights platform's impact on accelerating circular economy adoption in traditional industries.",
    type: "Award"
  }
];

const mediaFeatures = [
  {
    outlet: "Bloomberg",
    title: "The Startup Turning Factory Waste Into a $500B Opportunity",
    date: "December 2025",
    url: "#"
  },
  {
    outlet: "TechCrunch",
    title: "WasteValue's AI Is Matching Industrial Byproducts Like a Dating App for Factories",
    date: "November 2025",
    url: "#"
  },
  {
    outlet: "Wall Street Journal",
    title: "Manufacturers Discover Profits in Their Waste Streams",
    date: "October 2025",
    url: "#"
  },
  {
    outlet: "Forbes",
    title: "How AI Is Revolutionizing Industrial Sustainability",
    date: "September 2025",
    url: "#"
  },
  {
    outlet: "Wired",
    title: "The Circular Economy Gets Its Marketplace",
    date: "August 2025",
    url: "#"
  }
];

const awards = [
  { name: "Fast Company Most Innovative Companies", year: "2025" },
  { name: "World Economic Forum Technology Pioneer", year: "2025" },
  { name: "Cleantech 100", year: "2024, 2025" },
  { name: "Forbes AI 50", year: "2025" }
];

const Press = () => {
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
              <Newspaper className="w-4 h-4" />
              Press & Media
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              News & <span className="text-primary">Announcements</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              The latest news, press releases, and media coverage about WasteValue 
              and our mission to transform industrial waste management.
            </p>
            <Button asChild variant="outline">
              <a href="mailto:press@wastevalue.io">
                <Mic className="w-4 h-4 mr-2" />
                Media Inquiries: press@wastevalue.io
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-8"
          >
            <h2 className="text-2xl font-bold text-foreground">Press Releases</h2>
          </motion.div>
          
          <div className="space-y-4">
            {pressReleases.map((release, index) => (
              <motion.div
                key={release.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 hover:border-primary/50 transition-colors cursor-pointer group">
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{release.type}</Badge>
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {release.date}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {release.title}
                      </h3>
                      <p className="text-muted-foreground mt-2">{release.excerpt}</p>
                    </div>
                    <Button variant="ghost" className="shrink-0">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Coverage */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-foreground mb-4">In the Media</h2>
            <p className="text-muted-foreground">
              Featured coverage from leading publications
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mediaFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full p-6 hover:shadow-lg transition-shadow cursor-pointer group">
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant="secondary" className="font-semibold">{feature.outlet}</Badge>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{feature.date}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-foreground mb-4">Awards & Recognition</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award, index) => (
              <motion.div
                key={award.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6">
                  <Award className="w-10 h-10 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground">{award.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{award.year}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Kit */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <Card className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Press Kit</h2>
                <p className="text-muted-foreground mb-6">
                  Download our press kit containing logos, executive bios, product screenshots, 
                  and company fact sheet for media use.
                </p>
                <Button>
                  <Download className="w-4 h-4 mr-2" />
                  Download Press Kit
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: FileText, label: "Company Overview" },
                  { icon: TrendingUp, label: "Fact Sheet" },
                  { icon: Award, label: "Logos & Assets" },
                  { icon: Mic, label: "Executive Bios" }
                ].map((item) => (
                  <Card key={item.label} className="p-4 text-center">
                    <item.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                  </Card>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <Card className="bg-primary text-primary-foreground p-8 md:p-12">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Media Inquiries</h2>
              <p className="text-primary-foreground/80 mb-8">
                For press inquiries, interview requests, or media information, 
                please contact our communications team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <a href="mailto:press@wastevalue.io">
                    Contact Press Team
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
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

export default Press;
