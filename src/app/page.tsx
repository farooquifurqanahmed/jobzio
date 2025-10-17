
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Briefcase, Users, Bot, MessageSquare, ArrowRight, Search, UserPlus, FileText, Handshake, Award, Quote } from 'lucide-react';
import { JobCard } from '@/components/job-card';
import { FreelancerCard } from '@/components/freelancer-card';
import { featuredJobs, topFreelancers } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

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
  
  const testimonials = [
    {
      name: 'Sarah K.',
      role: 'Marketing Director, TechCorp',
      quote: 'Jobzio made it incredibly easy to find a top-tier developer for our critical project. The AI matching was spot-on and saved us countless hours of searching.',
      avatarId: 'testimonial1',
    },
    {
      name: 'David L.',
      role: 'Freelance UI/UX Designer',
      quote: 'As a freelancer, finding quality clients is everything. This platform connected me with a fantastic company, and the direct messaging made communication seamless.',
      avatarId: 'testimonial2',
    },
     {
      name: 'Michael B.',
      role: 'Startup Founder',
      quote: 'Posting a job and getting qualified applicants within hours was a game-changer for our startup. The quality of talent on Jobzio is exceptional.',
      avatarId: 'testimonial3',
    }
  ];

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
      
      <section id="how-it-works" className="w-full py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">How It Works</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Get started in just a few simple steps.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center relative">
            {/* Dashed lines for larger screens */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px -mt-3">
              <div className="flex justify-around">
                 <div className="w-1/4 border-t-2 border-dashed border-muted-foreground"></div>
                 <div className="w-1/4 border-t-2 border-dashed border-muted-foreground"></div>
                 <div className="w-1/4 border-t-2 border-dashed border-muted-foreground"></div>
              </div>
            </div>

            <div className="flex flex-col items-center p-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4 z-10">
                <UserPlus className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Create Account</h3>
              <p className="text-muted-foreground">Sign up as a freelancer or an employer to get started.</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4 z-10">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Post or Find</h3>
              <p className="text-muted-foreground">Employers post jobs. Freelancers find opportunities.</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4 z-10">
                <Handshake className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Collaborate</h3>
              <p className="text-muted-foreground">Use our tools to communicate and manage your project.</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4 z-10">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Succeed</h3>
              <p className="text-muted-foreground">Achieve your goals and grow your business or career.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="featured-jobs" className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold">Featured Jobs</h2>
            <Button asChild variant="link" className="text-primary">
              <Link href="/jobs">View all jobs <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {featuredJobs.map((job) => (
                <CarouselItem key={job.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <JobCard job={job} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </section>

      <section id="top-freelancers" className="w-full py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold">Top Freelancers</h2>
            <Button asChild variant="link" className="text-primary">
              <Link href="/freelancers">View all talent <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {topFreelancers.map((freelancer) => (
                <CarouselItem key={freelancer.id} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                   <div className="p-1">
                    <FreelancerCard freelancer={freelancer} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </section>
      
      <section id="testimonials" className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Loved by Professionals</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
             Hear what our users are saying about their experience on Jobzio.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => {
              const avatar = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
              return (
                <Card key={testimonial.name} className="flex flex-col justify-between">
                   <CardContent className="pt-6">
                    <Quote className="w-8 h-8 text-primary mb-4" />
                    <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                  </CardContent>
                  <div className="flex items-center gap-4 p-6 pt-0">
                    {avatar && (
                        <Avatar>
                            <AvatarImage src={avatar.imageUrl} alt={testimonial.name} data-ai-hint={avatar.imageHint} />
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    )}
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

    