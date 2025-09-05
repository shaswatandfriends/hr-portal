
"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Edit, FileText, Mail, Phone, Trash2, UserCog, CheckCircle2, XCircle, Linkedin, BadgeCheck, Lightbulb, Loader2 } from "lucide-react";
import Link from "next/link";
import { CircularProgress } from "@/components/ui/circular-progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

// In a real app, this data would be fetched from a database based on the page's `id` param.
const mockCandidate = {
  id: "cand-12345",
  name: "Anjali Sharma",
  avatarUrl: "https://i.pravatar.cc/150?u=anjalisharma",
  email: "anjali.sharma@example.com",
  phone: "+91 98765 43210",
  status: "Verified",
  memberSince: "2024-03-10",
  headline: "Experienced Talent Acquisition Specialist with 5+ years in the tech industry.",
  resumeUrl: "#",
  profileCompletion: 85,
  verification: {
    level: "Basic Verified",
    badge: "Basic Verified",
    linkedIn: "https://linkedin.com/in/anjalisharma-hr",
    idUploaded: true,
    references: [
      { id: 1, name: "Ravi Kumar", company: "Innovate Inc.", email: "ravi.k@innovate.com", status: "Verified" as const },
      { id: 2, name: "Sunita Reddy", company: "Tech Solutions", email: "sunita.r@techsolutions.com", status: "Pending" as const },
    ],
  },
};


type Candidate = {
  id: string;
  name: string;
  avatarUrl: string;
  email: string;
  phone: string;
  status: string;
  memberSince: string;
  headline: string;
  resumeUrl: string;
  profileCompletion: number;
  verification: {
    level: string;
    badge: string;
    linkedIn: string;
    idUploaded: boolean;
    references: Array<{
      id: number;
      name: string;
      company: string;
      email: string;
      status: "Pending" | "Verified" | "Not Verified";
    }>;
  };
};

export default function CandidateDetailsPage({ params }: { params: { id: string } }) {
  const [candidate, setCandidate] = React.useState<Candidate | null>(null);
  const [loading, setLoading] = React.useState(true);
  const { toast } = useToast();

  React.useEffect(() => {
    const fetchCandidate = () => {
      // Simulating a fetch. In a real app, you'd fetch from a DB.
      // For this diagnostic, we'll always return the mock candidate regardless of ID.
      setCandidate(mockCandidate);
      setLoading(false);
    };

    fetchCandidate();
  }, [params.id]);


  const handleStatusUpdate = (newStatus: string) => {
    if (!candidate) return;
    setCandidate(prev => prev ? ({...prev, status: newStatus}) : null);
    toast({
      title: "Candidate Status Updated",
      description: `${candidate.name}'s status has been set to '${newStatus}'.`,
    });
  }

  const getVerificationBadgeVariant = (level: string) => {
    if (level.includes("Reference Verified")) return "default";
    if (level.includes("Basic Verified")) return "secondary";
    return "outline";
  }
  
  const getReferenceActionVariant = (status: string) => {
    switch (status) {
      case "Verified":
        return "secondary";
      case "Not Verified":
        return "destructive";
      default:
        return "outline";
    }
  };

  const getReferenceActionText = (status: string) => {
    switch (status) {
      case "Verified":
        return "Verified";
      case "Not Verified":
        return "Not Verified";
      default:
        return "Action Waiting";
    }
  };

  const handleReferenceStatusChange = (refId: number) => {
    if (!candidate) return;
    setCandidate(prevCandidate => {
      if (!prevCandidate) return null;
      const newReferences = prevCandidate.verification.references.map(ref => {
        if (ref.id === refId) {
          let newStatus: "Pending" | "Verified" | "Not Verified" = "Verified";
          if (ref.status === "Pending") newStatus = "Verified";
          else if (ref.status === "Verified") newStatus = "Not Verified";
          else if (ref.status === "Not Verified") newStatus = "Pending";
          return { ...ref, status: newStatus };
        }
        return ref;
      });

      return {
        ...prevCandidate,
        verification: {
          ...prevCandidate.verification,
          references: newReferences
        }
      };
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2">Loading candidate profile...</span>
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="text-center">
         <Link href="/admin/dashboard" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
        </Link>
        <Card>
          <CardHeader>
            <CardTitle>Candidate Not Found</CardTitle>
          </CardHeader>
          <CardContent>
            <p>The candidate with ID <span className="font-mono bg-muted px-1.5 py-0.5 rounded-sm">{params.id}</span> could not be found.</p>
            <p className="text-sm text-muted-foreground mt-2">In a real application, this page would fetch and display candidate data from a database.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const incompleteSections = [];
  if (!candidate.headline) incompleteSections.push("Add a professional headline to stand out.");
  if (candidate.resumeUrl === "#") incompleteSections.push("Upload a resume to apply for jobs.");
  if (candidate.verification.references.some(ref => ref.status === 'Pending')) incompleteSections.push("Complete reference verification to earn the next badge.");
  if (candidate.profileCompletion < 100) incompleteSections.push("Complete all sections in the profile for better visibility.");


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
                      <CircularProgress progress={candidate.profileCompletion} size={72} strokeWidth={6} />
                       <Avatar className="h-16 w-16 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border">
                        <AvatarImage src={candidate.avatarUrl} alt={candidate.name} data-ai-hint="avatar person" />
                        <AvatarFallback>{candidate.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="font-semibold mb-2">Profile Completion</p>
                    <p className="text-xs">{candidate.profileCompletion}% complete</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold tracking-tight font-heading">{candidate.name}</h1>
               <Badge variant={getVerificationBadgeVariant(candidate.verification.level)}>
                {candidate.verification.badge}
              </Badge>
            </div>
            <p className="text-muted-foreground">Candidate ID: {candidate.id}</p>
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
                        This action cannot be undone. This will permanently delete the candidate's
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

       <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Candidate Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">{candidate.headline}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{candidate.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{candidate.phone}</span>
                  </div>
              </div>
              <div className="flex items-center gap-4 pt-2">
                  <Button variant="outline" asChild className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                      <Link href={candidate.resumeUrl} target="_blank">
                          <FileText className="mr-2 h-4 w-4" />
                          View Resume
                      </Link>
                  </Button>
              </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Suggestions for Candidate</CardTitle>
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
      
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
            <CardHeader>
              <CardTitle>Level 1: Basic Verification</CardTitle>
              <CardDescription>Verify LinkedIn profile and uploaded government ID.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-md border p-4">
                <div className="flex items-center gap-3">
                  <Linkedin className="h-6 w-6 text-blue-600" />
                  <div className="flex flex-col">
                    <span className="font-semibold">LinkedIn Profile</span>
                    <Link href={candidate.verification.linkedIn} target="_blank" className="text-sm text-primary hover:underline">
                      {candidate.verification.linkedIn}
                    </Link>
                  </div>
                </div>
                <Button size="sm" variant="outline" asChild className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1"><Link href={candidate.verification.linkedIn} target="_blank">View</Link></Button>
              </div>

               <div className="flex items-center justify-between rounded-md border p-4">
                <div className="flex items-center gap-3">
                  <FileText className="h-6 w-6 text-muted-foreground" />
                  <div>
                    <span className="font-semibold">Government ID</span>
                    <p className="text-sm text-muted-foreground">{candidate.verification.idUploaded ? "Document uploaded" : "Not uploaded"}</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" disabled={!candidate.verification.idUploaded} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">View</Button>
              </div>
            </CardContent>
             <CardHeader>
               <Button className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <BadgeCheck className="mr-2 h-4 w-4" />
                  Approve Basic Verification
                </Button>
            </CardHeader>
        </Card>

        <Card>
            <CardHeader>
              <CardTitle>Level 2: Reference Verification</CardTitle>
              <CardDescription>Contact and verify professional references.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Reference</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {candidate.verification.references.map(ref => (
                    <TableRow key={ref.id}>
                      <TableCell>
                        <div className="font-medium">{ref.name}</div>
                        <div className="text-xs text-muted-foreground">{ref.email}</div>
                      </TableCell>
                       <TableCell>
                        <Badge variant={ref.status === "Verified" ? "secondary" : ref.status === "Not Verified" ? "destructive" : "outline"}>
                          {ref.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant={getReferenceActionVariant(ref.status)}
                          size="sm"
                          onClick={() => handleReferenceStatusChange(ref.id)}
                          className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                        >
                          {getReferenceActionText(ref.status)}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
             <CardHeader>
               <Button disabled={candidate.verification.level.includes("Reference Verified")} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <BadgeCheck className="mr-2 h-4 w-4" />
                  Approve Reference Verification
                </Button>
            </CardHeader>
        </Card>
      </div>

      <Card>
          <CardHeader>
            <CardTitle>Admin Actions</CardTitle>
            <CardDescription>Manage this candidate's profile and status.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button onClick={() => handleStatusUpdate('Verified')} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Mark as 'Verified'
            </Button>
            <Button variant="secondary" onClick={() => handleStatusUpdate('Rejected')} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <XCircle className="mr-2 h-4 w-4" />
              Reject Profile
            </Button>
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
                        This will send a password reset link to the candidate's email address. They will be logged out of all active sessions.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Reset Password</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
             <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="bg-red-700 hover:bg-red-800 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Suspend Account
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure you want to suspend this account?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will temporarily disable the candidate's account. They will not be able to log in or apply for jobs.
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
      
    </div>
  )
}

    