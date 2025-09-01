
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, User, Building } from "lucide-react";
import Link from "next/link";

export default function RootPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
      <div className="text-center mb-12">
        <Briefcase className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-bold tracking-tight font-heading">Welcome to HR Jobs</h1>
        <p className="text-muted-foreground mt-2">The #1 platform for Human Resources professionals in India.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full px-8">
        <Card className="text-center">
          <CardHeader>
            <User className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <CardTitle className="font-heading">For Candidates</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">Find your dream job, connect with top employers, and grow your career.</p>
            <Button className="w-full" asChild>
              <Link href="/login">Candidate Login</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardHeader>
            <Building className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <CardTitle className="font-heading">For Employers</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">Access a curated pool of HR talent and post your job openings.</p>
            <Button className="w-full" asChild>
              <Link href="/admin/login">Employer Login</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
       <footer className="absolute bottom-6 text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} HR Jobs. All rights reserved.
      </footer>
    </div>
  );
}
