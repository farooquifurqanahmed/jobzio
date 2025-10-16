'use server';

/**
 * @fileOverview AI-powered job matching suggestions flow.
 *
 * - jobMatchingSuggestions - A function that provides job suggestions based on a freelancer's profile and skills.
 * - JobMatchingSuggestionsInput - The input type for the jobMatchingSuggestions function.
 * - JobMatchingSuggestionsOutput - The return type for the jobMatchingSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobMatchingSuggestionsInputSchema = z.object({
  freelancerProfile: z
    .string()
    .describe('A detailed description of the freelancer profile, including skills, experience, and portfolio.'),
  jobPostings: z.array(z.string()).describe('A list of job postings with detailed descriptions and requirements.'),
});

export type JobMatchingSuggestionsInput = z.infer<typeof JobMatchingSuggestionsInputSchema>;

const JobMatchingSuggestionsOutputSchema = z.array(
  z.object({
    jobTitle: z.string().describe('The title of the job.'),
    jobDescription: z.string().describe('A short description of the job.'),
    matchScore: z.number().describe('A score indicating how well the job matches the freelancer (0-1).'),
    reason: z.string().describe('Explanation of why the job is a good match.'),
  })
);

export type JobMatchingSuggestionsOutput = z.infer<typeof JobMatchingSuggestionsOutputSchema>;

export async function jobMatchingSuggestions(
  input: JobMatchingSuggestionsInput
): Promise<JobMatchingSuggestionsOutput> {
  return jobMatchingSuggestionsFlow(input);
}

const jobMatchingSuggestionsPrompt = ai.definePrompt({
  name: 'jobMatchingSuggestionsPrompt',
  input: {schema: JobMatchingSuggestionsInputSchema},
  output: {schema: JobMatchingSuggestionsOutputSchema},
  prompt: `You are an AI job matching expert. Given a freelancer profile and a list of job postings,
you will identify the most relevant jobs for the freelancer.

Freelancer Profile: {{{freelancerProfile}}}

Job Postings:
{{#each jobPostings}}
- {{{this}}}
{{/each}}

Analyze each job posting and determine how well it matches the freelancer's profile.
Provide a match score between 0 and 1, where 1 is a perfect match.
Also, provide a reason for the match score.

Format your output as a JSON array of objects, where each object represents a job suggestion
with the following fields: jobTitle, jobDescription, matchScore, reason.
`,
});

const jobMatchingSuggestionsFlow = ai.defineFlow(
  {
    name: 'jobMatchingSuggestionsFlow',
    inputSchema: JobMatchingSuggestionsInputSchema,
    outputSchema: JobMatchingSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await jobMatchingSuggestionsPrompt(input);
    return output!;
  }
);
