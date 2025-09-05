
"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { CheckCircle, Eye, EyeOff, Loader2, XCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "@/components/logo";

export default function AdminSignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [passwordStrength, setPasswordStrength] = React.useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });

  React.useEffect(() => {
    // Prevent creating more than one admin
    const checkAdminExists = async () => {
      const docRef = doc(db, "config", "admin");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        toast({
            variant: "destructive",
            title: "Admin Exists",
            description: "An admin account has already been created for this project.",
        });
        router.push('/admin/login');
      }
    };
    checkAdminExists();
  }, [router, toast]);

  const checkPasswordStrength = (password: string) => {
    setPasswordStrength({
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password),
    });
  }
  
  const isPasswordValid = Object.values(passwordStrength).every(Boolean);

  const setRole = async (uid: string, role: string) => {
    const response = await fetch('/api/set-role', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uid, role }),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to set user role.');
    }
  };


  const handleEmailSignUp = async () => {
    if (!fullName || !email || !password) {
       toast({ variant: "destructive", title: "Missing Information", description: "Please fill in all fields." });
      return;
    }
     if (!isPasswordValid) {
      toast({ variant: "destructive", title: "Weak Password", description: "Please ensure your password meets all the requirements." });
      return;
    }
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: fullName });
      
      // Set the custom role to 'admin'
      await setRole(userCredential.user.uid, 'admin');

      // Create a document to signify that the admin account is created
      await setDoc(doc(db, "config", "admin"), { created: true, uid: userCredential.user.uid });
      
      toast({
        title: "Admin Account Created",
        description: "You can now log in with your new credentials."
      });

      router.push("/admin/login");

    } catch (error: any) {
      console.error("Error during admin sign-up:", error);
      toast({
        variant: "destructive",
        title: "Sign-up Failed",
        description: error.message,
      });
    } finally {
        setLoading(false);
    }
  };
  
  const StrengthIndicator = ({ met, text }: { met: boolean; text: string }) => (
    <div className={`flex items-center text-xs ${met ? 'text-green-600' : 'text-muted-foreground'}`}>
        {met ? <CheckCircle className="mr-2 h-4 w-4" /> : <XCircle className="mr-2 h-4 w-4" />}
        <span>{text}</span>
    </div>
  );

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <Link href="/" className="flex justify-center mb-4">
             <Logo className="h-10 w-10 text-primary" />
          </Link>
          <CardTitle className="text-2xl">Create Admin Account</CardTitle>
          <CardDescription>
            Set up the master administrator for the platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  type="text" 
                  placeholder="Admin User" 
                  required 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  disabled={loading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    required 
                    value={password}
                    disabled={loading}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      checkPasswordStrength(e.target.value);
                    }}
                  />
                   <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute top-0 right-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(prev => !prev)}
                      disabled={loading}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span className="sr-only">{showPassword ? 'Hide password' : 'Show password'}</span>
                    </Button>
                </div>
              </div>
              {password.length > 0 && (
                <div className="p-2 space-y-1">
                    <StrengthIndicator met={passwordStrength.length} text="At least 8 characters" />
                    <StrengthIndicator met={passwordStrength.uppercase} text="At least one uppercase letter" />
                    <StrengthIndicator met={passwordStrength.lowercase} text="At least one lowercase letter" />
                    <StrengthIndicator met={passwordStrength.number} text="At least one number" />
                    <StrengthIndicator met={passwordStrength.special} text="At least one special character" />
                </div>
              )}
            </div>
          <Button onClick={handleEmailSignUp} className="w-full mt-6" disabled={loading || !isPasswordValid}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Create Admin Account
          </Button>
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/admin/login" className="underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
