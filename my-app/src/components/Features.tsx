import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Lightbulb, Users, Briefcase, TrendingUp, Globe, Shield } from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "Showcase Your Ideas",
    description: "Share your AI innovations with a global community. Get feedback, find collaborators, and turn concepts into reality.",
    highlight: "500+ new ideas weekly"
  },
  {
    icon: Briefcase,
    title: "Find Dream Jobs",
    description: "Discover exciting opportunities at leading AI companies. From startups to tech giants, find your perfect match.",
    highlight: "95% placement rate"
  },
  {
    icon: Users,
    title: "Hire Top Talent",
    description: "Connect with skilled AI professionals. Post jobs, review portfolios, and build your dream team.",
    highlight: "10K+ verified experts"
  },
  {
    icon: TrendingUp,
    title: "Track Your Growth",
    description: "Monitor your progress with detailed analytics. See how your ideas perform and career opportunities evolve.",
    highlight: "Real-time insights"
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "Join a worldwide community of AI enthusiasts, researchers, and industry professionals.",
    highlight: "150+ countries"
  },
  {
    icon: Shield,
    title: "Secure & Trusted",
    description: "Your ideas and data are protected with enterprise-grade security. IP protection guaranteed.",
    highlight: "Bank-level security"
  }
];

export function Features() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl mb-4 text-primary">
            Everything You Need to Succeed in AI
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our platform provides all the tools and connections you need to advance your AI career 
            and bring your innovative ideas to life.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow border-border/50">
              <CardHeader className="pb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground mb-4">{feature.description}</p>
                <div className="text-sm text-primary/80 bg-primary/5 rounded-full px-3 py-1 inline-block">
                  {feature.highlight}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}