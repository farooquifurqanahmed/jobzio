'use server';

/**
 * @fileOverview Flow for generating a profile summary from a text prompt.
 *
 * - generateProfileSummary - A function that generates a profile summary.
 * - ProfileSummaryInput - The input type for the generateProfileSummary function.
 * - ProfileSummaryOutput - The return type for the generateProfileSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProfileSummaryInputSchema = z.object({
  prompt: z.string().describe('A text prompt describing the desired profile summary.'),
});

export type ProfileSummaryInput = z.infer<typeof ProfileSummaryInputSchema>;

const ProfileSummaryOutputSchema = z.object({
  summary: z.string().describe('The generated profile summary.'),
});

export type ProfileSummaryOutput = z.infer<typeof ProfileSummaryOutputSchema>;

export async function generateProfileSummary(input: ProfileSummaryInput): Promise<ProfileSummaryOutput> {
  return profileSummaryGeneratorFlow(input);
}

const profileSummaryPrompt = ai.definePrompt({
  name: 'profileSummaryPrompt',
  input: {schema: ProfileSummaryInputSchema},
  output: {schema: ProfileSummaryOutputSchema},
  prompt: `You are a professional profile writer. Generate a profile summary based on the following prompt: {{{prompt}}}`,
});

const profileSummaryGeneratorFlow = ai.defineFlow(
  {
    name: 'profileSummaryGeneratorFlow',
    inputSchema: ProfileSummaryInputSchema,
    outputSchema: ProfileSummaryOutputSchema,
  },
  async input => {
    const {output} = await profileSummaryPrompt(input);
    return output!;
  }
);
