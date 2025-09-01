'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { jobRecommendation } from "@/ai/flows/job-recommendation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { Loader2, Wand2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const formSchema = z.object({
  companyProfile: z.string().min(20, {
    message: "Company profile must be at least 20 characters.",
  }),
  jobDescription: z.string().optional(),
});

export default function DashboardPage() {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyProfile: "",
      jobDescription: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations([]);
    try {
      const result = await jobRecommendation(values);
      setRecommendations(result.recommendedRoles);
    } catch (error) {
      console.error("Error fetching job recommendations:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto">
      <div className="mb-8 space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your personalized workspace.</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Wand2 className="text-primary" />
            AI Job Recommendation Engine
          </CardTitle>
          <CardDescription>
            Get AI-powered suggestions for roles to hire based on your company's profile.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="companyProfile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Profile</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe your company: its industry, size, culture, and strategic goals..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      The more detail you provide, the better the recommendations.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="jobDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Job Opening (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="If you have a specific job description in mind, paste it here to refine suggestions."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Get Recommendations"
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
        {(isLoading || recommendations.length > 0) && (
          <CardContent>
            {isLoading && (
              <div className="flex items-center text-muted-foreground">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                <span>Thinking...</span>
              </div>
            )}
            {recommendations.length > 0 && (
              <div>
                <h3 className="font-headline text-lg font-semibold mb-4">Recommended Roles:</h3>
                <div className="flex flex-wrap gap-2">
                  {recommendations.map((role, index) => (
                    <Badge key={index} variant="secondary" className="text-base px-3 py-1">
                      {role}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        )}
      </Card>
    </div>
  );
}
