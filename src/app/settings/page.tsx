'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Upload } from "lucide-react";

const profileFormSchema = z.object({
  companyName: z.string().min(2, "Company name is required."),
  website: z.string().url("Please enter a valid URL."),
  bio: z.string().max(2000, "Bio cannot exceed 2000 characters.").min(20, "Please provide a brief bio."),
  industry: z.string().min(2, "Industry is required."),
  companySize: z.string().min(1, "Company size is required."),
});

export default function SettingsPage() {
  const form = useForm<z.infer<typeof profileFormSchema>>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      companyName: "Innovate Inc.",
      website: "https://innovate.inc",
      bio: "Innovate Inc. is a forward-thinking technology company dedicated to creating solutions that shape the future. We believe in fostering a collaborative and inclusive environment where creativity and innovation thrive.",
      industry: "Technology",
      companySize: "51-200 employees",
    },
  });

  function onSubmit(values: z.infer<typeof profileFormSchema>) {
    console.log(values);
    // Save settings logic here
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your company profile and branding.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Company Profile</CardTitle>
          <CardDescription>This information will be displayed on your public company page.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="flex items-center gap-6">
                    <div className="h-24 w-24 rounded-lg bg-muted flex items-center justify-center border-dashed border-2">
                        <Upload className="text-muted-foreground"/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Company Logo</h3>
                        <p className="text-sm text-muted-foreground">PNG, JPG, GIF up to 10MB.</p>
                        <Button type="button" variant="outline" size="sm" className="mt-2">Change Logo</Button>
                    </div>
                </div>

              <FormField
                control={form.control}
                name="companyName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your Company LLC" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="website"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Website</FormLabel>
                    <FormControl>
                      <Input placeholder="https://yourcompany.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                    control={form.control}
                    name="industry"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Industry</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. SaaS, E-commerce" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="companySize"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Company Size</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. 11-50 employees" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
              </div>

              <FormField
                control={form.control}
                name="bio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>About Company</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Tell us about your company culture, mission, and values." rows={6} {...field} />
                    </FormControl>
                    <FormDescription>This will appear on your public profile and job postings.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end">
                <Button type="submit">Save Changes</Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
