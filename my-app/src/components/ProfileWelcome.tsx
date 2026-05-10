import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import {
  Brain,

  Trophy,
  Users,
  Zap,
  CheckCircle,
  ArrowRight
} from "lucide-react";

export function ProfileWelcome() {
  return (
    <div className="space-y-6">
      {/* Welcome Alert */}
      <Alert className="border-primary/20 bg-primary/5">
        <CheckCircle className="h-4 w-4 text-primary" />
        <AlertDescription className="text-primary">
          Welcome to curible! Complete your profile to connect with the AI community and showcase your expertise.
        </AlertDescription>
      </Alert>

      {/* Profile Completion Steps */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Complete Your Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border border-dashed border-border hover:border-primary/50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Brain className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Add Your Bio</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Tell the community about your AI expertise and interests
                  </p>
                  <Button variant="outline" size="sm">
                    Add Bio
                    <ArrowRight className="ml-1 w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-dashed border-border hover:border-primary/50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">

                  <div>
                    <h3 className="font-medium mb-1">Connect Social Links</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Link your GitHub, Kaggle, and other profiles
                    </p>
                    <Button variant="outline" size="sm">
                      Add Links
                      <ArrowRight className="ml-1 w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg border border-dashed border-border hover:border-primary/50 transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Trophy className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Showcase Projects</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Upload your best AI/ML projects and research
                    </p>
                    <Button variant="outline" size="sm">
                      Add Projects
                      <ArrowRight className="ml-1 w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg border border-dashed border-border hover:border-primary/50 transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Join Communities</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Connect with other AI professionals and researchers
                    </p>
                    <Button variant="outline" size="sm">
                      Explore
                      <ArrowRight className="ml-1 w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
        </CardContent>
      </Card>

      {/* Community Benefits */}
      <Card>
        <CardHeader>
          <CardTitle>What you can do on curible</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4">
              <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-blue-100 flex items-center justify-center">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-medium mb-2">Showcase Expertise</h3>
              <p className="text-sm text-muted-foreground">
                Display your AI projects, research, and technical skills to potential collaborators
              </p>
            </div>

            <div className="text-center p-4">
              <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-green-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-medium mb-2">Find Opportunities</h3>
              <p className="text-sm text-muted-foreground">
                Discover AI job opportunities and connect with innovative companies
              </p>
            </div>

            <div className="text-center p-4">
              <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-purple-100 flex items-center justify-center">
                <Zap className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-medium mb-2">Build Network</h3>
              <p className="text-sm text-muted-foreground">
                Connect with like-minded AI professionals and grow your network
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}