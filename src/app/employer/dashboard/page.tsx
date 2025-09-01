
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Briefcase, Gem, PlusCircle, ArrowRight, Lightbulb, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";


const jobPostings = [
    {
        title: "Senior React Developer",
        applicants: 45,
        status: "Active",
    },
    {
        title: "Lead DevOps Engineer",
        applicants: 22,
        status: "Active",
    },
    {
        title: "UX/UI Designer",
        applicants: 67,
        status: "Closed",
    },
];

const incompleteSections = [
    "Upload a company logo to improve brand visibility.",
    "Complete all profile sections to build trust with candidates.",
    "Post a job to start attracting talent.",
];


export default function EmployerDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-heading">Employer Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, TechCorp!</p>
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
            <div className="text-2xl font-bold">2</div>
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
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">134</div>
            <p className="text-xs text-muted-foreground">
              Across all active jobs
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
               Next renewal on Dec 15, 2024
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
              {jobPostings.map((job) => (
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
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
