'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { candidateSearchWithAISuggestions, CandidateSearchOutput } from "@/ai/flows/candidate-search-suggestions";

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
import { Loader2, Search, Wand2, User, Briefcase, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  keywords: z.string().min(2, {
    message: "Search query must be at least 2 characters.",
  }),
});

export default function CandidatesPage() {
  const [searchResult, setSearchResult] = useState<CandidateSearchOutput | null>(null);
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
    try {
      const result = await candidateSearchWithAISuggestions(values);
      setSearchResult(result);
    } catch (error) {
      console.error("Error fetching candidates:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Candidate Search</h1>
        <p className="text-muted-foreground">Find the perfect candidate with our intelligent search.</p>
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
                          placeholder="e.g. 'Senior React Developer with GraphQL experience'"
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
             <p className="mt-2 text-muted-foreground">AI is searching for candidates...</p>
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
            {searchResult.suggestedSkills.length > 0 && (
              <div className="rounded-lg border bg-accent/10 p-4">
                <h3 className="font-headline text-lg font-semibold mb-3 flex items-center gap-2 text-accent-foreground/90">
                  <Wand2 className="text-accent" />
                  AI-Suggested Skills to Broaden Your Search
                </h3>
                <div className="flex flex-wrap gap-2">
                  {searchResult.suggestedSkills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="bg-background hover:bg-background/80">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            
            <Separator />

            <div>
              <h3 className="font-headline text-xl font-semibold mb-4">Matching Candidates ({searchResult.candidates.length})</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {searchResult.candidates.map((candidate, index) => (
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
