'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Upload, Linkedin, FileText, BadgeCheck, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const profileFormSchema = z.object({
  fullName: z.string().min(2, "Full name is required."),
  headline: z.string().min(10, "Headline is too short."),
  location: z.string().min(2, "Location is required."),
  resumeUrl: z.string().optional(),
  linkedinUrl: z.string().url("Please enter a valid LinkedIn URL."),
  skills: z.string(),
  salaryExpectation: z.string(),
});

const referenceSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    company: z.string().min(2),
    relation: z.string().min(2),
})

export default function ProfilePage() {
  const form = useForm<z.infer<typeof profileFormSchema>>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      fullName: "Anjali Sharma",
      headline: "Experienced HR Professional | Talent Acquisition | Employee Relations",
      location: "Bengaluru, KA",
      linkedinUrl: "https://linkedin.com/in/anjali-sharma",
      skills: "Recruitment, Onboarding, HR Policies, Employee Engagement, Payroll",
      salaryExpectation: "₹12,00,000 LPA"
    },
  });

  function onSubmit(values: z.infer<typeof profileFormSchema>) {
    console.log(values);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">My Profile</h1>
        <p className="text-muted-foreground">This is your public profile. Keep it updated to attract recruiters.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                    <div>
                        <CardTitle className="font-headline">Personal & Professional Details</CardTitle>
                        <CardDescription>Manage your personal information and skills.</CardDescription>
                    </div>
                    <Button variant="outline" size="sm"><Pencil className="mr-2 h-4 w-4"/>Edit</Button>
                </CardHeader>
                <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <FormField
                            control={form.control}
                            name="fullName"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl>
                                <Input placeholder="e.g. Anjali Sharma" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="location"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Location</FormLabel>
                                <FormControl>
                                <Input placeholder="e.g. Bengaluru, KA" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        </div>
                        <FormField
                            control={form.control}
                            name="headline"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Professional Headline</FormLabel>
                                <FormControl>
                                <Input placeholder="e.g. HR Manager at Tech Corp" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="skills"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Skills</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="Enter comma-separated skills" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                             <FormField
                                control={form.control}
                                name="salaryExpectation"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Salary Expectation (Annual)</FormLabel>
                                    <FormControl>
                                    <Input placeholder="e.g. ₹15,00,000 LPA" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="linkedinUrl"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>LinkedIn Profile</FormLabel>
                                    <FormControl>
                                    <Input placeholder="https://linkedin.com/in/..." {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        </div>
                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline">Cancel</Button>
                            <Button type="submit">Save Changes</Button>
                        </div>
                    </form>
                </Form>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Verification Status</CardTitle>
                    <CardDescription>Complete verification to build trust with employers.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-3 p-3 rounded-lg border border-green-200 bg-green-50">
                        <BadgeCheck className="h-6 w-6 text-green-600"/>
                        <div>
                            <p className="font-semibold">Basic Verification</p>
                            <p className="text-sm text-muted-foreground">LinkedIn profile connected.</p>
                        </div>
                    </div>
                     <div className="flex flex-col gap-3 p-3 rounded-lg border">
                        <div className="flex items-center gap-3">
                            <FileText className="h-6 w-6 text-muted-foreground"/>
                            <div>
                                <p className="font-semibold">Reference Verification</p>
                                <p className="text-sm text-muted-foreground">Add two professional references.</p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm">Add References</Button>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Resume</CardTitle>
                     <CardDescription>Your primary document for job applications.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center p-3 border rounded-lg justify-between">
                        <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-primary"/>
                            <span className="text-sm font-medium">Anjali_Sharma_Resume.pdf</span>
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><Pencil className="h-4 w-4"/></Button>
                    </div>
                    <Button className="w-full"><Upload className="mr-2 h-4 w-4"/> Upload New Resume</Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
