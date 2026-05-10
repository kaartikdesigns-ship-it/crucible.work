import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Input } from "../ui/input";
import { Calendar, Clock, ArrowRight, Search, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const featuredPost = {
  title: "The Future of AI Careers: What to Expect in 2024",
  excerpt: "As AI continues to reshape industries, new career opportunities are emerging while others evolve. Here's what AI professionals need to know about the changing landscape.",
  author: "Sarah Chen",
  avatar: "SC",
  date: "Jan 15, 2024",
  readTime: "8 min read",
  category: "Career Insights",
  image: "https://images.unsplash.com/photo-1505682499293-233fb141754c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjB3cml0aW5nJTIwYmxvZ3xlbnwxfHx8fDE3NTY5MTg5MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
};

const blogPosts = [
  {
    title: "Building Your AI Portfolio: 5 Projects That Get You Hired",
    excerpt: "Learn which AI projects showcase your skills best and how to present them to potential employers.",
    author: "Michael Rodriguez",
    avatar: "MR",
    date: "Jan 12, 2024",
    readTime: "6 min read",
    category: "Portfolio",
    trending: true
  },
  {
    title: "Salary Negotiation for AI Engineers: A Complete Guide",
    excerpt: "Master the art of negotiating your AI engineering salary with proven strategies and market insights.",
    author: "Jennifer Walsh",
    avatar: "JW",
    date: "Jan 10, 2024",
    readTime: "10 min read",
    category: "Career Tips"
  },
  {
    title: "Remote vs. On-Site: Where AI Jobs Are Heading",
    excerpt: "Analysis of remote work trends in AI and what they mean for your career decisions.",
    author: "David Kim",
    avatar: "DK",
    date: "Jan 8, 2024",
    readTime: "7 min read",
    category: "Industry Trends"
  },
  {
    title: "Breaking Into AI Research: From Industry to Academia",
    excerpt: "A practical guide for professionals looking to transition from industry roles to AI research positions.",
    author: "Dr. Priya Patel",
    avatar: "PP",
    date: "Jan 5, 2024",
    readTime: "12 min read",
    category: "Career Change"
  },
  {
    title: "The Rise of AI Ethics Jobs: New Opportunities in Responsible AI",
    excerpt: "Exploring the growing field of AI ethics and how to position yourself for these emerging roles.",
    author: "Alex Thompson",
    avatar: "AT",
    date: "Jan 3, 2024",
    readTime: "9 min read",
    category: "Emerging Fields"
  },
  {
    title: "Interviewing for Senior AI Roles: What to Expect",
    excerpt: "Insider tips on technical interviews, system design questions, and leadership assessments for senior positions.",
    author: "Marcus Chen",
    avatar: "MC",
    date: "Dec 28, 2023",
    readTime: "11 min read",
    category: "Interview Prep"
  }
];

const categories = [
  "All Posts",
  "Career Insights",
  "Portfolio",
  "Career Tips",
  "Industry Trends",
  "Interview Prep",
  "Emerging Fields",
  "Career Change"
];

const trendingTopics = [
  "AI Engineering Jobs",
  "Machine Learning Career",
  "Remote AI Work",
  "AI Salary Guide",
  "Portfolio Building"
];

export default function BlogPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl mb-4 text-primary">
              AI Career Insights
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expert advice, industry trends, and career guidance for AI professionals.
              Stay ahead of the curve with insights from leading experts.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              className="pl-10"
            />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Post */}
            <Card className="mb-12 overflow-hidden border-border/50">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <ImageWithFallback
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    Featured
                  </Badge>
                </div>
                <div className="p-8">
                  <Badge variant="secondary" className="mb-3">
                    {featuredPost.category}
                  </Badge>
                  <h2 className="text-2xl mb-4 text-primary">
                    {featuredPost.title}
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4 mb-6">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {featuredPost.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm">{featuredPost.author}</div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {featuredPost.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {featuredPost.readTime}
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button>
                    Read Article
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((category, index) => (
                <Button
                  key={index}
                  variant={index === 0 ? "default" : "outline"}
                  size="sm"
                  className="text-xs"
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Blog Posts Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {blogPosts.map((post, index) => (
                <Card key={index} className="group hover:shadow-md transition-shadow cursor-pointer border-border/50">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="secondary">
                        {post.category}
                      </Badge>
                      {post.trending && (
                        <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Trending
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {post.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-xs">{post.author}</div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{post.date}</span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Articles
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Newsletter Signup */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Stay Updated</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Get the latest AI career insights delivered to your inbox weekly.
                </p>
                <div className="space-y-3">
                  <Input placeholder="Your email address" type="email" />
                  <Button className="w-full" size="sm">
                    Subscribe
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  No spam. Unsubscribe anytime.
                </p>
              </CardContent>
            </Card>

            {/* Trending Topics */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {trendingTopics.map((topic, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-xs h-8"
                    >
                      #{topic}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Popular Posts */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Popular This Week</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {blogPosts.slice(0, 3).map((post, index) => (
                    <div key={index} className="cursor-pointer group">
                      <h4 className="text-sm group-hover:text-primary transition-colors mb-1">
                        {post.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{post.readTime}</span>
                        <span>•</span>
                        <span>{post.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4">
                  View All Popular
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}