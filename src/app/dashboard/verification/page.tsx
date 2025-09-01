
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { BadgeCheck, FileText, Linkedin, PlusCircle, ShieldCheck } from "lucide-react";


export default function VerificationPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-heading">Profile Verification</h1>
                <p className="text-muted-foreground">Strengthen your profile by completing our verification steps.</p>
            </div>

            <Card className="border-primary/50">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <ShieldCheck className="h-8 w-8 text-primary"/>
                        <div>
                            <CardTitle>Current Status</CardTitle>
                            <CardDescription>Your current verification level.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Badge variant="secondary" className="text-lg py-1 px-4">
                        <BadgeCheck className="mr-2 h-5 w-5" />
                        Basic Verified
                    </Badge>
                     <p className="text-sm text-muted-foreground mt-2">Completed on: 2024-03-15</p>
                </CardContent>
            </Card>

            <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Level 1: Basic Verification</CardTitle>
                        <CardDescription>Connect your LinkedIn profile and upload a government ID to get your first badge.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                           <Label htmlFor="linkedin" className="flex items-center gap-2">
                                <Linkedin className="h-5 w-5 text-blue-600" />
                                <span>LinkedIn Profile URL</span>
                           </Label>
                           <Input id="linkedin" placeholder="https://linkedin.com/in/your-profile" defaultValue="https://www.linkedin.com/in/anjalisharma-hr" />
                        </div>
                         <div className="space-y-2">
                             <Label htmlFor="gov-id" className="flex items-center gap-2">
                                <FileText className="h-5 w-5 text-muted-foreground" />
                                <span>Government ID (e.g., Aadhaar, PAN)</span>
                            </Label>
                            <Input id="gov-id" type="file" />
                            <p className="text-xs text-muted-foreground">Your ID is used for verification only and is not shared with employers.</p>
                        </div>

                    </CardContent>
                    <CardHeader>
                        <Button className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                            <BadgeCheck className="mr-2 h-4 w-4" />
                            Submit for Basic Verification
                        </Button>
                    </CardHeader>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Level 2: Reference Verification</CardTitle>
                        <CardDescription>Add two professional references who can vouch for your work experience.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {/* Reference 1 */}
                        <div className="space-y-4 p-4 border rounded-lg">
                            <h4 className="font-semibold">Reference 1</h4>
                             <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="ref1-name">Full Name</Label>
                                    <Input id="ref1-name" placeholder="Ravi Kumar" />
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="ref1-email">Business Email</Label>
                                    <Input id="ref1-email" type="email" placeholder="ravi.k@innovate.com" />
                                </div>
                            </div>
                        </div>

                         {/* Reference 2 */}
                        <div className="space-y-4 p-4 border rounded-lg">
                             <h4 className="font-semibold">Reference 2</h4>
                             <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="ref2-name">Full Name</Label>
                                    <Input id="ref2-name" placeholder="Sunita Reddy" />
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="ref2-email">Business Email</Label>
                                    <Input id="ref2-email" type="email" placeholder="sunita.r@techsolutions.com" />
                                </div>
                            </div>
                        </div>
                    </CardContent>
                    <CardHeader>
                        <Button className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                             <ShieldCheck className="mr-2 h-4 w-4" />
                            Submit References
                        </Button>
                    </CardHeader>
                </Card>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>Level 3: Skill Certification (Coming Soon)</CardTitle>
                    <CardDescription>Prove your expertise by taking skill tests and earn a top-tier badge.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-10 border-dashed border-2 rounded-lg bg-muted/50">
                        <p className="text-muted-foreground">This feature is under development.</p>
                        <p className="text-sm text-muted-foreground">Check back soon for skill tests in Recruitment, Payroll, and more.</p>
                    </div>
                </CardContent>
            </Card>

        </div>
    )
}
