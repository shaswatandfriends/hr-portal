
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Edit, FileText, Mail, Phone, Trash2, UserCog, CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";

// Mock data - in a real app, you'd fetch this based on the `params.id`
const candidateData = {
  id: "anjali-sharma",
  name: "Anjali Sharma",
  avatarUrl: "https://i.pravatar.cc/150?img=1",
  email: "anjali.sharma@example.com",
  phone: "+91 99887 76655",
  status: "Verified",
  memberSince: "2024-02-18",
  headline: "Experienced HR Professional with 5+ years in talent acquisition and employee relations.",
  resumeUrl: "/resume-placeholder.pdf"
};


export default function CandidateDetailsPage({ params }: { params: { id: string } }) {
  // In a real app, use params.id to fetch data
  const candidate = candidateData;

  return (
    <div className="space-y-6">
       <Link href="/admin/dashboard" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 border">
            <AvatarImage src={candidate.avatarUrl} alt={candidate.name} />
            <AvatarFallback>{candidate.name.substring(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold tracking-tight font-heading">{candidate.name}</h1>
              <Badge variant={candidate.status === "Verified" ? "secondary" : "outline"}>
                {candidate.status}
              </Badge>
            </div>
            <p className="text-muted-foreground">Candidate ID: {candidate.id}</p>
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

       <Card>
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
                <Button variant="outline" asChild>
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
            <CardTitle>Admin Actions</CardTitle>
            <CardDescription>Manage this candidate's profile and status.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button>
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Verify Profile
            </Button>
            <Button variant="secondary">
              <XCircle className="mr-2 h-4 w-4" />
              Reject Profile
            </Button>
            <Button variant="outline">
              <UserCog className="mr-2 h-4 w-4" />
              Reset Password
            </Button>
             <Button variant="destructive" className="bg-red-700 hover:bg-red-800">
               <Trash2 className="mr-2 h-4 w-4" />
              Suspend Account
            </Button>
          </CardContent>
        </Card>
      
    </div>
  )
}
