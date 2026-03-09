import { motion } from "framer-motion";
import { Upload, Cpu, Handshake, CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Input Waste Data",
    description: "Industries submit waste details including type, quantity, and composition for classification.",
  },
  {
    number: "02",
    icon: Cpu,
    title: "AI Classification",
    description: "Machine learning algorithms analyze waste and calculate reusability scores and potential matches.",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Smart Matching",
    description: "Platform connects waste producers with optimal consumers based on needs and logistics.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Verified Exchange",
    description: "Transactions are logged on blockchain for transparency, with impact metrics tracked automatically.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-primary mb-4 tracking-wide uppercase"
          >
            How It Works
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-foreground mb-6"
          >
            From Waste to Resource
            <span className="text-primary"> in Four Steps</span>
          </motion.h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connection line - positioned at icon center (40px from top of card content) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-border" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative text-center"
              >
                {/* Step number circle */}
                <div className="relative z-10 mx-auto w-20 h-20 rounded-full bg-card border-2 border-primary shadow-lg flex items-center justify-center mb-6">
                  <step.icon className="w-8 h-8 text-primary" />
                  {/* Number badge inside circle */}
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground shadow-md">
                    {index + 1}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
