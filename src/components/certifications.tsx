'use client';

import { useState } from 'react';
import { useForm, useFieldArray, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Trash2, Loader2, Sparkles, CheckCircle, XCircle } from 'lucide-react';
import { verifyCertificate } from '@/ai/flows/certificate-verifier';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';

const certificationSchema = z.object({
  name: z.string().min(2, 'Certification name is required'),
  issuer: z.string().min(2, 'Issuer name is required'),
  url: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
  file: z.any().optional(),
  isVerified: z.boolean().optional(),
  verificationReason: z.string().optional(),
});

export const profileCertificationsSchema = z.object({
  certifications: z.array(certificationSchema),
});

type ProfileCertificationsData = z.infer<typeof profileCertificationsSchema>;

interface CertificationsFormProps {
    isEditing: boolean;
}

export function Certifications({ isEditing }: CertificationsFormProps) {
  const [isVerifying, setIsVerifying] = useState<number | null>(null);
  const { toast } = useToast();

  const form = useForm<ProfileCertificationsData>({
    resolver: zodResolver(profileCertificationsSchema),
    defaultValues: {
      certifications: [
        // { name: 'Certified React Developer', issuer: 'React Association', url: 'https://example.com', isVerified: true, verificationReason: "Looks legit." }
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'certifications',
  });
  
  const watchedCertifications = useWatch({
    control: form.control,
    name: 'certifications',
  });

  const handleVerify = async (index: number) => {
    const cert = form.getValues(`certifications.${index}`);
    const file = cert.file as FileList;

    if (!file || file.length === 0) {
      toast({ title: 'No file selected', description: 'Please select an image of your certificate to verify.', variant: 'destructive' });
      return;
    }
    if (!cert.name || !cert.issuer) {
      toast({ title: 'Missing Information', description: 'Please enter the Certification Name and Issuer.', variant: 'destructive' });
      return;
    }

    setIsVerifying(index);
    try {
        const reader = new FileReader();
        reader.readAsDataURL(file[0]);
        reader.onload = async () => {
            const fileDataUri = reader.result as string;

            const result = await verifyCertificate({
                certificateImage: fileDataUri,
                issuer: cert.issuer,
                certificationName: cert.name,
            });
            
            if (result.isVerified) {
                form.setValue(`certifications.${index}.isVerified`, true);
                form.setValue(`certifications.${index}.verificationReason`, result.reason);
                toast({
                    title: 'Verification Successful',
                    description: result.reason,
                });
            } else {
                remove(index);
                toast({
                    title: 'Verification Failed',
                    description: `${result.reason} The certificate has been removed.`,
                    variant: 'destructive',
                });
            }
            setIsVerifying(null);
        };
    } catch (error) {
      console.error(error);
      toast({ title: 'Verification Failed', description: 'Could not verify the certificate at this time.', variant: 'destructive' });
      setIsVerifying(null);
    }
  };

  const onSubmit = (data: ProfileCertificationsData) => {
    console.log(data);
    toast({
      title: 'Certifications Saved!',
      description: 'Your certifications have been updated.',
    });
  };

  if (!isEditing && fields.length === 0) {
      return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Certifications</CardTitle>
        {isEditing && <CardDescription>Add and verify your professional certifications.</CardDescription>}
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              {fields.map((field, index) => {
                const cert = watchedCertifications[index];
                return (
                <div key={field.id} className="p-4 border rounded-lg space-y-4 relative">
                  {isEditing && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2"
                      onClick={() => remove(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name={`certifications.${index}.name`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Certification Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Certified React Developer" {...field} disabled={!isEditing} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`certifications.${index}.issuer`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Issuer</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., React Association" {...field} disabled={!isEditing} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name={`certifications.${index}.url`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Certification URL (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="https://example.com/certificate/123" {...field} disabled={!isEditing} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {isEditing && (
                     <FormField
                        control={form.control}
                        name={`certifications.${index}.file`}
                        render={({ field: { onChange, value, ...rest }}) => (
                        <FormItem>
                            <FormLabel>Certificate Image</FormLabel>
                            <FormControl>
                                <Input type="file" accept="image/*" onChange={(e) => onChange(e.target.files)} {...rest} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                  )}
                  <div className="flex items-center justify-between">
                    {isEditing && (
                        <Button type="button" size="sm" onClick={() => handleVerify(index)} disabled={isVerifying === index}>
                            {isVerifying === index ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Sparkles className="mr-2 h-4 w-4" />
                            )}
                            AI Verify
                        </Button>
                    )}
                     {cert?.isVerified !== undefined && (
                        <Badge variant={cert.isVerified ? 'default' : 'destructive'}>
                            {cert.isVerified ? <CheckCircle className="mr-2 h-4 w-4" /> : <XCircle className="mr-2 h-4 w-4" />}
                            {cert.isVerified ? 'Verified' : 'Not Verified'}
                        </Badge>
                     )}
                  </div>
                  {cert?.verificationReason && <p className='text-sm text-muted-foreground italic'>Reason: {cert.verificationReason}</p>}
                </div>
              )})}
            </div>
            {isEditing && (
                <>
                <Button type="button" variant="outline" onClick={() => append({ name: '', issuer: '', url: '', isVerified: undefined })}>
                    Add Certification
                </Button>
                <Button type="submit" className="w-full">Save Certifications</Button>
                </>
            )}
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
