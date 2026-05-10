oimport { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Checkbox } from "../ui/checkbox";
import { Search, MapPin, Clock, DollarSign, Building, Filter, Star, Users } from "lucide-react";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Remote";
  salary: string;
  skills: string[];
  description: string;
  postedDate: string;
  experienceLevel: "Entry" | "Mid" | "Senior" | "Lead";
  featured: boolean;
  companyLogo?: string;
  applicants: number;
}

// Mock job data
const mockJobs: Job[] = [
  {
    id: "1",
    title: "Senior Machine Learning Engineer",
    company: "OpenAI",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$180,000 - $250,000",
    skills: ["Python", "TensorFlow", "PyTorch", "MLOps", "Docker"],
    description: "Join our team to build the next generation of AI systems. Work on cutting-edge research and production ML systems at scale.",
    postedDate: "2 days ago",
    experienceLevel: "Senior",
    featured: true,
    applicants: 42
  },
  {
    id: "2",
    title: "AI Research Scientist",
    company: "DeepMind",
    location: "London, UK",
    type: "Full-time",
    salary: "£120,000 - £180,000",
    skills: ["Python", "Research", "Deep Learning", "Mathematics", "Publications"],
    description: "Conduct groundbreaking research in artificial intelligence. Publish papers and develop novel algorithms.",
    postedDate: "1 week ago",
    experienceLevel: "Senior",
    featured: true,
    applicants: 89
  },
  {
    id: "3",
    title: "Computer Vision Engineer",
    company: "Tesla",
    location: "Palo Alto, CA",
    type: "Full-time",
    salary: "$160,000 - $220,000",
    skills: ["Computer Vision", "Python", "C++", "CUDA", "Autonomous Driving"],
    description: "Develop computer vision algorithms for autonomous driving. Work with cutting-edge hardware and datasets.",
    postedDate: "3 days ago",
    experienceLevel: "Mid",
    featured: false,
    applicants: 156
  },
  {
    id: "4",
    title: "NLP Engineer",
    company: "Anthropic",
    location: "Remote",
    type: "Remote",
    salary: "$150,000 - $200,000",
    skills: ["NLP", "Transformers", "Python", "Distributed Systems", "LLMs"],
    description: "Build and improve large language models. Work on safety, alignment, and capabilities research.",
    postedDate: "5 days ago",
    experienceLevel: "Mid",
    featured: false,
    applicants: 73
  },
  {
    id: "5",
    title: "Data Scientist",
    company: "Netflix",
    location: "Los Gatos, CA",
    type: "Full-time",
    salary: "$140,000 - $190,000",
    skills: ["Python", "SQL", "Statistics", "A/B Testing", "Recommendation Systems"],
    description: "Analyze user behavior and build recommendation systems. Drive business decisions with data insights.",
    postedDate: "1 week ago",
    experienceLevel: "Mid",
    featured: false,
    applicants: 234
  },
  {
    id: "6",
    title: "MLOps Engineer",
    company: "Uber",
    location: "New York, NY",
    type: "Full-time",
    salary: "$130,000 - $170,000",
    skills: ["Kubernetes", "Docker", "Python", "AWS", "CI/CD", "Monitoring"],
    description: "Build and maintain ML infrastructure. Deploy models at scale and ensure reliability.",
    postedDate: "4 days ago",
    experienceLevel: "Mid",
    featured: false,
    applicants: 67
  }
];

interface JobBoardPageProps {
  onJobSelect: (jobId: string) => void;
}

export default function JobBoardPage({ onJobSelect }: JobBoardPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [jobTypeFilter, setJobTypeFilter] = useState("");
  const [experienceFilter, setExperienceFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesType = !jobTypeFilter || jobTypeFilter === "all" || job.type === jobTypeFilter;
    const matchesExperience = !experienceFilter || experienceFilter === "all" || job.experienceLevel === experienceFilter;
    const matchesRemote = !remoteOnly || job.type === "Remote" || job.location.includes("Remote");
    const matchesFeatured = !featuredOnly || job.featured;

    return matchesSearch && matchesLocation && matchesType && matchesExperience && matchesRemote && matchesFeatured;
  });

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/5 to-accent/10 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="text-4xl text-primary">
              Find Your Next AI Role
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover opportunities from the world's leading AI companies
            </p>
            <div className="flex items-center justify-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Building className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">500+ Companies</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">2,000+ Open Roles</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div className="space-y-2">
                  <label className="text-sm">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Job title, company, or skills"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <label className="text-sm">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="City, state, or country"
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Job Type */}
                <div className="space-y-2">
                  <label className="text-sm">Job Type</label>
                  <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All types</SelectItem>
                      <SelectItem value="Full-time">Full-time</SelectItem>
                      <SelectItem value="Part-time">Part-time</SelectItem>
                      <SelectItem value="Contract">Contract</SelectItem>
                      <SelectItem value="Remote">Remote</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Experience Level */}
                <div className="space-y-2">
                  <label className="text-sm">Experience Level</label>
                  <Select value={experienceFilter} onValueChange={setExperienceFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All levels" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All levels</SelectItem>
                      <SelectItem value="Entry">Entry Level</SelectItem>
                      <SelectItem value="Mid">Mid Level</SelectItem>
                      <SelectItem value="Senior">Senior</SelectItem>
                      <SelectItem value="Lead">Lead</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {/* Quick Filters */}
                <div className="space-y-3">
                  <label className="text-sm">Quick Filters</label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="remote"
                        checked={remoteOnly}
                        onCheckedChange={setRemoteOnly}
                      />
                      <label htmlFor="remote" className="text-sm">Remote Only</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="featured"
                        checked={featuredOnly}
                        onCheckedChange={setFeaturedOnly}
                      />
                      <label htmlFor="featured" className="text-sm">Featured Jobs</label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Job Listings */}
          <div className="flex-1 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground">
                {filteredJobs.length} jobs found
              </p>
              <Select defaultValue="recent">
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="salary">Highest Salary</SelectItem>
                  <SelectItem value="relevance">Most Relevant</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <Card
                  key={job.id}
                  className={`cursor-pointer hover:shadow-md transition-shadow ${job.featured ? 'ring-2 ring-primary/20 bg-primary/5' : ''
                    }`}
                  onClick={() => onJobSelect(job.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg">{job.title}</h3>
                          {job.featured && (
                            <Badge variant="secondary" className="bg-primary/10 text-primary">
                              <Star className="w-3 h-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                        </div>
                        <p className="text-muted-foreground mb-2">{job.company}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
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
                        </div>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {job.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {job.skills.slice(0, 4).map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {job.skills.length > 4 && (
                            <Badge variant="outline" className="text-xs">
                              +{job.skills.length - 4} more
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="text-right text-sm text-muted-foreground ml-4">
                        <p>{job.postedDate}</p>
                        <p className="mt-1">{job.applicants} applicants</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <Card>
                <CardContent className="p-12 text-center">
                  <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg mb-2">No jobs found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your filters or search terms
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}