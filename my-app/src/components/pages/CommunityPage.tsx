import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import {
  Heart,
  MessageCircle,
  Share2,
  TrendingUp,
  Award,
  Code,
  Video,
  Image as ImageIcon,
  FileText,

  ExternalLink,
  Calendar,
  Users,
  Trophy,
  Target,
  BookOpen
} from 'lucide-react';
import { useAuth } from '../AuthProvider';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Post {
  id: string;
  author: {
    name: string;
    username: string;
    avatar: string;
    title: string;
    verified?: boolean;
  };
  content: string;
  type: 'achievement' | 'project' | 'article' | 'discussion';
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  tags: string[];
  attachments?: {
    type: 'image' | 'github' | 'kaggle' | 'link';
    url: string;
    title?: string;
    description?: string;
  }[];
}

const mockPosts: Post[] = [
  {
    id: '1',
    author: {
      name: 'Dr. Sarah Chen',
      username: 'sarah_ai_researcher',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9c19b00?w=400',
      title: 'AI Research Scientist at DeepMind',
      verified: true
    },
    content: '🎉 Excited to share that our paper on "Efficient Neural Architecture Search" has been accepted at NeurIPS 2024! This work reduces search time by 80% while maintaining state-of-the-art performance. Special thanks to my incredible team!',
    type: 'achievement',
    timestamp: '2 hours ago',
    likes: 127,
    comments: 23,
    shares: 15,
    isLiked: false,
    tags: ['NeurIPS', 'Neural Architecture Search', 'Research'],
    attachments: [{
      type: 'link',
      url: '#',
      title: 'Efficient Neural Architecture Search for Real-Time Applications',
      description: 'A novel approach to automate neural network design with improved efficiency'
    }]
  },
  {
    id: '2',
    author: {
      name: 'Alex Kumar',
      username: 'alex_kaggle_master',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      title: 'Kaggle Grandmaster | ML Engineer',
      verified: true
    },
    content: 'Just achieved my 5th Kaggle Gold medal! 🥇 This competition on "Predict Customer Lifetime Value" was particularly challenging. Sharing my solution notebook and key insights that helped me reach the top 1%.',
    type: 'achievement',
    timestamp: '5 hours ago',
    likes: 89,
    comments: 18,
    shares: 12,
    isLiked: true,
    tags: ['Kaggle', 'Customer Analytics', 'Gold Medal'],
    attachments: [{
      type: 'kaggle',
      url: '#',
      title: 'Customer Lifetime Value Prediction - Gold Medal Solution',
      description: 'Complete notebook with feature engineering and ensemble methods'
    }]
  },
  {
    id: '3',
    author: {
      name: 'Maya Patel',
      username: 'maya_opensource_dev',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      title: 'Open Source Developer | AI Ethics Advocate'
    },
    content: 'Released v2.0 of our open-source bias detection library! 🚀 New features include: multilingual support, real-time monitoring, and integration with popular ML frameworks. Would love your feedback and contributions!',
    type: 'project',
    timestamp: '1 day ago',
    likes: 156,
    comments: 34,
    shares: 28,
    isLiked: false,
    tags: ['Open Source', 'AI Ethics', 'Bias Detection', 'Python'],
    attachments: [{
      type: 'github',
      url: '#',
      title: 'bias-detector-ml',
      description: 'A comprehensive library for detecting and mitigating bias in ML models'
    }]
  },
  {
    id: '4',
    author: {
      name: 'Prof. David Chen',
      username: 'prof_david_ai',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      title: 'Professor of AI | Stanford University'
    },
    content: 'Interesting discussion on the future of multimodal AI systems. What are your thoughts on the biggest challenges we\'ll face in the next 5 years? I believe data efficiency and cross-modal reasoning will be key areas to focus on.',
    type: 'discussion',
    timestamp: '2 days ago',
    likes: 203,
    comments: 67,
    shares: 41,
    isLiked: true,
    tags: ['Multimodal AI', 'Future of AI', 'Research Discussion'],
    attachments: []
  }
];

const trendingTopics = [
  { name: 'NeurIPS 2024', posts: 1247 },
  { name: 'Transformer Architecture', posts: 892 },
  { name: 'Computer Vision', posts: 756 },
  { name: 'LLMs', posts: 634 },
  { name: 'Kaggle Competitions', posts: 523 },
  { name: 'Open Source AI', posts: 445 }
];

const suggestedUsers = [
  {
    name: 'Dr. Lisa Wang',
    username: 'lisa_vision_expert',
    title: 'Computer Vision Lead at Tesla',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
    followers: '12.5K'
  },
  {
    name: 'Roberto Silva',
    username: 'roberto_nlp_guru',
    title: 'NLP Researcher at Google',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    followers: '8.7K'
  },
  {
    name: 'Dr. Elena Rodriguez',
    username: 'elena_robotics_ai',
    title: 'Robotics AI Engineer',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
    followers: '6.3K'
  }
];

export default function CommunityPage() {
  const [postContent, setPostContent] = useState('');
  const [selectedPostType, setSelectedPostType] = useState<'achievement' | 'project' | 'article' | 'discussion'>('discussion');
  const [posts, setPosts] = useState(mockPosts);
  const { user } = useAuth();

  const handleCreatePost = () => {
    if (!postContent.trim()) return;

    const newPost: Post = {
      id: Date.now().toString(),
      author: {
        name: user?.name || 'Your Name',
        username: user?.username || 'your_username',
        avatar: user?.avatar || '',
        title: user?.title || 'AI Enthusiast'
      },
      content: postContent,
      type: selectedPostType,
      timestamp: 'now',
      likes: 0,
      comments: 0,
      shares: 0,
      isLiked: false,
      tags: [],
      attachments: []
    };

    setPosts([newPost, ...posts]);
    setPostContent('');
  };

  const handleLikePost = (postId: string) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1
        }
        : post
    ));
  };

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'achievement': return <Trophy className="w-4 h-4 text-yellow-500" />;
      case 'project': return <Code className="w-4 h-4 text-blue-500" />;
      case 'article': return <BookOpen className="w-4 h-4 text-green-500" />;
      case 'discussion': return <MessageCircle className="w-4 h-4 text-purple-500" />;
      default: return <MessageCircle className="w-4 h-4" />;
    }
  };

  const getAttachmentIcon = (type: string) => {
    switch (type) {

      case 'kaggle': return <Award className="w-4 h-4" />;
      case 'link': return <ExternalLink className="w-4 h-4" />;
      case 'image': return <ImageIcon className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - User Profile Summary */}
          <div className="lg:col-span-1">
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center">
                  <Avatar className="w-20 h-20 mb-4">
                    <AvatarImage src={user?.avatar} />
                    <AvatarFallback className="text-lg">
                      {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="font-medium mb-1">{user?.name || 'Your Name'}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {user?.title || 'AI Enthusiast'}
                  </p>
                  <div className="grid grid-cols-3 gap-4 w-full text-center">
                    <div>
                      <div className="text-lg font-medium">12</div>
                      <div className="text-xs text-muted-foreground">Posts</div>
                    </div>
                    <div>
                      <div className="text-lg font-medium">1.2K</div>
                      <div className="text-xs text-muted-foreground">Followers</div>
                    </div>
                    <div>
                      <div className="text-lg font-medium">890</div>
                      <div className="text-xs text-muted-foreground">Following</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader className="pb-3">
                <h3 className="font-medium">Quick Stats</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm">5 Kaggle Medals</span>
                </div>

                <div className="flex items-center gap-3">
                  <Target className="w-4 h-4 text-green-500" />
                  <span className="text-sm">98% Profile Completion</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {/* Create Post */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <Avatar>
                    <AvatarImage src={user?.avatar} />
                    <AvatarFallback>
                      {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-4">
                    <Textarea
                      placeholder="Share your latest achievement, project, or start a discussion..."
                      value={postContent}
                      onChange={(e) => setPostContent(e.target.value)}
                      className="min-h-[100px] resize-none"
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <Button
                          variant={selectedPostType === 'achievement' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedPostType('achievement')}
                        >
                          <Trophy className="w-4 h-4 mr-1" />
                          Achievement
                        </Button>
                        <Button
                          variant={selectedPostType === 'project' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedPostType('project')}
                        >
                          <Code className="w-4 h-4 mr-1" />
                          Project
                        </Button>
                        <Button
                          variant={selectedPostType === 'discussion' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedPostType('discussion')}
                        >
                          <MessageCircle className="w-4 h-4 mr-1" />
                          Discussion
                        </Button>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <ImageIcon className="w-4 h-4 mr-1" />
                          Photo
                        </Button>
                        <Button
                          onClick={handleCreatePost}
                          disabled={!postContent.trim()}
                        >
                          Post
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Posts Feed */}
            <div className="space-y-6">
              {posts.map((post) => (
                <Card key={post.id}>
                  <CardContent className="p-6">
                    {/* Post Header */}
                    <div className="flex items-start gap-3 mb-4">
                      <Avatar>
                        <AvatarImage src={post.author.avatar} />
                        <AvatarFallback>
                          {post.author.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{post.author.name}</h4>
                          {post.author.verified && (
                            <Badge variant="secondary" className="text-xs">
                              Verified
                            </Badge>
                          )}
                          {getPostTypeIcon(post.type)}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {post.author.title} • {post.timestamp}
                        </p>
                      </div>
                    </div>

                    {/* Post Content */}
                    <div className="mb-4">
                      <p className="text-sm leading-relaxed mb-3">{post.content}</p>

                      {/* Tags */}
                      {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {post.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                      )}

                      {/* Attachments */}
                      {post.attachments && post.attachments.length > 0 && (
                        <div className="space-y-2">
                          {post.attachments.map((attachment, index) => (
                            <Card key={index} className="border border-border/50">
                              <CardContent className="p-4">
                                <div className="flex items-start gap-3">
                                  <div className="p-2 rounded-lg bg-muted">
                                    {getAttachmentIcon(attachment.type)}
                                  </div>
                                  <div className="flex-1">
                                    <h5 className="font-medium text-sm mb-1">
                                      {attachment.title}
                                    </h5>
                                    <p className="text-xs text-muted-foreground">
                                      {attachment.description}
                                    </p>
                                  </div>
                                  <Button variant="ghost" size="sm">
                                    <ExternalLink className="w-4 h-4" />
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      )}
                    </div>

                    <Separator className="mb-4" />

                    {/* Post Actions */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex gap-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleLikePost(post.id)}
                          className={post.isLiked ? 'text-red-500' : ''}
                        >
                          <Heart className={`w-4 h-4 mr-1 ${post.isLiked ? 'fill-current' : ''}`} />
                          {post.likes}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MessageCircle className="w-4 h-4 mr-1" />
                          {post.comments}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share2 className="w-4 h-4 mr-1" />
                          {post.shares}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-1">
            {/* Trending Topics */}
            <Card className="mb-6">
              <CardHeader className="pb-3">
                <h3 className="font-medium flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Trending Topics
                </h3>
              </CardHeader>
              <CardContent className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div>
                      <div className="font-medium text-sm">#{topic.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {topic.posts} posts
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Suggested Users */}
            <Card>
              <CardHeader className="pb-3">
                <h3 className="font-medium flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Suggested to Follow
                </h3>
              </CardHeader>
              <CardContent className="space-y-4">
                {suggestedUsers.map((suggestedUser, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={suggestedUser.avatar} />
                      <AvatarFallback>
                        {suggestedUser.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="font-medium text-sm">{suggestedUser.name}</div>
                      <div className="text-xs text-muted-foreground truncate">
                        {suggestedUser.title}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Follow
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}