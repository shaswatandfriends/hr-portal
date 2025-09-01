
'use client';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, Briefcase, CheckCircle2, FileText, Linkedin, Award } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";

const recommendedJobs = [
    {
      title: "Recruitment Specialist",
      company: "Stripe",
      location: "Remote",
    },
    {
      title: "HR Business Partner",
      company: "Google",
      location: "Bengaluru, KA",
    },
    {
      title: "Payroll Coordinator",
      company: "Netflix",
      location: "Mumbai, MH",
    }
]

export default function DashboardPage() {
  return (
    <div className="container mx-auto">
      <div className="mb-8 space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Candidate Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Anjali! Let's land your next HR role.</p>
      </div>
      
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Recommended For You</CardTitle>
                    <CardDescription>Based on your profile and saved searches.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {recommendedJobs.map((job, index) => (
                            <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50">
                                <div className="flex items-center gap-4">
                                    <div className="bg-muted p-3 rounded-md">
                                        <Briefcase className="h-6 w-6 text-muted-foreground"/>
                                    </div>
                                    <div>
                                        <p className="font-semibold">{job.title}</p>
                                        <p className="text-sm text-muted-foreground">{job.company} &middot; {job.location}</p>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm">
                                    View
                                    <ArrowRight className="ml-2 h-4 w-4"/>
                                </Button>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Your Verification Progress</CardTitle>
                    <div className="flex items-center gap-2 pt-2">
                        <Progress value={66} className="w-full" />
                        <span className="text-sm font-medium text-muted-foreground">2/3</span>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-start gap-4 p-3 rounded-lg bg-green-50 border border-green-200">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5"/>
                        <div>
                            <p className="font-semibold">LinkedIn / ID Verified</p>
                            <p className="text-sm text-muted-foreground">Your identity is confirmed.</p>
                             <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-800">✅ Basic Verified</span>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 p-3 rounded-lg border bg-amber-50 border-amber-200">
                        <FileText className="h-5 w-5 text-amber-600 mt-0.5"/>
                        <div>
                            <p className="font-semibold">Reference Verification</p>
                            <p className="text-sm text-muted-foreground">Admin team has contacted your references.</p>
                            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">🏅 In Progress</span>
                        </div>
                    </div>
                     <div className="flex items-start gap-4 p-3 rounded-lg border">
                        <Award className="h-5 w-5 text-muted-foreground mt-0.5"/>
                        <div>
                            <p className="font-semibold text-muted-foreground">Skill Certification</p>
                            <p className="text-sm text-muted-foreground">Prove your expertise in HR functions.</p>
                             <Button size="sm" variant="outline" className="mt-2">Take Test</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
