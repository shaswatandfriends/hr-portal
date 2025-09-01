
"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save, Upload } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


// Mock data - in a real app, this would be fetched for the logged-in employer
const initialProfile = {
  name: "TechCorp",
  email: "hr@techcorp.com",
  phone: "+91 98765 43210",
  logoUrl: "/placeholder.svg?text=TC",
  website: "https://www.techcorp.com",
  about: "TechCorp is a leading innovator in enterprise software solutions, dedicated to helping businesses streamline their operations and achieve digital transformation. We foster a culture of collaboration and growth.",
  companySize: "501-1000 employees",
};

export default function EmployerProfilePage() {
  const [profile, setProfile] = React.useState(initialProfile);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      // In a real app, you would upload the file to a server.
      // Here, we'll just update the profile state to show the change.
      setProfile(prev => ({...prev, logoUrl: URL.createObjectURL(selectedFile) }));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Company Profile</h1>
            <p className="text-muted-foreground">Update your company's information to attract top talent.</p>
        </div>
        <Button>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
        </Button>
      </div>

      {/* Company Information */}
      <Card>
        <CardHeader>
          <CardTitle>Company Information</CardTitle>
          <CardDescription>Manage your company's public details and contact information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center gap-6">
                <Avatar className="h-24 w-24 border">
                    <AvatarImage src={profile.logoUrl} alt={profile.name} className="object-contain"/>
                    <AvatarFallback>{profile.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="grid gap-2 flex-1">
                    <Label htmlFor="company-logo">Company Logo</Label>
                     <div className="flex items-center gap-2">
                        <Input id="company-logo" type="file" accept="image/*" onChange={handleFileSelect} />
                         <Button variant="outline" onClick={handleUpload} disabled={!selectedFile}>
                            <Upload className="mr-2 h-4 w-4" />
                            Upload
                        </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 5MB.</p>
                </div>
            </div>
             <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="name">Company Name</Label>
                    <Input id="name" defaultValue={profile.name} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Contact Email</Label>
                    <Input id="email" type="email" defaultValue={profile.email} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" defaultValue={profile.phone} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="website">Website</Label>
                    <Input id="website" defaultValue={profile.website} placeholder="https://yourcompany.com"/>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="company-size">Company Size</Label>
                    <Select defaultValue={profile.companySize}>
                        <SelectTrigger id="company-size">
                            <SelectValue placeholder="Select company size" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="1-10 employees">1-10 employees</SelectItem>
                            <SelectItem value="11-50 employees">11-50 employees</SelectItem>
                            <SelectItem value="51-200 employees">51-200 employees</SelectItem>
                            <SelectItem value="201-500 employees">201-500 employees</SelectItem>
                            <SelectItem value="501-1000 employees">501-1000 employees</SelectItem>
                            <SelectItem value="1001-5000 employees">1001-5000 employees</SelectItem>
                            <SelectItem value="5000+ employees">5000+ employees</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
             </div>
             <div className="space-y-2">
                <Label htmlFor="about">About Company</Label>
                <Textarea 
                    id="about" 
                    defaultValue={profile.about}
                    placeholder="Describe your company culture, mission, and values..."
                    rows={5}
                />
             </div>
        </CardContent>
      </Card>
    </div>
  )
}
