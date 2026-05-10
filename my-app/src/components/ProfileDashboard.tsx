import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import {
  Globe,
  Plus,
  Edit,
  Save,
  X,
  MessageCircle,
  Trophy
} from "lucide-react";
import { useState } from "react";

interface SocialLink {
  platform: string;
  url: string;
  icon: any;
}

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export function ProfileDashboard() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Alex Chen",
    title: "AI Engineer",
    bio: "Passionate about AI and machine learning",
    location: "San Francisco, CA",
    skills: ["Python", "TensorFlow", "PyTorch", "Machine Learning"]
  });

  const [socialLinks] = useState<SocialLink[]>([

    { platform: "Kaggle", url: "https://kaggle.com/alexchen", icon: Trophy },
    { platform: "Discord", url: "alexchen#1234", icon: MessageCircle },
    { platform: "Website", url: "https://alexchen.dev", icon: Globe }
  ]);

  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      title: "AI Chatbot",
      description: "Intelligent chatbot using transformer architecture",
      tech: ["Python", "BERT", "FastAPI"],
      githubUrl: "https://github.com/alexchen/ai-chatbot"
    },
    {
      id: 2,
      title: "Image Classification",
      description: "CNN model for medical image classification",
      tech: ["TensorFlow", "Keras", "OpenCV"],
      githubUrl: "https://github.com/alexchen/image-classifier"
    }
  ]);

  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    tech: "",
    githubUrl: "",
    liveUrl: ""
  });

  const [showAddProject, setShowAddProject] = useState(false);

  const handleAddProject = () => {
    if (newProject.title && newProject.description) {
      const project: Project = {
        id: Date.now(),
        title: newProject.title,
        description: newProject.description,
        tech: newProject.tech.split(",").map(t => t.trim()).filter(t => t),
        githubUrl: newProject.githubUrl || undefined,
        liveUrl: newProject.liveUrl || undefined
      };
      setProjects([...projects, project]);
      setNewProject({ title: "", description: "", tech: "", githubUrl: "", liveUrl: "" });
      setShowAddProject(false);
    }
  };

  const handleRemoveProject = (id: number) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h1 className="text-3xl text-primary">Profile Dashboard</h1>
            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant={isEditing ? "outline" : "default"}
            >
              {isEditing ? (
                <>
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </>
              ) : (
                <>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </>
              )}
            </Button>
          </div>

          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="w-20 h-20">
                  <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" />
                  <AvatarFallback>AC</AvatarFallback>
                </Avatar>
                {isEditing && (
                  <Button variant="outline" size="sm">
                    Change Photo
                  </Button>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  {isEditing ? (
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    />
                  ) : (
                    <p className="text-muted-foreground">{profile.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Job Title</Label>
                  {isEditing ? (
                    <Input
                      id="title"
                      value={profile.title}
                      onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                    />
                  ) : (
                    <p className="text-muted-foreground">{profile.title}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  {isEditing ? (
                    <Input
                      id="location"
                      value={profile.location}
                      onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    />
                  ) : (
                    <p className="text-muted-foreground">{profile.location}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                {isEditing ? (
                  <Textarea
                    id="bio"
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    rows={3}
                  />
                ) : (
                  <p className="text-muted-foreground">{profile.bio}</p>
                )}
              </div>

              {isEditing && (
                <Button onClick={() => setIsEditing(false)}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Social Links */}
          <Card>
            <CardHeader>
              <CardTitle>Social Links</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {socialLinks.map((link, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg border">
                    <link.icon className="w-5 h-5 text-primary" />
                    <div className="flex-1">
                      <p className="font-medium">{link.platform}</p>
                      <p className="text-sm text-muted-foreground">{link.url}</p>
                    </div>
                    {isEditing && (
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Skills & Technologies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="px-3 py-1">
                    {skill}
                    {isEditing && (
                      <button className="ml-2 hover:text-destructive">
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </Badge>
                ))}
                {isEditing && (
                  <Button variant="outline" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Skill
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Projects */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Projects</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAddProject(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Project
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Add New Project Form */}
              {showAddProject && (
                <Card className="border-dashed">
                  <CardContent className="p-4 space-y-4">
                    <Input
                      placeholder="Project Title"
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    />
                    <Textarea
                      placeholder="Project Description"
                      value={newProject.description}
                      onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                      rows={2}
                    />
                    <Input
                      placeholder="Technologies (comma separated)"
                      value={newProject.tech}
                      onChange={(e) => setNewProject({ ...newProject, tech: e.target.value })}
                    />
                    <Input
                      placeholder="GitHub URL (optional)"
                      value={newProject.githubUrl}
                      onChange={(e) => setNewProject({ ...newProject, githubUrl: e.target.value })}
                    />
                    <Input
                      placeholder="Live Demo URL (optional)"
                      value={newProject.liveUrl}
                      onChange={(e) => setNewProject({ ...newProject, liveUrl: e.target.value })}
                    />
                    <div className="flex gap-2">
                      <Button onClick={handleAddProject}>Add Project</Button>
                      <Button variant="outline" onClick={() => setShowAddProject(false)}>
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Existing Projects */}
              {projects.map((project) => (
                <Card key={project.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg text-primary">{project.title}</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveProject(project.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    <p className="text-muted-foreground mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      {project.githubUrl && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">

                            GitHub
                          </a>
                        </Button>
                      )}
                      {project.liveUrl && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <Globe className="w-4 h-4 mr-2" />
                            Live Demo
                          </a>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}