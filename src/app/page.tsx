'use client';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, Briefcase, CheckCircle, MapPin, Search, Users, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const jobs = [
  {
    title: "Senior HR Business Partner",
    company: "Nexus Enterprises",
    location: "Mumbai, MH",
    type: "Full-time",
    logo: "/logos/nexus.svg",
  },
  {
    title: "Talent Acquisition Specialist",
    company: "Innovate Inc.",
    location: "Bengaluru, KA",
    type: "Full-time",
    logo: "/logos/innovate.svg",
  },
  {
    title: "HR Generalist",
    company: "Stellar Solutions",
    location: "Gurugram, HR",
    type: "Full-time",
    logo: "/logos/stellar.svg",
  },
  {
    title: "Recruitment Coordinator",
    company: "Apex Industries",
    location: "Pune, MH",
    type: "Contract",
    logo: "/logos/apex.svg",
  },
  {
    title: "Learning & Development Manager",
    company: "Visionary Tech",
    location: "Hyderabad, TS",
    type: "Full-time",
    logo: "/logos/visionary.svg",
  },
  {
    title: "Compensation and Benefits Analyst",
    company: "Meridian Corp",
    location: "Chennai, TN",
    type: "Full-time",
    logo: "/logos/meridian.svg",
  },
];

const features = [
  {
    icon: <Search className="w-8 h-8 text-primary" />,
    title: "Niche Job Board",
    description: "Access a curated list of HR roles from top companies across India, updated daily.",
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Community of HR Professionals",
    description: "Connect with a network of peers, mentors, and industry leaders in the HR space.",
  },
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: "Direct Applications",
    description: "Apply directly to employers with a streamlined process, no third-party portals.",
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-primary" />,
    title: "Verified Employers",
    description: "We verify every employer on our platform to ensure job quality and safety.",
  }
];


export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="w-full pt-12 md:pt-24 lg:pt-32 border-b">
          <div className="container px-4 md:px-6 space-y-10 xl:space-y-16">
            <div className="grid max-w-[800px] mx-auto gap-4 px-4 sm:px-6 md:px-10 md:grid-cols-1 md:gap-16">
              <div>
                <h1 className="lg:leading-tighter text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-[3.4rem] 2xl:text-[3.75rem] font-heading">
                  India’s #1 Niche Platform for HR Professionals
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
                  Your career in Human Resources starts here. Find curated HR jobs, connect with a community of professionals, and get hired by top companies.
                </p>
                <div className="space-x-4 mt-6">
                  <Button asChild>
                    <Link href="/dashboard">
                      Find Your Next Job <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="secondary" asChild>
                    <Link href="/admin/login">
                      Post a Job
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="container mx-auto py-12 md:py-24 lg:py-32">
          <div className="mx-auto grid max-w-5xl items-center gap-6 lg:grid-cols-1 lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2 text-center">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-heading">Why Choose HR Jobs?</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto">
                  We're more than just a job board. We're a career platform built specifically for HR professionals in India.
                </p>
              </div>
              <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-4 pt-8">
                {features.map((feature, index) => (
                   <div key={index} className="grid gap-1 text-center">
                    <div className="flex justify-center items-center mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-bold font-heading">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="jobs" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center mb-8 font-heading">Featured HR Openings</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job, index) => (
                <Card key={index} className="flex flex-col">
                  <CardHeader>
                    <div className="flex items-start">
                      <div className="flex-grow">
                        <CardTitle className="font-heading">{job.title}</CardTitle>
                        <p className="text-sm text-muted-foreground pt-1">{job.company}</p>
                      </div>
                      {/* You would need to create these logo files or use a placeholder service */}
                      {/* <Image src={job.logo} alt={`${job.company} logo`} width={40} height={40} /> */}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground gap-4 pt-2">
                        <span className="flex items-center gap-1.5"><MapPin size={14}/> {job.location}</span>
                        <span className="flex items-center gap-1.5"><Briefcase size={14}/> {job.type}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                     {/* Job description snippet could go here */}
                  </CardContent>
                  <div className="p-6 pt-0">
                    <Button className="w-full">View Details</Button>
                  </div>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button variant="outline">View All Jobs</Button>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-heading">
                Ready to find your dream HR job?
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Create your profile, start applying, and get noticed by India's leading employers.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
               <Button asChild size="lg">
                  <Link href="/dashboard">
                    Get Started Today
                  </Link>
                </Button>
            </div>
          </div>
        </section>

      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} HR Jobs. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
