import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "../ui/avatar";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Github,
  Globe,
  MapPin,
  Calendar,
  Star,
  ExternalLink,
  Edit,
  Share,
  MessageCircle,
  Users,
  Trophy,
  Code,
  Brain,
  Zap
} from "lucide-react";
import { useAuth } from "../AuthProvider";
import { ProfileWelcome } from "../ProfileWelcome";

// Profile page inspired by the provided design

// Sample user data - inspired by the profile design
const userData = {
  name: "Alex Chen",
  username: "@alex_ai",
  title: "Senior AI Engineer & ML Researcher",
  bio: "Passionate AI researcher with 5+ years of experience in deep learning, computer vision, and NLP. Currently working on cutting-edge transformer architectures and their applications in autonomous systems. Love building AI that makes a difference.",
  location: "San Francisco, CA",
  joinDate: "March 2022",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  verified: true,
  followers: 1247,
  following: 456,
  socialLinks: {
    github: "https://github.com/alexchen",
    kaggle: "https://kaggle.com/alexchen",
    discord: "alexchen#1234",
    linkedin: "https://linkedin.com/in/alexchen",
    website: "https://alexchen.dev"
  },
  topSkills: [
    "Deep Learning", "Computer Vision", "NLP", "PyTorch",
    "TensorFlow", "Python", "MLOps", "Transformer Models"
  ],
  allSkills: [
    "Machine Learning", "Deep Learning", "Computer Vision", "NLP",
    "Python", "TensorFlow", "PyTorch", "Transformer Models",
    "Data Science", "Neural Networks", "MLOps", "Cloud Computing",
    "Kubernetes", "Docker", "AWS", "GCP", "REST APIs"
  ],
  stats: {
    projects: 24,
    contributions: 892,
    reputation: 4.9,
    kaggleRank: "Expert"
  }
};

const projects = [
  {
    id: 1,
    title: "Visual Question Answering System",
    description: "A state-of-the-art VQA model combining CNN and Transformer architectures for better image understanding and natural language processing.",
    tech: ["PyTorch", "BERT", "ResNet", "Python"],
    stars: 342,
    link: "https://github.com/alexchen/vqa-system",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=200&fit=crop"
  },
  {
    id: 2,
    title: "Autonomous Drone Navigation",
    description: "Real-time object detection and path planning system for autonomous drone navigation using reinforcement learning.",
    tech: ["TensorFlow", "OpenCV", "ROS", "C++"],
    stars: 198,
    link: "https://github.com/alexchen/drone-nav",
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=200&fit=crop"
  },
  {
    id: 3,
    title: "Medical Image Segmentation",
    description: "U-Net based medical image segmentation for tumor detection with 95% accuracy on medical datasets.",
    tech: ["Keras", "Python", "Medical Imaging", "CNN"],
    stars: 156,
    link: "https://github.com/alexchen/medical-seg",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=200&fit=crop"
  }
];

const experience = [
  {
    company: "TechAI Corp",
    position: "Senior AI Engineer",
    duration: "2022 - Present",
    description: "Leading AI research initiatives and developing production ML systems for autonomous vehicles.",
    type: "Full-time"
  },
  {
    company: "DataVision Labs",
    position: "ML Research Scientist",
    duration: "2020 - 2022",
    description: "Developed computer vision algorithms for retail analytics and customer behavior prediction.",
    type: "Full-time"
  },
  {
    company: "AI Startup Inc",
    position: "AI Engineer",
    duration: "2019 - 2020",
    description: "Built NLP models for chatbot applications and sentiment analysis systems.",
    type: "Full-time"
  }
];

const reviews = [
  {
    id: 1,
    reviewer: "Sarah Johnson",
    role: "Product Manager at TechAI",
    rating: 5,
    comment: "Alex's expertise in AI and machine learning is exceptional. Their ability to translate complex algorithms into practical solutions has been invaluable to our team.",
    date: "2 months ago"
  },
  {
    id: 2,
    reviewer: "Dr. Michael Zhang",
    role: "Research Director",
    rating: 5,
    comment: "Worked with Alex on several research projects. Their deep understanding of transformer architectures and attention mechanisms is impressive.",
    date: "4 months ago"
  },
  {
    id: 3,
    reviewer: "Emma Davis",
    role: "Data Scientist",
    rating: 5,
    comment: "Alex mentored me during my transition into AI. Their guidance and technical knowledge helped me land my dream job in machine learning.",
    date: "6 months ago"
  }
];

export default function UserProfilePage() {
  const { user } = useAuth();

  // Use authenticated user data, fall back to sample data for display
  const displayUser = user || userData;

  // Check if this is a new user (no bio or title set yet)
  const isNewUser = user && (!user.bio && !user.title);

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">

        {/* Show welcome message for new users */}
        {isNewUser && (
          <div className="mb-8">
            <ProfileWelcome />
          </div>
        )}
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Avatar and Basic Info */}
              <div className="flex flex-col items-center lg:items-start gap-4">
                <Avatar className="w-32 h-32">
                  <AvatarImage src={displayUser.avatar} alt={displayUser.name} />
                  <AvatarFallback className="text-2xl">
                    {displayUser.name?.split(' ').map(n => n[0]).join('') || 'U'}
                  </AvatarFallback>
                </Avatar>

                <div className="flex gap-2">
                  <Button size="sm" className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Message
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Profile Details */}
              <div className="flex-1 space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-3xl text-primary">{displayUser.name}</h1>
                    {displayUser.verified && (
                      <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                        <Star className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">@{displayUser.username || 'user'}</p>
                  <p className="text-lg text-muted-foreground mb-3">{displayUser.title || 'AI Enthusiast'}</p>
                  <p className="text-muted-foreground max-w-3xl">{displayUser.bio || 'Welcome to the curible AI community!'}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {displayUser.location || 'Location not specified'}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Joined {displayUser.joinDate}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {userData.followers} followers
                  </div>
                  <div className="flex items-center gap-1">
                    <Trophy className="w-4 h-4" />
                    Kaggle {userData.stats.kaggleRank}
                  </div>
                </div>

                {/* Top Skills Preview */}
                <div>
                  <h3 className="text-sm font-medium mb-2">Top Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {userData.topSkills.slice(0, 6).map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href={userData.socialLinks.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      GitHub
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href={userData.socialLinks.kaggle} target="_blank" rel="noopener noreferrer">
                      <Trophy className="w-4 h-4 mr-2" />
                      Kaggle
                    </a>
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Discord
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href={userData.socialLinks.website} target="_blank" rel="noopener noreferrer">
                      <Globe className="w-4 h-4 mr-2" />
                      Website
                    </a>
                  </Button>
                </div>
              </div>

              {/* Stats */}
              <div className="lg:w-64">
                <Card>
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-2xl text-primary">{userData.stats.projects}</div>
                        <div className="text-sm text-muted-foreground">Projects</div>
                      </div>
                      <Separator />
                      <div className="text-center">
                        <div className="text-2xl text-primary">{userData.stats.contributions}</div>
                        <div className="text-sm text-muted-foreground">Contributions</div>
                      </div>
                      <Separator />
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-2xl text-primary">
                          {userData.stats.reputation}
                          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        </div>
                        <div className="text-sm text-muted-foreground">Rating</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="projects" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/20 relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <h3 className="text-lg text-primary">{project.title}</h3>
                        <Button variant="ghost" size="sm" asChild>
                          <a href={project.link} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </Button>
                      </div>

                      <p className="text-sm text-muted-foreground">{project.description}</p>

                      <div className="flex flex-wrap gap-1">
                        {project.tech.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        {project.stars}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Experience Tab */}
          <TabsContent value="experience" className="space-y-6">
            <div className="space-y-4">
              {experience.map((exp, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Brain className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg text-primary">{exp.position}</h3>
                            <p className="text-muted-foreground">{exp.company}</p>
                          </div>
                          <div className="text-right">
                            <Badge variant="secondary">{exp.type}</Badge>
                            <p className="text-sm text-muted-foreground mt-1">{exp.duration}</p>
                          </div>
                        </div>
                        <p className="text-muted-foreground">{exp.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Technical Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {userData.allSkills.map((skill) => (
                    <Badge key={skill} variant="outline" className="px-3 py-1">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <Brain className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-lg mb-2">AI/ML Expertise</h3>
                  <p className="text-sm text-muted-foreground">
                    Deep learning, neural networks, and advanced ML algorithms
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <Code className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-lg mb-2">Programming</h3>
                  <p className="text-sm text-muted-foreground">
                    Python, C++, JavaScript, and modern frameworks
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <Zap className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-lg mb-2">Innovation</h3>
                  <p className="text-sm text-muted-foreground">
                    Research, prototyping, and cutting-edge AI solutions
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-6">
            <div className="space-y-4">
              {reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            <AvatarFallback>
                              {review.reviewer.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">{review.reviewer}</h4>
                            <p className="text-sm text-muted-foreground">{review.role}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-muted-foreground">{review.comment}</p>
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}