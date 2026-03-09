import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Briefcase,
  ArrowRight,
  MapPin,
  Clock,
  Heart,
  Leaf,
  Laptop,
  GraduationCap,
  DollarSign,
  Plane,
  Cpu,
  BarChart3,
  Users,
  Code
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const benefits = [
  { icon: DollarSign, title: "Competitive Compensation", desc: "Top-tier salaries plus equity participation" },
  { icon: Heart, title: "Health & Wellness", desc: "Comprehensive health, dental, and vision coverage" },
  { icon: Laptop, title: "Remote Flexibility", desc: "Work from anywhere with quarterly team gatherings" },
  { icon: GraduationCap, title: "Learning & Development", desc: "$5,000 annual education budget" },
  { icon: Plane, title: "Unlimited PTO", desc: "Take the time you need to recharge" },
  { icon: Leaf, title: "Purpose-Driven Work", desc: "Make real environmental impact every day" }
];

const openings = [
  {
    title: "Senior Machine Learning Engineer",
    department: "Engineering",
    location: "Remote (US/EU)",
    type: "Full-time",
    description: "Build and scale AI models for material classification and matching algorithms that power our circular economy platform."
  },
  {
    title: "Product Manager, Enterprise",
    department: "Product",
    location: "New York, NY",
    type: "Full-time",
    description: "Lead product strategy for our enterprise customers, working closely with manufacturing leaders to solve complex industrial challenges."
  },
  {
    title: "Supply Chain Analyst",
    department: "Operations",
    location: "Chicago, IL",
    type: "Full-time",
    description: "Analyze industrial supply chains, identify optimization opportunities, and help customers maximize value from their byproduct streams."
  },
  {
    title: "Full Stack Engineer",
    department: "Engineering",
    location: "Remote (Global)",
    type: "Full-time",
    description: "Build user-facing features and internal tools that make industrial waste management simple and efficient."
  },
  {
    title: "Sustainability Consultant",
    department: "Customer Success",
    location: "London, UK",
    type: "Full-time",
    description: "Partner with enterprise customers to develop and implement circular economy strategies aligned with their sustainability goals."
  },
  {
    title: "Data Scientist",
    department: "Data & Analytics",
    location: "Remote (US/EU)",
    type: "Full-time",
    description: "Extract insights from industrial data to improve matching algorithms and quantify environmental impact."
  },
  {
    title: "Account Executive, Manufacturing",
    department: "Sales",
    location: "Detroit, MI",
    type: "Full-time",
    description: "Build relationships with manufacturing leaders and help them transform their waste management operations."
  },
  {
    title: "Technical Writer",
    department: "Product",
    location: "Remote (Global)",
    type: "Full-time",
    description: "Create clear, comprehensive documentation for our API, platform features, and integration guides."
  }
];

const cultureValues = [
  {
    icon: Cpu,
    title: "Innovation-Driven",
    description: "We tackle hard problems with cutting-edge technology. No challenge is too complex when the outcome creates real environmental impact."
  },
  {
    icon: Leaf,
    title: "Sustainability-Focused",
    description: "Every line of code, every customer conversation, every decision is evaluated through the lens of environmental benefit."
  },
  {
    icon: BarChart3,
    title: "Data-Informed",
    description: "We measure everything. Decisions are driven by evidence, not intuition. We celebrate learning from what doesn't work."
  },
  {
    icon: Users,
    title: "Collaborative Spirit",
    description: "We solve problems together. Expertise is shared generously. Success is celebrated collectively."
  }
];

const Careers = () => {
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
              <Briefcase className="w-4 h-4" />
              Join Our Team
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Build Technology That{" "}
              <span className="text-primary">Protects the Planet</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              We're looking for exceptional people who want to solve hard problems 
              and create real environmental impact. If you're ready to do the most 
              meaningful work of your career, let's talk.
            </p>
            <Button asChild size="lg">
              <a href="#openings">
                View Open Positions
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Culture</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              What it's like to work at WasteValue
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cultureValues.map((value, index) => (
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

      {/* Benefits */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Benefits & Perks</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We take care of our team so they can focus on taking care of the planet
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <benefit.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="openings" className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Open Positions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find your next opportunity
            </p>
          </motion.div>
          
          <div className="space-y-4 max-w-4xl mx-auto">
            {openings.map((job, index) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 hover:border-primary/50 transition-colors cursor-pointer group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{job.department}</Badge>
                        <Badge variant="secondary">{job.type}</Badge>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">{job.description}</p>
                      <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </span>
                      </div>
                    </div>
                    <Button className="shrink-0">
                      Apply Now
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <Card className="bg-primary text-primary-foreground p-8 md:p-12">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Don't See Your Role?</h2>
              <p className="text-primary-foreground/80 mb-8">
                We're always looking for exceptional talent. Send us your resume and 
                tell us how you'd like to contribute to our mission.
              </p>
              <Button asChild size="lg" variant="secondary">
                <Link to="/contact">
                  Get in Touch
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Careers;
