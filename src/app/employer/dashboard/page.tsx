
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Briefcase, Gem, PlusCircle, ArrowRight, Lightbulb, CheckCircle2, Users } from "lucide-react";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import * as React from "react";


// This would be fetched from your database for the logged-in employer
const jobPostings = [
  { title: "Senior HR Business Partner", applicants: 125, status: "Active" },
  { title: "Recruitment Specialist", applicants: 78, status: "Active" },
  { title: "L&D Coordinator", applicants: 45, status: "Closed" },
];

const incompleteSections = [
    "Complete company profile to attract more candidates.",
    "Add company's social media links.",
];


export default function EmployerDashboardPage() {
  const [user, setUser] = React.useState<User | null>(null);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const welcomeMessage = user ? `Welcome back, ${user.displayName || 'Employer'}!` : "Welcome back!";


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-heading">Employer Dashboard</h1>
          <p className="text-muted-foreground">{welcomeMessage}</p>
        </div>
        <div className="flex items-center gap-4">
           <Button asChild variant="outline" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <Link href="/employer/pricing">
              <Gem className="mr-2 h-4 w-4" />
              Upgrade Plan
            </Link>
           </Button>
          <Button asChild className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <Link href="#">
              <PlusCircle className="mr-2 h-4 w-4" />
              Post a New Job
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Jobs
            </CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{jobPostings.filter(j => j.status === 'Active').length}</div>
            <p className="text-xs text-muted-foreground">
              (Growth Plan Limit: 20)
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Applications
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{jobPostings.reduce((acc, job) => acc + job.applicants, 0)}</div>
            <p className="text-xs text-muted-foreground">
              +52 this week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Plan</CardTitle>
            <Gem className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Growth</div>
            <p className="text-xs text-muted-foreground">
               45 credits remaining
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Profile Suggestions</CardTitle>
          </CardHeader>
          <CardContent>
            {incompleteSections.length > 0 ? (
                <ul className="space-y-2">
                    {incompleteSections.slice(0,2).map((tip, index) => (
                    <li key={index} className="flex items-start gap-2">
                        <Lightbulb className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-muted-foreground">{tip}</span>
                    </li>
                    ))}
                </ul>
            ) : (
                <div className="text-center text-muted-foreground py-2">
                    <CheckCircle2 className="h-6 w-6 mx-auto mb-1 text-green-500" />
                    <p className="text-xs">Profile is looking great!</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Job Postings</CardTitle>
                  <CardDescription>An overview of your current and past job listings.</CardDescription>
                </div>
                 <Button variant="outline" size="sm" asChild className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                   <Link href="#">
                    View All Jobs
                    <ArrowRight className="ml-2 h-4 w-4" />
                   </Link>
                 </Button>
             </div>
        </CardHeader>
        <CardContent>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Job Title</TableHead>
                <TableHead>Applicants</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobPostings.length > 0 ? (
                jobPostings.map((job) => (
                  <TableRow key={job.title}>
                    <TableCell className="font-medium">{job.title}</TableCell>
                    <TableCell>{job.applicants}</TableCell>
                    <TableCell>
                      <Badge variant={job.status === "Active" ? "secondary" : "outline"}>
                        {job.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" asChild className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                        <Link href="#">
                          View Applicants
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                 <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                      <Briefcase className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                      No jobs posted yet.
                    </TableCell>
                  </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

    