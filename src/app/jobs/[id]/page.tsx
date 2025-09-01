import { ArrowLeft, Edit } from "lucide-react";
import Link from "next/link";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react"

const job = { id: '2', title: "UX/UI Designer", location: "New York, NY", type: "Contract", applicants: 102, status: 'Open', description: 'We are seeking a talented UX/UI Designer to create amazing user experiences. The ideal candidate will have a passion for design and a strong portfolio showcasing their skills in creating intuitive and visually appealing interfaces.', requirements: '- 3+ years of UX/UI design experience.\n- Proficiency in Figma, Sketch, and Adobe Creative Suite.\n- Strong understanding of user-centered design principles.\n- Excellent visual design skills with sensitivity to user-system interaction.' };
const applicants = [
  { id: '1', name: 'Alice Johnson', avatar: '1', email: 'alice@example.com', stage: 'New', applied: '2 days ago' },
  { id: '2', name: 'Bob Williams', avatar: '2', email: 'bob@example.com', stage: 'Screening', applied: '3 days ago' },
  { id: '3', name: 'Charlie Brown', avatar: '3', email: 'charlie@example.com', stage: 'Interview', applied: '5 days ago' },
  { id: '4', name: 'Diana Prince', avatar: '4', email: 'diana@example.com', stage: 'Offer', applied: '1 week ago' },
  { id: '5', name: 'Ethan Hunt', avatar: '5', email: 'ethan@example.com', stage: 'Hired', applied: '2 weeks ago' },
  { id: '6', name: 'Fiona Glenanne', avatar: '6', email: 'fiona@example.com', stage: 'Rejected', applied: '1 day ago' },
];

const stages = ['New', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected'];

export default function JobDetailsPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
          <Link href="/jobs">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to Jobs</span>
          </Link>
        </Button>
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">{job.title}</h1>
          <p className="text-muted-foreground">{job.location} &middot; {job.type}</p>
        </div>
      </div>
      
      <Tabs defaultValue="applicants" className="w-full">
        <TabsList>
          <TabsTrigger value="applicants">Applicants ({applicants.length})</TabsTrigger>
          <TabsTrigger value="details">Job Details</TabsTrigger>
        </TabsList>
        <TabsContent value="applicants">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Applicants</CardTitle>
              <CardDescription>Track candidates through your hiring pipeline.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Candidate</TableHead>
                    <TableHead>Stage</TableHead>
                    <TableHead className="hidden md:table-cell">Applied</TableHead>
                    <TableHead>
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {applicants.map(applicant => (
                    <TableRow key={applicant.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={`https://picsum.photos/40/40?random=${applicant.avatar}`} data-ai-hint="person avatar" />
                            <AvatarFallback>{applicant.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="font-medium">{applicant.name}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={ applicant.stage === 'Rejected' ? 'destructive' : applicant.stage === 'New' ? 'default' : 'secondary' } className={ ['Offer', 'Hired'].includes(applicant.stage) ? 'bg-accent text-accent-foreground hover:bg-accent/80 border-transparent' : '' }>
                          {applicant.stage}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">{applicant.applied}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>View Profile</DropdownMenuItem>
                            <DropdownMenuItem>Send Message</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuLabel>Change Stage</DropdownMenuLabel>
                            {stages.map(stage => (
                              <DropdownMenuItem key={stage}>Move to {stage}</DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="details">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline">Job Description</CardTitle>
                <CardDescription>The full details for the {job.title} role.</CardDescription>
              </div>
              <Button variant="outline" size="sm"><Edit className="mr-2 h-4 w-4" /> Edit</Button>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">About the Role</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">{job.description}</p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2">Requirements</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">{job.requirements}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
