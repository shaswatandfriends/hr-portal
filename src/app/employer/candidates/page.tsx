
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/componentsui/card";
import { Input } from "@/components/ui/input";
import { ArrowRight, Briefcase, MapPin, Search, Star, Users, Check, ChevronsUpDown, Loader2 } from "lucide-react";
import Link from "next/link";
import * as React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { allRoles, hrRoles, locations } from "@/lib/roles";

// In a real application, this data would be fetched from your database
const topTalent = [
    {
      id: "cand-12345",
      name: "Anjali Sharma",
      title: "Talent Acquisition Specialist",
      location: "Bengaluru, KA",
      headline: "5+ years of experience in full-cycle recruiting for high-growth tech startups.",
      skills: ["Sourcing", "Interviewing", "ATS", "Onboarding"],
      avatarUrl: "https://i.pravatar.cc/150?u=anjalisharma",
      verified: true,
    },
    {
      id: "cand-24680",
      name: "Rohan Mehta",
      title: "HR Business Partner",
      location: "Mumbai, MH",
      headline: "Strategic HRBP with a focus on employee relations and performance management.",
      skills: ["HR Strategy", "Employee Relations", "Coaching", "HR Policies"],
      avatarUrl: "https://i.pravatar.cc/150?u=rohanmehta",
      verified: true,
    },
    {
      id: "cand-13579",
      name: "Priya Singh",
      title: "Compensation & Benefits Analyst",
      location: "Gurugram, HR",
      headline: "Data-driven C&B professional skilled in market analysis and payroll.",
      skills: ["Compensation", "Benefits Admin", "HRIS", "Data Analysis"],
      avatarUrl: "https://i.pravatar.cc/150?u=priyasingh",
      verified: false,
    },
    {
      id: "cand-97531",
      name: "Vikram Reddy",
      title: "Learning & Development Manager",
      location: "Hyderabad, TS",
      headline: "Designing and delivering impactful training programs to boost employee skills.",
      skills: ["L&D", "Training", "eLearning", "Leadership"],
      avatarUrl: "https://i.pravatar.cc/150?u=vikramreddy",
      verified: true,
    },
     {
      id: "cand-86420",
      name: "Neha Gupta",
      title: "HR Generalist",
      location: "Pune, MH",
      headline: "Versatile HR professional with a passion for creating positive workplace cultures.",
      skills: ["HR Operations", "Onboarding", "Payroll", "Compliance"],
      avatarUrl: "https://i.pravatar.cc/150?u=nehagupta",
      verified: false,
    },
    {
      id: "cand-11223",
      name: "Amit Patel",
      title: "Senior USA Recruiter",
      location: "Remote",
      headline: "Expert in sourcing top-tier IT talent for the US market. Well-versed in visa processes.",
      skills: ["US Recruitment", "IT Sourcing", "Boolean Search", "Client Management"],
      avatarUrl: "https://i.pravatar.cc/150?u=amitpatel",
      verified: true,
    },
  ];


export default function FindCandidatesPage() {
    const [filteredCandidates, setFilteredCandidates] = React.useState(topTalent);
    const [loading, setLoading] = React.useState(false);
    const [structuredFilters, setStructuredFilters] = React.useState({
        role: '',
        specialty: '',
        jobType: '',
        location: ''
    });
    const [advancedFilters, setAdvancedFilters] = React.useState({
        keywords: '',
        location: ''
    });

    const [specialtyOptions, setSpecialtyOptions] = React.useState<string[]>([]);
    const [locationsPopoverOpen, setLocationsPopoverOpen] = React.useState(false);
    const [isDefaultView, setIsDefaultView] = React.useState(true);


    const handleStructuredSearch = () => {
        setIsDefaultView(false);
        setLoading(true);
        // In a real app, you would perform a database query with these filters.
        // For this demo, we'll just show an empty result after a delay.
        setTimeout(() => {
            setFilteredCandidates([]);
            setLoading(false);
        }, 1000);
    }

    const handleAdvancedSearch = () => {
        setIsDefaultView(false);
        setLoading(true);
        // In a real app, you would perform a database query with these filters.
        // For this demo, we'll just show an empty result after a delay.
        setTimeout(() => {
            setFilteredCandidates([]);
            setLoading(false);
        }, 1000);
    }
    
    const handleFilterChange = (field: string, value: string) => {
        const newFilters = { ...structuredFilters, [field]: value };

        if (field === 'role') {
            const selectedRole = value as keyof typeof hrRoles;
            const newSpecialtyOptions = hrRoles[selectedRole] || [];
            setSpecialtyOptions(newSpecialtyOptions);
            // Reset specialty if the new role doesn't have it
            if (!newSpecialtyOptions.includes(newFilters.specialty)) {
                newFilters.specialty = '';
            }
        }
        setStructuredFilters(newFilters);
    }

    const currentViewCandidates = isDefaultView ? topTalent : filteredCandidates;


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
                                <label htmlFor="role" className="text-sm font-medium">HR Role</label>
                                <Select onValueChange={(value) => handleFilterChange('role', value)} value={structuredFilters.role}>
                                    <SelectTrigger id="role">
                                        <SelectValue placeholder="Select a role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {allRoles.map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                           
                            <div className="space-y-2">
                                <label htmlFor="specialty" className="text-sm font-medium">Specialty</label>
                                <Select onValueChange={(value) => handleFilterChange('specialty', value)} value={structuredFilters.specialty} disabled={specialtyOptions.length === 0}>
                                    <SelectTrigger id="specialty">
                                        <SelectValue placeholder="Select a specialty" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {specialtyOptions.map(spec => <SelectItem key={spec} value={spec}>{spec}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>

                             <div className="space-y-2">
                                <label htmlFor="jobType" className="text-sm font-medium">Job Type</label>
                                <Select onValueChange={(value) => handleFilterChange('jobType', value)} value={structuredFilters.jobType}>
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
                                 <Popover open={locationsPopoverOpen} onOpenChange={setLocationsPopoverOpen}>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            role="combobox"
                                            aria-expanded={locationsPopoverOpen}
                                            className="w-full justify-between font-normal"
                                        >
                                            {structuredFilters.location ? 
                                                locations.find(l => l.value.toLowerCase() === structuredFilters.location.toLowerCase())?.label : 
                                                "City or 'Remote'"}
                                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                                        <Command>
                                            <CommandInput placeholder="Search location..." />
                                            <CommandList>
                                                <CommandEmpty>No location found.</CommandEmpty>
                                                <CommandGroup>
                                                    {locations.map((location) => (
                                                        <CommandItem
                                                            key={location.value}
                                                            value={location.value}
                                                            onSelect={(currentValue) => {
                                                                handleFilterChange('location', currentValue === structuredFilters.location ? "" : currentValue)
                                                                setLocationsPopoverOpen(false)
                                                            }}
                                                        >
                                                            <Check
                                                                className={cn(
                                                                    "mr-2 h-4 w-4",
                                                                    structuredFilters.location.toLowerCase() === location.value.toLowerCase() ? "opacity-100" : "opacity-0"
                                                                )}
                                                            />
                                                            {location.label}
                                                        </CommandItem>
                                                    ))}
                                                </CommandGroup>
                                            </CommandList>
                                        </Command>
                                    </PopoverContent>
                                </Popover>
                            </div>
                        </div>
                        <Button onClick={handleStructuredSearch} disabled={loading} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                            Search Candidates
                        </Button>
                    </TabsContent>
                    <TabsContent value="advanced" className="space-y-4">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <label htmlFor="keywords" className="text-sm font-medium">Keywords (Boolean)</label>
                                <Input id="keywords" placeholder='e.g., "recruiter" AND (startup OR "tech industry")' value={advancedFilters.keywords} onChange={e => setAdvancedFilters(prev => ({ ...prev, keywords: e.target.value }))} />
                            </div>
                             <div className="space-y-2">
                                 <label htmlFor="adv-location" className="text-sm font-medium">Location</label>
                                <Input id="adv-location" placeholder="City, State, or 'Remote'" value={advancedFilters.location} onChange={e => setAdvancedFilters(prev => ({ ...prev, location: e.target.value }))} />
                            </div>
                        </div>
                        <Button onClick={handleAdvancedSearch} disabled={loading} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                            Search Candidates
                        </Button>
                    </TabsContent>
                </CardContent>
            </Tabs>
        </Card>

        <div className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight font-heading">
                {isDefaultView ? "Top Talent" : `Search Results (${currentViewCandidates.length})`}
            </h2>
            {loading ? (
                <div className="w-full text-center py-10">
                    <Loader2 className="h-8 w-8 mx-auto animate-spin text-primary" />
                    <p className="mt-2 text-muted-foreground">Searching for candidates...</p>
                </div>
            ) : currentViewCandidates.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {currentViewCandidates.map((candidate) => (
                    <Card key={candidate.id} className="flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <CardHeader className="flex-1">
                        <div className="flex items-start gap-4">
                            <Avatar className="h-16 w-16 border">
                                <AvatarImage src={candidate.avatarUrl} alt={candidate.name} data-ai-hint="avatar person" />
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
                                {candidate.skills.slice(0, 4).map((skill: string) => (
                                    <Badge key={skill} variant="outline">{skill}</Badge>
                                ))}
                            </div>
                        </div>
                        <Button className="w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1" asChild>
                            <Link href={`/admin/candidates/${candidate.id}`}>
                                View Profile
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </CardContent>
                    </Card>
                ))}
                </div>
            ) : (
                <div className="text-center py-10 border-dashed border-2 rounded-lg col-span-full">
                    <Users className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-2 text-sm font-semibold text-foreground">No candidates found</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {isDefaultView ? "There are no top talent candidates to display right now." : "Try adjusting your search filters."}
                    </p>
                </div>
            )}
        </div>
    </div>
  )
}

    