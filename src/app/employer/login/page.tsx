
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { auth } from "@/lib/firebase";
import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "@/components/logo";


const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12.24 10.28c-1.48-.06-2.52-1.34-2.52-2.78s1.04-2.72 2.52-2.78c1.48.06 2.52 1.34 2.52 2.78s-1.04 2.72-2.52 2.78z" />
        <path d="M12.24 10.28c-1.48-.06-2.52-1.34-2.52-2.78s1.04-2.72 2.52-2.78c1.48.06 2.52 1.34 2.52 2.78s-1.04 2.72-2.52 2.78z" />
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25h-9.8v3.9h5.66c-.24 1.25-.97 2.32-2.13 3.06v2.5h3.2c1.88-1.74 2.96-4.32 2.96-7.21z" />
        <path d="M12.56 22.25c2.68 0 4.92-0.9 6.56-2.43l-3.2-2.5c-.88.6-2.01.95-3.36.95-2.58 0-4.78-1.73-5.57-4.05h-3.3v2.58c1.55 3.08 4.79 5.25 8.57 5.25z" />
        <path d="M7 14.3c-.22-.65-.35-1.34-.35-2.05s.13-1.4.35-2.05v-2.58h-3.3c-1.2 2.4-1.2 5.2 0 7.62l3.3-2.59z" />
    </svg>
);

export default function EmployerLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push("/employer/dashboard");
    } catch (error) {
      console.error("Error during Google sign-in:", error);
      toast({
        variant: "destructive",
        title: "Sign-in Failed",
        description: "Could not sign in with Google. Please try again.",
      });
    }
  };

  const handleEmailSignIn = async () => {
    if (!email || !password) {
      toast({ variant: "destructive", title: "Login Failed", description: "Please enter both email and password."});
      return;
    }
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      if (!userCredential.user.emailVerified) {
        toast({
          variant: "destructive",
          title: "Email Not Verified",
          description: "Please verify your email before logging in. Check your inbox for a verification link.",
        });
        await auth.signOut();
        return;
      }
      router.push("/employer/dashboard");
    } catch (error: any) {
      console.error("Error during email sign-in:", error);
      toast({
        variant: "destructive",
        title: "Sign-in Failed",
        description: error.message,
      });
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <Link href="/" className="flex justify-center mb-4">
             <Logo className="h-10 w-10 text-primary" />
          </Link>
          <CardTitle className="text-2xl">Employer Login</CardTitle>
          <CardDescription>
            Access the DNP HR network employer dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" className="w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1" onClick={handleGoogleSignIn}>
              <GoogleIcon className="mr-2 h-4 w-4" />
              Sign in with Google
            </Button>
            <div className="my-4 flex items-center">
              <div className="flex-grow border-t border-muted-foreground"></div>
              <span className="mx-4 flex-shrink text-xs uppercase text-muted-foreground">Or continue with</span>
              <div className="flex-grow border-t border-muted-foreground"></div>
            </div>
          <Tabs defaultValue="email">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="email">Email</TabsTrigger>
              <TabsTrigger value="phone">Phone</TabsTrigger>
            </TabsList>
            <TabsContent value="email">
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="employer@company.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                      onChange={(e) => setPassword(e.target.value)}
                    />
                     <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute top-0 right-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(prev => !prev)}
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
              </div>
            </TabsContent>
            <TabsContent value="phone">
               <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="otp">One-Time Password</Label>
                  <Input id="otp" type="text" required />
                </div>
              </div>
            </TabsContent>
          </Tabs>
          <Button onClick={handleEmailSignIn} className="w-full mt-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            Sign In
          </Button>
           <div className="mt-4 text-center text-sm">
            Don't have an account?{" "}
            <Link href="/employer/signup" className="underline">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
