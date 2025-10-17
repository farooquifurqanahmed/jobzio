'use server';

/**
 * @fileOverview An AI flow for verifying the authenticity of a certificate.
 *
 * - verifyCertificate - A function that analyzes a certificate image and verifies its legitimacy.
 */

import {ai} from '@/ai/genkit';
import { CertificateVerificationInputSchema, CertificateVerificationOutputSchema, type CertificateVerificationInput, type CertificateVerificationOutput } from '@/lib/types';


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
