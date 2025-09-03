
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Briefcase, Building, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { onAuthStateChanged, User, updateProfile } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [user, setUser] = React.useState<User | null>(null);
    const [loading, setLoading] = React.useState(true);
    const [formLoading, setFormLoading] = React.useState(false);

    // Common fields
    const [name, setName] = React.useState("");
    const [phone, setPhone] = React.useState("");

    // Candidate specific
    const [headline, setHeadline] = React.useState("");

    // Employer specific
    const [website, setWebsite] = React.useState("");

    const [isEmployer, setIsEmployer] = React.useState(false);

    React.useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                setName(currentUser.displayName || "");
                const token = await currentUser.getIdTokenResult();
                const userRole = token.claims.role || 'candidate';
                setIsEmployer(userRole === 'employer');
            } else {
                router.push('/login');
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, [router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormLoading(true);
        if (!user) {
            toast({ variant: "destructive", title: "Error", description: "You are not logged in." });
            setFormLoading(false);
            return;
        }

        try {
            // We use a dummy photoURL to indicate the profile is complete.
            // In a real app, you might upload a real photo and get the URL.
            await updateProfile(user, {
                displayName: name,
                photoURL: 'completed' 
            });

            // Here you would also save the other details (phone, headline, website)
            // to your database (e.g., Firestore) associated with the user's UID.
            
            toast({
                title: "Welcome!",
                description: "Your profile has been set up successfully.",
            });

            router.push(isEmployer ? '/employer/dashboard' : '/dashboard');

        } catch (error: any) {
            console.error("Failed to update profile:", error);
            toast({
                variant: "destructive",
                title: "Setup Failed",
                description: error.message,
            });
        } finally {
            setFormLoading(false);
        }
    };


    if (loading) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-background">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    const renderCandidateForm = () => (
        <>
            <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="+91 12345 67890"/>
            </div>
            <div className="space-y-2">
                <Label htmlFor="headline">Professional Headline</Label>
                <Input id="headline" value={headline} onChange={(e) => setHeadline(e.target.value)} required placeholder="e.g., Senior Talent Acquisition Specialist" />
            </div>
        </>
    );

    const renderEmployerForm = () => (
        <>
            <div className="space-y-2">
                <Label htmlFor="name">Company Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="space-y-2">
                <Label htmlFor="phone">Company Phone</Label>
                <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="+91 12345 67890"/>
            </div>
            <div className="space-y-2">
                <Label htmlFor="website">Company Website</Label>
                <Input id="website" type="url" value={website} onChange={(e) => setWebsite(e.target.value)} required placeholder="https://yourcompany.com" />
            </div>
        </>
    );

    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Card className="w-full max-w-lg">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        {isEmployer ? (
                            <Building className="h-10 w-10 text-primary" />
                        ) : (
                            <Briefcase className="h-10 w-10 text-primary" />
                        )}
                    </div>
                    <CardTitle className="text-2xl">Welcome to DNP HR network!</CardTitle>
                    <CardDescription>
                        Let's get your profile set up. Please fill out the details below to continue.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {isEmployer ? renderEmployerForm() : renderCandidateForm()}
                        <Button type="submit" className="w-full mt-6" disabled={formLoading}>
                            {formLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                            {formLoading ? "Saving..." : "Complete Profile"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}

