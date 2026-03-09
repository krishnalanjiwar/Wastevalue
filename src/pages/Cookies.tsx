import { motion } from "framer-motion";
import { Cookie, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const cookieTypes = [
  {
    category: "Essential",
    description: "Required for basic platform functionality",
    cookies: [
      { name: "session_id", purpose: "Maintains your login session", duration: "Session" },
      { name: "csrf_token", purpose: "Prevents cross-site request forgery", duration: "Session" },
      { name: "preferences", purpose: "Stores your platform preferences", duration: "1 year" }
    ]
  },
  {
    category: "Analytics",
    description: "Help us understand how users interact with our platform",
    cookies: [
      { name: "_ga", purpose: "Google Analytics identifier", duration: "2 years" },
      { name: "_gid", purpose: "Google Analytics session identifier", duration: "24 hours" },
      { name: "amplitude_id", purpose: "Product analytics tracking", duration: "1 year" }
    ]
  },
  {
    category: "Performance",
    description: "Help us optimize platform performance",
    cookies: [
      { name: "performance_metrics", purpose: "Tracks page load times", duration: "30 days" },
      { name: "error_tracking", purpose: "Helps identify and fix issues", duration: "7 days" }
    ]
  },
  {
    category: "Marketing",
    description: "Used for targeted advertising and marketing",
    cookies: [
      { name: "fbp", purpose: "Facebook pixel tracking", duration: "90 days" },
      { name: "_gcl_au", purpose: "Google Ads conversion tracking", duration: "90 days" },
      { name: "li_fat_id", purpose: "LinkedIn advertising", duration: "30 days" }
    ]
  }
];

const Cookies = () => {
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
              <Cookie className="w-4 h-4" />
              Legal
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Cookie Policy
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
              <h2 className="text-xl font-semibold text-foreground mt-0">1. What Are Cookies?</h2>
              <p className="text-muted-foreground">
                Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and to provide information to the website owners.
              </p>
              <p className="text-muted-foreground">
                We use cookies and similar technologies (such as local storage, pixels, and web beacons) to enhance your experience, understand how you use our platform, and deliver relevant content and advertising.
              </p>

              <h2 className="text-xl font-semibold text-foreground">2. How We Use Cookies</h2>
              <p className="text-muted-foreground">
                We use cookies for the following purposes:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li><strong>Essential Operations:</strong> To enable core functionality like secure login and account access.</li>
                <li><strong>Performance & Analytics:</strong> To understand how visitors use our platform and identify areas for improvement.</li>
                <li><strong>Personalization:</strong> To remember your preferences and customize your experience.</li>
                <li><strong>Marketing:</strong> To deliver relevant advertisements and measure campaign effectiveness.</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground">3. Types of Cookies We Use</h2>
            </div>

            {/* Cookie Tables */}
            <div className="space-y-8 mt-8">
              {cookieTypes.map((type) => (
                <div key={type.category}>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{type.category} Cookies</h3>
                  <p className="text-muted-foreground text-sm mb-4">{type.description}</p>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Cookie Name</TableHead>
                        <TableHead>Purpose</TableHead>
                        <TableHead>Duration</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {type.cookies.map((cookie) => (
                        <TableRow key={cookie.name}>
                          <TableCell className="font-mono text-sm">{cookie.name}</TableCell>
                          <TableCell>{cookie.purpose}</TableCell>
                          <TableCell>{cookie.duration}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ))}
            </div>

            <div className="prose prose-slate dark:prose-invert max-w-none mt-8">
              <h2 className="text-xl font-semibold text-foreground">4. Third-Party Cookies</h2>
              <p className="text-muted-foreground">
                Some cookies are placed by third-party services that appear on our pages. We use the following third-party services:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li><strong>Google Analytics:</strong> Web analytics service that tracks and reports website traffic.</li>
                <li><strong>Amplitude:</strong> Product analytics for understanding user behavior.</li>
                <li><strong>Intercom:</strong> Customer communication and support platform.</li>
                <li><strong>Stripe:</strong> Payment processing (strictly necessary for payment functionality).</li>
                <li><strong>LinkedIn, Facebook, Google Ads:</strong> Advertising and remarketing services.</li>
              </ul>
              <p className="text-muted-foreground">
                These third parties have their own privacy policies governing their use of cookies.
              </p>

              <h2 className="text-xl font-semibold text-foreground">5. Managing Your Cookie Preferences</h2>
              <p className="text-muted-foreground">
                You have several options for managing cookies:
              </p>
              
              <h3 className="text-lg font-medium text-foreground">5.1 Cookie Consent Banner</h3>
              <p className="text-muted-foreground">
                When you first visit our platform, you'll see a cookie consent banner that allows you to accept or customize which types of cookies you accept. You can change these preferences at any time through the cookie settings link in our website footer.
              </p>

              <h3 className="text-lg font-medium text-foreground">5.2 Browser Settings</h3>
              <p className="text-muted-foreground">
                Most web browsers allow you to control cookies through their settings. You can typically:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li>View what cookies are stored and delete them individually</li>
                <li>Block third-party cookies</li>
                <li>Block all cookies from specific sites</li>
                <li>Block all cookies from all sites</li>
                <li>Delete all cookies when you close your browser</li>
              </ul>
              <p className="text-muted-foreground">
                Please note that blocking essential cookies may prevent you from using certain features of our platform.
              </p>

              <h3 className="text-lg font-medium text-foreground">5.3 Opt-Out Links</h3>
              <p className="text-muted-foreground">
                You can opt out of specific third-party cookies:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li>Google Analytics: <a href="https://tools.google.com/dlpage/gaoptout" className="text-primary hover:underline">Google Analytics Opt-out</a></li>
                <li>Digital Advertising Alliance: <a href="https://optout.aboutads.info" className="text-primary hover:underline">DAA Opt-out</a></li>
                <li>Network Advertising Initiative: <a href="https://optout.networkadvertising.org" className="text-primary hover:underline">NAI Opt-out</a></li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground">6. Do Not Track Signals</h2>
              <p className="text-muted-foreground">
                Some browsers offer a "Do Not Track" (DNT) feature. Currently, there is no industry standard for how websites should respond to DNT signals. We do not currently respond to DNT signals, but we respect your cookie preferences as set through our consent mechanism.
              </p>

              <h2 className="text-xl font-semibold text-foreground">7. Updates to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this Cookie Policy from time to time to reflect changes in our practices or applicable laws. We will notify you of material changes by updating the "Last updated" date and, where appropriate, through other communication channels.
              </p>

              <h2 className="text-xl font-semibold text-foreground">8. Contact Us</h2>
              <p className="text-muted-foreground">
                If you have questions about our use of cookies, please contact us at:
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

export default Cookies;
