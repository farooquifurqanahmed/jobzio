import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allJobs } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, DollarSign, Briefcase, ChevronLeft } from 'lucide-react';

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const job = allJobs.find((j) => j.id === params.id);

  if (!job) {
    notFound();
  }

  const companyLogo = PlaceHolderImages.find(p => p.id === job.companyLogoId);

  return (
    <div className="bg-background py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-8">
          <Button asChild variant="ghost">
             <Link href="/jobs" className="flex items-center text-muted-foreground">
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back to Jobs
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-start gap-4">
                  {companyLogo && (
                     <Image
                        src={companyLogo.imageUrl}
                        alt={`${job.companyName} logo`}
                        width={60}
                        height={60}
                        className="rounded-lg border"
                        data-ai-hint={companyLogo.imageHint}
                      />
                  )}
                  <div>
                    <h1 className="text-3xl font-bold">{job.title}</h1>
                    <p className="text-lg text-muted-foreground">{job.companyName}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <h2 className="text-2xl font-semibold mb-4 border-t pt-6">Job Description</h2>
                <p className="text-muted-foreground whitespace-pre-line">{job.description}</p>
                <h2 className="text-2xl font-semibold mt-8 mb-4 border-t pt-6">Requirements</h2>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    {job.requirements.map(req => <li key={req}>{req}</li>)}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <Button asChild className="w-full text-lg" size="lg">
                    <Link href="/messages">Apply Now</Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                 <h3 className="text-xl font-semibold">Job Details</h3>
                 <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4 text-primary" />
                        <div>
                            <p className="font-semibold text-foreground">Location</p>
                            <p>{job.location}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <DollarSign className="h-4 w-4 text-primary" />
                        <div>
                            <p className="font-semibold text-foreground">Salary</p>
                            <p>{job.salary}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Briefcase className="h-4 w-4 text-primary" />
                        <div>
                            <p className="font-semibold text-foreground">Job Type</p>
                            <p>{job.type}</p>
                        </div>
                    </div>
                </div>
                <div className="pt-4 border-t">
                    <h3 className="text-xl font-semibold mb-3">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {job.requirements.map((req) => (
                            <Badge key={req} variant="secondary">{req}</Badge>
                        ))}
                    </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return allJobs.map((job) => ({
    id: job.id,
  }));
}
