'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Loader2, Search, User, Briefcase, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const formSchema = z.object({
  keywords: z.string().min(2, {
    message: "Search query must be at least 2 characters.",
  }),
});

const sampleCandidates = [
    {
      name: 'Aisha Khan',
      skills: ['React', 'Node.js', 'TypeScript', 'GraphQL'],
      experience: '5 years of experience developing and maintaining web applications. Proven ability to work in a fast-paced, agile environment.',
    },
    {
      name: 'Ben Carter',
      skills: ['UX Design', 'Figma', 'Prototyping', 'User Research'],
      experience: '3 years of experience in user-centered design. Passionate about creating intuitive and visually appealing interfaces.',
    },
    {
        name: 'Carlos Gomez',
        skills: ['Java', 'Spring Boot', 'Microservices', 'AWS'],
        experience: '8 years of experience in building scalable backend systems. Expertise in cloud-native technologies and distributed systems.',
    },
    {
        name: 'Diana Smith',
        skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
        experience: '6 years of experience as a full-stack developer. Strong background in data modeling and API design.',
    }
]

export default function CandidatesPage() {
  const [searchResult, setSearchResult] = useState<typeof sampleCandidates | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      keywords: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSearchResult(null);
    // Simulate API call
    setTimeout(() => {
        setSearchResult(sampleCandidates.filter(c => c.skills.some(s => s.toLowerCase().includes(values.keywords.toLowerCase())) || c.name.toLowerCase().includes(values.keywords.toLowerCase())));
        setIsLoading(false);
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Candidate Search</h1>
        <p className="text-muted-foreground">This page is for employers. A candidate-centric view is on the main dashboard.</p>
      </div>
      
      <Card>
        <CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2 items-start">
              <FormField
                control={form.control}
                name="keywords"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormControl>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          placeholder="e.g. 'Senior React Developer'"
                          className="pl-10"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="pl-2" />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="shrink-0">
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Search className="h-5 w-5" />
                )}
                <span className="sr-only">Search</span>
              </Button>
            </form>
          </Form>
        </CardHeader>

        {isLoading && (
           <CardContent className="text-center py-10">
             <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
             <p className="mt-2 text-muted-foreground">Searching for candidates...</p>
           </CardContent>
        )}

        {!isLoading && !searchResult && (
            <CardContent className="text-center py-10">
                <Search className="mx-auto h-12 w-12 text-muted-foreground/50"/>
                <p className="mt-4 text-muted-foreground">Enter your search criteria above to find candidates.</p>
            </CardContent>
        )}

        {searchResult && (
          <CardContent className="space-y-8">
            <div>
              <h3 className="font-headline text-xl font-semibold mb-4">Matching Candidates ({searchResult.length})</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {searchResult.map((candidate, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <User className="h-6 w-6 text-primary" />
                        <CardTitle className="font-headline text-lg">{candidate.name}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Sparkles size={16} className="text-muted-foreground"/>Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {candidate.skills.map((skill, i) => (
                            <Badge key={i} variant="outline">{skill}</Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Briefcase size={16} className="text-muted-foreground"/>Experience</h4>
                        <p className="text-sm text-muted-foreground">{candidate.experience}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
