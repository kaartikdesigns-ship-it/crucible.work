import { Button } from "./ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from "./AuthProvider";

export function CTA() {
  const { isAuthenticated } = useAuth();
  
  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbm5vdmF0aW9uJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTY4MjYxMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Innovation technology"
              className="w-full h-auto rounded-2xl shadow-xl"
            />
          </div>
          
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/20 rounded-full px-4 py-2 text-sm">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>Join the AI Revolution</span>
            </div>
            
            <h2 className="text-3xl lg:text-4xl text-primary">
              Ready to Transform Your AI Journey?
            </h2>
            
            <p className="text-lg text-muted-foreground">
              Join thousands of AI professionals who are already building the future. 
              Whether you're looking to showcase your ideas, find your dream job, or hire top talent, 
              we've got you covered.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">Free to join and explore</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">Verified community members</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">Enterprise-grade security</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {!isAuthenticated && (
                <Button size="lg" className="group">
                  Start Your Journey Today
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              )}
              <Button variant="outline" size="lg">
                Schedule Demo
              </Button>
            </div>
            
            <p className="text-sm text-muted-foreground">
              No credit card required. Get started in less than 2 minutes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}