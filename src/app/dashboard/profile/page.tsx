
"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle, Trash2, Save, Upload, Award, MapPin, Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { CircularProgress } from "@/components/ui/circular-progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { User, onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

interface WorkExperience {
  id: number;
  title: string;
  company: string;
  duration: string;
  description: string;
}

interface Education {
    id: number;
    degree: string;
    institution: string;
    year: string;
}

interface Certification {
    id: number;
    name: string;
    organization: string;
    year: string;
}

// This is the shape of the profile data, starting empty for new users.
const initialProfile = {
  name: "",
  email: "",
  phone: "",
  avatarUrl: "",
  headline: "",
  resumeUrl: "",
  workExperience: [] as WorkExperience[],
  education: [] as Education[],
  skills: [] as string[],
  certifications: [] as Certification[],
  preferences: {
    workArrangement: [] as string[],
    locations: [] as string[],
  },
  profileCompletion: 0,
};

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


export default function ProfilePage() {
  const [user, setUser] = React.useState<User | null>(null);
  const [profile, setProfile] = React.useState(initialProfile);
  const [loading, setLoading] = React.useState(true);
  const [newSkill, setNewSkill] = React.useState("");
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const { toast } = useToast();
  
  const [locationsPopoverOpen, setLocationsPopoverOpen] = React.useState(false);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // In a real app, you would fetch the user's profile from a database.
        // For new users, we start with a clean slate from `initialProfile`.
        setProfile(prev => ({
          ...initialProfile, // Always start with a clean profile object
          name: currentUser.displayName || "",
          email: currentUser.email || "",
          avatarUrl: currentUser.photoURL || "",
        }));
      } else {
        // Handle user not logged in, maybe redirect
        setUser(null);
        setProfile(initialProfile);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const incompleteSections = [];
  if (!profile.headline) incompleteSections.push("Headline");
  if (!profile.resumeUrl) incompleteSections.push("Resume");
  if (profile.workExperience.length === 0) incompleteSections.push("Work Experience");
  if (profile.education.length === 0) incompleteSections.push("Education");
  if (profile.skills.length === 0) incompleteSections.push("Skills");
  if (profile.certifications.length === 0) incompleteSections.push("Certifications");
  if (profile.preferences.locations.length === 0) incompleteSections.push("Preferred Locations");


  const handleAddSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newSkill.trim() !== "") {
        if (!profile.skills.includes(newSkill.trim())) {
            setProfile(prev => ({...prev, skills: [...prev.skills, newSkill.trim()]}));
        }
        setNewSkill("");
        e.preventDefault();
    }
  }

  const handleRemoveSkill = (skillToRemove: string) => {
      setProfile(prev => ({
          ...prev,
          skills: prev.skills.filter(skill => skill !== skillToRemove)
      }));
  }

  const handleAddLocation = (location: string) => {
    if (location && !profile.preferences.locations.includes(location)) {
      setProfile(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          locations: [...prev.preferences.locations, location],
        },
      }));
    }
    setLocationsPopoverOpen(false);
  };

  const handleRemoveLocation = (locationToRemove: string) => {
      setProfile(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          locations: prev.preferences.locations.filter(loc => loc !== locationToRemove)
        }
      }));
  }

  const handleAddExperience = (newExp: Omit<WorkExperience, 'id'>) => {
    setProfile(prev => ({
      ...prev,
      workExperience: [{ ...newExp, id: Date.now() }, ...prev.workExperience]
    }));
  };

  const handleRemoveExperience = (id: number) => {
    setProfile(prev => ({
      ...prev,
      workExperience: prev.workExperience.filter(exp => exp.id !== id)
    }));
  };

  const handleAddEducation = (newEdu: Omit<Education, 'id'>) => {
    setProfile(prev => ({
      ...prev,
      education: [{ ...newEdu, id: Date.now() }, ...prev.education]
    }));
  };

  const handleRemoveEducation = (id: number) => {
    setProfile(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const handleAddCertificate = (newCert: Omit<Certification, 'id'>) => {
    setProfile(prev => ({
      ...prev,
      certifications: [{ ...newCert, id: Date.now() }, ...prev.certifications]
    }));
  };

  const handleRemoveCertificate = (id: number) => {
    setProfile(prev => ({
      ...prev,
      certifications: prev.certifications.filter(cert => cert.id !== id)
    }));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      // In a real app, you would upload the file to a server.
      // Here, we'll just update the profile state to show the change.
      setProfile(prev => ({...prev, resumeUrl: selectedFile.name}));
      setSelectedFile(null); // Reset after "upload"
    }
  };

  const handleWorkArrangementChange = (arrangement: string) => {
    setProfile(prev => {
      const newArrangements = prev.preferences.workArrangement.includes(arrangement)
        ? prev.preferences.workArrangement.filter(a => a !== arrangement)
        : [...prev.preferences.workArrangement, arrangement];
      return { ...prev, preferences: { ...prev.preferences, workArrangement: newArrangements } };
    });
  };
  
  const handleSaveChanges = () => {
    // In a real app, this would save the profile data to a database.
    toast({
      title: "Profile Saved",
      description: "Your changes have been successfully saved.",
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  
  const getAvatarFallback = (name: string | null | undefined) => {
    if (!name) return "U";
    const parts = name.split(" ");
    if (parts.length > 1 && parts[0] && parts[1]) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">My Profile</h1>
            <p className="text-muted-foreground">Update your professional information to stand out to employers.</p>
        </div>
        <Button onClick={handleSaveChanges} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <Save className="mr-2 h-4 w-4" />
            Save Changes
        </Button>
      </div>

      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Manage your personal details and contact information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center gap-6">
                 <div className="relative">
                   <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="cursor-pointer">
                          <CircularProgress progress={profile.profileCompletion} size={104} strokeWidth={8} />
                          <Avatar className="h-24 w-24 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-background">
                              <AvatarImage src={profile.avatarUrl} alt={profile.name} />
                              <AvatarFallback>{getAvatarFallback(profile.name)}</AvatarFallback>
                          </Avatar>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="font-semibold mb-2">Profile Completion</p>
                        {incompleteSections.length > 0 ? (
                          <ul className="list-disc list-inside text-xs">
                            <li>Complete the following sections:</li>
                            {incompleteSections.map(section => <li key={section} className="pl-2">{section}</li>)}
                          </ul>
                        ) : (
                          <p className="text-xs">Your profile is complete!</p>
                        )}
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <div className="grid gap-2 flex-1">
                    <Label htmlFor="profile-picture">Profile Picture</Label>
                    <Input id="profile-picture" type="file" />
                    <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 5MB.</p>
                </div>
            </div>
             <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" value={profile.name} onChange={e => setProfile(p => ({...p, name: e.target.value}))} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" value={profile.email} disabled />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" value={profile.phone} onChange={e => setProfile(p => ({...p, phone: e.target.value}))} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="headline">Professional Headline</Label>
                    <Input id="headline" value={profile.headline} onChange={e => setProfile(p => ({...p, headline: e.target.value}))} placeholder="e.g., Senior Talent Acquisition Specialist"/>
                </div>
             </div>
        </CardContent>
      </Card>

       {/* Resume */}
      <Card>
        <CardHeader>
          <CardTitle>Resume/CV</CardTitle>
           <CardDescription>Upload your latest resume. This will be visible to employers.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
           <div className="space-y-2">
                <Label htmlFor="resume-file">Upload Resume</Label>
                <div className="flex items-center gap-2">
                    <Input id="resume-file" type="file" accept=".pdf,.doc,.docx" onChange={handleFileSelect} />
                    <Button variant="outline" onClick={handleUpload} disabled={!selectedFile} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload
                    </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                    Current file: {selectedFile ? selectedFile.name : profile.resumeUrl || "No resume uploaded."}
                </p>
            </div>
        </CardContent>
      </Card>

      {/* Job Preferences */}
      <Card>
        <CardHeader>
            <CardTitle>Job Preferences</CardTitle>
            <CardDescription>Help us find the best opportunities for you.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="space-y-3">
                <Label>What is your preferred work arrangement?</Label>
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex items-center space-x-2">
                        <Checkbox 
                            id="r-onsite" 
                            checked={profile.preferences.workArrangement.includes("On-site")}
                            onCheckedChange={() => handleWorkArrangementChange("On-site")}
                        />
                        <Label htmlFor="r-onsite">On-site</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox 
                            id="r-hybrid" 
                            checked={profile.preferences.workArrangement.includes("Hybrid")}
                            onCheckedChange={() => handleWorkArrangementChange("Hybrid")}
                        />
                        <Label htmlFor="r-hybrid">Hybrid</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox 
                            id="r-remote" 
                            checked={profile.preferences.workArrangement.includes("Remote")}
                            onCheckedChange={() => handleWorkArrangementChange("Remote")}
                        />
                        <Label htmlFor="r-remote">Remote</Label>
                    </div>
                </div>
            </div>
            <div className="space-y-3">
                <Label>What are your preferred work locations?</Label>
                <Popover open={locationsPopoverOpen} onOpenChange={setLocationsPopoverOpen}>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            role="combobox"
                            aria-expanded={locationsPopoverOpen}
                            className="w-full justify-between transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                        >
                            Add location...
                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                        <Command>
                            <CommandInput placeholder="Search for a city or state..." />
                            <CommandList>
                                <CommandEmpty>No location found.</CommandEmpty>
                                <CommandGroup>
                                    {locations.map((location) => (
                                        <CommandItem
                                            key={location.value}
                                            value={location.value}
                                            onSelect={(currentValue) => {
                                                handleAddLocation(locations.find(l => l.value.toLowerCase() === currentValue)?.value || "");
                                            }}
                                        >
                                            <Check
                                                className={cn(
                                                    "mr-2 h-4 w-4",
                                                    profile.preferences.locations.includes(location.value) ? "opacity-100" : "opacity-0"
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

                <div className="flex flex-wrap gap-2 pt-2">
                    {profile.preferences.locations.map(loc => (
                        <div key={loc} className="flex items-center gap-1 bg-secondary text-secondary-foreground rounded-full pl-3 pr-1 py-1 text-sm">
                            <MapPin className="h-3 w-3 mr-1" />
                            <span>{loc}</span>
                            <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-5 w-5 rounded-full"
                                onClick={() => handleRemoveLocation(loc)}
                            >
                                <Trash2 className="h-3 w-3" />
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </CardContent>
      </Card>


      {/* Work Experience */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Work Experience</CardTitle>
              <CardDescription>Detail your professional journey. Add your most recent job first.</CardDescription>
            </div>
            <AddExperienceDialog onAdd={handleAddExperience} />
        </CardHeader>
        <CardContent className="space-y-4">
            {profile.workExperience.map(exp => (
                <div key={exp.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <div className="flex-1 space-y-1">
                        <h4 className="font-semibold">{exp.title}</h4>
                        <p className="text-sm text-muted-foreground">{exp.company} &bull; {exp.duration}</p>
                        <p className="text-sm">{exp.description}</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => handleRemoveExperience(exp.id)} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            ))}
             {profile.workExperience.length === 0 && (
                <div className="text-center py-10 border-dashed border-2 rounded-lg">
                    <p className="text-muted-foreground">You haven't added any work experience yet.</p>
                </div>
            )}
        </CardContent>
      </Card>

      {/* Education */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
             <div>
                <CardTitle>Education</CardTitle>
                <CardDescription>List your academic qualifications. Add your highest degree first.</CardDescription>
             </div>
             <AddEducationDialog onAdd={handleAddEducation} />
        </CardHeader>
        <CardContent className="space-y-4">
            {profile.education.map(edu => (
                <div key={edu.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <div className="flex-1 space-y-1">
                        <h4 className="font-semibold">{edu.degree}</h4>
                        <p className="text-sm">{edu.institution}</p>
                        <p className="text-xs text-muted-foreground">Graduated: {edu.year}</p>
                    </div>
                     <Button variant="ghost" size="icon" onClick={() => handleRemoveEducation(edu.id)} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            ))}
             {profile.education.length === 0 && (
                <div className="text-center py-10 border-dashed border-2 rounded-lg">
                    <p className="text-muted-foreground">You haven't added any education yet.</p>
                </div>
            )}
        </CardContent>
      </Card>

      {/* Certifications */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
             <div>
                <CardTitle>Certifications</CardTitle>
                <CardDescription>List your professional certifications and licenses.</CardDescription>
             </div>
             <AddCertificateDialog onAdd={handleAddCertificate} />
        </CardHeader>
        <CardContent className="space-y-4">
            {profile.certifications.map(cert => (
                <div key={cert.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <Award className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <div className="flex-1 space-y-1">
                        <h4 className="font-semibold">{cert.name}</h4>
                        <p className="text-sm">{cert.organization}</p>
                        <p className="text-xs text-muted-foreground">Issued: {cert.year}</p>
                    </div>
                     <Button variant="ghost" size="icon" onClick={() => handleRemoveCertificate(cert.id)} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            ))}
            {profile.certifications.length === 0 && (
                <div className="text-center py-10 border-dashed border-2 rounded-lg">
                    <p className="text-muted-foreground">You haven't added any certifications yet.</p>
                </div>
            )}
        </CardContent>
      </Card>


       {/* Skills */}
      <Card>
        <CardHeader>
          <CardTitle>Skills</CardTitle>
          <CardDescription>Highlight your top skills. Add up to 15 skills.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="space-y-2">
                <Label htmlFor="skills">Add Skills</Label>
                <Input 
                    id="skills" 
                    placeholder="e.g., Talent Sourcing, HR Analytics" 
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={handleAddSkill}
                />
                <p className="text-xs text-muted-foreground">Press Enter to add a skill.</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-4">
                {profile.skills.map(skill => (
                    <div key={skill} className="flex items-center gap-1 bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm">
                        <span>{skill}</span>
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-5 w-5 rounded-full"
                            onClick={() => handleRemoveSkill(skill)}
                        >
                            <Trash2 className="h-3 w-3" />
                        </Button>
                    </div>
                ))}
            </div>
        </CardContent>
      </Card>

    </div>
  )
}


function AddExperienceDialog({ onAdd }: { onAdd: (exp: Omit<WorkExperience, 'id'>) => void }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [duration, setDuration] = React.useState("");
  const [description, setDescription] = React.useState("");
  const { toast } = useToast();

  const handleSubmit = () => {
    if (title && company && duration) {
      onAdd({ title, company, duration, description });
      setIsOpen(false);
      setTitle("");
      setCompany("");
      setDuration("");
      setDescription("");
    } else {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please fill out the title, company, and duration.",
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Experience
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Work Experience</DialogTitle>
          <DialogDescription>
            Fill in the details of your past role. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">Title</Label>
            <Input id="title" value={title} onChange={e => setTitle(e.target.value)} className="col-span-3" placeholder="e.g. HR Manager" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="company" className="text-right">Company</Label>
            <Input id="company" value={company} onChange={e => setCompany(e.target.value)} className="col-span-3" placeholder="e.g. Innovate Inc." />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="duration" className="text-right">Duration</Label>
            <Input id="duration" value={duration} onChange={e => setDuration(e.target.value)} className="col-span-3" placeholder="e.g. Jan 2021 - Present" />
          </div>
           <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="description" className="text-right pt-2">Description</Label>
            <Textarea id="description" value={description} onChange={e => setDescription(e.target.value)} className="col-span-3" placeholder="Describe your responsibilities..." />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" onClick={handleSubmit}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


function AddEducationDialog({ onAdd }: { onAdd: (edu: Omit<Education, 'id'>) => void }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [degree, setDegree] = React.useState("");
  const [institution, setInstitution] = React.useState("");
  const [year, setYear] = React.useState("");
  const { toast } = useToast();

  const handleSubmit = () => {
    if (degree && institution && year) {
      onAdd({ degree, institution, year });
      setIsOpen(false);
      setDegree("");
      setInstitution("");
      setYear("");
    } else {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please fill out all fields.",
        });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Education
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Education</DialogTitle>
          <DialogDescription>
            Add your academic qualifications. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="degree" className="text-right">Degree</Label>
            <Input id="degree" value={degree} onChange={e => setDegree(e.target.value)} className="col-span-3" placeholder="e.g. MBA in Human Resources" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="institution" className="text-right">Institution</Label>
            <Input id="institution" value={institution} onChange={e => setInstitution(e.target.value)} className="col-span-3" placeholder="e.g. University of Delhi" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="year" className="text-right">Year</Label>
            <Input id="year" value={year} onChange={e => setYear(e.target.value)} className="col-span-3" placeholder="e.g. 2018" />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" onClick={handleSubmit}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


function AddCertificateDialog({ onAdd }: { onAdd: (cert: Omit<Certification, 'id'>) => void }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [organization, setOrganization] = React.useState("");
  const [year, setYear] = React.useState("");
  const { toast } = useToast();

  const handleSubmit = () => {
    if (name && organization && year) {
      onAdd({ name, organization, year });
      setIsOpen(false);
      setName("");
      setOrganization("");
      setYear("");
    } else {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please fill out all fields.",
        });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Certificate
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Certificate</DialogTitle>
          <DialogDescription>
            Fill in the details of your certification. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Certificate</Label>
            <Input id="name" value={name} onChange={e => setName(e.target.value)} className="col-span-3" placeholder="e.g. Certified Professional in HR" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="organization" className="text-right">Organization</Label>
            <Input id="organization" value={organization} onChange={e => setOrganization(e.target.value)} className="col-span-3" placeholder="e.g. HRCI" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="year" className="text-right">Year</Label>
            <Input id="year" value={year} onChange={e => setYear(e.target.value)} className="col-span-3" placeholder="e.g. 2020" />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" onClick={handleSubmit}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
