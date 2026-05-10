import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { ArrowRight, CheckCircle, Zap, Shield, Users, TrendingUp, Star } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useAuth } from "../AuthProvider";
import { PageType } from "../Router";

const benefits = [
  {
    icon: Zap,
    title: "Skip the Recruiter Spam",
    description: "Connect directly with hiring managers and technical leads. No more irrelevant job offers or cold LinkedIn messages.",
  },
  {
    icon: Users,
    title: "Showcase Real Work",
    description: "Share your actual AI projects, not just a resume. Let your code, models, and innovations speak for themselves.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth Tracking",
    description: "Monitor your progress with detailed analytics. See how your skills evolve and where opportunities arise.",
  },
  {
    icon: Shield,
    title: "Verified Opportunities",
    description: "All job postings are verified. No scams, no false promises - just legitimate opportunities from real companies.",
  },
];

const testimonials = [
  {
    name: "Alex Rodriguez",
    role: "ML Engineer at Google",
    content: "Finally found a platform that gets AI talent. Got 5 interview offers in my first week!",
    avatar: "AR"
  },
  {
    name: "Sarah Kim",
    role: "Research Scientist at OpenAI",
    content: "The quality of opportunities here is unmatched. Every job posting is actually relevant to my skills.",
    avatar: "SK"
  },
  {
    name: "Michael Chen",
    role: "AI Consultant",
    content: "Built my freelance network through this platform. Now I'm booked solid with interesting projects.",
    avatar: "MC"
  }
];

const jobTypes = [
  "Machine Learning Engineer",
  "Data Scientist",
  "AI Research Scientist",
  "Computer Vision Engineer",
  "NLP Engineer",
  "MLOps Engineer",
  "AI Product Manager",
  "Robotics Engineer"
];

interface TalentPageProps {
  onNavigate: (page: PageType) => void;
}

export default function TalentPage({ onNavigate }: TalentPageProps) {
  const { isAuthenticated } = useAuth();

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-primary/10 text-primary border-primary/20">
                For AI Professionals
              </Badge>

              <h1 className="text-4xl lg:text-5xl text-primary">
                Your AI Career
                <br />
                <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Deserves Better
                </span>
              </h1>

              <p className="text-lg text-muted-foreground">
                Stop settling for generic job boards and recruiter spam. Join the platform
                built specifically for AI professionals who want meaningful opportunities
                and career growth.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                {!isAuthenticated && (
                  <Button size="lg" className="group">
                    Create Your Profile
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                )}
                <Button variant="outline" size="lg" onClick={() => onNavigate('jobs')}>
                  Browse Jobs
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-muted-foreground">100% Free for Talent</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-muted-foreground">Verified Companies Only</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1634838872223-92ca3d20a927?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BlciUyMGNvZGluZ3xlbnwxfHx8fDE3NTY4NzcwNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Software developer coding"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4 text-primary">
              Why AI Professionals Choose Us
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We understand the unique challenges of AI careers. Our platform is designed
              specifically for your needs and growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-border/50 hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle>{benefit.title}</CardTitle>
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

      {/* Job Types Section */}
      <section className="py-20 bg-accent/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4 text-primary">
              Find Your Perfect AI Role
            </h2>
            <p className="text-lg text-muted-foreground">
              From cutting-edge research to production ML systems
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {jobTypes.map((job, index) => (
              <Card key={index} className="text-center p-4 hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-2">
                  <span className="text-sm">{job}</span>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" onClick={() => onNavigate('jobs')}>
              Explore All Opportunities
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4 text-primary">
              Success Stories
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of AI professionals who've advanced their careers with us
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-border/50">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-amber-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm text-primary">{testimonial.avatar}</span>
                    </div>
                    <div>
                      <div className="text-sm">{testimonial.name}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl text-primary">
              Ready to Take Control of Your AI Career?
            </h2>
            <p className="text-lg text-muted-foreground">
              Join over 10,000 AI professionals who are building their careers on their own terms.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!isAuthenticated && (
                <Button size="lg" className="group">
                  Get Started Free
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              )}
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              No credit card required • Set up in 2 minutes
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}