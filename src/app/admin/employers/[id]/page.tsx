
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Briefcase, Building, Edit, Mail, Phone, Trash2, UserCog, Gem, CircleDollarSign } from "lucide-react";
import Link from "next/link";
import { CircularProgress } from "@/components/ui/circular-progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

// Mock data - in a real app, you'd fetch this based on the `params.id`
const employerData = {
  id: "24/E/0001",
  name: "TechCorp",
  logo: "/placeholder.svg?text=TC",
  email: "hr@techcorp.com",
  phone: "+91 98765 43210",
  plan: "Growth",
  memberSince: "2023-05-15",
  status: "Active",
  credits: 50,
  profileCompletion: 90,
  jobs: [
    { id: 1, title: "Senior React Developer", applications: 45, status: "Active" },
    { id: 2, title: "Lead DevOps Engineer", applications: 22, status: "Active" },
    { id: 3, title: "UX/UI Designer", applications: 67, status: "Closed" },
  ],
};


export default function EmployerDetailsPage({ params }: { params: { id: string } }) {
  // In a real app, use params.id to fetch data
  const employer = employerData;

  const incompleteSections = [];
  if (!employer.phone) incompleteSections.push("Phone Number");
  if (employer.jobs.length === 0) incompleteSections.push("Post a job");
  if (!employer.logo.startsWith('https')) incompleteSections.push("Company Logo");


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
                        <AvatarImage src={employer.logo} alt={employer.name} />
                        <AvatarFallback>{employer.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="font-semibold mb-2">Profile Completion</p>
                    {incompleteSections.length > 0 ? (
                      <ul className="list-disc list-inside text-xs">
                        <li>Complete your profile for better visibility:</li>
                        {incompleteSections.map(section => <li key={section} className="pl-2">{section}</li>)}
                      </ul>
                    ) : (
                       <p className="text-xs">Profile is complete!</p>
                    )}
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
          <Button variant="outline">
            <Edit className="mr-2 h-4 w-4" />
            Edit Profile
          </Button>
           <Button variant="destructive">
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Account
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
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
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Subscription & Credits</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
             <div className="flex items-center gap-2">
                <Gem className="h-4 w-4 text-muted-foreground" />
                <span className="font-semibold">{employer.plan} Plan</span>
             </div>
             <div className="flex items-center gap-2">
                <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
                <span className="font-semibold">{employer.credits} Credits Remaining</span>
             </div>
             <p className="text-sm text-muted-foreground pt-2">Next renewal: 2024-12-15</p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle>Admin Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-2">
            <Button variant="outline">
              <UserCog className="mr-2 h-4 w-4" />
              Reset Password
            </Button>
            <Button variant="outline">
               <Briefcase className="mr-2 h-4 w-4" />
              Add Credits
            </Button>
            <Button variant="outline">
               <Gem className="mr-2 h-4 w-4" />
              Change Plan
            </Button>
             <Button variant="outline">
               <Trash2 className="mr-2 h-4 w-4" />
              Suspend
            </Button>
          </CardContent>
        </Card>
      </div>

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
              {employer.jobs.map((job) => (
                <TableRow key={job.id}>
                  <TableCell className="font-medium">{job.title}</TableCell>
                  <TableCell>{job.applications}</TableCell>
                  <TableCell>
                    <Badge variant={job.status === "Active" ? "secondary" : "outline"}>
                      {job.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                        View Job
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
