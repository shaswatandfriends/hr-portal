
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Building, Clock, DollarSign, MapPin, Briefcase, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Logo } from "@/components/logo";
import * as React from "react";
import { onSnapshot, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { AnimatedThemeToggle } from "@/components/animated-theme-toggle";

const jobs = [
  { 
    title: "Senior HR Business Partner", 
    company: "Innovate Inc.", 
    location: "Bengaluru, KA", 
    salary: "₹18,00,000 - ₹25,00,000 PA", 
    type: "Full-time", 
    logo: "https://picsum.photos/seed/innovate/100/100" 
  },
  { 
    title: "Recruitment Specialist", 
    company: "Tech Solutions", 
    location: "Pune, MH", 
    salary: "₹8,00,000 - ₹12,00,000 PA", 
    type: "Full-time", 
    logo: "https://picsum.photos/seed/tech/100/100" 
  },
  { 
    title: "USA IT Recruiter", 
    company: "Global Connect", 
    location: "Remote", 
    salary: "Competitive", 
    type: "Contract", 
    logo: "https://picsum.photos/seed/global/100/100" 
  },
  { 
    title: "HR Generalist", 
    company: "Data Corp", 
    location: "Hyderabad, TS", 
    salary: "₹6,00,000 - ₹9,00,000 PA", 
    type: "Full-time", 
    logo: "https://picsum.photos/seed/data/100/100" 
  },
  { 
    title: "L&D Coordinator", 
    company: "Creative Minds", 
    location: "Mumbai, MH", 
    salary: "Not Disclosed", 
    type: "Full-time", 
    logo: "https://picsum.photos/seed/creative/100/100"
  },
  { 
    title: "Payroll Executive", 
    company: "FinanceFirst", 
    location: "Noida, UP", 
    salary: "₹5,00,000 - ₹7,00,000 PA", 
    type: "Full-time", 
    logo: "https://picsum.photos/seed/finance/100/100"
  },
];

export default function RootPage() {
  const [logoUrl, setLogoUrl] = React.useState<string | null>(null);

  React.useEffect(() => {
    const unsub = onSnapshot(doc(db, "config", "branding"), (doc) => {
      if (doc.exists()) {
        setLogoUrl(doc.data().logoUrl);
      } else {
        setLogoUrl(null);
      }
    });
    return () => unsub();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm lg:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Logo logoUrl={logoUrl} className="h-8 w-auto" />
          <h1 className="text-xl font-semibold hidden sm:block">DNP HR network</h1>
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="outline" asChild className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <Link href="/employer/login">Employer Login</Link>
          </Button>
           <Button asChild className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <Link href="/login">Candidate Login</Link>
          </Button>
          <AnimatedThemeToggle />
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/10">
          <div className="container px-4 md:px-6 text-center">
            <div className="max-w-3xl mx-auto">
                <div className="flex justify-center mb-6 h-16">
                  <Logo logoUrl={logoUrl} className="h-16 w-auto" />
                </div>
              <h1 className="text-4xl font-bold tracking-tight font-heading sm:text-5xl md:text-6xl">
                Find Your Next HR Opportunity
              </h1>
              <p className="mt-4 text-lg text-muted-foreground md:text-xl">
                India’s first niche platform dedicated only to HR jobs.
              </p>
            </div>
            <div className="mt-8 max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search for jobs, companies, or keywords..."
                  className="w-full pl-12 pr-4 py-3 rounded-full text-base"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20">
          <div className="container">
            <h2 className="text-3xl font-bold tracking-tight text-center font-heading mb-10">Featured Jobs</h2>
            {jobs.length > 0 ? (
              <>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {jobs.map((job, index) => (
                    <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1">
                      <CardHeader className="flex flex-row items-start gap-4 p-6">
                        <Image src={job.logo} alt={`${job.company} logo`} width={48} height={48} className="rounded-lg" data-ai-hint="logo company" />
                        <div className="flex-1">
                          <CardTitle className="text-lg font-bold">{job.title}</CardTitle>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                            <Building className="h-4 w-4" />
                            <span>{job.company}</span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="px-6 pb-6 space-y-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <DollarSign className="h-4 w-4" />
                          <span>{job.salary}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{job.type}</span>
                        </div>
                        <div className="flex gap-2 pt-4">
                          <Button className="w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1" asChild>
                            <Link href="/login">Apply Now</Link>
                          </Button>
                          <Button variant="outline" className="w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1" asChild>
                            <Link href="/login">View Details</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <div className="text-center mt-12">
                  <Button size="lg" variant="outline" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    Load More Jobs
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center py-10 border-dashed border-2 rounded-lg col-span-full">
                  <Briefcase className="mx-auto h-12 w-12 text-muted-foreground" />
                  <h3 className="mt-2 text-sm font-semibold text-foreground">No jobs available yet</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                      Please check back later for new opportunities.
                  </p>
              </div>
            )}
            
          </div>
        </section>
      </main>

       <footer className="py-6 border-t">
          <div className="container text-center text-sm text-muted-foreground">
              <p className="mb-2">&copy; {new Date().getFullYear()} DNP HR network. All rights reserved.</p>
              <Link href="/admin/login" className="hover:text-primary underline-offset-4 hover:underline">
                Admin Login
              </Link>
          </div>
      </footer>
    </div>
  );
}

    