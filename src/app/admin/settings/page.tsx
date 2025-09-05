
"use client"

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
import * as React from "react"
import { Eye, EyeOff, Upload, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { storage, db } from "@/lib/firebase"
import { ref, uploadBytes, getDownloadURL } from "firebase/storage"
import { doc, setDoc, onSnapshot } from "firebase/firestore"
import { Logo } from "@/components/logo"

export default function AdminSettingsPage() {
  const { theme } = useTheme()
  const { toast } = useToast()
  const [showCurrentPassword, setShowCurrentPassword] = React.useState(false);
  const [showNewPassword, setShowNewPassword] = React.useState(false);

  const [logoFile, setLogoFile] = React.useState<File | null>(null);
  const [logoPreview, setLogoPreview] = React.useState<string | null>(null);
  const [isUploading, setIsUploading] = React.useState(false);
  const [loadingLogo, setLoadingLogo] = React.useState(true);


  React.useEffect(() => {
    const docRef = doc(db, "config", "branding");
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      setLoadingLogo(false);
      if (docSnap.exists()) {
        const url = docSnap.data().logoUrl;
        setLogoPreview(url);
      } else {
        setLogoPreview(null);
      }
    }, (error) => {
      setLoadingLogo(false);
      console.error("Error fetching logo from Firestore:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch current logo.",
      });
    });
    return () => unsubscribe();
  }, [toast]);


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

  const handleLogoUpload = async () => {
    if (!logoFile) {
      toast({
        variant: "destructive",
        title: "No file selected",
        description: "Please select a logo image to upload.",
      });
      return;
    }

    setIsUploading(true);
    try {
      const storageRef = ref(storage, 'branding/logo');
      await uploadBytes(storageRef, logoFile);
      const downloadURL = await getDownloadURL(storageRef);
      
      const configRef = doc(db, "config", "branding");
      // Using setDoc without merge will create the document if it doesn't exist,
      // or overwrite it if it does. This fixes the bug where the first upload fails.
      await setDoc(configRef, { logoUrl: downloadURL });

      setLogoPreview(downloadURL); 
      setLogoFile(null); 

      toast({
        title: "Logo Uploaded Successfully",
        description: "Your new logo is now live across the application.",
      });
      
    } catch (error: any) {
      console.error("Logo upload failed:", error);
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: "There was an error uploading your logo. Please try again.",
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
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="logo-upload">Company Logo</Label>
            <Input id="logo-upload" type="file" accept="image/png, image/jpeg, image/gif, image/svg+xml" onChange={handleFileChange} disabled={isUploading} />
             <p className="text-xs text-muted-foreground">Upload a PNG, JPG, GIF, or SVG file. Recommended size: 200x50 pixels.</p>
          </div>
          {loadingLogo ? (
            <div className="mt-4">
              <Label>Logo Preview</Label>
              <div className="mt-2 p-4 border rounded-md flex justify-center items-center bg-muted/50 h-24">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            </div>
          ) : logoPreview ? (
            <div className="mt-4">
              <Label>Logo Preview</Label>
              <div className="mt-2 p-4 border rounded-md flex justify-center items-center bg-muted/50 h-24">
                <Logo logoUrl={logoPreview} className="h-12 w-auto" />
              </div>
            </div>
          ) : (
             <div className="mt-4">
              <Label>Logo Preview</Label>
              <div className="mt-2 p-4 border rounded-md flex justify-center items-center bg-muted/50 h-24">
                <p className="text-sm text-muted-foreground">No logo uploaded</p>
              </div>
            </div>
          )}
          <Button onClick={handleLogoUpload} disabled={isUploading || !logoFile} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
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
            <Input id="email" type="email" defaultValue="admin@hrjobs.com" disabled />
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
