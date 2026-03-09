import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Newspaper,
  ArrowRight,
  Calendar,
  Clock,
  User,
  Tag,
  TrendingUp,
  Leaf,
  Cpu,
  Factory
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const featuredPost = {
  title: "The $500 Billion Industrial Waste Opportunity: Why Manufacturers Are Rethinking Byproducts",
  excerpt: "Global industrial waste represents one of the largest untapped resource pools in the economy. Leading manufacturers are discovering that waste streams can become profit centers when matched with the right buyers.",
  author: "Sarah Chen",
  role: "Head of Industry Research",
  date: "January 3, 2026",
  readTime: "8 min read",
  category: "Industry Insights",
  image: "/placeholder.svg"
};

const posts = [
  {
    title: "EU CSRD Compliance: What Manufacturers Need to Know in 2026",
    excerpt: "The Corporate Sustainability Reporting Directive is reshaping how companies report environmental impact. Here's a practical guide for manufacturing compliance.",
    author: "Michael Torres",
    date: "December 28, 2025",
    readTime: "6 min read",
    category: "Sustainability Trends",
    icon: Leaf
  },
  {
    title: "AI in Waste Management: From Classification to Optimization",
    excerpt: "Machine learning is revolutionizing how we identify, classify, and route industrial byproducts. A deep dive into the technology powering modern circular economy platforms.",
    author: "Dr. Lisa Wang",
    date: "December 20, 2025",
    readTime: "10 min read",
    category: "Industry 4.0",
    icon: Cpu
  },
  {
    title: "Steel Industry Case Study: Turning Slag into a $2M Revenue Stream",
    excerpt: "How a mid-sized steel manufacturer transformed a disposal liability into a profitable product line through strategic byproduct matching.",
    author: "James Morrison",
    date: "December 15, 2025",
    readTime: "5 min read",
    category: "Case Studies",
    icon: Factory
  },
  {
    title: "The Economics of Circular Supply Chains",
    excerpt: "Analyzing the financial benefits of circular economy adoption across different manufacturing sectors and company sizes.",
    author: "Dr. Rachel Green",
    date: "December 10, 2025",
    readTime: "7 min read",
    category: "Circular Economy",
    icon: TrendingUp
  },
  {
    title: "Blockchain Traceability: Beyond the Hype",
    excerpt: "A practical assessment of blockchain technology for industrial material provenance and when it makes sense for your operations.",
    author: "Alex Kim",
    date: "December 5, 2025",
    readTime: "8 min read",
    category: "Industry 4.0",
    icon: Cpu
  },
  {
    title: "Carbon Credits and Industrial Waste: Understanding the Connection",
    excerpt: "How waste diversion and material reuse translate into measurable carbon reduction and potential carbon credit opportunities.",
    author: "Emily Foster",
    date: "November 28, 2025",
    readTime: "6 min read",
    category: "Sustainability Trends",
    icon: Leaf
  }
];

const categories = [
  { name: "Industry Insights", count: 24, icon: TrendingUp },
  { name: "Sustainability Trends", count: 18, icon: Leaf },
  { name: "Industry 4.0", count: 15, icon: Cpu },
  { name: "Circular Economy", count: 21, icon: Factory },
  { name: "Case Studies", count: 12, icon: Newspaper }
];

const Blog = () => {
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
              Insights & Perspectives
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              WasteValue <span className="text-primary">Blog</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Thought leadership on industrial sustainability, circular economy innovation, 
              and the future of manufacturing. Written for industry leaders who shape tomorrow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="bg-muted aspect-video md:aspect-auto flex items-center justify-center">
                  <div className="text-center p-8">
                    <TrendingUp className="w-16 h-16 text-primary/30 mx-auto" />
                    <p className="text-muted-foreground mt-4">Featured Article</p>
                  </div>
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <Badge className="w-fit mb-4">{featuredPost.category}</Badge>
                  <CardTitle className="text-2xl md:text-3xl mb-4">{featuredPost.title}</CardTitle>
                  <CardDescription className="text-base mb-6">{featuredPost.excerpt}</CardDescription>
                  <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  <Button className="w-fit">
                    Read Article
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8">
        <div className="container px-4 md:px-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Button variant="outline" className="gap-2">
                  <category.icon className="w-4 h-4" />
                  {category.name}
                  <Badge variant="secondary" className="ml-1">{category.count}</Badge>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-8"
          >
            <h2 className="text-2xl font-bold text-foreground">Recent Articles</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <motion.div
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full flex flex-col hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <post.icon className="w-4 h-4 text-primary" />
                      </div>
                      <Badge variant="outline">{post.category}</Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <CardDescription className="mb-4 flex-1">{post.excerpt}</CardDescription>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{post.author}</span>
                      <div className="flex items-center gap-4">
                        <span>{post.date}</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              View All Articles
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6">
          <Card className="bg-primary text-primary-foreground p-8 md:p-12">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Subscribe to Industry Insights</h2>
              <p className="text-primary-foreground/80 mb-8">
                Get the latest research, case studies, and industry analysis delivered 
                to your inbox. No spam, just actionable insights for manufacturing leaders.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-foreground bg-background"
                />
                <Button variant="secondary" size="lg">
                  Subscribe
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

export default Blog;
