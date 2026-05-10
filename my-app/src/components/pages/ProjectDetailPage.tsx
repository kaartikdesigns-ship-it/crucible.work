import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { Input } from '../ui/input';
import { Separator } from '../ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import {
  ArrowLeft,
  Star,
  GitFork,
  Eye,

  ExternalLink,
  Calendar,
  Users,
  MessageCircle,
  ThumbsUp,
  Download,
  Share2,
  Flag,
  Code,
  FileText,
  Book,
  HelpCircle,
  CheckCircle,
  AlertCircle,
  Clock,
  Award,
  Heart
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useAuth } from '../AuthProvider';

interface ProjectDetail {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  author: {
    name: string;
    username: string;
    avatar: string;
    title: string;
    verified?: boolean;
  };
  contributors: Array<{
    name: string;
    username: string;
    avatar: string;
    contributions: number;
  }>;
  stats: {
    stars: number;
    forks: number;
    views: number;
    downloads: number;
    issues: number;
    pullRequests: number;
  };
  lastUpdated: string;
  createdAt: string;
  tags: string[];
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  status: 'active' | 'help-wanted' | 'completed';
  githubUrl: string;
  demoUrl?: string;
  docsUrl?: string;
  license: string;
  requirements: string[];
  roadmap: Array<{
    title: string;
    description: string;
    status: 'completed' | 'in-progress' | 'planned';
    priority: 'high' | 'medium' | 'low';
  }>;
  featured?: boolean;
}

interface Discussion {
  id: string;
  type: 'question' | 'suggestion' | 'issue' | 'general';
  title: string;
  content: string;
  author: {
    name: string;
    username: string;
    avatar: string;
  };
  timestamp: string;
  likes: number;
  replies: Array<{
    id: string;
    content: string;
    author: {
      name: string;
      username: string;
      avatar: string;
    };
    timestamp: string;
    likes: number;
  }>;
  resolved?: boolean;
}

const mockProject: ProjectDetail = {
  id: '1',
  title: 'Real-time Object Detection with YOLO',
  description: 'A comprehensive implementation of YOLOv8 for real-time object detection with web interface and mobile deployment support.',
  longDescription: `This project provides a complete implementation of YOLOv8 for real-time object detection, featuring a modern web interface, mobile deployment capabilities, and comprehensive documentation. The system supports multiple detection models, custom training pipelines, and various deployment options including Docker containers and cloud platforms.

Key features include:
- Real-time object detection with YOLOv8
- Web-based inference interface
- Mobile app deployment (iOS/Android)
- Custom model training pipeline
- Docker containerization
- Cloud deployment ready
- Comprehensive API documentation
- Performance benchmarking tools`,
  author: {
    name: 'Alex Chen',
    username: 'alexchen_ai',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    title: 'Computer Vision Engineer at TechCorp',
    verified: true
  },
  contributors: [
    {
      name: 'Sarah Kim',
      username: 'sarah_cv',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9c19b00?w=400',
      contributions: 45
    },
    {
      name: 'Mike Johnson',
      username: 'mike_dev',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      contributions: 23
    },
    {
      name: 'Lisa Wang',
      username: 'lisa_ml',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      contributions: 18
    }
  ],
  stats: {
    stars: 1247,
    forks: 312,
    views: 8945,
    downloads: 3456,
    issues: 12,
    pullRequests: 8
  },
  lastUpdated: '2 days ago',
  createdAt: '6 months ago',
  tags: ['YOLO', 'Object Detection', 'Computer Vision', 'PyTorch', 'React', 'Mobile', 'Docker'],
  category: 'computer-vision',
  difficulty: 'intermediate',
  status: 'active',
  githubUrl: '#',
  demoUrl: '#',
  docsUrl: '#',
  license: 'MIT',
  requirements: ['Python 3.8+', 'PyTorch 1.12+', 'OpenCV 4.5+', 'Node.js 16+', 'Docker (optional)'],
  roadmap: [
    {
      title: 'YOLOv9 Integration',
      description: 'Add support for the latest YOLOv9 model with improved accuracy',
      status: 'in-progress',
      priority: 'high'
    },
    {
      title: 'Edge Device Optimization',
      description: 'Optimize models for edge devices like Raspberry Pi and Jetson Nano',
      status: 'planned',
      priority: 'medium'
    },
    {
      title: 'Multi-camera Support',
      description: 'Enable simultaneous detection from multiple camera sources',
      status: 'planned',
      priority: 'low'
    },
    {
      title: 'Real-time Tracking',
      description: 'Implement object tracking across video frames',
      status: 'completed',
      priority: 'high'
    }
  ],
  featured: true
};

const mockDiscussions: Discussion[] = [
  {
    id: '1',
    type: 'question',
    title: 'How to improve detection accuracy for small objects?',
    content: 'I\'m using this implementation for detecting small objects in satellite imagery, but the accuracy is lower than expected. Any suggestions for improving performance?',
    author: {
      name: 'Roberto Silva',
      username: 'roberto_geo',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400'
    },
    timestamp: '2 hours ago',
    likes: 5,
    replies: [
      {
        id: '1-1',
        content: 'Try adjusting the confidence threshold and using data augmentation techniques like mosaic augmentation. Also, consider using a higher resolution input image.',
        author: {
          name: 'Alex Chen',
          username: 'alexchen_ai',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400'
        },
        timestamp: '1 hour ago',
        likes: 8
      }
    ],
    resolved: false
  },
  {
    id: '2',
    type: 'suggestion',
    title: 'Add support for custom training datasets',
    content: 'It would be great to have a built-in tool for preparing and training on custom datasets. This could include automatic annotation tools and data validation.',
    author: {
      name: 'Maria Lopez',
      username: 'maria_datasets',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400'
    },
    timestamp: '1 day ago',
    likes: 12,
    replies: [
      {
        id: '2-1',
        content: 'Great suggestion! I\'m actually working on this feature. Should be ready in the next release.',
        author: {
          name: 'Alex Chen',
          username: 'alexchen_ai',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400'
        },
        timestamp: '1 day ago',
        likes: 15
      }
    ],
    resolved: false
  },
  {
    id: '3',
    type: 'issue',
    title: 'Memory leak in video processing mode',
    content: 'When processing long videos, memory usage keeps increasing and eventually causes the application to crash. This happens on both CPU and GPU modes.',
    author: {
      name: 'David Park',
      username: 'david_debug',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
    },
    timestamp: '3 days ago',
    likes: 3,
    replies: [
      {
        id: '3-1',
        content: 'Thanks for reporting this! I\'ve identified the issue and will push a fix today. It\'s related to OpenCV frame buffer management.',
        author: {
          name: 'Sarah Kim',
          username: 'sarah_cv',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9c19b00?w=400'
        },
        timestamp: '2 days ago',
        likes: 7
      }
    ],
    resolved: true
  }
];

interface ProjectDetailPageProps {
  projectId?: string;
  onBack: () => void;
}

export default function ProjectDetailPage({ projectId, onBack }: ProjectDetailPageProps) {
  const [isStarred, setIsStarred] = useState(false);
  const [newDiscussion, setNewDiscussion] = useState('');
  const [discussionTitle, setDiscussionTitle] = useState('');
  const [discussionType, setDiscussionType] = useState<'question' | 'suggestion' | 'issue' | 'general'>('question');
  const [discussions, setDiscussions] = useState(mockDiscussions);
  const { user } = useAuth();

  const project = mockProject; // In real app, fetch by projectId

  const handleStarProject = () => {
    setIsStarred(!isStarred);
  };

  const handleCreateDiscussion = () => {
    if (!discussionTitle.trim() || !newDiscussion.trim()) return;

    const discussion: Discussion = {
      id: Date.now().toString(),
      type: discussionType,
      title: discussionTitle,
      content: newDiscussion,
      author: {
        name: user?.name || 'Your Name',
        username: user?.username || 'your_username',
        avatar: user?.avatar || ''
      },
      timestamp: 'now',
      likes: 0,
      replies: []
    };

    setDiscussions([discussion, ...discussions]);
    setDiscussionTitle('');
    setNewDiscussion('');
  };

  const getDiscussionTypeIcon = (type: string) => {
    switch (type) {
      case 'question': return <HelpCircle className="w-4 h-4 text-blue-500" />;
      case 'suggestion': return <Award className="w-4 h-4 text-green-500" />;
      case 'issue': return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'general': return <MessageCircle className="w-4 h-4 text-purple-500" />;
      default: return <MessageCircle className="w-4 h-4" />;
    }
  };

  const getRoadmapStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'in-progress': return <Clock className="w-4 h-4 text-blue-500" />;
      case 'planned': return <Circle className="w-4 h-4 text-gray-400" />;
      default: return <Circle className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20';
      case 'low': return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" onClick={onBack} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Project Header */}
            <Card>
              <CardContent className="p-8">
                <div className="space-y-6">
                  {/* Title and Author */}
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <h1 className="text-3xl font-bold">{project.title}</h1>
                      {project.featured && (
                        <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar>
                        <AvatarImage src={project.author.avatar} />
                        <AvatarFallback>
                          {project.author.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{project.author.name}</span>
                          {project.author.verified && (
                            <Badge variant="secondary" className="text-xs">Verified</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{project.author.title}</p>
                      </div>
                    </div>
                    <p className="text-lg text-muted-foreground">{project.description}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <Button onClick={handleStarProject} variant={isStarred ? 'default' : 'outline'}>
                      <Star className={`w-4 h-4 mr-2 ${isStarred ? 'fill-current' : ''}`} />
                      {isStarred ? 'Starred' : 'Star'} ({project.stats.stars})
                    </Button>
                    <Button variant="outline">
                      <GitFork className="w-4 h-4 mr-2" />
                      Fork ({project.stats.forks})
                    </Button>
                    <Button variant="outline">

                      GitHub
                    </Button>
                    {project.demoUrl && (
                      <Button variant="outline">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </Button>
                    )}
                    <Button variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, index) => (
                      <Badge key={index} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
                <TabsTrigger value="contributors">Contributors</TabsTrigger>
                <TabsTrigger value="discussions">Discussions</TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <Card>
                  <CardHeader>
                    <CardTitle>About this project</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="prose prose-sm max-w-none dark:prose-invert">
                      <p className="whitespace-pre-line">{project.longDescription}</p>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="font-medium mb-3">Requirements</h4>
                      <ul className="space-y-2">
                        {project.requirements.map((req, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold">{project.stats.downloads}</div>
                        <div className="text-sm text-muted-foreground">Downloads</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{project.stats.issues}</div>
                        <div className="text-sm text-muted-foreground">Open Issues</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{project.stats.pullRequests}</div>
                        <div className="text-sm text-muted-foreground">Pull Requests</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{project.contributors.length}</div>
                        <div className="text-sm text-muted-foreground">Contributors</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="roadmap">
                <Card>
                  <CardHeader>
                    <CardTitle>Project Roadmap</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {project.roadmap.map((item, index) => (
                        <div key={index} className="flex items-start gap-4 p-4 border rounded-lg">
                          {getRoadmapStatusIcon(item.status)}
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-medium">{item.title}</h4>
                              <Badge className={`text-xs ${getPriorityColor(item.priority)}`}>
                                {item.priority}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {item.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="contributors">
                <Card>
                  <CardHeader>
                    <CardTitle>Contributors ({project.contributors.length})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {project.contributors.map((contributor, index) => (
                        <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                          <Avatar>
                            <AvatarImage src={contributor.avatar} />
                            <AvatarFallback>
                              {contributor.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h4 className="font-medium">{contributor.name}</h4>
                            <p className="text-sm text-muted-foreground">@{contributor.username}</p>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">{contributor.contributions}</div>
                            <div className="text-sm text-muted-foreground">contributions</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="discussions">
                <div className="space-y-6">
                  {/* Create Discussion */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Start a Discussion</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex gap-2">
                        <Button
                          variant={discussionType === 'question' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setDiscussionType('question')}
                        >
                          <HelpCircle className="w-4 h-4 mr-1" />
                          Question
                        </Button>
                        <Button
                          variant={discussionType === 'suggestion' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setDiscussionType('suggestion')}
                        >
                          <Award className="w-4 h-4 mr-1" />
                          Suggestion
                        </Button>
                        <Button
                          variant={discussionType === 'issue' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setDiscussionType('issue')}
                        >
                          <AlertCircle className="w-4 h-4 mr-1" />
                          Issue
                        </Button>
                        <Button
                          variant={discussionType === 'general' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setDiscussionType('general')}
                        >
                          <MessageCircle className="w-4 h-4 mr-1" />
                          General
                        </Button>
                      </div>
                      <Input
                        placeholder="Discussion title..."
                        value={discussionTitle}
                        onChange={(e) => setDiscussionTitle(e.target.value)}
                      />
                      <Textarea
                        placeholder="Start a discussion about this project..."
                        value={newDiscussion}
                        onChange={(e) => setNewDiscussion(e.target.value)}
                        className="min-h-[100px]"
                      />
                      <Button onClick={handleCreateDiscussion} disabled={!discussionTitle.trim() || !newDiscussion.trim()}>
                        Post Discussion
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Discussions List */}
                  <div className="space-y-4">
                    {discussions.map((discussion) => (
                      <Card key={discussion.id}>
                        <CardContent className="p-6">
                          <div className="space-y-4">
                            {/* Discussion Header */}
                            <div className="flex items-start gap-3">
                              <Avatar className="w-8 h-8">
                                <AvatarImage src={discussion.author.avatar} />
                                <AvatarFallback className="text-xs">
                                  {discussion.author.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  {getDiscussionTypeIcon(discussion.type)}
                                  <h4 className="font-medium">{discussion.title}</h4>
                                  {discussion.resolved && (
                                    <Badge variant="outline" className="text-xs text-green-600">
                                      <CheckCircle className="w-3 h-3 mr-1" />
                                      Resolved
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  by {discussion.author.name} • {discussion.timestamp}
                                </p>
                              </div>
                            </div>

                            {/* Discussion Content */}
                            <p className="text-sm">{discussion.content}</p>

                            {/* Discussion Actions */}
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <Button variant="ghost" size="sm">
                                <ThumbsUp className="w-4 h-4 mr-1" />
                                {discussion.likes}
                              </Button>
                              <Button variant="ghost" size="sm">
                                <MessageCircle className="w-4 h-4 mr-1" />
                                {discussion.replies.length} replies
                              </Button>
                            </div>

                            {/* Replies */}
                            {discussion.replies.length > 0 && (
                              <div className="border-l-2 border-muted pl-4 space-y-3">
                                {discussion.replies.map((reply) => (
                                  <div key={reply.id} className="flex gap-3">
                                    <Avatar className="w-6 h-6">
                                      <AvatarImage src={reply.author.avatar} />
                                      <AvatarFallback className="text-xs">
                                        {reply.author.name.split(' ').map(n => n[0]).join('')}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-1">
                                        <span className="font-medium text-sm">{reply.author.name}</span>
                                        <span className="text-xs text-muted-foreground">{reply.timestamp}</span>
                                      </div>
                                      <p className="text-sm">{reply.content}</p>
                                      <Button variant="ghost" size="sm" className="mt-1 p-0 h-auto">
                                        <ThumbsUp className="w-3 h-3 mr-1" />
                                        {reply.likes}
                                      </Button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Info */}
            <Card>
              <CardHeader>
                <CardTitle>Project Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Created</div>
                    <div>{project.createdAt}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Updated</div>
                    <div>{project.lastUpdated}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">License</div>
                    <div>{project.license}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Category</div>
                    <div className="capitalize">{project.category.replace('-', ' ')}</div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Difficulty</span>
                    <Badge className={getPriorityColor(project.difficulty)}>
                      {project.difficulty}
                    </Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Status</span>
                    <Badge variant={project.status === 'help-wanted' ? 'destructive' : 'default'}>
                      {project.status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" size="sm">

                </Button>
                {project.demoUrl && (
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                )}
                {project.docsUrl && (
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Book className="w-4 h-4 mr-2" />
                    Documentation
                  </Button>
                )}
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Flag className="w-4 h-4 mr-2" />
                  Report Issue
                </Button>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold">{project.stats.stars}</div>
                    <div className="text-xs text-muted-foreground">Stars</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{project.stats.forks}</div>
                    <div className="text-xs text-muted-foreground">Forks</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{project.stats.views}</div>
                    <div className="text-xs text-muted-foreground">Views</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{project.stats.downloads}</div>
                    <div className="text-xs text-muted-foreground">Downloads</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper component for unfilled circle icon
function Circle({ className }: { className: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="10" strokeWidth="2" />
    </svg>
  );
}