
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { PlusCircle, MapPin, Briefcase, ArrowRight, Building, Users } from "lucide-react";

const jobs = [
  { id: '1', title: "Senior Product Manager", location: "Remote", type: "Full-time" },
  { id: '2', title: "UX/UI Designer", location: "New York, NY", type: "Contract" },
  { id: '3', title: "Lead Backend Engineer (Go)", location: "San Francisco, CA", type: "Full-time" },
  { id: '4', title: "Marketing Specialist", location: "Austin, TX", type: "Full-time" },
];

export default function LandingPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      <div className="text-center py-16">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Find Your Next HR Role</h1>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">India’s first niche platform dedicated only to HR jobs. We connect verified HR talent with the best companies.</p>
        <div className="mt-8 flex justify-center gap-4">
           <Button asChild size="lg">
                <Link href="/login">Find a Job</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
                <Link href="/jobs">Hire Talent</Link>
            </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
        <Card className="flex flex-col items-center p-8 text-center">
            <Users className="h-12 w-12 text-primary mb-4"/>
            <CardTitle className="font-headline text-xl">For Job Seekers</CardTitle>
            <CardDescription className="mt-2">Access exclusive HR jobs, get your profile verified, and stand out to top employers.</CardDescription>
            <Button asChild className="mt-6">
                <Link href="/login">Candidate Login <ArrowRight className="ml-2"/></Link>
            </Button>
        </Card>
        <Card className="flex flex-col items-center p-8 text-center">
            <Building className="h-12 w-12 text-primary mb-4"/>
            <CardTitle className="font-headline text-xl">For Employers</CardTitle>
            <CardDescription className="mt-2">Post jobs, search our database of verified HR professionals, and hire faster.</CardDescription>
            <Button asChild className="mt-6">
                <Link href="/jobs">Employer Login <ArrowRight className="ml-2"/></Link>
            </Button>
        </Card>
      </div>


      <div>
        <div className="flex items-center justify-between mb-6">
            <div>
            <h2 className="font-headline text-3xl font-bold tracking-tight">Recent Job Openings</h2>
            <p className="text-muted-foreground">Explore the latest opportunities in the HR field.</p>
            </div>
            <Button variant="outline" asChild>
                <Link href="/jobs">View All Jobs</Link>
            </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
            {jobs.map((job) => (
            <Card key={job.id} className="flex flex-col">
                <CardHeader>
                <div className="flex justify-between items-start">
                    <CardTitle className="font-headline text-lg">{job.title}</CardTitle>
                </div>
                <CardDescription className="pt-2">
                    <div className="flex items-center text-sm text-muted-foreground gap-4">
                    <span className="flex items-center gap-1.5"><MapPin size={14}/> {job.location}</span>
                    <span className="flex items-center gap-1.5"><Briefcase size={14}/> {job.type}</span>
                    </div>
                </CardDescription>
                </CardHeader>
                <CardFooter>
                <Button asChild variant="outline" className="w-full">
                    <Link href={`/jobs/${job.id}`}>View Details</Link>
                </Button>
                </CardFooter>
            </Card>
            ))}
        </div>
      </div>
    </div>
  );
}
