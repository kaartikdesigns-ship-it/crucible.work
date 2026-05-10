import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { ArrowRight, Clock, Target, CheckCircle, Users, TrendingUp, Shield, Zap } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useAuth } from "../AuthProvider";
import { PageType } from "../Router";

interface CompaniesPageProps {
  onNavigate: (page: PageType) => void;
}

const benefits = [
  {
    icon: Target,
    title: "Pre-Qualified Talent",
    description: "Every candidate is verified with real AI experience. No more sifting through unqualified applications.",
    stat: "95% match rate"
  },
  {
    icon: Clock,
    title: "Faster Hiring",
    description: "Reduce time-to-hire by 60%. Our platform connects you with candidates ready to interview.",
    stat: "14 days avg hire"
  },
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description: "All profiles showcase real projects and verified skills. See actual work, not just claims.",
    stat: "98% retention rate"
  },
  {
    icon: Users,
    title: "Global AI Talent Pool",
    description: "Access top AI professionals from around the world. Remote-first culture with diverse expertise.",
    stat: "50+ countries"
  }
];

const companyTypes = [
  { name: "Tech Startups", description: "Build your AI team from day one" },
  { name: "Enterprise", description: "Scale your AI initiatives" },
  { name: "Research Labs", description: "Find cutting-edge researchers" },
  { name: "Consulting Firms", description: "Expand your AI capabilities" },
  { name: "Government", description: "Public sector AI projects" },
  { name: "Healthcare", description: "Medical AI specialists" }
];

const testimonials = [
  {
    company: "TechFlow AI",
    role: "CTO",
    name: "Jennifer Walsh",
    content: "Hired 3 excellent ML engineers in just 2 weeks. The quality of candidates here is exceptional.",
    logo: "TF"
  },
  {
    company: "DataCorp",
    role: "Head of AI",
    name: "Marcus Chen",
    content: "Finally found senior AI talent that can actually deliver. Our hiring process is now 10x more efficient.",
    logo: "DC"
  },
  {
    company: "InnovateX",
    role: "VP Engineering",
    name: "Sarah Johnson",
    content: "The platform saved us 6 months of recruiting. Every candidate interview was productive.",
    logo: "IX"
  }
];

const stats = [
  { number: "500+", label: "Companies Hiring" },
  { number: "10K+", label: "Verified AI Professionals" },
  { number: "95%", label: "Interview Success Rate" },
  { number: "14 days", label: "Average Time to Hire" }
];

export default function CompaniesPage({ onNavigate }: CompaniesPageProps) {
  const { isAuthenticated } = useAuth();

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/2 to-accent/3">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-primary/5 text-primary border-primary/10">
                For Companies & Recruiters
              </Badge>

              <h1 className="text-4xl lg:text-5xl text-primary">
                Hire Top AI Talent
                <br />
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Without the Hassle
                </span>
              </h1>

              <p className="text-lg text-muted-foreground">
                Stop wasting time on unqualified candidates. Access a curated pool of
                verified AI professionals who are actively looking for their next opportunity.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                {!isAuthenticated && (
                  <Button size="lg" className="group">
                    Post Your First Job
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => onNavigate('candidate-search')}
                >
                  Browse Talent
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-muted-foreground">Free Trial Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-muted-foreground">No Setup Fees</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc1NjkwMjkzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Business team meeting"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl text-primary mb-2">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-accent/15">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4 text-primary">
              Why Companies Choose curible
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built specifically for AI hiring challenges. Get better candidates,
              faster results, and higher success rates.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-border/50 hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/8 flex items-center justify-center">
                        <benefit.icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle>{benefit.title}</CardTitle>
                    </div>
                    <Badge variant="secondary">{benefit.stat}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Types Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4 text-primary">
              Trusted by Companies of All Sizes
            </h2>
            <p className="text-lg text-muted-foreground">
              From early-stage startups to Fortune 500 companies
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyTypes.map((type, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-md transition-shadow cursor-pointer border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{type.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{type.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-accent/15">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4 text-primary">
              What Hiring Managers Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Real results from companies using our platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-border/50">
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-6">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/8 flex items-center justify-center">
                      <span className="text-sm text-primary">{testimonial.logo}</span>
                    </div>
                    <div>
                      <div className="text-sm">{testimonial.name}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4 text-primary">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Start hiring AI talent in minutes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6 border-border/50">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto flex items-center justify-center text-lg">1</div>
                <h3 className="text-lg">Post Your Job</h3>
                <p className="text-sm text-muted-foreground">Create a detailed job posting with your specific AI requirements and technical needs.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 border-border/50">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto flex items-center justify-center text-lg">2</div>
                <h3 className="text-lg">Review Qualified Candidates</h3>
                <p className="text-sm text-muted-foreground">Browse pre-screened profiles with verified AI experience and real project portfolios.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 border-border/50">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto flex items-center justify-center text-lg">3</div>
                <h3 className="text-lg">Make Your Hire</h3>
                <p className="text-sm text-muted-foreground">Interview and hire the best candidates. Our platform handles all the details.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/4 to-accent/8">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl text-primary">
              Ready to Hire Your Next AI Superstar?
            </h2>
            <p className="text-lg text-muted-foreground">
              Join 500+ companies who have found their perfect AI talent through our platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!isAuthenticated && (
                <Button size="lg" className="group">
                  Start Free Trial
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              )}
              <Button variant="outline" size="lg">
                Schedule Demo
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Free trial • No setup fees • Cancel anytime
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}