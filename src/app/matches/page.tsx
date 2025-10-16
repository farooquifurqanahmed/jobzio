'use client';

import { useState } from 'react';
import { jobMatchingSuggestions } from '@/ai/flows/job-matching-suggestions';
import { allJobs, currentUser } from '@/lib/placeholder-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Loader2, Sparkles, ArrowRight, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import type { JobMatchingSuggestionsOutput } from '@/ai/flows/job-matching-suggestions';


export default function MatchesPage() {
  const [matches, setMatches] = useState<JobMatchingSuggestionsOutput>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const findMatches = async () => {
    setIsLoading(true);
    setError(null);
    setMatches([]);
    
    try {
      const freelancerProfile = `${currentUser.profileSummary}. Skills: ${currentUser.skills.join(', ')}.`;
      const jobPostings = allJobs.map(job => `Title: ${job.title}. Description: ${job.description}. Requirements: ${job.requirements.join(', ')}.`);

      const result = await jobMatchingSuggestions({
        freelancerProfile,
        jobPostings,
      });

      // Find the full job object from allJobs to get the ID for linking
      const enrichedResults = result.map(match => {
        const originalJob = allJobs.find(job => job.title === match.jobTitle);
        return { ...match, id: originalJob?.id };
      });
      
      setMatches(enrichedResults);
    } catch (e) {
      setError('Failed to fetch matches. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Your Personal AI Job Scout</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Let our AI analyze thousands of jobs to find the perfect match for your unique skills and experience.
          </p>
          <div className="mt-6">
            <Button size="lg" onClick={findMatches} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Find My Matches
            </Button>
          </div>
        </header>

        {error && <p className="text-center text-destructive">{error}</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((match, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <CardTitle>{match.jobTitle}</CardTitle>
                <CardDescription className="line-clamp-2">{match.jobDescription}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <div>
                    <div className="flex justify-between items-center mb-1">
                        <Badge variant="outline" className="flex items-center gap-1">
                            <TrendingUp className="h-4 w-4 text-accent" />
                            Match Score
                        </Badge>
                        <span className="font-bold text-lg text-primary">{(match.matchScore * 100).toFixed(0)}%</span>
                    </div>
                  <Progress value={match.matchScore * 100} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Reason</h4>
                  <p className="text-sm text-muted-foreground italic">"{match.reason}"</p>
                </div>
              </CardContent>
              <CardFooter>
                {match.id && (
                    <Button asChild className="w-full">
                        <Link href={`/jobs/${match.id}`}>View Job <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                )}
              </CardFooter>
            </Card>
          ))}
           {isLoading && Array.from({ length: 3 }).map((_, i) => (
             <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-muted rounded w-3/4"></div>
                  <div className="h-4 bg-muted rounded w-full mt-2"></div>
                   <div className="h-4 bg-muted rounded w-5/6 mt-1"></div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="h-10 bg-muted rounded"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded w-1/4"></div>
                    <div className="h-8 bg-muted rounded"></div>
                  </div>
                </CardContent>
                <CardFooter>
                   <div className="h-10 bg-muted rounded w-full"></div>
                </CardFooter>
             </Card>
           ))}
        </div>
        {!isLoading && matches.length === 0 && !error && (
            <div className="text-center py-16 text-muted-foreground">
                <p>Click the button above to discover jobs tailored for you.</p>
            </div>
        )}
      </div>
    </div>
  );
}
