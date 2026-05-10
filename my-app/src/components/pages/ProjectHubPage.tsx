import { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Search,
  Filter,
  Star,
  GitFork,
  Eye,
  Clock,
  Users,
  Code,
  Heart,
  ExternalLink,

  Calendar,
  TrendingUp,
  Award,
  HelpCircle,
  Zap,
  BookOpen,
  Database,
  Sparkles,
  Rocket,
  Target
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Project {
  id: string;
  title: string;
  description: string;
  author: {
    name: string;
    username: string;
    avatar: string;
  };
  contributors: number;
  stars: number;
  forks: number;
  views: number;
  lastUpdated: string;
  tags: string[];
  category: 'computer-vision' | 'nlp' | 'deep-learning' | 'data-science' | 'robotics' | 'ml-ops';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  status: 'active' | 'help-wanted' | 'completed';
  githubUrl: string;
  demoUrl?: string;
  featured?: boolean;
}

const mockProjects: Project[] = [
  {
    id: '1',
    title: 'Real-time Object Detection with YOLO',
    description: 'A comprehensive implementation of YOLOv8 for real-time object detection with web interface and mobile deployment support.',
    author: {
      name: 'Alex Chen',
      username: 'alexchen_ai',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400'
    },
    contributors: 23,
    stars: 1247,
    forks: 312,
    views: 8945,
    lastUpdated: '2 days ago',
    tags: ['YOLO', 'Object Detection', 'Computer Vision', 'PyTorch', 'React'],
    category: 'computer-vision',
    difficulty: 'intermediate',
    status: 'active',
    githubUrl: '#',
    demoUrl: '#',
    featured: true
  },
  {
    id: '2',
    title: 'Multi-language Sentiment Analysis API',
    description: 'Transformer-based sentiment analysis supporting 15+ languages with REST API and Docker deployment.',
    author: {
      name: 'Maria Rodriguez',
      username: 'maria_nlp_expert',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9c19b00?w=400'
    },
    contributors: 18,
    stars: 892,
    forks: 156,
    views: 5634,
    lastUpdated: '1 week ago',
    tags: ['Transformers', 'Sentiment Analysis', 'NLP', 'FastAPI', 'Docker'],
    category: 'nlp',
    difficulty: 'intermediate',
    status: 'help-wanted',
    githubUrl: '#',
    featured: true
  },
  {
    id: '3',
    title: 'AutoML Pipeline for Time Series',
    description: 'Automated machine learning pipeline for time series forecasting with hyperparameter optimization.',
    author: {
      name: 'David Kim',
      username: 'david_timeseries',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
    },
    contributors: 12,
    stars: 567,
    forks: 89,
    views: 3421,
    lastUpdated: '3 days ago',
    tags: ['AutoML', 'Time Series', 'Forecasting', 'Optuna', 'MLflow'],
    category: 'data-science',
    difficulty: 'advanced',
    status: 'active',
    githubUrl: '#'
  },
  {
    id: '4',
    title: 'Neural Style Transfer Web App',
    description: 'Interactive web application for artistic style transfer using neural networks with multiple style options.',
    author: {
      name: 'Sarah Johnson',
      username: 'sarah_creative_ai',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'
    },
    contributors: 8,
    stars: 723,
    forks: 134,
    views: 4567,
    lastUpdated: '5 days ago',
    tags: ['Style Transfer', 'Neural Networks', 'Web App', 'TensorFlow', 'Flask'],
    category: 'computer-vision',
    difficulty: 'beginner',
    status: 'help-wanted',
    githubUrl: '#',
    demoUrl: '#'
  },
  {
    id: '5',
    title: 'LLM Fine-tuning Framework',
    description: 'Modular framework for fine-tuning large language models with support for LoRA, QLoRA, and full fine-tuning.',
    author: {
      name: 'Dr. Michael Zhang',
      username: 'prof_zhang_ai',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400'
    },
    contributors: 34,
    stars: 2134,
    forks: 445,
    views: 12567,
    lastUpdated: '1 day ago',
    tags: ['LLM', 'Fine-tuning', 'LoRA', 'Transformers', 'PyTorch'],
    category: 'nlp',
    difficulty: 'advanced',
    status: 'active',
    githubUrl: '#',
    featured: true
  },
  {
    id: '6',
    title: 'MLOps Monitoring Dashboard',
    description: 'Comprehensive monitoring dashboard for ML models in production with drift detection and alerting.',
    author: {
      name: 'Emily Watson',
      username: 'emily_mlops',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400'
    },
    contributors: 15,
    stars: 445,
    forks: 67,
    views: 2890,
    lastUpdated: '1 week ago',
    tags: ['MLOps', 'Monitoring', 'Drift Detection', 'Dashboard', 'Streamlit'],
    category: 'ml-ops',
    difficulty: 'intermediate',
    status: 'help-wanted',
    githubUrl: '#'
  }
];

const categories = [
  { value: 'all', label: 'All Categories', icon: <Code className="w-4 h-4" /> },
  { value: 'computer-vision', label: 'Computer Vision', icon: <Eye className="w-4 h-4" /> },
  { value: 'nlp', label: 'Natural Language Processing', icon: <BookOpen className="w-4 h-4" /> },
  { value: 'deep-learning', label: 'Deep Learning', icon: <Zap className="w-4 h-4" /> },
  { value: 'data-science', label: 'Data Science', icon: <Database className="w-4 h-4" /> },
  { value: 'robotics', label: 'Robotics', icon: <Users className="w-4 h-4" /> },
  { value: 'ml-ops', label: 'MLOps', icon: <TrendingUp className="w-4 h-4" /> }
];

const featuredProjects = mockProjects.filter(project => project.featured);
const helpWantedProjects = mockProjects.filter(project => project.status === 'help-wanted');

interface ProjectHubPageProps {
  onProjectSelect: (projectId: string) => void;
}

export default function ProjectHubPage({ onProjectSelect }: ProjectHubPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [sortBy, setSortBy] = useState('stars');

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || project.difficulty === selectedDifficulty;
    const matchesStatus = selectedStatus === 'all' || project.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesDifficulty && matchesStatus;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case 'stars': return b.stars - a.stars;
      case 'recent': return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
      case 'views': return b.views - a.views;
      default: return 0;
    }
  });

  const getCategoryIcon = (category: string) => {
    const cat = categories.find(c => c.value === category);
    return cat?.icon || <Code className="w-4 h-4" />;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'help-wanted':
        return <Badge variant="destructive" className="text-xs"><HelpCircle className="w-3 h-3 mr-1" />Help Wanted</Badge>;
      case 'active':
        return <Badge variant="default" className="text-xs">Active</Badge>;
      case 'completed':
        return <Badge variant="secondary" className="text-xs">Completed</Badge>;
      default:
        return null;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
      case 'intermediate': return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20';
      case 'advanced': return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-gradient-to-br from-primary/20 via-accent/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-gradient-to-tr from-primary/30 via-muted/20 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-accent/10 via-primary/10 to-transparent rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 bg-gradient-to-br from-background via-background/95 to-background">
        <div className="container mx-auto px-4 py-8">
          {/* Enhanced Header */}
          <div className="text-center mb-12 relative">
            {/* Enhanced background gradients */}
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-br from-primary/30 via-accent/40 to-primary/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <div className="absolute top-10 right-1/4 w-64 h-64 bg-gradient-to-tr from-accent/40 to-primary/30 rounded-full blur-2xl opacity-40 animate-pulse delay-1000"></div>
              <div className="absolute -top-5 left-1/4 w-48 h-48 bg-gradient-to-bl from-primary/25 to-accent/35 rounded-full blur-xl opacity-50 animate-pulse delay-500"></div>
            </div>

            <div className="relative inline-flex items-center gap-3 mb-8">
              <div className="p-4 rounded-3xl bg-gradient-to-br from-primary/20 via-accent/30 to-primary/10 backdrop-blur-md shadow-2xl border border-primary/20">
                <Rocket className="w-10 h-10 text-primary animate-bounce drop-shadow-lg" />
              </div>
              <div className="space-y-2">
                <h1 className="text-5xl lg:text-7xl bg-gradient-to-r from-primary via-primary/90 via-accent/80 to-primary/70 bg-clip-text text-transparent drop-shadow-sm">
                  AI Project Hub
                </h1>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-primary/10 to-accent/15 backdrop-blur-sm border border-primary/20">
                    <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                    <span>Discover</span>
                  </div>
                  <div className="w-1 h-1 rounded-full bg-gradient-to-r from-primary to-accent animate-pulse"></div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-accent/10 to-primary/15 backdrop-blur-sm border border-accent/20">
                    <Users className="w-4 h-4 text-accent animate-pulse delay-300" />
                    <span>Contribute</span>
                  </div>
                  <div className="w-1 h-1 rounded-full bg-gradient-to-r from-accent to-primary animate-pulse delay-500"></div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-primary/10 to-accent/15 backdrop-blur-sm border border-primary/20">
                    <BookOpen className="w-4 h-4 text-primary animate-pulse delay-700" />
                    <span>Learn</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
                Explore cutting-edge AI projects from the{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-medium">
                  global community
                </span>
                . Find your next inspiration or contribute to{' '}
                <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent font-medium">
                  groundbreaking research
                </span>
                .
              </p>

              {/* Enhanced CTA Button */}
              <div className="mb-12">
                <button className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-primary via-primary/90 to-accent text-primary-foreground shadow-2xl hover:shadow-primary/25 transition-all duration-500 hover:scale-105 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-accent/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <div className="relative flex items-center gap-3 text-lg font-medium">
                    <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                    Explore Community
                    <Target className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </button>
              </div>
            </div>

            {/* Enhanced Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
              <div className="group p-6 rounded-2xl bg-gradient-to-br from-card via-card/95 to-primary/5 border border-border/50 backdrop-blur-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 hover:scale-105 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative">
                  <div className="text-4xl mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{mockProjects.length}</div>
                  <div className="text-sm text-muted-foreground flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent animate-pulse"></div>
                    Active Projects
                  </div>
                </div>
              </div>
              <div className="group p-6 rounded-2xl bg-gradient-to-br from-card via-card/95 to-accent/5 border border-border/50 backdrop-blur-sm hover:shadow-xl hover:shadow-accent/10 transition-all duration-500 hover:scale-105 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative">
                  <div className="text-4xl mb-2 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">{featuredProjects.length}</div>
                  <div className="text-sm text-muted-foreground flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-accent to-primary animate-pulse"></div>
                    Featured Showcases
                  </div>
                </div>
              </div>
              <div className="group p-6 rounded-2xl bg-gradient-to-br from-card via-card/95 to-primary/5 border border-border/50 backdrop-blur-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 hover:scale-105 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative">
                  <div className="text-4xl mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{helpWantedProjects.length}</div>
                  <div className="text-sm text-muted-foreground flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-destructive to-destructive/80 animate-pulse"></div>
                    Seeking Contributors
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-8 right-8 w-4 h-4 bg-gradient-to-r from-primary to-accent rounded-full animate-bounce delay-1000 opacity-60"></div>
            <div className="absolute top-16 -left-4 w-3 h-3 bg-gradient-to-r from-accent to-primary rounded-full animate-bounce delay-2000 opacity-40"></div>
            <div className="absolute bottom-8 right-16 w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full animate-bounce delay-3000 opacity-50"></div>
          </div>

          {/* Enhanced Search and Filters */}
          <Card className="mb-8 border-0 bg-gradient-to-br from-card via-card/95 to-muted/20 shadow-lg backdrop-blur-sm">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="lg:col-span-2">
                  <div className="relative group">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input
                      placeholder="Search projects, technologies, or keywords..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-12 bg-background/50 border-border/50 focus:bg-background focus:border-primary/50 transition-all duration-300"
                    />
                  </div>
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="h-12 bg-background/50 border-border/50 focus:border-primary/50 transition-all">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category.value} value={category.value}>
                        <div className="flex items-center gap-2">
                          {category.icon}
                          {category.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger className="h-12 bg-background/50 border-border/50 focus:border-primary/50 transition-all">
                    <SelectValue placeholder="Difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="h-12 bg-background/50 border-border/50 focus:border-primary/50 transition-all">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="stars">Most Stars</SelectItem>
                    <SelectItem value="recent">Recently Updated</SelectItem>
                    <SelectItem value="views">Most Viewed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Tabs */}
          <Tabs defaultValue="all-projects" className="space-y-8">
            <div className="relative">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/10 to-primary/5 rounded-2xl blur-xl"></div>

              <TabsList className="relative grid w-full grid-cols-3 h-16 p-2 bg-gradient-to-r from-card/80 via-card to-card/80 backdrop-blur-lg border border-border/50 shadow-xl rounded-2xl overflow-hidden">
                {/* Animated background indicator */}
                <div className="absolute inset-y-2 left-2 w-[calc(33.333%-4px)] bg-gradient-to-r from-primary to-primary/80 rounded-xl transition-transform duration-500 ease-out opacity-0 data-[state=active]:opacity-100"
                  style={{
                    transform: 'translateX(0%)',
                  }}
                ></div>

                <TabsTrigger
                  value="all-projects"
                  className="relative h-12 px-6 z-10 data-[state=active]:bg-transparent data-[state=active]:text-primary-foreground transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 group-data-[state=active]:from-primary-foreground/20 group-data-[state=active]:to-primary-foreground/30 transition-all duration-300">
                      <Target className="w-4 h-4 group-data-[state=active]:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-medium">All Projects</div>
                      <div className="text-xs opacity-70 group-data-[state=active]:opacity-90">
                        <span className="inline-flex items-center justify-center min-w-[1.5rem] h-6 px-2 text-xs bg-gradient-to-r from-primary/10 to-accent/10 group-data-[state=active]:from-primary-foreground/20 group-data-[state=active]:to-primary-foreground/20 rounded-full transition-all duration-300">
                          {sortedProjects.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </TabsTrigger>

                <TabsTrigger
                  value="featured"
                  className="relative h-12 px-6 z-10 data-[state=active]:bg-transparent data-[state=active]:text-primary-foreground transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 group-data-[state=active]:from-primary-foreground/20 group-data-[state=active]:to-primary-foreground/30 transition-all duration-300 relative">
                      <Award className="w-4 h-4 group-data-[state=active]:scale-110 transition-transform duration-300" />
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-medium">Featured</div>
                      <div className="text-xs opacity-70 group-data-[state=active]:opacity-90">
                        <span className="inline-flex items-center justify-center min-w-[1.5rem] h-6 px-2 text-xs bg-gradient-to-r from-primary/10 to-accent/10 group-data-[state=active]:from-primary-foreground/20 group-data-[state=active]:to-primary-foreground/20 rounded-full transition-all duration-300">
                          {featuredProjects.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </TabsTrigger>

                <TabsTrigger
                  value="help-wanted"
                  className="relative h-12 px-6 z-10 data-[state=active]:bg-transparent data-[state=active]:text-destructive-foreground transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-lg bg-gradient-to-br from-destructive/20 to-destructive/30 group-data-[state=active]:from-destructive-foreground/20 group-data-[state=active]:to-destructive-foreground/30 transition-all duration-300 relative">
                      <HelpCircle className="w-4 h-4 group-data-[state=active]:scale-110 transition-transform duration-300" />
                      <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-gradient-to-r from-red-400 to-red-600 rounded-full animate-bounce"></div>
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-medium">Help Wanted</div>
                      <div className="text-xs opacity-70 group-data-[state=active]:opacity-90">
                        <span className="inline-flex items-center justify-center min-w-[1.5rem] h-6 px-2 text-xs bg-gradient-to-r from-destructive/10 to-destructive/20 group-data-[state=active]:from-destructive-foreground/20 group-data-[state=active]:to-destructive-foreground/20 rounded-full transition-all duration-300">
                          {helpWantedProjects.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </TabsTrigger>
              </TabsList>

              {/* Decorative elements */}
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-full"></div>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent rounded-full"></div>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}