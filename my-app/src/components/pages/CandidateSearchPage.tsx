import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Slider } from '../ui/slider';
import { Progress } from '../ui/progress';
import {
  Search,
  Filter,
  Star,
  MapPin,
  Clock,
  Users,
  Eye,
  ArrowLeft,
  Download,
  BookmarkPlus,
  Send,
  ExternalLink,

  Award,
  Briefcase,
  GraduationCap,
  Code,
  Zap,
  Target,
  Crown,
  Sparkles
} from 'lucide-react';

interface Candidate {
  id: string;
  name: string;
  avatar: string;
  title: string;
  location: string;
  experience: string;
  skills: string[];
  projects: number;
  rating: number;
  availability: 'available' | 'open-to-offers' | 'not-available';
  lastActive: string;
  verified: boolean;
  premium: boolean;
  github?: string;
  linkedin?: string;
  portfolio?: string;
  matchScore: number;
  summary: string;
  education: string;
  currentCompany?: string;
  salaryExpectation?: string;
}

const mockCandidates: Candidate[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    title: 'Senior ML Engineer',
    location: 'San Francisco, CA',
    experience: '5 years',
    skills: ['PyTorch', 'TensorFlow', 'Python', 'AWS', 'Computer Vision', 'Deep Learning'],
    projects: 12,
    rating: 4.9,
    availability: 'open-to-offers',
    lastActive: '2 hours ago',
    verified: true,
    premium: true,
    github: 'https://github.com/alexrivera',
    linkedin: 'https://linkedin.com/in/alexrivera',
    portfolio: 'https://alexrivera.dev',
    matchScore: 95,
    summary: 'Passionate ML engineer with expertise in computer vision and deep learning. Led multiple successful AI projects at scale.',
    education: 'MS Computer Science, Stanford University',
    currentCompany: 'Google',
    salaryExpectation: '$180k - $220k'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9c19b00?w=400',
    title: 'AI Research Scientist',
    location: 'Boston, MA',
    experience: '7 years',
    skills: ['Research', 'Deep Learning', 'NLP', 'PyTorch', 'Mathematics', 'Publications'],
    projects: 8,
    rating: 5.0,
    availability: 'available',
    lastActive: '1 day ago',
    verified: true,
    premium: true,
    github: 'https://github.com/sarahchen',
    linkedin: 'https://linkedin.com/in/sarahchen',
    matchScore: 92,
    summary: 'Research scientist specializing in NLP and transformer architectures. Published 15+ papers in top-tier conferences.',
    education: 'PhD Machine Learning, MIT',
    currentCompany: 'OpenAI',
    salaryExpectation: '$200k - $280k'
  },
  {
    id: '3',
    name: 'David Kim',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    title: 'Data Scientist',
    location: 'Austin, TX',
    experience: '4 years',
    skills: ['Python', 'SQL', 'Machine Learning', 'Statistics', 'Tableau', 'MLOps'],
    projects: 15,
    rating: 4.7,
    availability: 'open-to-offers',
    lastActive: '3 hours ago',
    verified: true,
    premium: false,
    github: 'https://github.com/davidkim',
    linkedin: 'https://linkedin.com/in/davidkim',
    matchScore: 88,
    summary: 'Data scientist with strong background in statistical modeling and MLOps. Experience in building production ML systems.',
    education: 'BS Statistics, University of Texas',
    currentCompany: 'Netflix',
    salaryExpectation: '$140k - $170k'
  },
  {
    id: '4',
    name: 'Maria Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    title: 'ML Platform Engineer',
    location: 'Seattle, WA',
    experience: '6 years',
    skills: ['Kubernetes', 'MLOps', 'Python', 'Docker', 'Terraform', 'AWS'],
    projects: 10,
    rating: 4.8,
    availability: 'not-available',
    lastActive: '1 week ago',
    verified: true,
    premium: true,
    github: 'https://github.com/mariarodriguez',
    linkedin: 'https://linkedin.com/in/mariarodriguez',
    matchScore: 85,
    summary: 'Platform engineer focused on ML infrastructure and deployment. Built scalable ML platforms serving millions of users.',
    education: 'MS Software Engineering, Carnegie Mellon',
    currentCompany: 'Microsoft',
    salaryExpectation: '$160k - $200k'
  }
];

interface CandidateSearchPageProps {
  onNavigateToCompanyDashboard: () => void;
}

export default function CandidateSearchPage({ onNavigateToCompanyDashboard }: CandidateSearchPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedExperience, setSelectedExperience] = useState('all');
  const [selectedAvailability, setSelectedAvailability] = useState('all');
  const [salaryRange, setSalaryRange] = useState([100000, 300000]);
  const [showFilters, setShowFilters] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [premiumOnly, setPremiumOnly] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const availableSkills = [
    'Python', 'PyTorch', 'TensorFlow', 'Machine Learning', 'Deep Learning',
    'Computer Vision', 'NLP', 'AWS', 'Docker', 'Kubernetes', 'SQL', 'Research'
  ];

  const filteredCandidates = mockCandidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesLocation = selectedLocation === 'all' || candidate.location.includes(selectedLocation);
    const matchesExperience = selectedExperience === 'all' || candidate.experience.includes(selectedExperience);
    const matchesAvailability = selectedAvailability === 'all' || candidate.availability === selectedAvailability;
    const matchesVerified = !verifiedOnly || candidate.verified;
    const matchesPremium = !premiumOnly || candidate.premium;

    const matchesSkills = selectedSkills.length === 0 ||
      selectedSkills.some(skill => candidate.skills.includes(skill));

    return matchesSearch && matchesLocation && matchesExperience &&
      matchesAvailability && matchesVerified && matchesPremium && matchesSkills;
  });

  const getAvailabilityBadge = (availability: string) => {
    switch (availability) {
      case 'available':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">Available</Badge>;
      case 'open-to-offers':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">Open to Offers</Badge>;
      case 'not-available':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">Not Available</Badge>;
      default:
        return <Badge variant="secondary">{availability}</Badge>;
    }
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-background via-background/95 to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={onNavigateToCompanyDashboard}
            className="mb-4 hover:bg-primary/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>

          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-sm">
              <Search className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Candidate Search
              </h1>
              <p className="text-muted-foreground">Find and connect with top AI talent</p>
            </div>
            <div className="ml-auto">
              <Badge className="bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-800 dark:from-amber-900/20 dark:to-yellow-900/20 dark:text-amber-400 px-3 py-1">
                <Crown className="w-4 h-4 mr-1" />
                Premium Feature
              </Badge>
            </div>
          </div>

          {/* Search and Filters */}
          <Card className="border-0 bg-gradient-to-br from-card via-card/95 to-muted/20 shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex gap-4 mb-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, title, or skills..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="h-12 px-6"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </div>

              {showFilters && (
                <div className="space-y-4 pt-4 border-t border-border/50">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                      <SelectTrigger>
                        <SelectValue placeholder="Location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Locations</SelectItem>
                        <SelectItem value="San Francisco">San Francisco</SelectItem>
                        <SelectItem value="New York">New York</SelectItem>
                        <SelectItem value="Seattle">Seattle</SelectItem>
                        <SelectItem value="Boston">Boston</SelectItem>
                        <SelectItem value="Austin">Austin</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={selectedExperience} onValueChange={setSelectedExperience}>
                      <SelectTrigger>
                        <SelectValue placeholder="Experience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Experience</SelectItem>
                        <SelectItem value="1-3">1-3 years</SelectItem>
                        <SelectItem value="3-5">3-5 years</SelectItem>
                        <SelectItem value="5-7">5-7 years</SelectItem>
                        <SelectItem value="7+">7+ years</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={selectedAvailability} onValueChange={setSelectedAvailability}>
                      <SelectTrigger>
                        <SelectValue placeholder="Availability" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Availability</SelectItem>
                        <SelectItem value="available">Available</SelectItem>
                        <SelectItem value="open-to-offers">Open to Offers</SelectItem>
                        <SelectItem value="not-available">Not Available</SelectItem>
                      </SelectContent>
                    </Select>

                    <Button variant="outline" className="h-10">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>

                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="verified"
                        checked={verifiedOnly}
                        onCheckedChange={(checked) => setVerifiedOnly(!!checked)}
                      />
                      <label htmlFor="verified" className="text-sm">Verified profiles only</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="premium"
                        checked={premiumOnly}
                        onCheckedChange={(checked) => setPremiumOnly(!!checked)}
                      />
                      <label htmlFor="premium" className="text-sm">Premium members only</label>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-medium">Skills</label>
                    <div className="flex flex-wrap gap-2">
                      {availableSkills.map((skill) => (
                        <Button
                          key={skill}
                          variant={selectedSkills.includes(skill) ? "default" : "outline"}
                          size="sm"
                          onClick={() => toggleSkill(skill)}
                          className={selectedSkills.includes(skill) ?
                            "bg-gradient-to-r from-primary to-accent text-primary-foreground" : ""
                          }
                        >
                          {skill}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results Summary */}
          <div className="flex items-center justify-between mt-6">
            <p className="text-muted-foreground">
              Found {filteredCandidates.length} candidates
            </p>
            <Select defaultValue="match">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="match">Best Match</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="experience">Most Experience</SelectItem>
                <SelectItem value="recent">Recently Active</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Candidates List */}
        <div className="grid grid-cols-1 gap-6">
          {filteredCandidates.map((candidate) => (
            <Card key={candidate.id} className="border-0 bg-gradient-to-br from-card via-card/95 to-muted/20 shadow-lg backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
              <CardContent className="p-4 sm:p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4 gap-3">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div className="relative flex-shrink-0">
                      <Avatar className="w-10 h-10 sm:w-12 sm:h-12 ring-2 ring-primary/20">
                        <AvatarImage src={candidate.avatar} />
                        <AvatarFallback>{candidate.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      {candidate.verified && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full flex items-center justify-center">
                          <Award className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-sm sm:text-base truncate">{candidate.name}</h3>
                        {candidate.premium && (
                          <Crown className="w-3 h-3 sm:w-4 sm:h-4 text-amber-500 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground mb-1 truncate">{candidate.title}</p>
                      <div className="flex items-center gap-3 sm:gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">{candidate.location}</span>
                        </span>
                        <span className="flex items-center gap-1 flex-shrink-0">
                          <Briefcase className="w-3 h-3" />
                          {candidate.experience}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs sm:text-sm text-muted-foreground hidden sm:inline">Match:</span>
                      <div className="flex items-center gap-1">
                        <Progress value={candidate.matchScore} className="w-12 sm:w-16 h-2" />
                        <span className="text-xs sm:text-sm font-medium text-green-600 dark:text-green-400">
                          {candidate.matchScore}%
                        </span>
                      </div>
                    </div>
                    {getAvailabilityBadge(candidate.availability)}
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-muted-foreground mb-4 line-clamp-2">
                  {candidate.summary}
                </p>

                {/* Skills */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {candidate.skills.slice(0, 4).map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs bg-gradient-to-r from-primary/10 to-accent/10">
                        {skill}
                      </Badge>
                    ))}
                    {candidate.skills.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{candidate.skills.length - 4}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 pt-4 border-t border-border/50">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-xs sm:text-sm">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
                      <span>{candidate.rating}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Rating</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-xs sm:text-sm">
                      <Code className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                      <span>{candidate.projects}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Projects</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-xs sm:text-sm">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
                      <span className="text-xs truncate">{candidate.lastActive}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Last Active</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button className="flex-1 bg-primary hover:bg-primary/90 text-xs sm:text-sm h-10 sm:h-auto" size="sm">
                    <Send className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Contact</span>
                    <span className="sm:hidden">Message</span>
                  </Button>
                  <Button variant="outline" size="sm" className="h-10 sm:h-auto px-2 sm:px-3">
                    <BookmarkPlus className="w-3 h-3 sm:w-4 sm:h-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="h-10 sm:h-auto px-2 sm:px-3">
                    <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                  </Button>
                </div>

                {/* Additional Info */}
                {candidate.currentCompany && (
                  <div className="mt-3 pt-3 border-t border-border/50">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="truncate">Currently at {candidate.currentCompany}</span>
                      {candidate.salaryExpectation && (
                        <span className="flex-shrink-0 ml-2">{candidate.salaryExpectation}</span>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredCandidates.length === 0 && (
          <Card className="border-0 bg-gradient-to-br from-card via-card/95 to-muted/20 shadow-lg backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 p-4 rounded-full bg-gradient-to-br from-primary/10 to-accent/10">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">No candidates found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria or filters to find more candidates.
              </p>
              <Button onClick={() => {
                setSearchQuery('');
                setSelectedLocation('all');
                setSelectedExperience('all');
                setSelectedAvailability('all');
                setSelectedSkills([]);
                setVerifiedOnly(false);
                setPremiumOnly(false);
              }}>
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}