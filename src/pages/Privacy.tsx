import { motion } from "framer-motion";
import { Shield, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const Privacy = () => {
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
              <Shield className="w-4 h-4" />
              Legal
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4" />
              Last updated: January 1, 2026
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <Card className="max-w-4xl mx-auto p-8 md:p-12">
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <h2 className="text-xl font-semibold text-foreground mt-0">1. Introduction</h2>
              <p className="text-muted-foreground">
                WasteValue, Inc. ("WasteValue," "we," "our," or "us") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform and services.
              </p>
              <p className="text-muted-foreground">
                This policy applies to information we collect through our website (wastevalue.io), our platform, mobile applications, and any other services we provide (collectively, the "Services").
              </p>

              <h2 className="text-xl font-semibold text-foreground">2. Information We Collect</h2>
              
              <h3 className="text-lg font-medium text-foreground">2.1 Information You Provide</h3>
              <ul className="text-muted-foreground space-y-2">
                <li><strong>Account Information:</strong> Name, email address, phone number, company name, job title, and password when you register for an account.</li>
                <li><strong>Business Information:</strong> Company details, industry classification, facility locations, and compliance certifications necessary for platform functionality.</li>
                <li><strong>Transaction Data:</strong> Information about waste listings, transactions, contracts, and communications conducted through our platform.</li>
                <li><strong>Payment Information:</strong> Billing address and payment card details (processed by our secure payment processor).</li>
                <li><strong>Communications:</strong> Records of correspondence when you contact us for support or inquiries.</li>
              </ul>

              <h3 className="text-lg font-medium text-foreground">2.2 Information Collected Automatically</h3>
              <ul className="text-muted-foreground space-y-2">
                <li><strong>Device Information:</strong> Device type, operating system, browser type, and unique device identifiers.</li>
                <li><strong>Usage Data:</strong> Pages visited, features used, time spent, and interaction patterns within our Services.</li>
                <li><strong>Log Data:</strong> IP address, access times, referring URLs, and error logs.</li>
                <li><strong>Cookies and Tracking:</strong> Information collected through cookies and similar technologies (see our Cookie Policy).</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground">3. How We Use Your Information</h2>
              <p className="text-muted-foreground">We use collected information for the following purposes:</p>
              <ul className="text-muted-foreground space-y-2">
                <li><strong>Service Delivery:</strong> To provide, maintain, and improve our platform and Services.</li>
                <li><strong>Matching Services:</strong> To identify and recommend potential business matches between waste generators and consumers.</li>
                <li><strong>Transaction Processing:</strong> To facilitate transactions, contracts, and payments between users.</li>
                <li><strong>Communication:</strong> To send service notifications, updates, and marketing communications (with consent).</li>
                <li><strong>Analytics:</strong> To understand usage patterns and improve user experience.</li>
                <li><strong>Compliance:</strong> To fulfill legal obligations and enforce our terms of service.</li>
                <li><strong>Security:</strong> To protect against fraud, unauthorized access, and other harmful activities.</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground">4. Information Sharing</h2>
              <p className="text-muted-foreground">We may share your information in the following circumstances:</p>
              <ul className="text-muted-foreground space-y-2">
                <li><strong>With Other Users:</strong> Business profile information is shared with potential transaction partners as part of our matching services.</li>
                <li><strong>Service Providers:</strong> With third-party vendors who assist in operating our Services (hosting, payment processing, analytics).</li>
                <li><strong>Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales.</li>
                <li><strong>Legal Requirements:</strong> When required by law, regulation, or legal process.</li>
                <li><strong>Consent:</strong> With your explicit consent for other specific purposes.</li>
              </ul>
              <p className="text-muted-foreground">
                We do not sell your personal information to third parties for their marketing purposes.
              </p>

              <h2 className="text-xl font-semibold text-foreground">5. Data Security</h2>
              <p className="text-muted-foreground">
                We implement industry-standard security measures to protect your information, including:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li>Encryption of data in transit (TLS 1.3) and at rest (AES-256)</li>
                <li>Regular security assessments and penetration testing</li>
                <li>Access controls and authentication requirements</li>
                <li>Employee security training and background checks</li>
                <li>SOC 2 Type II compliance</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground">6. Data Retention</h2>
              <p className="text-muted-foreground">
                We retain your information for as long as your account is active or as needed to provide Services. After account closure, we may retain certain information as required by law or for legitimate business purposes (e.g., transaction records for tax compliance).
              </p>

              <h2 className="text-xl font-semibold text-foreground">7. Your Rights</h2>
              <p className="text-muted-foreground">
                Depending on your location, you may have the following rights regarding your personal data:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li><strong>Access:</strong> Request a copy of your personal data.</li>
                <li><strong>Correction:</strong> Request correction of inaccurate data.</li>
                <li><strong>Deletion:</strong> Request deletion of your data, subject to legal retention requirements.</li>
                <li><strong>Portability:</strong> Request your data in a machine-readable format.</li>
                <li><strong>Opt-out:</strong> Unsubscribe from marketing communications at any time.</li>
                <li><strong>Restriction:</strong> Request restriction of processing in certain circumstances.</li>
              </ul>
              <p className="text-muted-foreground">
                To exercise these rights, contact us at privacy@wastevalue.io.
              </p>

              <h2 className="text-xl font-semibold text-foreground">8. International Data Transfers</h2>
              <p className="text-muted-foreground">
                Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place, including Standard Contractual Clauses for transfers from the EEA/UK.
              </p>

              <h2 className="text-xl font-semibold text-foreground">9. Compliance</h2>
              <p className="text-muted-foreground">
                We comply with applicable data protection laws, including:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li>General Data Protection Regulation (GDPR) for EU/EEA users</li>
                <li>California Consumer Privacy Act (CCPA) for California residents</li>
                <li>Other applicable regional and industry-specific regulations</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground">10. Children's Privacy</h2>
              <p className="text-muted-foreground">
                Our Services are not intended for individuals under 18 years of age. We do not knowingly collect personal information from children.
              </p>

              <h2 className="text-xl font-semibold text-foreground">11. Changes to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this Privacy Policy periodically. We will notify you of material changes via email or platform notification. Your continued use of the Services after changes constitutes acceptance of the updated policy.
              </p>

              <h2 className="text-xl font-semibold text-foreground">12. Contact Us</h2>
              <p className="text-muted-foreground">
                For questions about this Privacy Policy or our data practices, please contact:
              </p>
              <p className="text-muted-foreground">
                <strong>WasteValue, Inc.</strong><br />
                Privacy Team<br />
                100 California Street, Suite 1500<br />
                San Francisco, CA 94111<br />
                Email: privacy@wastevalue.io
              </p>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Privacy;
