'use server';

/**
 * @fileOverview An AI flow for verifying the authenticity of a certificate.
 *
 * - verifyCertificate - A function that analyzes a certificate image and verifies its legitimacy.
 * - CertificateVerificationInput - The input type for the verifyCertificate function.
 * - CertificateVerificationOutput - The return type for the verifyCertificate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const CertificateVerificationInputSchema = z.object({
  certificateImage: z
    .string()
    .describe(
      "A data URI of the certificate image to be verified. Must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  issuer: z.string().describe('The name of the organization that issued the certificate.'),
  certificationName: z.string().describe('The name of the certification.'),
});
export type CertificateVerificationInput = z.infer<typeof CertificateVerificationInputSchema>;

export const CertificateVerificationOutputSchema = z.object({
  isVerified: z.boolean().describe('Whether the certificate is deemed authentic or not.'),
  reason: z.string().describe('A brief explanation of the verification result.'),
});
export type CertificateVerificationOutput = z.infer<typeof CertificateVerificationOutputSchema>;

export async function verifyCertificate(
  input: CertificateVerificationInput
): Promise<CertificateVerificationOutput> {
  return certificateVerifierFlow(input);
}

const certificateVerifierPrompt = ai.definePrompt({
  name: 'certificateVerifierPrompt',
  input: {schema: CertificateVerificationInputSchema},
  output: {schema: CertificateVerificationOutputSchema},
  prompt: `You are an expert AI certificate verifier. Your task is to analyze the provided certificate image and determine if it is a legitimate document from the specified issuer for the given certification name.

Analyze the image for signs of authenticity, such as official logos, signatures, dates, and consistent formatting. Also, check for any signs of tampering or forgery.

Certificate Image: {{media url=certificateImage}}
Issuer: {{{issuer}}}
Certification Name: {{{certificationName}}}

Based on your analysis, determine if the certificate is verified. Provide a clear reason for your decision.`,
});

const certificateVerifierFlow = ai.defineFlow(
  {
    name: 'certificateVerifierFlow',
    inputSchema: CertificateVerificationInputSchema,
    outputSchema: CertificateVerificationOutputSchema,
  },
  async input => {
    const {output} = await certificateVerifierPrompt(input);
    return output!;
  }
);
