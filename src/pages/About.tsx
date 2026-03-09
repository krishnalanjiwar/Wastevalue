import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Target,
  Eye,
  Heart,
  ArrowRight,
  Leaf,
  Globe,
  Cpu,
  Users,
  Award,
  Building2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const values = [
  {
    icon: Leaf,
    title: "Sustainability First",
    description: "Every decision is evaluated through the lens of environmental impact. We build technology that makes sustainable practices the economically rational choice."
  },
  {
    icon: Globe,
    title: "Circular Economy",
    description: "We believe waste is a design flaw. Our platform accelerates the transition to a circular economy where materials flow continuously through value chains."
  },
  {
    icon: Cpu,
    title: "Technology-Driven",
    description: "We apply cutting-edge AI, data science, and automation to solve industrial challenges at scale. Technology is our lever for systemic change."
  },
  {
    icon: Users,
    title: "Partnership Mindset",
    description: "We succeed when our customers succeed. We build long-term partnerships, not transactions, and align our incentives with customer outcomes."
  }
];

const milestones = [
  { year: "2021", title: "Founded", desc: "Started with a vision to transform industrial waste management" },
  { year: "2022", title: "Seed Round", desc: "$4M funding to build the core platform" },
  { year: "2023", title: "Platform Launch", desc: "First 50 industrial partners onboarded" },
  { year: "2024", title: "Series A", desc: "$18M to scale AI matching and expand markets" },
  { year: "2025", title: "100K Tons", desc: "Milestone: 100,000 tons of waste diverted from landfill" },
  { year: "2026", title: "Global Expansion", desc: "Operations in 12 countries across 3 continents" }
];

const leadership = [
  {
    name: "Dr. Sarah Chen",
    role: "CEO & Co-Founder",
    bio: "Former McKinsey partner focused on industrial sustainability. PhD in Environmental Engineering from MIT."
  },
  {
    name: "Marcus Johnson",
    role: "CTO & Co-Founder",
    bio: "Previously led AI/ML at Google Cloud. 15+ years building enterprise platforms at scale."
  },
  {
    name: "Elena Rodriguez",
    role: "Chief Sustainability Officer",
    bio: "Former UN Environment Programme advisor. Expert in circular economy policy and implementation."
  },
  {
    name: "David Park",
    role: "Chief Revenue Officer",
    bio: "Built and scaled sales at three industrial SaaS companies from Series A to IPO."
  }
];

const About = () => {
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
              Building the Infrastructure for a{" "}
              <span className="text-primary">Circular Economy</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              WasteValue is on a mission to eliminate industrial waste by creating the 
              technology infrastructure that makes material reuse the default choice.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Target, title: "Our Mission", text: "To transform industrial waste from a liability into a strategic asset, enabling manufacturers to profit while protecting the planet." },
              { icon: Eye, title: "Our Vision", text: "A world where industrial materials circulate continuously through value chains, where the concept of 'waste' becomes obsolete." },
              { icon: Heart, title: "Our Purpose", text: "We exist to prove that environmental sustainability and economic success are not just compatible—they are inseparable." }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full text-center p-6">
                  <CardHeader className="p-0 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <item.icon className="w-7 h-7 text-primary" />
                    </div>
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <p className="text-muted-foreground">{item.text}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide every decision we make
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full p-6">
                  <value.icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Journey</h2>
          </motion.div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <Card className={`flex-1 p-6 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <span className="text-sm text-primary font-mono">{milestone.year}</span>
                    <h3 className="font-semibold text-foreground">{milestone.title}</h3>
                    <p className="text-sm text-muted-foreground">{milestone.desc}</p>
                  </Card>
                  <div className="hidden md:flex w-4 h-4 rounded-full bg-primary shrink-0 relative z-10" />
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Leadership Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Industry veterans and innovators committed to transforming industrial sustainability
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((leader, index) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-10 h-10 text-primary/50" />
                  </div>
                  <h3 className="font-semibold text-foreground">{leader.name}</h3>
                  <p className="text-sm text-primary mb-2">{leader.role}</p>
                  <p className="text-sm text-muted-foreground">{leader.bio}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: "Employees", value: "120+" },
              { label: "Countries", value: "12" },
              { label: "Industrial Partners", value: "500+" },
              { label: "Waste Diverted", value: "180K+ tons" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6">
                  <p className="text-3xl font-bold text-primary mb-1">{stat.value}</p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <Card className="bg-primary text-primary-foreground p-8 md:p-12">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
              <p className="text-primary-foreground/80 mb-8">
                Whether you're a manufacturer ready to transform your waste management 
                or a talented individual looking to make an impact, we'd love to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/auth">
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link to="/careers">View Careers</Link>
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

export default About;
