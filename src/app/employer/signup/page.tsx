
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
import { auth } from "@/lib/firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { Briefcase } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";


const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12.24 10.28c-1.48-.06-2.52-1.34-2.52-2.78s1.04-2.72 2.52-2.78c1.48.06 2.52 1.34 2.52 2.78s-1.04 2.72-2.52 2.78z" />
        <path d="M12.24 10.28c-1.48-.06-2.52-1.34-2.52-2.78s1.04-2.72 2.52-2.78c1.48.06 2.52 1.34 2.52 2.78s-1.04 2.72-2.52 2.78z" />
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25h-9.8v3.9h5.66c-.24 1.25-.97 2.32-2.13 3.06v2.5h3.2c1.88-1.74 2.96-4.32 2.96-7.21z" />
        <path d="M12.56 22.25c2.68 0 4.92-0.9 6.56-2.43l-3.2-2.5c-.88.6-2.01.95-3.36.95-2.58 0-4.78-1.73-5.57-4.05h-3.3v2.58c1.55 3.08 4.79 5.25 8.57 5.25z" />
        <path d="M7 14.3c-.22-.65-.35-1.34-.35-2.05s.13-1.4.35-2.05v-2.58h-3.3c-1.2 2.4-1.2 5.2 0 7.62l3.3-2.59z" />
    </svg>
);

export default function EmployerSignupPage() {
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push("/employer/dashboard");
    } catch (error) {
      console.error("Error during Google sign-in:", error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <Link href="/" className="flex justify-center mb-4">
             <Briefcase className="h-10 w-10 text-primary" />
          </Link>
          <CardTitle className="text-2xl">Create Employer Account</CardTitle>
          <CardDescription>
            Start hiring top HR talent today.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Button variant="outline" className="w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1" onClick={handleGoogleSignIn}>
                <GoogleIcon className="mr-2 h-4 w-4" />
                Sign up with Google
            </Button>
            <div className="my-4 flex items-center">
              <div className="flex-grow border-t border-muted-foreground"></div>
              <span className="mx-4 flex-shrink text-xs uppercase text-muted-foreground">Or continue with</span>
              <div className="flex-grow border-t border-muted-foreground"></div>
            </div>
            <div className="space-y-4">
               <div className="space-y-2">
                <Label htmlFor="company-name">Company Name</Label>
                <Input id="company-name" type="text" placeholder="Your Company Inc." required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="employer@company.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
              </div>
            </div>
          <Button type="submit" className="w-full mt-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1" asChild>
            <Link href="/employer/dashboard">Create Account</Link>
          </Button>
           <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/employer/login" className="underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
