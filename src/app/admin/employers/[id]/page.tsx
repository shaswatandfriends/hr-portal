
"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Briefcase, Building, Edit, Mail, Phone, Trash2, UserCog, Gem, CircleDollarSign, Lightbulb, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { CircularProgress } from "@/components/ui/circular-progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const mockEmployer = {
  id: "innovate-inc",
  name: "Innovate Inc.",
  logo: "https://picsum.photos/seed/innovate/200/200",
  email: "contact@innovate.com",
  phone: "+91 80 1234 5678",
  plan: "Growth",
  memberSince: "2023-11-20",
  status: "Active" as "Active" | "Pending",
  credits: 45,
  profileCompletion: 100,
  jobs: [
    { id: 1, title: "Senior HR Business Partner", applications: 12, status: "Active" as "Active" | "Closed" },
    { id: 2, title: "HR Analyst (Contract)", applications: 5, status: "Closed" as "Active" | "Closed" },
  ],
};


type Job = {
  id: number;
  title: string;
  applications: number;
  status: "Active" | "Closed";
};

type Employer = {
  id: string;
  name: string;
  logo: string;
  email: string;
  phone: string;
  plan: string;
  memberSince: string;
  status: "Active" | "Pending";
  credits: number;
  profileCompletion: number;
  jobs: Job[];
};

export default function EmployerDetailsPage({ params }: { params: { id: string } }) {
  const [employer, setEmployer] = React.useState<Employer | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchEmployer = () => {
       // Simulating a fetch. If the ID matches our mock employer, we show their data.
      if (params.id === mockEmployer.id) {
        setEmployer(mockEmployer);
      } else {
        setEmployer(null);
      }
      setLoading(false);
    };

    fetchEmployer();
  }, [params.id]);


  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2">Loading employer profile...</span>
      </div>
    );
  }

  if (!employer) {
    return (
      <div className="text-center">
        <Link href="/admin/dashboard" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
        </Link>
        <Card>
          <CardHeader>
            <CardTitle>Employer Not Found</CardTitle>
          </CardHeader>
          <CardContent>
            <p>The employer with ID <span className="font-mono bg-muted px-1.5 py-0.5 rounded-sm">{params.id}</span> could not be found.</p>
            <p className="text-sm text-muted-foreground mt-2">This page is a placeholder. In a real application, it would fetch and display employer data from a database.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const incompleteSections = [];
  if (!employer.phone) incompleteSections.push("Add a contact phone number.");
  if (employer.jobs.length === 0) incompleteSections.push("Post the first job to start attracting talent.");
  if (employer.logo.includes('placeholder')) incompleteSections.push("Upload a company logo to improve brand visibility.");
  if (employer.profileCompletion < 100) incompleteSections.push("Complete all profile sections to build trust with candidates.");


  return (
    <div className="space-y-6">
       <Link href="/admin/dashboard" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
            <div className="relative">
               <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="cursor-pointer">
                      <CircularProgress progress={employer.profileCompletion} size={72} strokeWidth={6} />
                      <Avatar className="h-16 w-16 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border">
                        <AvatarImage src={employer.logo} alt={employer.name} data-ai-hint="logo company" />
                        <AvatarFallback>{employer.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                     <p className="font-semibold mb-2">Profile Completion</p>
                    <p className="text-xs">{employer.profileCompletion}% complete</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold tracking-tight font-heading">{employer.name}</h1>
              <Badge variant={employer.status === "Active" ? "secondary" : "outline"}>
                {employer.status}
              </Badge>
            </div>
            <p className="text-muted-foreground">Employer ID: {employer.id}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <Link href="#">
                <Edit className="mr-2 h-4 w-4" />
                Edit Profile
            </Link>
          </Button>
           <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete Account
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete the employer's
                        account and remove their data from our servers.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
           <CardHeader>
            <CardTitle>Company Overview</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{employer.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{employer.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <span>Joined: {employer.memberSince}</span>
                </div>
            </div>
             <div className="space-y-3">
                <div className="flex items-center gap-2">
                    <Gem className="h-4 w-4 text-muted-foreground" />
                    <span className="font-semibold">{employer.plan} Plan</span>
                </div>
                <div className="flex items-center gap-2">
                    <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
                    <span className="font-semibold">{employer.credits} Credits Remaining</span>
                </div>
                 <p className="text-sm text-muted-foreground pt-2">Next renewal: 2024-12-15</p>
             </div>
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
              <CardTitle>Suggestions for Employer</CardTitle>
            </CardHeader>
            <CardContent>
                {incompleteSections.length > 0 ? (
                <ul className="space-y-3">
                    {incompleteSections.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <Lightbulb className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{tip}</span>
                    </li>
                    ))}
                </ul>
                ) : (
                <div className="text-center text-muted-foreground py-4">
                    <CheckCircle2 className="h-8 w-8 mx-auto mb-2 text-green-500" />
                    <p className="text-sm">Profile is looking great!</p>
                </div>
                )}
            </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Admin Actions</CardTitle>
          <CardDescription>Manage this employer's account and subscription.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
             <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="outline" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                      <UserCog className="mr-2 h-4 w-4" />
                      Reset Password
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure you want to reset the password?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will send a password reset link to the employer's contact email. They will be logged out of all active sessions.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Reset Password</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            <Button variant="outline" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
               <Briefcase className="mr-2 h-4 w-4" />
              Add Credits
            </Button>
            <Button variant="outline" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
               <Gem className="mr-2 h-4 w-4" />
              Change Plan
            </Button>
             <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Suspend Account
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure you want to suspend this account?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will temporarily disable the employer's account. They will not be able to log in or post jobs.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Suspend</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </CardContent>
       </Card>

      <Card>
        <CardHeader>
          <CardTitle>Job Postings by {employer.name}</CardTitle>
          <CardDescription>Review and manage jobs posted by this employer.</CardDescription>
        </CardHeader>
        <CardContent>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Job Title</TableHead>
                <TableHead>Applications</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employer.jobs.length > 0 ? (
                employer.jobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell className="font-medium">{job.title}</TableCell>
                    <TableCell>{job.applications}</TableCell>
                    <TableCell>
                      <Badge variant={job.status === "Active" ? "secondary" : "outline"}>
                        {job.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" asChild className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                        <Link href="#">
                          View Job
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    <Briefcase className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                    No jobs posted by this employer.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
