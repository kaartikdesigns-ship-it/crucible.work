import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import {
  ArrowLeft,
  MapPin,
  Clock,
  DollarSign,
  Users,
  Building,
  Star,
  Bookmark,
  Share2,
  Calendar,
  Globe,
  CheckCircle
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useAuth } from "../AuthProvider";
import { toast } from "sonner";

interface JobDetailPageProps {
  jobId?: string;
  onBack: () => void;
}

// Mock job detail data
const mockJobDetails = {
  "1": {
    id: "1",
    title: "Senior Machine Learning Engineer",
    company: "OpenAI",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$180,000 - $250,000",
    experienceLevel: "Senior",
    featured: true,
    postedDate: "2 days ago",
    applicants: 42,
    companyLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop&crop=center",
    companyDescription: "OpenAI is an AI research and deployment company. Our mission is to ensure that artificial general intelligence benefits all of humanity.",
    companySize: "500-1000 employees",
    companyWebsite: "https://openai.com",
    skills: ["Python", "TensorFlow", "PyTorch", "MLOps", "Docker", "Kubernetes", "AWS", "Distributed Systems"],
    benefits: [
      "Competitive salary and equity",
      "Health, dental, and vision insurance",
      "Unlimited PTO",
      "Learning and development budget",
      "Remote work flexibility",
      "Top-tier equipment",
      "Commuter benefits",
      "Gym membership"
    ],
    description: `We are looking for a Senior Machine Learning Engineer to join our team and help build the next generation of AI systems. You will work on cutting-edge research and production ML systems at scale, collaborating with world-class researchers and engineers.

As a Senior ML Engineer at OpenAI, you will:
• Design and implement large-scale machine learning systems
• Optimize model performance and inference speed
• Collaborate with research teams to productionize new algorithms
• Build robust ML infrastructure and pipelines
• Mentor junior engineers and contribute to technical leadership`,
    responsibilities: [
      "Design and implement scalable ML systems handling billions of requests",
      "Optimize neural network architectures for production deployment",
      "Build and maintain ML infrastructure using modern MLOps practices",
      "Collaborate with research teams to translate cutting-edge research into production systems",
      "Lead technical discussions and architectural decisions",
      "Mentor junior engineers and contribute to team growth",
      "Ensure system reliability, monitoring, and observability"
    ],
    requirements: [
      "5+ years of experience in machine learning engineering",
      "Strong proficiency in Python and ML frameworks (TensorFlow, PyTorch)",
      "Experience with distributed systems and cloud platforms (AWS, GCP, Azure)",
      "Knowledge of MLOps tools and practices (Docker, Kubernetes, CI/CD)",
      "Experience with large-scale data processing and model serving",
      "Strong understanding of deep learning architectures",
      "Excellent problem-solving and communication skills",
      "Bachelor's or Master's degree in Computer Science, ML, or related field"
    ],
    preferred: [
      "PhD in Machine Learning, Computer Science, or related field",
      "Experience with transformer models and large language models",
      "Contributions to open-source ML projects",
      "Experience with research and publications",
      "Knowledge of model optimization and quantization techniques",
      "Experience with multi-modal AI systems"
    ]
  }
  // Add more mock jobs here if needed
};

export default function JobDetailPage({ jobId = "1", onBack }: JobDetailPageProps) {
  const { isAuthenticated } = useAuth();
  const [isSaved, setIsSaved] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  const job = mockJobDetails[jobId as keyof typeof mockJobDetails];

  if (!job) {
    return (
      <div className="pt-16 min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Card>
            <CardContent className="p-12 text-center">
              <h2 className="text-xl mb-4">Job not found</h2>
              <Button onClick={onBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Jobs
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const handleApply = () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to apply for jobs");
      return;
    }
    setHasApplied(true);
    toast.success("Application submitted successfully!");
  };

  const handleSave = () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to save jobs");
      return;
    }
    setIsSaved(!isSaved);
    toast.success(isSaved ? "Job removed from saved" : "Job saved successfully!");
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Job link copied to clipboard!");
  };

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" onClick={onBack} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Jobs
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h1 className="text-2xl">{job.title}</h1>
                      {job.featured && (
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                    </div>
                    <p className="text-lg text-muted-foreground mb-3">{job.company}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {job.type}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        {job.salary}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Posted {job.postedDate}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {job.applicants} applicants
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={handleShare}>
                      <Share2 className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleSave}>
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Job Description */}
            <Card>
              <CardHeader>
                <CardTitle>About this role</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="whitespace-pre-line text-muted-foreground">
                  {job.description}
                </div>
              </CardContent>
            </Card>

            {/* Responsibilities */}
            <Card>
              <CardHeader>
                <CardTitle>Responsibilities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {job.responsibilities.map((responsibility, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {job.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Preferred Qualifications */}
            <Card>
              <CardHeader>
                <CardTitle>Preferred Qualifications</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {job.preferred.map((qualification, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Star className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{qualification}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card>
              <CardHeader>
                <CardTitle>Benefits & Perks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {job.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Section */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {hasApplied ? (
                    <div className="text-center">
                      <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                      <h3 className="text-lg mb-2">Application Submitted!</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        We'll review your application and get back to you soon.
                      </p>
                      <Button variant="outline" className="w-full">
                        View Application Status
                      </Button>
                    </div>
                  ) : (
                    <>
                      <Button
                        size="lg"
                        className="w-full"
                        onClick={handleApply}
                      >
                        Apply Now
                      </Button>
                      <p className="text-xs text-muted-foreground text-center">
                        {isAuthenticated
                          ? "Your profile will be shared with the employer"
                          : "Sign in to apply with your profile"
                        }
                      </p>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Company Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="w-5 h-5" />
                  About {job.company}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <ImageWithFallback
                    src={job.companyLogo}
                    alt={`${job.company} logo`}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <h4>{job.company}</h4>
                    <p className="text-sm text-muted-foreground">{job.companySize}</p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  {job.companyDescription}
                </p>

                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                  <a
                    href={job.companyWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    Visit website
                  </a>
                </div>

                <Separator />

                <Button variant="outline" className="w-full">
                  View Company Profile
                </Button>
              </CardContent>
            </Card>

            {/* Job Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Job Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Applicants</span>
                  <span className="text-sm">{job.applicants}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Experience Level</span>
                  <span className="text-sm">{job.experienceLevel}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Posted</span>
                  <span className="text-sm">{job.postedDate}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Job Type</span>
                  <span className="text-sm">{job.type}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}