import { motion } from "framer-motion";
import { FileText, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const Terms = () => {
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
              <FileText className="w-4 h-4" />
              Legal
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Terms of Service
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
              <h2 className="text-xl font-semibold text-foreground mt-0">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By accessing or using the WasteValue platform and services ("Services"), you agree to be bound by these Terms of Service ("Terms"). If you are using the Services on behalf of an organization, you represent that you have authority to bind that organization to these Terms.
              </p>
              <p className="text-muted-foreground">
                If you do not agree to these Terms, you may not access or use the Services.
              </p>

              <h2 className="text-xl font-semibold text-foreground">2. Description of Services</h2>
              <p className="text-muted-foreground">
                WasteValue provides a B2B platform that connects industrial waste generators with potential buyers and consumers of industrial byproducts. Our Services include:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li>Industrial waste and byproduct listing and discovery</li>
                <li>AI-powered matching and recommendation services</li>
                <li>Transaction facilitation and contract management</li>
                <li>Analytics and sustainability reporting</li>
                <li>API access for enterprise integration</li>
              </ul>
              <p className="text-muted-foreground">
                WasteValue acts as a technology platform and does not take possession of any materials. All transactions are directly between users.
              </p>

              <h2 className="text-xl font-semibold text-foreground">3. User Accounts</h2>
              <h3 className="text-lg font-medium text-foreground">3.1 Registration</h3>
              <p className="text-muted-foreground">
                To access most features, you must register for an account. You agree to:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li>Provide accurate, current, and complete registration information</li>
                <li>Maintain and update your information to keep it accurate</li>
                <li>Maintain the security of your account credentials</li>
                <li>Accept responsibility for all activities under your account</li>
                <li>Notify us immediately of any unauthorized access</li>
              </ul>

              <h3 className="text-lg font-medium text-foreground">3.2 Business Verification</h3>
              <p className="text-muted-foreground">
                We may require business verification before enabling certain features. You agree to cooperate with verification requests and understand that false or misleading information may result in account termination.
              </p>

              <h2 className="text-xl font-semibold text-foreground">4. User Responsibilities</h2>
              <p className="text-muted-foreground">When using our Services, you agree to:</p>
              <ul className="text-muted-foreground space-y-2">
                <li>Comply with all applicable laws and regulations</li>
                <li>Provide accurate descriptions of materials and byproducts</li>
                <li>Honor commitments made through the platform</li>
                <li>Maintain appropriate licenses and permits for your operations</li>
                <li>Handle hazardous materials according to applicable regulations</li>
                <li>Respect intellectual property rights</li>
                <li>Not use the Services for illegal purposes</li>
                <li>Not interfere with the operation of the platform</li>
                <li>Not attempt to access other users' accounts or data</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground">5. Listings and Transactions</h2>
              <h3 className="text-lg font-medium text-foreground">5.1 Listing Requirements</h3>
              <p className="text-muted-foreground">
                All listings must accurately represent the materials being offered, including composition, quantity, quality, and any hazards or handling requirements. Misrepresentation may result in account suspension.
              </p>

              <h3 className="text-lg font-medium text-foreground">5.2 Transaction Responsibility</h3>
              <p className="text-muted-foreground">
                Users are solely responsible for the terms of their transactions. WasteValue facilitates connections and provides tools but is not a party to transactions between users. Users must conduct their own due diligence before entering into agreements.
              </p>

              <h3 className="text-lg font-medium text-foreground">5.3 Fees and Payments</h3>
              <p className="text-muted-foreground">
                Certain Services require payment of fees as described on our pricing page. Transaction fees may apply to completed deals. All fees are non-refundable unless otherwise stated.
              </p>

              <h2 className="text-xl font-semibold text-foreground">6. Intellectual Property</h2>
              <p className="text-muted-foreground">
                The WasteValue platform, including all software, designs, text, and graphics, is owned by WasteValue and protected by intellectual property laws. You retain ownership of content you submit but grant us a license to use it as necessary to provide the Services.
              </p>

              <h2 className="text-xl font-semibold text-foreground">7. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li>WASTEVALUE IS NOT LIABLE FOR THE QUALITY, SAFETY, OR LEGALITY OF MATERIALS LISTED OR TRANSACTED THROUGH THE PLATFORM.</li>
                <li>WASTEVALUE IS NOT LIABLE FOR THE ACCURACY OF LISTINGS OR THE ABILITY OF USERS TO COMPLETE TRANSACTIONS.</li>
                <li>WASTEVALUE'S TOTAL LIABILITY IS LIMITED TO THE FEES PAID BY YOU IN THE 12 MONTHS PRECEDING THE CLAIM.</li>
                <li>WASTEVALUE IS NOT LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES.</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground">8. Indemnification</h2>
              <p className="text-muted-foreground">
                You agree to indemnify and hold harmless WasteValue and its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from your use of the Services, your violation of these Terms, or your violation of any third-party rights.
              </p>

              <h2 className="text-xl font-semibold text-foreground">9. Service Availability</h2>
              <p className="text-muted-foreground">
                We strive to provide reliable Services but do not guarantee uninterrupted access. We may modify, suspend, or discontinue Services at any time, with reasonable notice when possible. Scheduled maintenance will be announced in advance.
              </p>

              <h2 className="text-xl font-semibold text-foreground">10. Termination</h2>
              <p className="text-muted-foreground">
                Either party may terminate this agreement at any time. We may suspend or terminate your account for violation of these Terms or for any other reason at our discretion. Upon termination, you must cease all use of the Services. Provisions that by their nature should survive will remain in effect.
              </p>

              <h2 className="text-xl font-semibold text-foreground">11. Dispute Resolution</h2>
              <p className="text-muted-foreground">
                Any disputes arising from these Terms or your use of the Services will be resolved through binding arbitration under the rules of the American Arbitration Association, with arbitration taking place in San Francisco, California. You waive any right to participate in class action lawsuits.
              </p>

              <h2 className="text-xl font-semibold text-foreground">12. Governing Law</h2>
              <p className="text-muted-foreground">
                These Terms are governed by the laws of the State of California, without regard to conflict of law principles.
              </p>

              <h2 className="text-xl font-semibold text-foreground">13. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We may update these Terms from time to time. Material changes will be communicated via email or platform notification at least 30 days in advance. Continued use after changes take effect constitutes acceptance of the updated Terms.
              </p>

              <h2 className="text-xl font-semibold text-foreground">14. Contact</h2>
              <p className="text-muted-foreground">
                For questions about these Terms, please contact:
              </p>
              <p className="text-muted-foreground">
                <strong>WasteValue, Inc.</strong><br />
                Legal Department<br />
                100 California Street, Suite 1500<br />
                San Francisco, CA 94111<br />
                Email: legal@wastevalue.io
              </p>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Terms;
