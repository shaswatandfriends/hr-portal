import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { PlusCircle, MapPin, Briefcase } from "lucide-react";

const jobs = [
  { id: '1', title: "Senior Product Manager", location: "Remote", type: "Full-time", applicants: 78, status: 'Open' },
  { id: '2', title: "UX/UI Designer", location: "New York, NY", type: "Contract", applicants: 102, status: 'Open' },
  { id: '3', title: "Lead Backend Engineer (Go)", location: "San Francisco, CA", type: "Full-time", applicants: 45, status: 'Paused' },
  { id: '4', title: "Marketing Specialist", location: "Austin, TX", type: "Full-time", applicants: 120, status: 'Closed' },
];

export default function JobsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Job Postings</h1>
          <p className="text-muted-foreground">Manage your company's open positions.</p>
        </div>
        <Button asChild>
          <Link href="/jobs/new">
            <PlusCircle />
            Create New Job
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job) => (
          <Card key={job.id} className="flex flex-col hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{job.title}</CardTitle>
                <Badge variant={job.status === 'Open' ? 'default' : job.status === 'Paused' ? 'secondary' : 'destructive'} className={job.status === 'Open' ? 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-800' : ''}>
                  {job.status}
                </Badge>
              </div>
              <CardDescription className="pt-2">
                <div className="flex items-center text-sm text-muted-foreground gap-4">
                  <span className="flex items-center gap-1.5"><MapPin size={14}/> {job.location}</span>
                  <span className="flex items-center gap-1.5"><Briefcase size={14}/> {job.type}</span>
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">
                You have <span className="font-bold text-foreground">{job.applicants}</span> new applicants for this role.
              </p>
            </CardContent>
            <CardFooter>
              <Button asChild variant="outline" className="w-full">
                <Link href={`/jobs/${job.id}`}>View Applicants</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
