import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Star, Quote } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "ML Engineer",
    company: "TechCorp",
    avatar: "SC",
    content: "Found my dream job through this platform! The AI community here is incredible - so supportive and knowledgeable.",
    rating: 5,
    category: "Job Seeker"
  },
  {
    name: "Marcus Rodriguez",
    role: "AI Startup Founder",
    company: "InnovateLab",
    avatar: "MR",
    content: "Hired 3 amazing engineers here. The talent pool is outstanding and the hiring process is so streamlined.",
    rating: 5,
    category: "Employer"
  },
  {
    name: "Dr. Priya Patel",
    role: "Research Scientist",
    company: "AI Institute",
    avatar: "PP",
    content: "Shared my research idea and got connected with industry partners. Now we're building the next big thing!",
    rating: 5,
    category: "Innovator"
  },
  {
    name: "James Kim",
    role: "Data Scientist",
    company: "FinTech Pro",
    avatar: "JK",
    content: "The community feedback on my projects has been invaluable. It's like having mentors from around the world.",
    rating: 5,
    category: "Community Member"
  }
];

const stats = [
  { number: "10K+", label: "Active Members", description: "Growing daily" },
  { number: "500+", label: "Companies Hiring", description: "From startups to Fortune 500" },
  { number: "1K+", label: "Ideas Launched", description: "Turned into successful products" },
  { number: "98%", label: "Satisfaction Rate", description: "Rated by our community" }
];

export function CommunityHighlights() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl mb-4 text-primary">
            Trusted by AI Professionals Worldwide
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join a thriving community that's already transformed thousands of careers 
            and launched innovative AI solutions.
          </p>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl text-primary mb-2">{stat.number}</div>
              <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
              <div className="text-xs text-muted-foreground/70">{stat.description}</div>
            </div>
          ))}
        </div>
        
        {/* Testimonials */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative border-border/50 hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
                
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-amber-400" />
                  ))}
                </div>
                
                <Quote className="w-4 h-4 text-muted-foreground/40 mb-2" />
                <p className="text-sm text-muted-foreground mb-4 line-clamp-4">
                  {testimonial.content}
                </p>
                
                <Badge variant="secondary" className="text-xs">
                  {testimonial.category}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Community Image */}
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/20 rounded-2xl blur-2xl"></div>
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1603418242909-2eaeeea04c40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW1vdGUlMjB3b3JrJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NTY5MDU5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Remote work collaboration"
            className="relative z-10 w-full h-auto rounded-2xl shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}