import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Check, 
  X, 
  ArrowRight,
  Building2,
  Zap,
  Shield,
  HelpCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const plans = [
  {
    name: "Starter",
    description: "For organizations beginning their circular economy journey",
    price: "Free",
    period: "",
    highlight: false,
    icon: Building2,
    features: [
      { text: "Up to 5 active listings", included: true },
      { text: "Basic material classification", included: true },
      { text: "Public marketplace visibility", included: true },
      { text: "Standard messaging", included: true },
      { text: "Email support", included: true },
      { text: "AI-powered matching", included: false, tooltip: "Available in Professional tier" },
      { text: "Analytics dashboard", included: false },
      { text: "API access", included: false },
      { text: "ERP integration", included: false },
      { text: "Blockchain verification", included: false }
    ],
    cta: "Get Started Free",
    ctaLink: "/auth"
  },
  {
    name: "Professional",
    description: "For active participants seeking optimized matching and insights",
    price: "$499",
    period: "/month",
    highlight: true,
    icon: Zap,
    features: [
      { text: "Unlimited active listings", included: true },
      { text: "Advanced AI classification", included: true },
      { text: "Priority marketplace placement", included: true },
      { text: "AI-powered matching engine", included: true },
      { text: "Analytics & sustainability dashboard", included: true },
      { text: "Dedicated account manager", included: true },
      { text: "API access (10,000 calls/month)", included: true },
      { text: "Priority support", included: true },
      { text: "ERP integration", included: false, tooltip: "Available in Enterprise tier" },
      { text: "Blockchain verification", included: false }
    ],
    cta: "Start 14-Day Trial",
    ctaLink: "/auth"
  },
  {
    name: "Enterprise",
    description: "For large organizations requiring full integration and compliance",
    price: "Custom",
    period: "",
    highlight: false,
    icon: Shield,
    features: [
      { text: "Everything in Professional", included: true },
      { text: "Unlimited API access", included: true },
      { text: "Full ERP integration (SAP, Oracle)", included: true },
      { text: "Blockchain verification & traceability", included: true },
      { text: "Custom compliance reports", included: true },
      { text: "White-label options", included: true },
      { text: "On-premise deployment available", included: true },
      { text: "24/7 dedicated support", included: true },
      { text: "SLA guarantees", included: true },
      { text: "Custom feature development", included: true }
    ],
    cta: "Contact Sales",
    ctaLink: "/contact"
  }
];

const faqs = [
  {
    question: "How is pricing calculated for Enterprise plans?",
    answer: "Enterprise pricing is based on transaction volume, number of users, integration complexity, and specific feature requirements. We work with your team to develop a pricing structure that aligns with the value delivered."
  },
  {
    question: "Are there transaction fees?",
    answer: "Starter and Professional plans include a 2% transaction fee on completed deals. Enterprise customers can negotiate volume-based fee structures or flat monthly rates."
  },
  {
    question: "Can I upgrade or downgrade my plan?",
    answer: "Yes, you can change your plan at any time. Upgrades take effect immediately with prorated billing. Downgrades take effect at the next billing cycle."
  },
  {
    question: "What payment methods are accepted?",
    answer: "We accept all major credit cards, ACH bank transfers, and wire transfers for Enterprise customers. Annual billing is available with a 15% discount."
  },
  {
    question: "Is there a long-term contract required?",
    answer: "No long-term contracts for Starter or Professional plans—cancel anytime. Enterprise agreements typically have 12-month terms with annual renewal options."
  },
  {
    question: "What happens to my data if I cancel?",
    answer: "You retain full access to export your data for 90 days after cancellation. Transaction records are maintained for compliance purposes as required by law."
  }
];

const Pricing = () => {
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
              Simple, Transparent{" "}
              <span className="text-primary">Value-Based Pricing</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Choose the plan that matches your organization's needs. Start free and 
              scale as you grow. No hidden fees, no surprises.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <TooltipProvider>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {plan.highlight && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-accent-foreground text-sm font-medium rounded-full">
                      Most Popular
                    </div>
                  )}
                  <Card className={`h-full flex flex-col ${plan.highlight ? 'border-primary shadow-lg scale-105' : 'border-border'}`}>
                    <CardHeader className="text-center pb-4">
                      <div className={`w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center ${plan.highlight ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                        <plan.icon className="w-6 h-6" />
                      </div>
                      <CardTitle className="text-xl">{plan.name}</CardTitle>
                      <CardDescription>{plan.description}</CardDescription>
                      <div className="mt-4">
                        <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                        <span className="text-muted-foreground">{plan.period}</span>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <ul className="space-y-3 mb-8 flex-1">
                        {plan.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3">
                            {feature.included ? (
                              <Check className="w-5 h-5 text-accent shrink-0" />
                            ) : (
                              <X className="w-5 h-5 text-muted-foreground/50 shrink-0" />
                            )}
                            <span className={`text-sm ${feature.included ? 'text-foreground' : 'text-muted-foreground/50'}`}>
                              {feature.text}
                            </span>
                            {feature.tooltip && (
                              <Tooltip>
                                <TooltipTrigger>
                                  <HelpCircle className="w-4 h-4 text-muted-foreground" />
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>{feature.tooltip}</p>
                                </TooltipContent>
                              </Tooltip>
                            )}
                          </li>
                        ))}
                      </ul>
                      <Button asChild className="w-full" variant={plan.highlight ? "default" : "outline"}>
                        <Link to={plan.ctaLink}>
                          {plan.cta}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TooltipProvider>
        </div>
      </section>

      {/* Value Comparison */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">ROI Calculator</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              See how WasteValue pays for itself
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { metric: "Avg. Monthly Revenue", value: "$15,000+", desc: "From byproduct sales" },
              { metric: "Cost Reduction", value: "40-60%", desc: "In waste disposal costs" },
              { metric: "Time Savings", value: "20+ hrs/mo", desc: "In manual matching work" }
            ].map((item, index) => (
              <motion.div
                key={item.metric}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6">
                  <p className="text-3xl font-bold text-primary mb-2">{item.value}</p>
                  <p className="font-semibold text-foreground mb-1">{item.metric}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 h-full">
                  <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-sm text-muted-foreground">{faq.answer}</p>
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
              <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
              <p className="text-primary-foreground/80 mb-8">
                Our team is ready to help you find the right plan for your organization.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/contact">
                    Talk to Sales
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

export default Pricing;
