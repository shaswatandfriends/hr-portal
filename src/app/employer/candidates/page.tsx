
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowRight, Briefcase, MapPin, Search, Star, Users, Check, ChevronsUpDown } from "lucide-react";
import Link from "next/link";
import * as React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


// Mock data
const candidates = [
  {
    id: "24/C/0001",
    name: "Anjali Sharma",
    avatarUrl: "https://i.pravatar.cc/150?img=1",
    title: "HR Business Partner",
    headline: "Experienced HR Professional with 5+ years in talent acquisition and employee relations.",
    location: "Bengaluru, KA",
    skills: ["Talent Acquisition", "Employee Relations", "HR Policies", "Performance Management"],
    verified: true,
    jobType: ["Hybrid", "On-site"],
  },
  {
    id: "24/C/0002",
    name: "Rohan Mehra",
    avatarUrl: "https://i.pravatar.cc/150?img=2",
    title: "Technical Recruiter",
    headline: "Tech Recruiter specializing in hiring for high-growth startups.",
    location: "Pune, MH",
    skills: ["Technical Recruiting", "Sourcing", "Candidate Experience", "Campus Hiring"],
    verified: false,
    jobType: ["On-site"],
  },
  {
    id: "24/C/0003",
    name: "Priya Patel",
    avatarUrl: "https://i.pravatar.cc/150?img=3",
    title: "HR Generalist",
    headline: "HR Generalist with a passion for creating positive workplace cultures.",
    location: "Mumbai, MH",
    skills: ["HR Operations", "Onboarding", "Employee Engagement", "Compliance"],
    verified: true,
    jobType: ["Hybrid"],

  },
  {
    id: "24/C/0004",
    name: "Vikram Singh",
    avatarUrl: "https://i.pravatar.cc/150?img=4",
    title: "Learning & Development Specialist",
    headline: "Learning and Development specialist with a focus on leadership training.",
    location: "Remote",
    skills: ["L&D", "Training Delivery", "Instructional Design", "E-Learning"],
    verified: true,
    jobType: ["Remote"],
  },
   {
    id: "24/C/0005",
    name: "Sneha Reddy",
    avatarUrl: "https://i.pravatar.cc/150?img=5",
    title: "Compensation & Benefits Analyst",
    headline: "Compensation and Benefits Analyst ensuring competitive pay structures.",
    location: "Hyderabad, TS",
    skills: ["Compensation", "Benefits Administration", "Job Evaluation", "HR Analytics"],
    verified: false,
    jobType: ["On-site", "Hybrid"],
  },
   {
    id: "24/C/0006",
    name: "Amit Kumar",
    avatarUrl: "https://i.pravatar.cc/150?img=6",
    title: "HR Business Partner",
    headline: "HR Business Partner driving strategic initiatives for business units.",
    location: "Gurugram, HR",
    skills: ["HRBP", "Strategy", "Talent Management", "Succession Planning"],
    verified: true,
    jobType: ["On-site"],
  },
];

const hrTitles = [
    "HR Manager",
    "HR Business Partner",
    "Technical Recruiter",
    "Talent Acquisition Specialist",
    "HR Generalist",
    "Recruitment Coordinator",
    "Learning & Development Specialist",
    "Compensation & Benefits Analyst"
]


export default function FindCandidatesPage() {
    const [filteredCandidates, setFilteredCandidates] = React.useState(candidates);
    const [structuredFilters, setStructuredFilters] = React.useState({
        title: '',
        specialty: '',
        jobType: '',
        location: ''
    });
    const [advancedFilters, setAdvancedFilters] = React.useState({
        keywords: '',
        location: ''
    });


    const handleStructuredSearch = () => {
        const { title, specialty, jobType, location } = structuredFilters;
        const lowercasedSpecialty = specialty.toLowerCase();
        const lowercasedLocation = location.toLowerCase();

        const filtered = candidates.filter(candidate => {
            const matchesTitle = title ? candidate.title === title : true;
            const matchesSpecialty = lowercasedSpecialty ? (
                candidate.headline.toLowerCase().includes(lowercasedSpecialty) ||
                candidate.skills.some(s => s.toLowerCase().includes(lowercasedSpecialty))
            ) : true;
            const matchesJobType = jobType ? candidate.jobType.includes(jobType) : true;
            const matchesLocation = lowercasedLocation ? candidate.location.toLowerCase().includes(lowercasedLocation) : true;
            
            return matchesTitle && matchesSpecialty && matchesJobType && matchesLocation;
        });

        setFilteredCandidates(filtered);
    }

    const handleAdvancedSearch = () => {
        const { keywords, location } = advancedFilters;
        const lowercasedKeywords = keywords.toLowerCase();
        const lowercasedLocation = location.toLowerCase();
        
        const filtered = candidates.filter(candidate => {
            const matchesKeywords = lowercasedKeywords ? (
                candidate.name.toLowerCase().includes(lowercasedKeywords) ||
                candidate.headline.toLowerCase().includes(lowercasedKeywords) ||
                candidate.skills.some(s => s.toLowerCase().includes(lowercasedKeywords))
            ) : true;
             const matchesLocation = lowercasedLocation ? candidate.location.toLowerCase().includes(lowercasedLocation) : true;

             return matchesKeywords && matchesLocation;
        });

        setFilteredCandidates(filtered);
    }
    
    const handleFilterChange = (form: 'structured' | 'advanced', field: string, value: string) => {
        if (form === 'structured') {
            setStructuredFilters(prev => ({ ...prev, [field]: value }));
        } else {
            setAdvancedFilters(prev => ({ ...prev, [field]: value }));
        }
    }


  return (
    <div className="space-y-8">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Find Candidates</h1>
            <p className="text-muted-foreground">Search and discover top HR talent across India.</p>
        </div>

        <Card>
            <Tabs defaultValue="structured">
                <CardHeader>
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="structured">Structured Search</TabsTrigger>
                        <TabsTrigger value="advanced">Advanced Search</TabsTrigger>
                    </TabsList>
                </CardHeader>
                <CardContent>
                    <TabsContent value="structured" className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="space-y-2">
                                <label htmlFor="title" className="text-sm font-medium">Job Title</label>
                                <Select onValueChange={(value) => handleFilterChange('structured', 'title', value)}>
                                    <SelectTrigger id="title">
                                        <SelectValue placeholder="All HR Titles" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {hrTitles.map(title => <SelectItem key={title} value={title}>{title}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="specialty" className="text-sm font-medium">Specialty / Skill</label>
                                <Input id="specialty" placeholder="e.g., Tech Recruiting, L&D" value={structuredFilters.specialty} onChange={e => handleFilterChange('structured', 'specialty', e.target.value)} />
                            </div>
                             <div className="space-y-2">
                                <label htmlFor="jobType" className="text-sm font-medium">Job Type</label>
                                <Select onValueChange={(value) => handleFilterChange('structured', 'jobType', value)}>
                                    <SelectTrigger id="jobType">
                                        <SelectValue placeholder="Any" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="On-site">On-site</SelectItem>
                                        <SelectItem value="Hybrid">Hybrid</SelectItem>
                                        <SelectItem value="Remote">Remote</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                             <div className="space-y-2">
                                <label htmlFor="location" className="text-sm font-medium">Location</label>
                                <Input id="location" placeholder="City or 'Remote'" value={structuredFilters.location} onChange={e => handleFilterChange('structured', 'location', e.target.value)} />
                            </div>
                        </div>
                        <Button onClick={handleStructuredSearch}>
                            <Search className="mr-2 h-4 w-4" />
                            Search Candidates
                        </Button>
                    </TabsContent>
                    <TabsContent value="advanced" className="space-y-4">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <label htmlFor="keywords" className="text-sm font-medium">Keywords (Boolean)</label>
                                <Input id="keywords" placeholder='e.g., "recruiter" AND (startup OR "tech industry")' value={advancedFilters.keywords} onChange={e => handleFilterChange('advanced', 'keywords', e.target.value)} />
                            </div>
                             <div className="space-y-2">
                                 <label htmlFor="adv-location" className="text-sm font-medium">Location</label>
                                <Input id="adv-location" placeholder="City, State, or 'Remote'" value={advancedFilters.location} onChange={e => handleFilterChange('advanced', 'location', e.target.value)} />
                            </div>
                        </div>
                        <Button onClick={handleAdvancedSearch}>
                            <Search className="mr-2 h-4 w-4" />
                            Search Candidates
                        </Button>
                    </TabsContent>
                </CardContent>
            </Tabs>
        </Card>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCandidates.map((candidate) => (
            <Card key={candidate.id} className="flex flex-col">
              <CardHeader className="flex-1">
                <div className="flex items-start gap-4">
                    <Avatar className="h-16 w-16 border">
                        <AvatarImage src={candidate.avatarUrl} alt={candidate.name} />
                        <AvatarFallback>{candidate.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg font-bold">{candidate.name}</CardTitle>
                            {candidate.verified && (
                                <Badge variant="secondary">
                                    <Star className="mr-1 h-3 w-3" />
                                    Verified
                                </Badge>
                            )}
                        </div>
                        <p className="text-sm font-medium text-primary">{candidate.title}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                            <MapPin className="h-4 w-4" />
                            <span>{candidate.location}</span>
                        </div>
                    </div>
                </div>
                <CardDescription className="mt-4 line-clamp-2">{candidate.headline}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                    <h4 className="text-sm font-medium mb-2">Top Skills</h4>
                    <div className="flex flex-wrap gap-1">
                        {candidate.skills.slice(0, 4).map(skill => (
                            <Badge key={skill} variant="outline">{skill}</Badge>
                        ))}
                    </div>
                </div>
                <Button className="w-full" asChild>
                    <Link href={`/admin/candidates/${encodeURIComponent(candidate.id)}`}>
                        View Profile
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        {filteredCandidates.length === 0 && (
            <div className="text-center py-10 border-dashed border-2 rounded-lg col-span-full">
                <Users className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-2 text-sm font-semibold text-foreground">No candidates found</h3>
                <p className="mt-1 text-sm text-muted-foreground">Try adjusting your search filters.</p>
            </div>
        )}
    </div>
  )
}
