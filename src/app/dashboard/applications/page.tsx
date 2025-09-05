
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

const applications = [
  { jobTitle: "Senior HR Business Partner", company: "Innovate Inc.", dateApplied: "2024-07-15", status: "Interview Scheduled" },
  { jobTitle: "Recruitment Specialist", company: "Tech Solutions", dateApplied: "2024-07-12", status: "Application Viewed" },
  { jobTitle: "HR Generalist", company: "Data Corp", dateApplied: "2024-07-10", status: "Shortlisted" },
  { jobTitle: "L&D Coordinator", company: "Creative Minds", dateApplied: "2024-07-05", status: "Not Selected" },
  { jobTitle: "Talent Sourcer", company: "PeopleFirst HR", dateApplied: "2024-07-01", status: "Applied" },
];

const getStatusVariant = (status: string) => {
  switch (status) {
    case "Interview Scheduled":
    case "Shortlisted":
      return "secondary";
    case "Not Selected":
      return "destructive";
    default:
      return "outline";
  }
};


export default function ApplicationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-heading">My Applications</h1>
        <p className="text-muted-foreground">Track the status of all your job applications.</p>
      </div>
      <Card>
        <CardContent className="p-0">
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40%]">Job Title</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Date Applied</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applications.length > 0 ? (
                applications.map((app, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{app.jobTitle}</TableCell>
                    <TableCell>{app.company}</TableCell>
                    <TableCell>{app.dateApplied}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(app.status)}>
                        {app.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                          View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    <FileText className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                    You haven't applied to any jobs yet.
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

    