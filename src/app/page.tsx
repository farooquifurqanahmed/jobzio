
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Briefcase, Users, Bot, MessageSquare, ArrowRight, Search } from 'lucide-react';
import { JobCard } from '@/components/job-card';
import { FreelancerCard } from '@/components/freelancer-card';
import { featuredJobs, topFreelancers } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Input } from '@/components/ui/input';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/freelancers?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/freelancers');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-primary/10">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground tracking-tight">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Find Your Perfect<br />Freelance Match
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Jobzio connects innovative businesses with top-tier freelance talent. Post jobs, find experts, and collaborate seamlessly.
            </p>
            <div className="mt-8 max-w-xl mx-auto">
              <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative flex-grow">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                   <Input
                     type="search"
                     placeholder="Search for skills, e.g. 'graphic designer'"
                     className="w-full pl-10 h-12 text-base"
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                   />
                </div>
                <Button type="submit" size="lg" className="h-12">Search</Button>
              </form>
            </div>
            <div className="mt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="link" className="text-foreground">
                <Link href="/jobs">I'm looking for a job</Link>
              </Button>
              <Button asChild size="lg" variant="link" className="text-foreground">
                <Link href="/jobs/new">I want to hire</Link>
              </Button>
            </div>
          </div>
        </div>
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover -z-10 opacity-5"
          />
        )}
      </section>

      <section id="features" className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Why Choose Jobzio?</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Our platform is designed to make hiring and getting hired simpler, faster, and more efficient.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-md">
              <Briefcase className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Easy Job Posting</h3>
              <p className="text-muted-foreground">Quickly post job listings with all the necessary details to attract the right talent.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-md">
              <Users className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Expert Profiles</h3>
              <p className="text-muted-foreground">Freelancers can create detailed profiles to showcase their skills and experience.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-md">
              <Bot className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">AI-Powered Matching</h3>
              <p className="text-muted-foreground">Our smart AI suggests the best job and talent matches based on profiles and requirements.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-md">
              <MessageSquare className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Direct Messaging</h3>
              <p className="text-muted-foreground">Communicate directly and securely with potential employers or freelancers.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="featured-jobs" className="w-full py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold">Featured Jobs</h2>
            <Button asChild variant="link" className="text-primary">
              <Link href="/jobs">View all jobs <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      <section id="top-freelancers" className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold">Top Freelancers</h2>
            <Button asChild variant="link" className="text-primary">
              <Link href="/freelancers">View all talent <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topFreelancers.map((freelancer) => (
              <FreelancerCard key={freelancer.id} freelancer={freelancer} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
