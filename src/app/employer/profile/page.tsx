
"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Lightbulb, Loader2, Save, Upload } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CircularProgress } from "@/components/ui/circular-progress";
import { useToast } from "@/hooks/use-toast";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";

// This is the shape of the profile data, starting empty for new users.
const initialProfile = {
  name: "",
  email: "",
  phone: "",
  logoUrl: "",
  website: "",
  about: "",
  companySize: "",
  profileCompletion: 0,
};

export default function EmployerProfilePage() {
  const [user, setUser] = React.useState<User | null>(null);
  const [profile, setProfile] = React.useState(initialProfile);
  const [loading, setLoading] = React.useState(true);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [logoPreview, setLogoPreview] = React.useState("");
  const { toast } = useToast();

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // In a real app, fetch profile from a database.
        // For now, we populate from auth and leave the rest blank.
        setProfile({
          ...initialProfile,
          name: currentUser.displayName || "",
          email: currentUser.email || "",
          logoUrl: currentUser.photoURL || "",
        });
        setLogoPreview(currentUser.photoURL || "");
      } else {
        setUser(null);
        setProfile(initialProfile);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const incompleteSections = [];
  if (!profile.phone) incompleteSections.push("Add a contact phone number.");
  if (!profile.logoUrl) incompleteSections.push("Upload a company logo.");
  if (!profile.about) incompleteSections.push("Write a company description.");
  if (!profile.website) incompleteSections.push("Add your company website.");
  if (profile.profileCompletion < 100) incompleteSections.push("Complete all sections to attract top talent.");

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      // Create a temporary URL for immediate preview
      const previewUrl = URL.createObjectURL(file);
      setLogoPreview(previewUrl);
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      // In a real app, you would upload the file to Firebase Storage here
      // and get the download URL.
      setProfile(prev => ({...prev, logoUrl: logoPreview }));
      toast({
        title: "Logo Ready to Save",
        description: "Your new company logo is ready. Don't forget to save changes.",
      });
    }
  };
  
  const handleSaveChanges = () => {
    // In a real app, this would save the entire profile object to your database.
    toast({
      title: "Profile Saved",
      description: "Your company's profile has been successfully updated.",
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const getAvatarFallback = (name: string) => {
    if (!name) return "C";
    return name.substring(0, 2).toUpperCase();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Company Profile</h1>
            <p className="text-muted-foreground">Update your company's information to attract top talent.</p>
        </div>
        <Button onClick={handleSaveChanges} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <Save className="mr-2 h-4 w-4" />
            Save Changes
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Company Information */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Company Information</CardTitle>
            <CardDescription>Manage your company's public details and contact information.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                  <Avatar className="h-24 w-24 border">
                      <AvatarImage src={logoPreview} alt={profile.name} className="object-contain" data-ai-hint="logo company" />
                      <AvatarFallback>{getAvatarFallback(profile.name)}</AvatarFallback>
                  </Avatar>
                  <div className="grid gap-2 flex-1">
                      <Label htmlFor="company-logo">Company Logo</Label>
                       <div className="flex items-center gap-2">
                          <Input id="company-logo" type="file" accept="image/*" onChange={handleFileSelect} />
                           <Button variant="outline" onClick={handleUpload} disabled={!selectedFile} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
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
                      <Input id="name" value={profile.name} onChange={e => setProfile(p => ({...p, name: e.target.value}))} />
                  </div>
                  <div className="space-y-2">
                      <Label htmlFor="email">Contact Email</Label>
                      <Input id="email" type="email" value={profile.email} disabled />
                  </div>
                   <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" value={profile.phone} onChange={e => setProfile(p => ({...p, phone: e.target.value}))} placeholder="+91 12345 67890" />
                  </div>
                  <div className="space-y-2">
                      <Label htmlFor="website">Website</Label>
                      <Input id="website" value={profile.website} onChange={e => setProfile(p => ({...p, website: e.target.value}))} placeholder="https://yourcompany.com"/>
                  </div>
                  <div className="space-y-2">
                      <Label htmlFor="company-size">Company Size</Label>
                      <Select value={profile.companySize} onValueChange={value => setProfile(p => ({...p, companySize: value}))}>
                          <SelectTrigger id="company-size" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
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
                      value={profile.about}
                      onChange={e => setProfile(p => ({...p, about: e.target.value}))}
                      placeholder="Describe your company culture, mission, and values..."
                      rows={5}
                  />
               </div>
          </CardContent>
        </Card>

         {/* Profile Strength */}
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Profile Strength</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    <CircularProgress progress={profile.profileCompletion} size={120} strokeWidth={10} />
                    <p className="text-center text-muted-foreground text-sm">Complete your profile to attract the best talent.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                  <CardTitle>Suggestions</CardTitle>
                </CardHeader>
                <CardContent>
                    {incompleteSections.length > 0 ? (
                    <ul className="space-y-3">
                        {incompleteSections.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <Lightbulb className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-muted-foreground">{tip}</span>
                        </li>
                        ))}
                    </ul>
                    ) : (
                    <div className="text-center text-muted-foreground py-4">
                        <CheckCircle2 className="h-8 w-8 mx-auto mb-2 text-green-500" />
                        <p className="text-sm">Profile is looking great!</p>
                    </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  )
}
