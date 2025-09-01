
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowRight, Briefcase, MapPin, Search, Star, Users } from "lucide-react";
import Link from "next/link";
import * as React from 'react';

// Mock data
const candidates = [
  {
    id: "24/C/0001",
    name: "Anjali Sharma",
    avatarUrl: "https://i.pravatar.cc/150?img=1",
    headline: "Experienced HR Professional with 5+ years in talent acquisition and employee relations.",
    location: "Bengaluru, KA",
    skills: ["Talent Acquisition", "Employee Relations", "HR Policies", "Performance Management"],
    verified: true,
  },
  {
    id: "24/C/0002",
    name: "Rohan Mehra",
    avatarUrl: "https://i.pravatar.cc/150?img=2",
    headline: "Tech Recruiter specializing in hiring for high-growth startups.",
    location: "Pune, MH",
    skills: ["Technical Recruiting", "Sourcing", "Candidate Experience", "Campus Hiring"],
    verified: false,
  },
  {
    id: "24/C/0003",
    name: "Priya Patel",
    avatarUrl: "https://i.pravatar.cc/150?img=3",
    headline: "HR Generalist with a passion for creating positive workplace cultures.",
    location: "Mumbai, MH",
    skills: ["HR Operations", "Onboarding", "Employee Engagement", "Compliance"],
    verified: true,
  },
  {
    id: "24/C/0004",
    name: "Vikram Singh",
    avatarUrl: "https://i.pravatar.cc/150?img=4",
    headline: "Learning and Development specialist with a focus on leadership training.",
    location: "Remote",
    skills: ["L&D", "Training Delivery", "Instructional Design", "E-Learning"],
    verified: true,
  },
   {
    id: "24/C/0005",
    name: "Sneha Reddy",
    avatarUrl: "https://i.pravatar.cc/150?img=5",
    headline: "Compensation and Benefits Analyst ensuring competitive pay structures.",
    location: "Hyderabad, TS",
    skills: ["Compensation", "Benefits Administration", "Job Evaluation", "HR Analytics"],
    verified: false,
  },
   {
    id: "24/C/0006",
    name: "Amit Kumar",
    avatarUrl: "https://i.pravatar.cc/150?img=6",
    headline: "HR Business Partner driving strategic initiatives for business units.",
    location: "Gurugram, HR",
    skills: ["HRBP", "Strategy", "Talent Management", "Succession Planning"],
    verified: true,
  },
];


export default function FindCandidatesPage() {
    const [filteredCandidates, setFilteredCandidates] = React.useState(candidates);
    const [keyword, setKeyword] = React.useState('');
    const [location, setLocation] = React.useState('');
    const [skills, setSkills] = React.useState('');

    const handleSearch = () => {
        const lowercasedKeyword = keyword.toLowerCase();
        const lowercasedLocation = location.toLowerCase();
        const skillArray = skills.split(',').map(s => s.trim().toLowerCase()).filter(s => s);

        const filtered = candidates.filter(candidate => {
            const matchesKeyword = lowercasedKeyword ? (
                candidate.name.toLowerCase().includes(lowercasedKeyword) ||
                candidate.headline.toLowerCase().includes(lowercasedKeyword)
            ) : true;

            const matchesLocation = lowercasedLocation ? (
                candidate.location.toLowerCase().includes(lowercasedLocation)
            ) : true;
            
            const matchesSkills = skillArray.length > 0 ? (
                skillArray.every(skill => 
                    candidate.skills.some(cs => cs.toLowerCase().includes(skill))
                )
            ) : true;

            return matchesKeyword && matchesLocation && matchesSkills;
        });

        setFilteredCandidates(filtered);
    }

  return (
    <div className="space-y-8">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Find Candidates</h1>
            <p className="text-muted-foreground">Search and discover top HR talent across India.</p>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Search Filters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                         <label htmlFor="keyword" className="text-sm font-medium">Keywords</label>
                        <Input id="keyword" placeholder="Job title, name..." value={keyword} onChange={e => setKeyword(e.target.value)} />
                    </div>
                     <div className="space-y-2">
                         <label htmlFor="location" className="text-sm font-medium">Location</label>
                        <Input id="location" placeholder="City or 'Remote'" value={location} onChange={e => setLocation(e.target.value)} />
                    </div>
                     <div className="space-y-2">
                         <label htmlFor="skills" className="text-sm font-medium">Skills</label>
                        <Input id="skills" placeholder="e.g., Recruiting, Payroll" value={skills} onChange={e => setSkills(e.target.value)}/>
                         <p className="text-xs text-muted-foreground">Comma-separated skills.</p>
                    </div>
                </div>
                 <Button onClick={handleSearch}>
                    <Search className="mr-2 h-4 w-4" />
                    Search Candidates
                </Button>
            </CardContent>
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
