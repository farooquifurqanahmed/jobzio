import { z } from 'zod';

export type Job = {
  id: string;
  title: string;
  companyName: string;
  companyLogoId: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  description: string;
  requirements: string[];
};

export type Freelancer = {
  id: string;
  name: string;
  avatarId: string;
  tagline: string;
  skills: string[];
  rate: string;
  rating: number;
  reviews: number;
  location: string;
  profileSummary: string;
  experience: { title: string; company: string; duration: string }[];
  portfolio: { id: string, title: string; description: string; imageId: string; }[];
};

export type Message = {
  id: string;
  sender: 'me' | 'other';
  text: string;
  timestamp: string;
  avatarId: string;
};

export type Conversation = {
  id: string;
  participant: {
    name: string;
    avatarId: string;
  };
  lastMessage: string;
  timestamp: string;
  unread: boolean;
};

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
