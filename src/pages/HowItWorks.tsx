import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Building2, 
  FileText, 
  Brain, 
  Handshake,
  CreditCard,
  BarChart3,
  ArrowRight,
  CheckCircle,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const steps = [
  {
    number: "01",
    icon: Building2,
    title: "Industry Onboarding",
    description: "Register your organization and complete verification to join the WasteValue network.",
    details: [
      "Create your company profile with industry classification",
      "Complete KYB (Know Your Business) verification",
      "Configure user roles and permissions",
      "Connect existing systems via API or manual setup",
      "Access training resources and onboarding support"
    ],
    example: "A steel manufacturing plant registers as a waste generator, providing industry codes, facility locations, and compliance certifications. Within 48 hours, their account is verified and ready for listing."
  },
  {
    number: "02",
    icon: FileText,
    title: "Waste/Byproduct Data Submission",
    description: "List your industrial byproducts with detailed specifications for optimal matching.",
    details: [
      "Enter material type, composition, and quality grades",
      "Specify quantities, availability, and pricing preferences",
      "Upload lab analysis, safety data sheets, and certifications",
      "Set location and logistics preferences",
      "Define minimum order quantities and contract terms"
    ],
    example: "The steel plant lists 500 tons of slag per month, including detailed chemical composition, particle size distribution, and third-party quality certification. They indicate flexibility on pricing for long-term contracts."
  },
  {
    number: "03",
    icon: Brain,
    title: "AI Classification & Matching",
    description: "Our algorithms analyze your materials and identify the highest-value reuse opportunities.",
    details: [
      "Automatic material classification using ML models",
      "Cross-industry matching against buyer requirements",
      "Quality compatibility scoring and verification",
      "Geographic optimization for logistics efficiency",
      "Price benchmarking against market rates"
    ],
    example: "The AI identifies that the slag composition is ideal for cement production and construction aggregates. It matches with 12 potential buyers within 200km, ranking them by compatibility score and historical reliability."
  },
  {
    number: "04",
    icon: Handshake,
    title: "Marketplace Interaction",
    description: "Connect with matched parties, negotiate terms, and establish business relationships.",
    details: [
      "Review match recommendations with compatibility scores",
      "Initiate secure communication with potential partners",
      "Request samples and conduct quality verification",
      "Negotiate pricing, volumes, and delivery terms",
      "Access counterparty verification and ratings"
    ],
    example: "The steel plant connects with a cement manufacturer who has a 98% compatibility score. They exchange samples, negotiate a 12-month supply agreement at market rate plus 5% premium for consistency, and agree on bi-weekly deliveries."
  },
  {
    number: "05",
    icon: CreditCard,
    title: "Transaction Execution",
    description: "Complete secure transactions with full documentation and logistics coordination.",
    details: [
      "Generate digital contracts with e-signature",
      "Coordinate pickup/delivery scheduling",
      "Process payments through secure escrow",
      "Track shipments and confirm receipt",
      "Handle disputes and quality claims"
    ],
    example: "The contract is signed digitally. The first shipment of 40 tons is picked up by the buyer's logistics partner, tracked via GPS, and confirmed upon receipt. Payment is released from escrow within 3 business days."
  },
  {
    number: "06",
    icon: BarChart3,
    title: "Impact Tracking",
    description: "Monitor environmental and economic benefits with comprehensive analytics.",
    details: [
      "Real-time carbon footprint reduction calculations",
      "Cost savings and revenue generation tracking",
      "Landfill diversion metrics and certifications",
      "ESG reporting and compliance documentation",
      "Benchmarking against industry standards"
    ],
    example: "After 6 months, the steel plant has diverted 3,000 tons of slag from landfill, reduced CO2 equivalent by 1,200 tons, and generated $180,000 in revenue from what was previously a disposal cost. They download an ESG report for their annual sustainability disclosure."
  }
];

const HowItWorks = () => {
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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              From Waste to Value in{" "}
              <span className="text-primary">Six Steps</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Our streamlined process transforms industrial waste management from 
              a complex burden into a simple, profitable operation. Here's exactly 
              how it works.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden lg:block absolute left-[50%] top-0 bottom-0 w-px bg-border" />
            
            <div className="space-y-12">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    {/* Content */}
                    <div className={`${index % 2 === 1 ? 'lg:order-2 lg:text-right' : ''}`}>
                      <Card className="p-6 md:p-8">
                        <div className={`flex items-center gap-4 mb-4 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0">
                            <step.icon className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div>
                            <span className="text-sm text-muted-foreground font-mono">Step {step.number}</span>
                            <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                          </div>
                        </div>
                        <p className="text-muted-foreground mb-6">{step.description}</p>
                        <ul className={`space-y-2 mb-6 ${index % 2 === 1 ? 'lg:text-left' : ''}`}>
                          {step.details.map((detail, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-accent mt-1 shrink-0" />
                              <span className="text-sm text-foreground">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    </div>
                    
                    {/* Example */}
                    <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <div className="bg-muted/50 rounded-xl p-6 border border-border">
                        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                          <ChevronRight className="w-4 h-4 text-primary" />
                          Real-World Example
                        </h4>
                        <p className="text-sm text-muted-foreground italic">{step.example}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Step Number Badge (Desktop) */}
                  <div className="hidden lg:flex absolute left-[50%] top-8 -translate-x-1/2 w-10 h-10 rounded-full bg-primary text-primary-foreground items-center justify-center font-bold text-sm z-10">
                    {step.number}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Summary */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Typical Timeline</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From registration to first transaction, here's what to expect
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { time: "Day 1-2", title: "Onboarding", desc: "Account setup and verification" },
              { time: "Day 3-5", title: "First Listing", desc: "Material data entry and classification" },
              { time: "Week 1-2", title: "First Match", desc: "AI matching and buyer introduction" },
              { time: "Week 2-4", title: "First Transaction", desc: "Negotiation, contract, and delivery" }
            ].map((item, index) => (
              <motion.div
                key={item.time}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6 h-full">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
                    {item.time}
                  </span>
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
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-primary-foreground/80 mb-8">
                Join hundreds of industrial organizations already transforming their waste into value.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/auth">
                    Create Free Account
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link to="/contact">Schedule Demo</Link>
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

export default HowItWorks;
