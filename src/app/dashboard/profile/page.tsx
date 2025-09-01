
"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle, Trash2, Save, Upload } from "lucide-react";
import { CircularProgress } from "@/components/ui/circular-progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";


// Mock data - in a real app, this would be fetched for the logged-in user
const initialProfile = {
  name: "Anjali Sharma",
  email: "anjali.sharma@example.com",
  phone: "+91 99887 76655",
  avatarUrl: "https://i.pravatar.cc/150?img=1",
  headline: "Experienced HR Professional with 5+ years in talent acquisition and employee relations.",
  resumeUrl: "/resume-placeholder.pdf",
  workExperience: [
    { id: 1, title: "HR Manager", company: "Innovate Inc.", duration: "Jan 2021 - Present" },
    { id: 2, title: "HR Associate", company: "Tech Solutions", duration: "Jun 2018 - Dec 2020" },
  ],
  education: [
    { id: 1, degree: "MBA in Human Resources", institution: "University of Delhi", year: "2018" },
  ],
  skills: ["Talent Acquisition", "Employee Relations", "Performance Management", "HR Policies", "Recruiting"],
  profileCompletion: 85,
};


export default function ProfilePage() {
  const [profile, setProfile] = React.useState(initialProfile);
  const [newSkill, setNewSkill] = React.useState("");

  const incompleteSections = [];
  if (!profile.headline) incompleteSections.push("Headline");
  if (!profile.resumeUrl) incompleteSections.push("Resume");
  if (profile.workExperience.length === 0) incompleteSections.push("Work Experience");
  if (profile.education.length === 0) incompleteSections.push("Education");
  if (profile.skills.length === 0) incompleteSections.push("Skills");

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

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">My Profile</h1>
            <p className="text-muted-foreground">Update your professional information to stand out to employers.</p>
        </div>
        <Button>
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
                              <AvatarFallback>{profile.name.substring(0, 2).toUpperCase()}</AvatarFallback>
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
                    <Input id="name" defaultValue={profile.name} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" defaultValue={profile.email} disabled />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" defaultValue={profile.phone} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="headline">Professional Headline</Label>
                    <Input id="headline" defaultValue={profile.headline} placeholder="e.g., Senior Talent Acquisition Specialist"/>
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
                    <Input id="resume-file" type="file" accept=".pdf,.doc,.docx" />
                    <Button variant="outline">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload
                    </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                    Current file: {profile.resumeUrl}
                </p>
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
            <Button variant="outline" size="sm">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Experience
            </Button>
        </CardHeader>
        <CardContent className="space-y-4">
            {profile.workExperience.map(exp => (
                <div key={exp.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <div className="flex-1 space-y-1">
                        <h4 className="font-semibold">{exp.title}</h4>
                        <p className="text-sm">{exp.company}</p>
                        <p className="text-xs text-muted-foreground">{exp.duration}</p>
                    </div>
                    <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            ))}
        </CardContent>
      </Card>

      {/* Education */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
             <div>
                <CardTitle>Education</CardTitle>
                <CardDescription>List your academic qualifications. Add your highest degree first.</CardDescription>
             </div>
            <Button variant="outline" size="sm">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Education
            </Button>
        </CardHeader>
        <CardContent className="space-y-4">
            {profile.education.map(edu => (
                <div key={edu.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <div className="flex-1 space-y-1">
                        <h4 className="font-semibold">{edu.degree}</h4>
                        <p className="text-sm">{edu.institution}</p>
                        <p className="text-xs text-muted-foreground">Graduated: {edu.year}</p>
                    </div>
                     <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            ))}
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
