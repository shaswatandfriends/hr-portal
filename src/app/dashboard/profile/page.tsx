
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle, Trash2, Save, Loader2 } from "lucide-react";
import { useState } from "react";
import { parseResume, ParsedResume } from "@/ai/flows/parse-resume-flow";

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
};


export default function ProfilePage() {
  const [profile, setProfile] = useState(initialProfile);
  const [isParsing, setIsParsing] = useState(false);
  const [newResumeFile, setNewResumeFile] = useState<File | null>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setNewResumeFile(file);
      setIsParsing(true);
      try {
        const reader = new FileReader();
        reader.onloadend = async () => {
          const dataUri = reader.result as string;
          const parsedData: ParsedResume = await parseResume({ resumeDataUri: dataUri });
          
          setProfile(prevProfile => ({
            ...prevProfile,
            headline: parsedData.headline || prevProfile.headline,
            workExperience: parsedData.workExperience.map((exp, index) => ({...exp, id: index + 1})) || prevProfile.workExperience,
            education: parsedData.education.map((edu, index) => ({...edu, id: index + 1})) || prevProfile.education,
            skills: parsedData.skills || prevProfile.skills,
            resumeUrl: file.name,
          }));
        };
        reader.readAsDataURL(file);
      } catch (error) {
        console.error("Failed to parse resume:", error);
        // Optionally, show a toast notification to the user
      } finally {
        setIsParsing(false);
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">My Profile</h1>
            <p className="text-muted-foreground">Update your professional information to stand out to employers.</p>
        </div>
        <Button disabled={isParsing}>
            {isParsing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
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
                <Avatar className="h-24 w-24">
                    <AvatarImage src={profile.avatarUrl} alt={profile.name} />
                    <AvatarFallback>{profile.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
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
                    <Input id="headline" value={profile.headline} onChange={(e) => setProfile({...profile, headline: e.target.value})} placeholder="e.g., Senior Talent Acquisition Specialist"/>
                </div>
             </div>
        </CardContent>
      </Card>

       {/* Resume */}
      <Card>
        <CardHeader>
          <CardTitle>Resume/CV</CardTitle>
           <CardDescription>Upload your latest resume. This will be visible to employers and will auto-fill your profile.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 p-4 border rounded-lg">
             <p className="flex-1 text-sm font-medium">
                {newResumeFile ? `Current file: ${newResumeFile.name}` : "No resume uploaded."}
            </p>
            <Button variant="outline" disabled>
                Replace Resume
            </Button>
          </div>
           <div className="space-y-2">
                <Label htmlFor="resume-file">Upload New Resume</Label>
                <Input id="resume-file" type="file" onChange={handleFileChange} disabled={isParsing} accept=".pdf,.doc,.docx" />
                <p className="text-xs text-muted-foreground">
                    {isParsing ? "Parsing your resume, please wait..." : "Upload a new resume to automatically update your profile. (PDF, DOC, DOCX)"}
                </p>
            </div>
        </CardContent>
      </Card>


      {/* Work Experience */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Work Experience</CardTitle>
              <CardDescription>Detail your professional journey.</CardDescription>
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
                <CardDescription>List your academic qualifications.</CardDescription>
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
                <Input id="skills" placeholder="e.g., Talent Sourcing, HR Analytics" />
                <p className="text-xs text-muted-foreground">Press Enter to add a skill.</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-4">
                {profile.skills.map(skill => (
                    <div key={skill} className="flex items-center gap-1 bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm">
                        <span>{skill}</span>
                        <Button variant="ghost" size="icon" className="h-5 w-5 rounded-full">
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
