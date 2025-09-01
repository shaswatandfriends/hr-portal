
'use server';
/**
 * @fileOverview A resume parsing AI agent.
 *
 * - parseResume - A function that handles parsing a resume and extracting structured data.
 * - ParseResumeInput - The input type for the parseResume function.
 * - ParsedResume - The return type for the parseResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const ParseResumeInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "A resume file, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ParseResumeInput = z.infer<typeof ParseResumeInputSchema>;

export const ParsedResumeSchema = z.object({
  headline: z.string().describe("A professional headline summarizing the candidate's experience."),
  workExperience: z.array(z.object({
    title: z.string().describe("The job title."),
    company: z.string().describe("The name of the company."),
    duration: z.string().describe("The dates of employment (e.g., 'Jan 2021 - Present')."),
  })).describe("A list of the candidate's work experiences."),
  education: z.array(z.object({
    degree: z.string().describe("The degree or qualification obtained."),
    institution: z.string().describe("The name of the educational institution."),
    year: z.string().describe("The year of graduation or completion."),
  })).describe("A list of the candidate's educational qualifications."),
  skills: z.array(z.string()).describe("A list of the candidate's top professional skills."),
});
export type ParsedResume = z.infer<typeof ParsedResumeSchema>;


export async function parseResume(input: ParseResumeInput): Promise<ParsedResume> {
  return parseResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'parseResumePrompt',
  input: {schema: ParseResumeInputSchema},
  output: {schema: ParsedResumeSchema},
  prompt: `You are an expert resume parser for an HR technology platform. Your task is to analyze the provided resume and extract key information in a structured format.

You must extract the candidate's work experience, education, and a list of their top skills.
Also, create a professional headline summarizing their experience.

Use the following resume as the source of information.

Resume: {{media url=resumeDataUri}}`,
});

const parseResumeFlow = ai.defineFlow(
  {
    name: 'parseResumeFlow',
    inputSchema: ParseResumeInputSchema,
    outputSchema: ParsedResumeSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
        throw new Error('Failed to parse resume. The model did not return any output.');
    }
    return output;
  }
);
