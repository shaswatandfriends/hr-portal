import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Users, FileText, Gem } from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Admin!</p>
        </div>
        <div className="flex items-center gap-4">
           <Button asChild>
            <Link href="/admin/pricing">
              <Gem className="mr-2 h-4 w-4" />
              Upgrade to Premium
            </Link>
           </Button>
          <Button>Post a New Job</Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Jobs
            </CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">
              (Free Plan Limit: 2)
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Employers
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82</div>
            <p className="text-xs text-muted-foreground">
              +5 new accounts this month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Candidates</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,230</div>
            <p className="text-xs text-muted-foreground">
              +150 new sign-ups this month
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Moderation Queue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
             <div className="flex items-center justify-between p-4 border rounded-xl">
                <div>
                   <p className="font-semibold">New Job: Senior React Developer at TechCorp</p>
                   <p className="text-sm text-muted-foreground">Pending Approval</p>
                </div>
                <Button variant="outline" size="sm">Review</Button>
             </div>
             <div className="flex items-center justify-between p-4 border rounded-xl">
                <div>
                   <p className="font-semibold">New Profile: John Doe</p>
                   <p className="text-sm text-muted-foreground">Pending Approval</p>
                </div>
                <Button variant="outline" size="sm">Review</Button>
             </div>
             <div className="text-center py-4 text-muted-foreground">
                <p>No more items to review.</p>
             </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
