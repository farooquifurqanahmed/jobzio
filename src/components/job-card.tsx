import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, DollarSign, Briefcase } from 'lucide-react';
import type { Job } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  const companyLogo = PlaceHolderImages.find(p => p.id === job.companyLogoId);

  // Take the first requirement as the primary skill for the search query
  const primarySkill = job.requirements.length > 0 ? job.requirements[0] : '';
  const hireLink = `/freelancers?q=${encodeURIComponent(primarySkill)}`;

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex flex-row items-start gap-4">
        {companyLogo && (
          <Image
            src={companyLogo.imageUrl}
            alt={`${job.companyName} logo`}
            width={50}
            height={50}
            className="rounded-lg border"
            data-ai-hint={companyLogo.imageHint}
          />
        )}
        <div>
          <CardTitle className="text-lg mb-1">
            <Link href={`/jobs/${job.id}`} className="hover:underline">{job.title}</Link>
          </CardTitle>
          <p className="text-sm text-muted-foreground">{job.companyName}</p>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            <span>{job.salary}</span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            <span>{job.type}</span>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {job.requirements.slice(0, 3).map((req) => (
            <Badge key={req} variant="secondary">{req}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button asChild className="w-full">
          <Link href="/messages">Apply Now</Link>
        </Button>
        <Button asChild variant="secondary" className="w-full">
          <Link href={hireLink}>Hire</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
