'use server';

/**
 * @fileOverview Implements a candidate search flow that suggests related skills and qualifications to broaden the search.
 *
 * - `candidateSearchWithAISuggestions` - A function that accepts search keywords and returns candidate profiles with AI-suggested skills.
 * - `CandidateSearchInput` - The input type for the `candidateSearchWithAISuggestions` function, including search keywords.
 * - `CandidateSearchOutput` - The output type for the `candidateSearchWithAISuggestions` function, providing a list of candidate profiles and suggested skills.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CandidateSearchInputSchema = z.object({
  keywords: z
    .string()
    .describe('Keywords describing the desired candidate profile.'),
});
export type CandidateSearchInput = z.infer<typeof CandidateSearchInputSchema>;

const CandidateProfileSchema = z.object({
  name: z.string().describe('The name of the candidate.'),
  skills: z.array(z.string()).describe('A list of skills possessed by the candidate.'),
  experience: z.string().describe('A brief summary of the candidate\'s experience.'),
});

const CandidateSearchOutputSchema = z.object({
  candidates: z.array(CandidateProfileSchema).describe('A list of candidate profiles matching the search criteria.'),
  suggestedSkills: z
    .array(z.string())
    .describe('AI-suggested skills related to the search keywords to broaden the search.'),
});
export type CandidateSearchOutput = z.infer<typeof CandidateSearchOutputSchema>;

export async function candidateSearchWithAISuggestions(
  input: CandidateSearchInput
): Promise<CandidateSearchOutput> {
  return candidateSearchWithAISuggestionsFlow(input);
}

const candidateSearchPrompt = ai.definePrompt({
  name: 'candidateSearchPrompt',
  input: {schema: CandidateSearchInputSchema},
  output: {schema: CandidateSearchOutputSchema},
  prompt: `You are an expert HR assistant, skilled at understanding job requirements and candidate profiles.

  Based on the following keywords describing the desired candidate: {{{keywords}}},
  suggest related skills or qualifications that might broaden the search and discover more relevant candidates.
  Also generate a few sample candidate profiles that would match the search criteria, but the skills don't necessarily
  have to match exactly with the keywords, but can include the suggested skills.
  Return the list of candidate profiles and the suggested skills.
  `,
});

const candidateSearchWithAISuggestionsFlow = ai.defineFlow(
  {
    name: 'candidateSearchWithAISuggestionsFlow',
    inputSchema: CandidateSearchInputSchema,
    outputSchema: CandidateSearchOutputSchema,
  },
  async input => {
    const {output} = await candidateSearchPrompt(input);
    return output!;
  }
);
