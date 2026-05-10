import { Card, CardContent } from "./ui/card";
import { UserPlus, FileText, Users, Rocket } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const steps = [
  {
    icon: UserPlus,
    title: "Join the Community",
    description: "Create your profile and showcase your AI expertise, interests, and goals."
  },
  {
    icon: FileText,
    title: "Share & Discover",
    description: "Post your ideas, browse job opportunities, or create job listings for your team."
  },
  {
    icon: Users,
    title: "Connect & Collaborate",
    description: "Network with like-minded individuals, join projects, or hire talented professionals."
  },
  {
    icon: Rocket,
    title: "Launch & Grow",
    description: "Turn your ideas into reality, advance your career, or scale your AI team."
  }
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl mb-4 text-primary">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get started in minutes and join thousands of AI professionals
            who are already building the future together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <Card key={index} className="border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground">
                        <step.icon className="w-6 h-6" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg mb-2">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                    <div className="flex-shrink-0 text-2xl text-primary/30">
                      0{index + 1}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/20 rounded-3xl blur-2xl"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1677506048892-edde55cf3277?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMGJyYWluc3Rvcm1pbmd8ZW58MXx8fHwxNzU2OTE4MjQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Tech startup brainstorming"
              className="relative z-10 w-full h-auto rounded-3xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}