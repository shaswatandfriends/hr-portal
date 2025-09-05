
"use client"

import * as React from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AnimatedThemeToggle } from "@/components/animated-theme-toggle"
import { useTheme } from "next-themes"
import { Eye, EyeOff, Upload, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { storage, db } from "@/lib/firebase"
import { ref, uploadBytes, getDownloadURL } from "firebase/storage"
import { doc, setDoc, getDoc } from "firebase/firestore"
import { Logo } from "@/components/logo"
import { useAuth } from "@/hooks/use-auth"

export default function AdminSettingsPage() {
  const { theme } = useTheme()
  const { toast } = useToast()
  const { user } = useAuth(); // Use the reliable auth hook

  const [showCurrentPassword, setShowCurrentPassword] = React.useState(false);
  const [showNewPassword, setShowNewPassword] = React.useState(false);

  const [logoFile, setLogoFile] = React.useState<File | null>(null);
  const [logoPreview, setLogoPreview] = React.useState<string | null>(null);
  const [isUploading, setIsUploading] = React.useState(false);
  const [isLoadingLogo, setIsLoadingLogo] = React.useState(true);

  React.useEffect(() => {
    // Only fetch the logo if we have a user.
    // The useAuth hook ensures `user` is only populated when auth is confirmed.
    if (user) {
      const fetchLogo = async () => {
        setIsLoadingLogo(true);
        try {
          const docRef = doc(db, "config", "branding");
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setLogoPreview(docSnap.data().logoUrl);
          } else {
            setLogoPreview(null);
          }
        } catch (error) {
          console.error("Error fetching logo:", error);
          setLogoPreview(null); // Ensure preview is cleared on error
          toast({
            variant: "destructive",
            title: "Failed to load logo",
            description: "Could not fetch the current logo from the database.",
          });
        } finally {
          setIsLoadingLogo(false);
        }
      };
      fetchLogo();
    } else {
      // If there's no user, we are not loading.
      setIsLoadingLogo(false);
    }
  }, [user, toast]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      // Use FileReader to create a local preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent default form submission
    if (!logoFile) {
      toast({
        variant: "destructive",
        title: "No file selected",
        description: "Please select a logo image to upload.",
      });
      return;
    }
    if (!user) {
      toast({ variant: "destructive", title: "Authentication Error", description: "You must be logged in to upload a logo."});
      return;
    }

    setIsUploading(true);
    try {
      // 1. Upload to Storage
      const storageRef = ref(storage, 'branding/logo');
      await uploadBytes(storageRef, logoFile);
      const downloadURL = await getDownloadURL(storageRef);
      
      // 2. Save URL to Firestore
      const configRef = doc(db, "config", "branding");
      await setDoc(configRef, { logoUrl: downloadURL });

      // 3. Update state and notify user
      setLogoPreview(downloadURL); // Set the preview to the final URL
      setLogoFile(null); 
      toast({
        title: "Logo Uploaded Successfully",
        description: "Your new logo is now live across the application.",
      });
      
    } catch (error: any) {
      console.error("Logo upload failed:", error);
      let description = "An unexpected error occurred. Check console for details.";
      if (error.code) {
        switch (error.code) {
          case 'storage/unauthorized':
          case 'storage/unauthenticated':
          case 'permission-denied': // Firestore permission error
            description = "You do not have permission to perform this action. Please check your Firebase rules.";
            break;
        }
      }
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: description,
      });
    } finally {
      // THIS IS CRUCIAL: Ensure the loading state is always turned off.
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-heading">Settings</h1>
        <p className="text-muted-foreground">
          Manage your admin account and site-wide settings.
        </p>
      </div>
      
       <Card>
        <CardHeader>
          <CardTitle>Branding</CardTitle>
          <CardDescription>
            Customize the application's logo. This will appear for all users.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogoUpload} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="logo-upload">Company Logo</Label>
              <Input id="logo-upload" type="file" accept="image/png, image/jpeg, image/gif, image/svg+xml" onChange={handleFileChange} disabled={isUploading} />
              <p className="text-xs text-muted-foreground">Upload a PNG, JPG, GIF, or SVG file. Recommended size: 200x50 pixels.</p>
            </div>
            
            <div className="mt-4">
              <Label>Logo Preview</Label>
              <div className="mt-2 p-4 border rounded-md flex justify-center items-center bg-muted/50 h-24">
                {isLoadingLogo ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : logoPreview ? (
                  <Logo logoUrl={logoPreview} className="h-12 w-auto" />
                ) : (
                  <p className="text-sm text-muted-foreground">No logo uploaded</p>
                )}
              </div>
            </div>

            <Button type="submit" disabled={isUploading || !logoFile} className="transition-all duration-300 hover:shadow-lg hover-translate-y-1">
              {isUploading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                 <>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Logo
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>


      <Card>
        <CardHeader>
          <CardTitle>Admin Account</CardTitle>
          <CardDescription>
            Manage your administrator account security settings.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" defaultValue={user?.email || ""} disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="current-password">Current Password</Label>
            <div className="relative">
              <Input id="current-password" type={showCurrentPassword ? "text" : "password"} />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute top-0 right-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowCurrentPassword(prev => !prev)}
              >
                {showCurrentPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="sr-only">{showCurrentPassword ? 'Hide password' : 'Show password'}</span>
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-password">New Password</Label>
            <div className="relative">
              <Input id="new-password" type={showNewPassword ? "text" : "password"} />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute top-0 right-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowNewPassword(prev => !prev)}
              >
                {showNewPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="sr-only">{showNewPassword ? 'Hide password' : 'Show password'}</span>
              </Button>
            </div>
          </div>
          <Button className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">Update Password</Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Customize the look and feel of the application for your session.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
           <div>
            <h4 className="font-medium">Theme</h4>
            <p className="text-sm text-muted-foreground">
              Current theme: <span className="capitalize font-semibold">{theme}</span>
            </p>
           </div>
          <AnimatedThemeToggle />
        </CardContent>
      </Card>

    </div>
  )
}
