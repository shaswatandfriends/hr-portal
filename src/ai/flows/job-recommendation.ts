'use server';

/**
 * @fileOverview This file defines a Genkit flow for recommending suitable job roles to HR professionals based on their company's profile.
 *
 * - jobRecommendation - A function that triggers the job recommendation flow.
 * - JobRecommendationInput - The input type for the jobRecommendation function.
 * - JobRecommendationOutput - The return type for the jobRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobRecommendationInputSchema = z.object({
  companyProfile: z
    .string()
    .describe('A description of the company profile, including industry, size, and other relevant attributes.'),
  jobDescription: z
    .string()
    .optional()
    .describe('Optionally, the description of a job currently being hired for, to use as a starting point.'),
});
export type JobRecommendationInput = z.infer<typeof JobRecommendationInputSchema>;

const JobRecommendationOutputSchema = z.object({
  recommendedRoles: z.array(z.string()).describe('A list of job roles recommended for the company.'),
});
export type JobRecommendationOutput = z.infer<typeof JobRecommendationOutputSchema>;

export async function jobRecommendation(input: JobRecommendationInput): Promise<JobRecommendationOutput> {
  return jobRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobRecommendationPrompt',
  input: {schema: JobRecommendationInputSchema},
  output: {schema: JobRecommendationOutputSchema},
  prompt: `You are an expert HR consultant. Given a company profile, you will recommend suitable job roles for the company.

Company Profile: {{{companyProfile}}}

{{#if jobDescription}}
The company is currently hiring for the following job. Consider this when making recommendations:
{{{jobDescription}}}
{{/if}}

Recommend job roles that align with the company's needs. Provide the names of the job titles only, one job title per line.
`,
});

const jobRecommendationFlow = ai.defineFlow(
  {
    name: 'jobRecommendationFlow',
    inputSchema: JobRecommendationInputSchema,
    outputSchema: JobRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
