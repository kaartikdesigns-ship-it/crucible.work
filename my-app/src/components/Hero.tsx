import { Button } from "./ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { useAuth } from "./AuthProvider";
import type { PageType } from "./Router";
import { AnimatedBackground } from "./AnimatedBackground";

interface HeroProps {
  onNavigate?: (page: PageType, projectId?: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const { isAuthenticated } = useAuth();
  
  const handleExploreCommunity = () => {
    if (onNavigate) {
      // Navigate to community if authenticated, projects if not
      onNavigate(isAuthenticated ? 'community' : 'projects');
    }
  };

  const handleGetStarted = () => {
    if (onNavigate) {
      // Navigate to profile to get started with setting up their AI profile
      onNavigate('profile');
    }
  };  
  return (
    <section className="relative bg-gradient-to-br from-primary/5 to-accent/10 pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      <AnimatedBackground />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-3 py-2 text-xs sm:text-sm">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>Join 10,000+ AI Innovators</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-6xl leading-tight text-primary px-4 sm:px-0">
              Where AI Ideas
              <br />
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Meet Opportunity
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4 sm:px-0">
              Connect with the global AI community. Showcase your innovative ideas, 
              discover exciting job opportunities, and find the perfect talent for your projects.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
              <Button size="lg" onClick={handleGetStarted} className="group h-12 sm:h-auto text-base">
                {isAuthenticated ? 'Complete Your Profile' : 'Get Started Free'}
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg" onClick={handleExploreCommunity} className="h-12 sm:h-auto text-base">
                Explore Community
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-4 sm:gap-8 pt-8 px-4 sm:px-0">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-medium text-primary">50K+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Ideas Shared</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-medium text-primary">5K+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Jobs Posted</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-medium text-primary">95%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}