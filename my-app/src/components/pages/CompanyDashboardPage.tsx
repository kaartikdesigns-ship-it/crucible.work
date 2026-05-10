import { useState } from "react";
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import {
  Plus,
  Search,
  Users,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  Star,
  TrendingUp,
  Calendar,
  MapPin,
  Briefcase,
  DollarSign,
  MessageSquare,
  Filter,
  Download,
  MoreHorizontal,
  Edit,
  Trash2,
  Building,
  Target,
  Zap
} from 'lucide-react';

interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  salary: string;
  posted: string;
  status: 'active' | 'paused' | 'closed';
  applicants: number;
  views: number;
  shortlisted: number;
}

interface Applicant {
  id: string;
  name: string;
  avatar: string;
  title: string;
  experience: string;
  skills: string[];
  appliedDate: string;
  status: 'new' | 'reviewed' | 'shortlisted' | 'rejected' | 'hired';
  matchScore: number;
  jobId: string;
}

const mockJobs: JobPosting[] = [
  {
    id: '1',
    title: 'Senior AI Engineer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: '$150k - $200k',
    posted: '2 days ago',
    status: 'active',
    applicants: 24,
    views: 156,
    shortlisted: 5
  },
  {
    id: '2',
    title: 'ML Research Scientist',
    department: 'R&D',
    location: 'Remote',
    type: 'full-time',
    salary: '$180k - $250k',
    posted: '1 week ago',
    status: 'active',
    applicants: 18,
    views: 203,
    shortlisted: 3
  },
  {
    id: '3',
    title: 'Data Scientist',
    department: 'Analytics',
    location: 'New York, NY',
    type: 'full-time',
    salary: '$120k - $160k',
    posted: '3 days ago',
    status: 'paused',
    applicants: 31,
    views: 89,
    shortlisted: 8
  }
];

const mockApplicants: Applicant[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    title: 'Senior ML Engineer',
    experience: '5 years',
    skills: ['PyTorch', 'TensorFlow', 'Python', 'AWS'],
    appliedDate: '2 hours ago',
    status: 'new',
    matchScore: 92,
    jobId: '1'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9c19b00?w=400',
    title: 'AI Research Scientist',
    experience: '7 years',
    skills: ['Research', 'Deep Learning', 'Computer Vision'],
    appliedDate: '1 day ago',
    status: 'shortlisted',
    matchScore: 88,
    jobId: '2'
  },
  {
    id: '3',
    name: 'David Kim',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    title: 'Data Scientist',
    experience: '4 years',
    skills: ['Python', 'SQL', 'Machine Learning', 'Statistics'],
    appliedDate: '3 days ago',
    status: 'reviewed',
    matchScore: 85,
    jobId: '3'
  }
];

interface CompanyDashboardPageProps {
  onNavigateToPostJob: () => void;
  onNavigateToTalentSearch: () => void;
}

export default function CompanyDashboardPage({ onNavigateToPostJob, onNavigateToTalentSearch }: CompanyDashboardPageProps) {
  const [selectedTab, setSelectedTab] = useState('overview');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">Active</Badge>;
      case 'paused':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">Paused</Badge>;
      case 'closed':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">Closed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getApplicantStatusBadge = (status: string) => {
    switch (status) {
      case 'new':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">New</Badge>;
      case 'reviewed':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400">Reviewed</Badge>;
      case 'shortlisted':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">Shortlisted</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">Rejected</Badge>;
      case 'hired':
        return <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400">Hired</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const totalApplicants = mockJobs.reduce((sum, job) => sum + job.applicants, 0);
  const totalViews = mockJobs.reduce((sum, job) => sum + job.views, 0);
  const activeJobs = mockJobs.filter(job => job.status === 'active').length;

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-background via-background/95 to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Company Dashboard
              </h1>
              <p className="text-muted-foreground">Manage your job postings and find the best talent</p>
            </div>
            <div className="flex gap-3">
              <Button onClick={onNavigateToTalentSearch} variant="outline" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                <Search className="w-4 h-4 mr-2" />
                Search Talent
              </Button>
              <Button onClick={onNavigateToPostJob} className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">
                <Plus className="w-4 h-4 mr-2" />
                Post New Job
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="border-0 bg-gradient-to-br from-card to-primary/5 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Active Jobs</p>
                    <p className="text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{activeJobs}</p>
                  </div>
                  <div className="p-3 rounded-full bg-gradient-to-br from-primary/10 to-accent/10">
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-card to-accent/5 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Applicants</p>
                    <p className="text-2xl bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">{totalApplicants}</p>
                  </div>
                  <div className="p-3 rounded-full bg-gradient-to-br from-accent/10 to-primary/10">
                    <Users className="w-5 h-5 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-card to-primary/5 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Views</p>
                    <p className="text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{totalViews}</p>
                  </div>
                  <div className="p-3 rounded-full bg-gradient-to-br from-primary/10 to-accent/10">
                    <Eye className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-card to-accent/5 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Response Rate</p>
                    <p className="text-2xl bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">73%</p>
                  </div>
                  <div className="p-3 rounded-full bg-gradient-to-br from-accent/10 to-primary/10">
                    <TrendingUp className="w-5 h-5 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 h-12 bg-gradient-to-r from-card/80 via-card to-card/80 backdrop-blur-lg border border-border/50 shadow-lg rounded-xl">
            <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground">
              <Target className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="jobs" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground">
              <Briefcase className="w-4 h-4 mr-2" />
              Job Postings
            </TabsTrigger>
            <TabsTrigger value="applicants" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground">
              <Users className="w-4 h-4 mr-2" />
              Applicants
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card className="border-0 bg-gradient-to-br from-card via-card/95 to-muted/20 shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-background to-muted/20">
                    <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                    <div>
                      <p className="text-sm">New application for Senior AI Engineer</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-background to-muted/20">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                    <div>
                      <p className="text-sm">Sarah Chen was shortlisted</p>
                      <p className="text-xs text-muted-foreground">1 day ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-background to-muted/20">
                    <div className="w-2 h-2 rounded-full bg-purple-500 mt-2"></div>
                    <div>
                      <p className="text-sm">ML Research Scientist job viewed 15 times</p>
                      <p className="text-xs text-muted-foreground">2 days ago</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Top Performing Jobs */}
              <Card className="border-0 bg-gradient-to-br from-card via-card/95 to-muted/20 shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    Top Performing Jobs
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockJobs.slice(0, 3).map((job) => (
                    <div key={job.id} className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-background to-muted/20">
                      <div>
                        <p className="font-medium">{job.title}</p>
                        <p className="text-sm text-muted-foreground">{job.applicants} applicants • {job.views} views</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-green-600 dark:text-green-400">
                          {Math.round((job.applicants / job.views) * 100)}% conversion
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="jobs" className="space-y-6">
            <Card className="border-0 bg-gradient-to-br from-card via-card/95 to-muted/20 shadow-lg backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Your Job Postings</CardTitle>
                  <Button onClick={onNavigateToPostJob} size="sm" className="bg-gradient-to-r from-primary to-accent">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Job
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockJobs.map((job) => (
                    <div key={job.id} className="p-4 rounded-lg border border-border/50 bg-gradient-to-r from-background to-muted/10 hover:shadow-md transition-all">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-medium mb-1">{job.title}</h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Building className="w-4 h-4" />
                              {job.department}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {job.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              {job.salary}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusBadge(job.status)}
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border/50">
                        <div className="text-center">
                          <p className="text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{job.applicants}</p>
                          <p className="text-xs text-muted-foreground">Applicants</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{job.views}</p>
                          <p className="text-xs text-muted-foreground">Views</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{job.shortlisted}</p>
                          <p className="text-xs text-muted-foreground">Shortlisted</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applicants" className="space-y-6">
            <Card className="border-0 bg-gradient-to-br from-card via-card/95 to-muted/20 shadow-lg backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Applicants</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockApplicants.map((applicant) => (
                    <div key={applicant.id} className="p-4 rounded-lg border border-border/50 bg-gradient-to-r from-background to-muted/10 hover:shadow-md transition-all">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <Avatar className="w-12 h-12 ring-2 ring-primary/20">
                            <AvatarImage src={applicant.avatar} />
                            <AvatarFallback>{applicant.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-medium mb-1">{applicant.name}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{applicant.title} • {applicant.experience}</p>
                            <div className="flex flex-wrap gap-1">
                              {applicant.skills.slice(0, 3).map((skill) => (
                                <Badge key={skill} variant="outline" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                              {applicant.skills.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{applicant.skills.length - 3}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm text-muted-foreground">Match:</span>
                            <div className="flex items-center gap-1">
                              <Progress value={applicant.matchScore} className="w-16 h-2" />
                              <span className="text-sm font-medium">{applicant.matchScore}%</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {getApplicantStatusBadge(applicant.status)}
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}