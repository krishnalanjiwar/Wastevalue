import { useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { 
  HelpCircle, 
  MessageCircle, 
  FileText, 
  Mail, 
  Phone, 
  Search,
  BookOpen,
  Video,
  ExternalLink,
  Send,
  CheckCircle2
} from "lucide-react";
import { toast } from "sonner";

const faqs = [
  {
    question: "How do I list a byproduct for sale?",
    answer: "Navigate to 'Add Byproducts to Sell' from your profile dropdown or dashboard. Fill in the product details including name, category, quantity, composition, and pricing. Upload relevant images and click 'List Byproduct' to publish your listing."
  },
  {
    question: "How does the matching system work?",
    answer: "Our AI-powered matching system analyzes your byproduct listings and matches them with potential buyers based on material type, quantity, location, and industry requirements. You'll receive notifications when matches are found."
  },
  {
    question: "What payment methods are supported?",
    answer: "ReValue Hub supports bank transfers, wire transfers, and major credit cards. All transactions are secured and verified through our platform. Payment terms can be negotiated between buyers and sellers."
  },
  {
    question: "How is pricing determined for byproducts?",
    answer: "Sellers set their own prices based on material quality, quantity, and market rates. You can also mark listings as 'negotiable' to allow for price discussions with potential buyers."
  },
  {
    question: "What certifications are required to sell?",
    answer: "While not mandatory, having certifications like ISO 14001 or similar environmental standards increases buyer trust. We verify your organization's details and compliance status during onboarding."
  },
  {
    question: "How do I track my sustainability impact?",
    answer: "Visit the Impact Dashboard to view metrics like waste reused, CO₂ emissions reduced, and cost savings. These are calculated based on your completed transactions and material diversion records."
  },
];

const guides = [
  { title: "Getting Started Guide", icon: BookOpen, type: "PDF" },
  { title: "Listing Best Practices", icon: FileText, type: "Article" },
  { title: "Platform Walkthrough", icon: Video, type: "Video" },
  { title: "Seller's Handbook", icon: BookOpen, type: "PDF" },
];

const Help = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [contactForm, setContactForm] = useState({
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const filteredFaqs = faqs.filter(
    faq =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.subject || !contactForm.message) {
      toast.error("Please fill in all fields");
      return;
    }
    setIsSubmitted(true);
    toast.success("Message sent successfully!");
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Help & Support</h1>
          <p className="text-muted-foreground mt-1">
            Find answers, explore guides, or contact our support team
          </p>
        </div>

        {/* Search */}
        <Card className="overflow-hidden">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search for help articles, FAQs, or guides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 text-base"
              />
            </div>
          </CardContent>
        </Card>

        {/* Quick Links */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold">Live Chat</h3>
              <p className="text-sm text-muted-foreground mt-1">Available 9 AM - 6 PM EST</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center mx-auto mb-3">
                <Phone className="w-6 h-6 text-success" />
              </div>
              <h3 className="font-semibold">Call Us</h3>
              <p className="text-sm text-muted-foreground mt-1">+1 (555) 123-4567</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-info/10 flex items-center justify-center mx-auto mb-3">
                <Mail className="w-6 h-6 text-info" />
              </div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-sm text-muted-foreground mt-1">support@revaluehub.com</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* FAQs */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-primary" />
                  Frequently Asked Questions
                </CardTitle>
                <CardDescription>Quick answers to common questions</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {filteredFaqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                {filteredFaqs.length === 0 && (
                  <div className="text-center py-8">
                    <HelpCircle className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">No results found. Try a different search term.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Guides */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="w-5 h-5 text-primary" />
                Platform Guides
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {guides.map((guide, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <guide.icon className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">{guide.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">{guide.type}</Badge>
                    <ExternalLink className="w-3 h-3 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-primary" />
              Contact Support
            </CardTitle>
            <CardDescription>Can't find what you're looking for? Send us a message.</CardDescription>
          </CardHeader>
          <CardContent>
            {isSubmitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-success" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Message Sent!</h3>
                <p className="text-muted-foreground mb-4">
                  We'll get back to you within 24 hours.
                </p>
                <Button variant="outline" onClick={() => {
                  setIsSubmitted(false);
                  setContactForm({ subject: "", message: "" });
                }}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="What do you need help with?"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Describe your issue or question in detail..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    rows={4}
                  />
                </div>
                <Button type="submit" className="gap-2">
                  <Send className="w-4 h-4" />
                  Send Message
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Help;
