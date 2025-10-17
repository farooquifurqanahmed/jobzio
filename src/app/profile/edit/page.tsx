'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Sparkles } from 'lucide-react';
import { currentUser } from '@/lib/placeholder-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { generateProfileSummary } from '@/ai/flows/profile-summary-generator';
import { Certifications } from '@/components/certifications';

const profileSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  tagline: z.string().min(10, 'Tagline must be at least 10 characters'),
  skills: z.string().min(3, 'Please list at least one skill'),
  summaryPrompt: z.string().optional(),
  profileSummary: z.string().min(50, 'Summary must be at least 50 characters'),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export default function EditProfilePage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: currentUser.name,
      tagline: currentUser.tagline,
      skills: currentUser.skills.join(', '),
      summaryPrompt: '',
      profileSummary: currentUser.profileSummary,
    },
  });

  const handleGenerateSummary = async () => {
    const promptText = form.getValues('summaryPrompt') || `A professional profile summary for a ${form.getValues('tagline')} with skills in ${form.getValues('skills')}.`;
    if (!promptText) {
      toast({
        title: 'Prompt is required',
        description: 'Please enter a prompt or fill out your tagline and skills to generate a summary.',
        variant: 'destructive',
      });
      return;
    }
    
    setIsGenerating(true);
    try {
      const { summary } = await generateProfileSummary({ prompt: promptText });
      form.setValue('profileSummary', summary, { shouldValidate: true });
      toast({
        title: 'Summary Generated!',
        description: 'Your profile summary has been updated.',
      });
    } catch (error) {
      console.error(error);
      toast({
        title: 'Generation Failed',
        description: 'Could not generate profile summary at this time.',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const onSubmit = (data: ProfileFormData) => {
    console.log(data);
    toast({
      title: 'Profile Updated!',
      description: 'Your changes have been saved successfully.',
    });
  };

  return (
    <div className="bg-secondary py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl">Edit Your Profile</CardTitle>
                <CardDescription>Keep your profile up to date to attract the best opportunities.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="tagline"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Tagline / Professional Title</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Expert Full-Stack Developer" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="skills"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Skills</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., React, Node.js, TypeScript" {...field} />
                          </FormControl>
                          <p className="text-sm text-muted-foreground">Enter skills separated by commas.</p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="profileSummary"
                      render={({ field }) => (
                        <FormItem>
                           <div className="flex justify-between items-center">
                            <FormLabel>Profile Summary</FormLabel>
                            <Button type="button" variant="outline" size="sm" onClick={handleGenerateSummary} disabled={isGenerating}>
                               {isGenerating ? (
                                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              ) : (
                                  <Sparkles className="mr-2 h-4 w-4" />
                              )}
                              AI Generate
                            </Button>
                          </div>
                          <FormControl>
                            <Textarea placeholder="Write a compelling summary about your skills and experience." className="min-h-[150px]" {...field} />
                          </FormControl>
                           <FormField
                            control={form.control}
                            name="summaryPrompt"
                            render={({ field }) => (
                              <FormItem className="mt-2">
                                 <FormControl>
                                    <Input placeholder="Or, give the AI a prompt to generate a summary... (optional)" {...field} />
                                 </FormControl>
                              </FormItem>
                            )}
                            />
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button type="submit" size="lg" className="w-full">Save Profile Changes</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            <Certifications isEditing={true} />
        </div>
      </div>
    </div>
  );
}
