'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, Building, Users, CheckCircle, MapPin, Briefcase } from "lucide-react";

const jobs = [
  { id: '1', title: "Senior Product Manager", location: "Remote", type: "Full-time" },
  { id: '2', title: "UX/UI Designer", location: "New York, NY", type: "Contract" },
  { id: '3', title: "Lead Backend Engineer (Go)", location: "San Francisco, CA", type: "Full-time" },
  { id: '4', title: "Marketing Specialist", location: "Austin, TX", type: "Full-time" },
];

const features = [
    { 
        icon: <Users className="h-8 w-8 text-primary"/>,
        title: "100% HR Niche Focus",
        description: "No more sifting through irrelevant roles. We are exclusively for HR professionals."
    },
    { 
        icon: <CheckCircle className="h-8 w-8 text-primary"/>,
        title: "Verified Talent Pool",
        description: "Hire with confidence. We verify candidate profiles through references and social proof."
    },
    { 
        icon: <Building className="h-8 w-8 text-primary"/>,
        title: "Community-Driven",
        description: "Access resources, network with peers, and grow your career in HR."
    },
]

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1">
        <section className="container mx-auto text-center py-20 md:py-32">
          <Badge variant="outline" className="mb-4 text-sm rounded-full px-4 py-1 border-primary/30 bg-primary/10 text-primary">
            India’s #1 HR-Only Job Platform
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline">
            Find Your Next HR Role
          </h1>
          <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
            We connect verified HR talent with the best companies. No more noise, just relevant opportunities and qualified candidates.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/login">Find a Job</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/jobs">Hire Talent</Link>
            </Button>
          </div>
        </section>

        <section className="bg-muted py-20">
            <div className="container mx-auto">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight font-headline">Why Choose HR Compass?</h2>
                    <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">The advantages of a platform built exclusively for Human Resources professionals.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <Card key={index} className="text-center p-6">
                            <div className="flex justify-center mb-4">
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-semibold font-headline">{feature.title}</h3>
                            <p className="text-muted-foreground text-sm mt-2">{feature.description}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

        <section className="container mx-auto py-20">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-headline">Recent Job Openings</h2>
                    <p className="text-muted-foreground mt-1">Explore the latest opportunities in the HR field.</p>
                </div>
                <Button variant="outline" asChild>
                    <Link href="/jobs">View All Jobs <ArrowRight className="ml-2 h-4 w-4"/></Link>
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {jobs.map((job) => (
                <Card key={job.id} className="flex flex-col hover:shadow-lg transition-shadow">
                    <CardHeader>
                        <CardTitle className="text-lg font-headline">{job.title}</CardTitle>
                        <div className="flex items-center text-sm text-muted-foreground gap-4 pt-2">
                            <span className="flex items-center gap-1.5"><MapPin size={14}/> {job.location}</span>
                            <span className="flex items-center gap-1.5"><Briefcase size={14}/> {job.type}</span>
                        </div>
                    </CardHeader>
                    <CardFooter>
                        <Button asChild className="w-full">
                            <Link href={`/jobs/${job.id}`}>View Details & Apply</Link>
                        </Button>
                    </CardFooter>
                </Card>
                ))}
            </div>
        </section>

        <section className="bg-muted py-20">
            <div className="container mx-auto">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="flex flex-col items-center p-8 text-center bg-card rounded-xl shadow-sm">
                        <Users className="h-12 w-12 text-primary mb-4"/>
                        <h3 className="text-xl font-semibold font-headline">For Job Seekers</h3>
                        <p className="mt-2 text-muted-foreground">Access exclusive HR jobs, get your profile verified, and stand out to top employers.</p>
                        <Button asChild className="mt-6">
                            <Link href="/login">Candidate Login <ArrowRight className="ml-2"/></Link>
                        </Button>
                    </div>
                     <div className="flex flex-col items-center p-8 text-center bg-card rounded-xl shadow-sm">
                        <Building className="h-12 w-12 text-primary mb-4"/>
                        <h3 className="text-xl font-semibold font-headline">For Employers</h3>
                        <p className="mt-2 text-muted-foreground">Post jobs, search our database of verified HR professionals, and hire faster.</p>
                        <Button asChild className="mt-6">
                            <Link href="/admin/login">Employer Login <ArrowRight className="ml-2"/></Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>

      </main>
      <footer className="bg-background border-t">
        <div className="container mx-auto py-6 text-center text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} HR Compass. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
