
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowRight, Briefcase, MapPin, Search, Star, Users, Check, ChevronsUpDown, Loader2 } from "lucide-react";
import Link from "next/link";
import * as React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils";

// In a real application, this data would be fetched from your database
const candidates: any[] = [];
const topTalent: any[] = [];


const hrRoles: Record<string, string[]> = {
    "HR Generalist": [],
    "HR Specialist": [
        "Recruitment / Talent Acquisition",
        "Learning & Development (L&D)",
        "Compensation & Benefits",
        "HR Operations / HRIS",
        "Employee Relations",
        "Diversity, Equity & Inclusion (DEI)",
        "Organizational Development (OD)",
        "HR Analytics / People Analytics",
        "Employer Branding",
    ],
    "HR Business Partner (HRBP)": [],
    "USA Recruiter": [
        "Healthcare Nursing",
        "Healthcare Nursing + Allied",
        "Healthcare Allied",
        "Healthcare Locum",
        "IT",
        "Bench Sales Recruiter",
        "Pharmaceutical Recruiter",
        "Law and Paralegal",
        "Non-IT",
        "Non-Clinical",
        "Engineering",
        "Finance & Accounting",
    ],
    "UK Recruiter": [
        "Healthcare Nursing",
        "Healthcare Nursing + Allied",
        "Healthcare Allied",
        "Healthcare Locum",
        "IT",
        "Bench Sales Recruiter",
        "Pharmaceutical Recruiter",
        "Law and Paralegal",
        "Non-IT",
        "Non-Clinical",
        "Engineering",
        "Finance & Accounting",
    ],
    "Australian Recruiter": [
        "Healthcare Nursing",
        "Healthcare Nursing + Allied",
        "Healthcare Allied",
        "Healthcare Locum",
        "IT",
        "Bench Sales Recruiter",
        "Pharmaceutical Recruiter",
        "Law and Paralegal",
        "Non-IT",
        "Non-Clinical",
        "Engineering",
        "Finance & Accounting",
    ],
}

const allRoles = Object.keys(hrRoles);

const locations = [
    { value: "Mumbai, MH", label: "Mumbai, MH" },
    { value: "Delhi, DL", label: "Delhi, DL" },
    { value: "Bengaluru, KA", label: "Bengaluru, KA" },
    { value: "Hyderabad, TS", label: "Hyderabad, TS" },
    { value: "Ahmedabad, GJ", label: "Ahmedabad, GJ" },
    { value: "Chennai, TN", label: "Chennai, TN" },
    { value: "Kolkata, WB", label: "Kolkata, WB" },
    { value: "Surat, GJ", label: "Surat, GJ" },
    { value: "Pune, MH", label: "Pune, MH" },
    { value: "Jaipur, RJ", label: "Jaipur, RJ" },
    { value: "Lucknow, UP", label: "Lucknow, UP" },
    { value: "Kanpur, UP", label: "Kanpur, UP" },
    { value: "Nagpur, MH", label: "Nagpur, MH" },
    { value: "Indore, MP", label: "Indore, MP" },
    { value: "Thane, MH", label: "Thane, MH" },
    { value: "Bhopal, MP", label: "Bhopal, MP" },
    { value: "Visakhapatnam, AP", label: "Visakhapatnam, AP" },
    { value: "Pimpri-Chinchwad, MH", label: "Pimpri-Chinchwad, MH" },
    { value: "Patna, BR", label: "Patna, BR" },
    { value: "Vadodara, GJ", label: "Vadodara, GJ" },
    { value: "Ghaziabad, UP", label: "Ghaziabad, UP" },
    { value: "Ludhiana, PB", label: "Ludhiana, PB" },
    { value: "Agra, UP", label: "Agra, UP" },
    { value: "Nashik, MH", label: "Nashik, MH" },
    { value: "Faridabad, HR", label: "Faridabad, HR" },
    { value: "Meerut, UP", label: "Meerut, UP" },
    { value: "Rajkot, GJ", label: "Rajkot, GJ" },
    { value: "Kalyan-Dombivali, MH", label: "Kalyan-Dombivali, MH" },
    { value: "Vasai-Virar, MH", label: "Vasai-Virar, MH" },
    { value: "Varanasi, UP", label: "Varanasi, UP" },
    { value: "Srinagar, JK", label: "Srinagar, JK" },
    { value: "Aurangabad, MH", label: "Aurangabad, MH" },
    { value: "Dhanbad, JH", label: "Dhanbad, JH" },
    { value: "Amritsar, PB", label: "Amritsar, PB" },
    { value: "Navi Mumbai, MH", label: "Navi Mumbai, MH" },
    { value: "Allahabad, UP", label: "Allahabad, UP" },
    { value: "Ranchi, JH", label: "Ranchi, JH" },
    { value: "Howrah, WB", label: "Howrah, WB" },
    { value: "Coimbatore, TN", label: "Coimbatore, TN" },
    { value: "Jabalpur, MP", label: "Jabalpur, MP" },
    { value: "Gwalior, MP", label: "Gwalior, MP" },
    { value: "Vijayawada, AP", label: "Vijayawada, AP" },
    { value: "Jodhpur, RJ", label: "Jodhpur, RJ" },
    { value: "Madurai, TN", label: "Madurai, TN" },
    { value: "Raipur, CG", label: "Raipur, CG" },
    { value: "Kota, RJ", label: "Kota, RJ" },
    { value: "Guwahati, AS", label: "Guwahati, AS" },
    { value: "Chandigarh, CH", label: "Chandigarh, CH" },
    { value: "Noida, UP", label: "Noida, UP" },
    { value: "Gurugram, HR", label: "Gurugram, HR" },
    { value: "Remote", label: "Remote" },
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
                                {candidate.skills.slice(0, 4).map((skill: string) => (
                                    <Badge key={skill} variant="outline">{skill}</Badge>
                                ))}
                            </div>
                        </div>
                        <Button className="w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1" asChild>
                            <Link href={`/admin/candidates/${encodeURIComponent(candidate.id)}`}>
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
