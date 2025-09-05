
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
import { Eye, EyeOff, Upload, Loader2, ImageIcon } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { storage, db } from "@/lib/firebase"
import { ref, uploadBytes, getDownloadURL } from "firebase/storage"
import { doc, setDoc, getDoc } from "firebase/firestore"
import { useAuth } from "@/hooks/use-auth"
import Image from "next/image"

export default function AdminSettingsPage() {
  const { theme } = useTheme()
  const { toast } = useToast()
  const { user } = useAuth(); // Using the reliable auth hook

  const [showCurrentPassword, setShowCurrentPassword] = React.useState(false);
  const [showNewPassword, setShowNewPassword] = React.useState(false);

  const [logoFile, setLogoFile] = React.useState<File | null>(null);
  const [logoPreview, setLogoPreview] = React.useState<string | null>(null);
  const [isUploading, setIsUploading] = React.useState(false);
  const [isLoadingLogo, setIsLoadingLogo] = React.useState(true);

  // Fetch the current logo only when an authenticated user is available
  React.useEffect(() => {
    // Only run if the user is authenticated.
    if (user) {
      const fetchLogo = async () => {
        setIsLoadingLogo(true);
        try {
          const docRef = doc(db, "config", "branding");
          const docSnap = await getDoc(docRef);
          if (docSnap.exists() && docSnap.data().logoUrl) {
            setLogoPreview(docSnap.data().logoUrl);
          }
        } catch (error) {
          console.error("Error fetching logo:", error);
          // This might happen if the doc doesn't exist yet, which is fine.
        } finally {
          setIsLoadingLogo(false);
        }
      };
      fetchLogo();
    }
  }, [user]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!logoFile) {
      toast({ variant: "destructive", title: "No file selected", description: "Please select a logo file to upload." });
      return;
    }
    if (!user) {
      toast({ variant: "destructive", title: "Authentication Error", description: "You must be logged in to upload a logo." });
      return;
    }

    setIsUploading(true);
    try {
      // The path must match the Storage security rules
      const storageRef = ref(storage, 'branding/logo');
      await uploadBytes(storageRef, logoFile);
      const downloadURL = await getDownloadURL(storageRef);
      
      // The path must match the Firestore security rules
      const configRef = doc(db, "config", "branding");
      await setDoc(configRef, { logoUrl: downloadURL }, { merge: true });

      setLogoFile(null); 
      toast({
        title: "Logo Uploaded Successfully",
        description: "Your new company logo is now live across the site.",
      });
      
    } catch (error: any) {
      console.error("Logo upload failed:", error);
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: "An error occurred. Please check the console and ensure your security rules are published.",
      });
    } finally {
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
          <form onSubmit={handleLogoUpload} className="space-y-6">
            <div className="space-y-2">
              <Label>Company Logo</Label>
              <div className="flex items-center gap-4">
                <div className="h-24 w-24 flex-shrink-0 border rounded-md flex items-center justify-center bg-muted/50 overflow-hidden">
                   {isLoadingLogo ? (
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                   ) : logoPreview ? (
                      <Image src={logoPreview} alt="Logo preview" width={96} height={96} className="object-contain h-full w-full" />
                   ) : (
                      <div className="text-center text-muted-foreground">
                        <ImageIcon className="h-8 w-8 mx-auto" />
                        <p className="text-xs mt-1">Preview</p>
                      </div>
                   )}
                </div>
                 <div className="flex-1 space-y-2">
                   <Input id="logo-upload" type="file" accept="image/png, image/jpeg, image/gif, image/svg+xml" onChange={handleFileChange} disabled={isUploading} className="max-w-xs"/>
                   <p className="text-xs text-muted-foreground">Upload a PNG, JPG, GIF, or SVG file. Recommended size: 200x50 pixels.</p>
                 </div>
              </div>
            </div>
            
            <Button type="submit" disabled={isUploading || !logoFile}>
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
          <Button>Update Password</Button>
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
